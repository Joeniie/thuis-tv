"""Welterusten: alles uit, voordeur op slot en alarm op nacht, met controle of het echt gelukt is.

Loopt op de server, zodat het doorgaat als de telefoon in slaapstand gaat.
"""

from __future__ import annotations

import asyncio
from datetime import datetime, timedelta
import logging
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, State, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.state import async_reproduce_state
from homeassistant.util import dt as dt_util

from .attention import BAD, AttentionNotifier
from .const import flatten

_LOGGER = logging.getLogger(__name__)
PATIENCE = timedelta(seconds=25)      # zo lang mag een slot, lamp of alarm erover doen
CLOSED_FOR = timedelta(seconds=10)    # deur dicht: even wachten voor het alarm aangaat
MAX_WAIT = timedelta(minutes=60)      # daarna gaat het alarm niet meer vanzelf aan
UNDO_FOR = timedelta(minutes=30)
TAG = "thuistv_welterusten"


def _plural(n: int, one: str, many: str) -> str:
    return f"{n} {one if n == 1 else many}"


class Goodnight:
    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self._helper = AttentionNotifier(hass, entry)  # zelfde deuren en namen als 'Aandacht'
        self._unsub = None
        self._reset()

    def _reset(self) -> None:
        self.started: datetime | None = None
        self.alarm_at: datetime | None = None      # wanneer het alarm de opdracht kreeg
        self.waiting = False                       # alarm wacht op een open deur
        self.expired = False
        self._closed_since: datetime | None = None
        self._alarm_was = ""
        self.lights: list[State] = []
        self.groups: list[str] = []
        self.players: list[str] = []
        self.skip_lock = False
        self.undone = False

    @property
    def opts(self) -> dict[str, Any]:
        return flatten(dict(self.entry.options))

    @callback
    def async_stop(self) -> None:
        if self._unsub:
            self._unsub()
            self._unsub = None

    # ---------- wat is er ----------
    def _st(self, eid: str | None) -> str:
        s = self.hass.states.get(eid) if eid else None
        return s.state if s else "unavailable"

    def _name(self, eid: str) -> str:
        return self._helper._name(eid)  # noqa: SLF001

    def _open(self) -> list[str]:
        return [d for d in self._helper.door_ids() if self._st(d) == "on"]

    def _collect(self) -> None:
        o = self.opts
        keep = set(o.get("goodnight_keep") or [])
        skip = keep | set(o.get("light_exclude") or [])

        def members(s: State) -> set[str] | None:
            """Lampen in een groep: entity-id's, of bij Hue de namen; None = geen groep."""
            ids = s.attributes.get("entity_id")
            if isinstance(ids, (list, tuple)):
                return {str(i) for i in ids}
            if s.attributes.get("is_hue_group"):
                return {str(n) for n in s.attributes.get("lights") or []}
            return None

        for eid in list(keep):                     # een groep die aan mag blijven, houdt ook zijn lampen aan
            if (st := self.hass.states.get(eid)) and (m := members(st)):
                keep |= m
        skip |= keep
        groups = []
        for s in self.hass.states.async_all("light"):
            if s.state != "on" or s.entity_id in skip or self._name(s.entity_id) in keep or not self._helper._visible(s.entity_id):  # noqa: SLF001
                continue
            if (m := members(s)) is None:
                self.lights.append(s)
            elif not m & keep and (m or not keep):  # zit er een lamp in die aan moet blijven, dan niet de hele groep uit
                groups.append((s, m))
        known = {x for s in self.lights for x in (s.entity_id, self._name(s.entity_id))}
        for s, m in groups:
            if m & known:
                self.groups.append(s.entity_id)
            else:                                  # losse lampen zijn niet zichtbaar: de groep telt zelf als lamp
                self.lights.append(s)
        reg = er.async_get(self.hass)
        mine = set(o.get("media_players") or [])
        for s in self.hass.states.async_all("media_player"):
            ent = reg.async_get(s.entity_id)
            if s.state == "playing" and (s.entity_id in mine or (ent and ent.platform == "music_assistant")):
                self.players.append(s.entity_id)
        # een open voordeur niet op slot draaien: dan steekt de schoot uit
        lock = str(o.get("lock") or "").partition(".")[2]
        self.skip_lock = bool(lock) and any(lock in d or lock in self._name(d).lower() for d in self._open())

    # ---------- doen ----------
    async def _call(self, domain: str, service: str, target: Any) -> None:
        if not target:
            return
        try:
            async with asyncio.timeout(PATIENCE.total_seconds()):
                await self.hass.services.async_call(domain, service, {"entity_id": target}, blocking=True)
        except Exception as err:  # noqa: BLE001  — de controle hieronder laat zien dat het niet lukte
            _LOGGER.warning("Welterusten: %s.%s mislukt: %s", domain, service, err)

    def _bg(self, coro: Any) -> None:
        self.entry.async_create_background_task(self.hass, coro, "thuis_tv welterusten")

    async def async_start(self) -> None:
        now = dt_util.utcnow()
        if self.started and now - self.started < timedelta(seconds=5):
            return                                 # dubbele tik
        old = [] if self.undone or not self._can_undo(now) else self.lights
        self._reset()
        self.started = now
        self._collect()
        # opnieuw geprobeerd: onthoud ook de lampen die de vorige keer al uitgingen
        have = {s.entity_id for s in self.lights}
        self.lights += [s for s in old if s.entity_id not in have]
        o = self.opts
        self._bg(self._call("light", "turn_off", [*(s.entity_id for s in self.lights), *self.groups]))
        self._bg(self._call("media_player", "media_stop", self.players))
        if o.get("lock") and not self.skip_lock and self._st(o["lock"]) not in ("locked", "locking"):
            self._bg(self._call("lock", "lock", o["lock"]))
        if o.get("alarm"):
            self._alarm_was = self._st(o["alarm"])
            if self._open() and self._alarm_was != "armed_night":
                self.waiting = True
                self.async_stop()
                self._unsub = async_track_time_interval(self.hass, self._tick, timedelta(seconds=5))
            else:
                self.async_arm()

    @callback
    def async_arm(self) -> None:
        """Alarm op nacht, ook als er nog iets openstaat."""
        alarm = self.opts.get("alarm")
        self.waiting = self.expired = False
        self.async_stop()
        if not alarm or not self.started:
            return
        self.alarm_at = dt_util.utcnow()
        if self._st(alarm) not in ("armed_night", "triggered"):
            self._bg(self._call("alarm_control_panel", "alarm_arm_night", alarm))

    async def _tick(self, _now: datetime | None = None) -> None:
        if not self.waiting:
            self.async_stop()
            return
        now = dt_util.utcnow()
        state = self._st(self.opts.get("alarm"))
        if state not in BAD and state != self._alarm_was:   # iemand bediende het alarm zelf
            self.waiting = False
            self.alarm_at = now
            self.async_stop()
            return
        if now - self.started > MAX_WAIT:
            self.waiting, self.expired = False, True
            self.async_stop()
            names = ", ".join(self._name(d) for d in self._open()[:3])
            if self.opts.get("attention_notify"):
                await self._helper._send(  # noqa: SLF001
                    {"title": "🌙 Alarm staat niet op nacht", "message": f"Nog open: {names}." if names else "Zet het alarm zelf aan.",
                     "data": {"tag": TAG, "group": "thuistv-aandacht"}})
            return
        # onbekend telt hier als 'nog niet dicht' zolang de deur daarvoor openstond
        if self._open():
            self._closed_since = None
        elif self._closed_since is None:
            self._closed_since = now
        elif now - self._closed_since >= CLOSED_FOR:
            self.async_arm()

    def _can_undo(self, now: datetime) -> bool:
        return bool(self.lights and self.started and not self.undone and now - self.started < UNDO_FOR)

    async def async_undo(self) -> None:
        if not self._can_undo(dt_util.utcnow()):
            return
        self.undone = True
        await async_reproduce_state(self.hass, self.lights)

    # ---------- hoe staat het ervoor ----------
    def status(self) -> dict[str, Any]:
        if not self.started:
            return {"phase": "idle", "steps": []}
        now, o, steps = dt_util.utcnow(), self.opts, []
        slow = now - self.started > PATIENCE

        def add(key: str, state: str, title: str, sub: str = "") -> None:
            steps.append({"key": key, "state": state, "title": title, "sub": sub})

        opened = self._open()
        # staat het alarm toch al op nacht, dan is een open raam een bewuste keuze
        level = "warn" if self._st(o.get("alarm")) == "armed_night" else "bad"
        for d in opened[:4]:
            add(f"door:{d}", level, f"{self._name(d)} open")
        if len(opened) > 4:
            add("doors", level, f"Nog {len(opened) - 4} andere open")
        for d in self._helper.door_ids():
            if self._st(d) in BAD:
                add(f"unknown:{d}", "warn", f"{self._name(d)} onbekend", "De sensor geeft niets door")

        left = [s.entity_id for s in self.lights if self._st(s.entity_id) == "on"]
        gone = [s.entity_id for s in self.lights if self._st(s.entity_id) in BAD]
        n = len(self.lights)
        if self.undone:
            add("lights", "info", "Lampen weer aan")
        elif left:
            names = ", ".join(self._name(i) for i in left[:3]) + ("…" if len(left) > 3 else "")
            add("lights", "bad" if slow else "busy", _plural(len(left), "lamp nog aan", "lampen nog aan") if slow else "Lampen uitdoen", names if slow else "")
        elif gone:
            add("lights", "warn", f"{_plural(n - len(gone), 'lamp', 'lampen')} uit", f"Niet bereikbaar: {', '.join(self._name(i) for i in gone[:3])}")
        else:
            add("lights", "ok", f"{_plural(n, 'lamp', 'lampen')} uit" if n else "Alle lampen waren al uit")

        if lock := o.get("lock"):
            s = self._st(lock)
            if s == "locked":
                add("lock", "ok", "Voordeur op slot")
            elif self.skip_lock:
                add("lock", "bad", "Voordeur niet op slot", "De deur staat open")
            elif s in BAD:
                add("lock", "bad", "Voordeur onbekend", "Het slot is niet bereikbaar")
            else:
                add("lock", "bad" if slow else "busy", "Voordeur niet op slot" if slow else "Voordeur op slot doen", "Het slot reageerde niet" if slow else "")

        if alarm := o.get("alarm"):
            s = self._st(alarm)
            late = self.alarm_at is not None and now - self.alarm_at > PATIENCE
            if s == "armed_night":
                add("alarm", "ok", "Alarm op nacht")
            elif s == "triggered":
                add("alarm", "bad", "Alarm gaat af")
            elif self.waiting:
                add("alarm", "wait", "Alarm wacht", "Gaat vanzelf aan zodra alles dicht is")
            elif self.expired:
                add("alarm", "bad", "Alarm staat niet op nacht", "Er bleef te lang iets open")
            elif late and s not in ("arming", "pending"):
                add("alarm", "bad", "Alarm staat niet op nacht", "Het alarm is niet bereikbaar" if s in BAD else "Het alarm reageerde niet")
            else:
                add("alarm", "busy", "Alarm op nacht zetten")

        if self.players:
            on = [p for p in self.players if self._st(p) == "playing"]
            names = ", ".join(self._name(p) for p in self.players[:2])
            add("media", ("bad" if slow else "busy") if on else "ok", ("Muziek speelt nog" if slow else "Muziek uitzetten") if on else "Muziek uit", names)
        if o.get("pellet") or o.get("airco") or o.get("radiators"):
            own = self._st(o.get("heat_override")) == "on"
            add("heat", "info", "Verwarming volgt je eigen keuze" if own else "Verwarming volgt je schema")

        states = {s["state"] for s in steps}
        phase = "busy" if "busy" in states else "attention" if states & {"bad", "wait"} else "partial" if "warn" in states else "ok"
        return {"phase": phase, "steps": steps, "waiting": self.waiting, "can_undo": self._can_undo(now)}
