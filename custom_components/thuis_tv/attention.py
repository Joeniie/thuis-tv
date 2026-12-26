"""Meldingen voor wat in huis aandacht verdient (zelfde punten als 'Aandacht' op het Overzicht)."""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timedelta
import logging
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import CONTROL_URL_PATH, CONTROL_VIEW_PATH, DOMAIN, flatten

_LOGGER = logging.getLogger(__name__)
BAD = ("unavailable", "unknown")
OPENING = ("door", "window", "garage_door", "opening")
LINK = f"/{CONTROL_URL_PATH}/{CONTROL_VIEW_PATH}?aandacht=1"


@dataclass
class Item:
    key: str
    level: int
    title: str
    message: str = ""
    delay: float | None = None  # minuten; None = de ingestelde wachttijd
    since: datetime | None = None
    action: tuple[str, str] | None = None  # (actie-id, knoptekst)
    extra: dict[str, Any] = field(default_factory=dict)


class AttentionNotifier:
    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self._store: Store = Store(hass, 1, f"{DOMAIN}.attention_notify")
        self._sent: dict[str, str] = {}          # key -> tag van de verstuurde melding
        self._first: dict[str, datetime] = {}    # key -> sinds wanneer het speelt
        self._unsubs: list = []

    @property
    def opts(self) -> dict[str, Any]:
        return flatten(dict(self.entry.options))

    async def async_start(self) -> None:
        self._unsubs.append(self.hass.bus.async_listen("mobile_app_notification_action", self._on_action))
        o = self.opts
        if not o.get("attention_notify") or not o.get("attention_notify_targets"):
            return
        self._sent = dict((await self._store.async_load()) or {})
        self._unsubs.append(async_track_time_interval(self.hass, self._tick, timedelta(seconds=60)))

    @callback
    def async_stop(self) -> None:
        for u in self._unsubs:
            u()
        self._unsubs.clear()

    # ---------- wat speelt er ----------
    def _state(self, eid: str | None):
        return self.hass.states.get(eid) if eid else None

    def _visible(self, eid: str) -> bool:
        ent = er.async_get(self.hass).async_get(eid)
        # de deur van een oven of vaatwasser (Home Connect) is geen buitendeur
        return not (ent and (ent.hidden or ent.entity_category or ent.platform.startswith("home_connect")))

    def _name(self, eid: str) -> str:
        s = self.hass.states.get(eid)
        return str(s.attributes.get("friendly_name") or eid.split(".", 1)[1]) if s else eid

    def door_ids(self) -> list[str]:
        """Ingestelde deuren en ramen, of anders alle zichtbare deur- en raamsensoren."""
        return list(self.opts.get("doors") or [s.entity_id for s in self.hass.states.async_all("binary_sensor")
                                               if s.attributes.get("device_class") in OPENING and self._visible(s.entity_id)])

    def items(self) -> list[Item]:
        o, out = self.opts, []
        alarm, lock, pstat = self._state(o.get("alarm")), self._state(o.get("lock")), self._state(o.get("pellet_status"))
        if alarm and alarm.state == "triggered":
            out.append(Item("alarm", 3, "🚨 Alarm gaat af", "Kijk direct wat er aan de hand is.", 0, alarm.last_changed))
        if pstat and pstat.state == "ALARM":
            out.append(Item("pellet_alarm", 3, "🔥 Pelletkachel in storing", "De airco neemt het over.", 0, pstat.last_changed))
        if (low := self._pellets_low()) is not None:
            out.append(low)
        if lock and lock.state == "unlocked":
            out.append(Item("lock", 2, "🔓 Voordeur niet op slot", "", None, lock.last_changed, ("THUISTV_LOCK", "Op slot doen")))
        for d in self.door_ids():
            s = self._state(d)
            if s and s.state == "on":
                out.append(Item(f"door:{d}", 1, f"🚪 {self._name(d)} open", "", None, s.last_changed))
            elif s and s.state in BAD:
                out.append(Item(f"door_unknown:{d}", 1, f"🚪 {self._name(d)}: sensor niet bereikbaar",
                                "Open of dicht is onbekend. Misschien is de batterij leeg.", 60, s.last_changed))
        persons = o.get("persons") or [s.entity_id for s in self.hass.states.async_all("person")]
        pstates = [self._state(p) for p in persons if self._state(p)]
        nobody = bool(pstates) and not any(p.state == "home" for p in pstates)
        left = max((p.last_changed for p in pstates), default=None) if nobody else None
        if nobody:
            excl = set(o.get("light_exclude") or [])
            lights = [s.entity_id for s in self.hass.states.async_all("light")
                      if s.state == "on" and s.entity_id not in excl and not s.attributes.get("is_hue_group")
                      and not isinstance(s.attributes.get("entity_id"), list) and self._visible(s.entity_id)]
            if lights:
                out.append(Item("lights_away", 2, f"💡 {len(lights)} {'lamp' if len(lights) == 1 else 'lampen'} aan, niemand thuis",
                                ", ".join(self._name(l) for l in lights[:4]) + ("…" if len(lights) > 4 else ""), None, left,
                                ("THUISTV_LIGHTS_OFF", "Alles uit"), {"entities": lights}))
            heat = self._heating_on()
            if heat:
                out.append(Item("heat_away", 2, "🌡️ Verwarming staat aan, niemand thuis", ", ".join(self._name(h) for h in heat), None, left,
                                ("THUISTV_HEAT_OFF", "Uitzetten"), {"entities": heat}))
        soc = self._state(o.get("soc"))
        if soc and soc.state in BAD:
            out.append(Item("battery", 1, "🔋 Thuisbatterij niet bereikbaar", "", 30, soc.last_changed))
        reg = er.async_get(self.hass)
        own = [e.entity_id for e in er.async_entries_for_config_entry(reg, self.entry.entry_id) if e.domain == "camera"]
        for c in dict.fromkeys([*(o.get("cameras") or []), *own]):
            s = self._state(c)
            if s and s.state in BAD:
                out.append(Item(f"camera:{c}", 1, f"📷 {self._name(c)} niet bereikbaar", "", 30, s.last_changed))
        return out

    def _pellets_low(self) -> Item | None:
        """Weinig pellets, volgens de geschatte voorraad van de verwarmingsintegratie."""
        o = self.opts
        s = self._state(o.get("pellet_stock"))
        try:
            bags = float(s.state) if s else None
        except ValueError:
            return None                      # voorraad nog niet ingevuld
        if bags is None:
            return None

        def number(value: Any, default: float | None) -> float | None:
            try:
                return float(value)
            except (TypeError, ValueError):
                return default

        days = number(s.attributes.get("estimated_days_left"), None)
        min_bags = number(s.attributes.get("low_threshold"), 3.0) or 0.0
        min_days = number(o.get("pellet_days_low"), 3.0) or 0.0
        told = "pellets" in self._sent
        if told and min_days:
            min_days += 1                    # de schatting schommelt: niet steeds opnieuw melden
        if not (bags <= min_bags or (min_days and days is not None and days <= min_days)):
            return None
        if not told and not 8 <= dt_util.now().hour < 21:
            return None                      # niet midden in de nacht
        left = f"{bags:.1f}".replace(".", ",").removesuffix(",0")
        text = f"Nog ongeveer {left} {'zak' if left == '1' else 'zakken'}"
        if days is not None:
            text += f", goed voor zo'n {round(days)} {'dag' if round(days) == 1 else 'dagen'}"
        return Item("pellets", 1, "🪵 Pellets bijna op", text + ".", 0, None, None, {"since": False})

    def _heating_on(self) -> list[str]:
        o = self.opts
        ids = [o.get("pellet"), o.get("airco"), *(o.get("heaters") or [])]
        on = []
        for i in ids:
            s = self._state(i)
            if not s or s.state in BAD or s.state == "off":
                continue
            if i == o.get("airco") and s.state not in ("heat", "heat_cool", "auto"):
                continue
            on.append(i)
        return on

    # ---------- versturen ----------
    async def _tick(self, _now: datetime | None = None) -> None:
        await self.async_evaluate()

    async def async_evaluate(self) -> None:
        now = dt_util.utcnow()
        wait = float(self.opts.get("attention_delay") or 10)
        items = {i.key: i for i in self.items()}
        changed = False
        for key in list(self._first):
            if key not in items:
                self._first.pop(key, None)
        for key in list(self._sent):
            if key not in items:              # opgelost: melding van het scherm halen
                tag = self._sent.pop(key)
                changed = True
                await self._send({"message": "clear_notification", "data": {"tag": tag}})
        for key, it in items.items():
            first = self._first.setdefault(key, it.since or now)
            delay = wait if it.delay is None else it.delay
            if key in self._sent or now - first < timedelta(minutes=delay):
                continue
            tag = "thuistv_" + "".join(ch if ch.isalnum() else "_" for ch in key)
            local = dt_util.as_local(first)
            since = f"Sinds {local:%H:%M}." if local.date() == dt_util.now().date() else f"Sinds {local:%d-%m %H:%M}."
            data: dict[str, Any] = {"url": LINK, "clickAction": LINK, "tag": tag, "group": "thuistv-aandacht"}
            if it.level >= 3:
                data["push"] = {"interruption-level": "time-sensitive"}
                data["ttl"], data["priority"] = 0, "high"
            if it.action:
                data["actions"] = [{"action": it.action[0], "title": it.action[1]}, {"action": "URI", "title": "Bekijken", "uri": LINK}]
            msg = " ".join(x for x in (it.message, since if it.extra.get("since", True) else "") if x)
            await self._send({"title": it.title, "message": msg, "data": data})
            self._sent[key] = tag
            changed = True
        if changed:
            await self._store.async_save(self._sent)

    async def _send(self, payload: dict[str, Any]) -> None:
        for target in self.opts.get("attention_notify_targets") or []:
            svc = str(target).strip().removeprefix("notify.")
            if not svc or not self.hass.services.has_service("notify", svc):
                _LOGGER.warning("Thuis TV: meldingsdienst notify.%s bestaat niet", svc)
                continue
            try:
                await self.hass.services.async_call("notify", svc, payload, blocking=True)
            except Exception:  # noqa: BLE001
                _LOGGER.exception("Thuis TV: melding naar notify.%s mislukt", svc)

    # ---------- knoppen in de melding ----------
    async def _on_action(self, event: Event) -> None:
        action = event.data.get("action")
        o = self.opts
        if action == "THUISTV_LOCK" and o.get("lock"):
            await self.hass.services.async_call("lock", "lock", {"entity_id": o["lock"]}, blocking=False)
        elif action == "THUISTV_LIGHTS_OFF":
            it = next((i for i in self.items() if i.key == "lights_away"), None)
            if it:
                await self.hass.services.async_call("light", "turn_off", {"entity_id": it.extra["entities"]}, blocking=False)
        elif action == "THUISTV_HEAT_OFF":
            heat = self._heating_on()
            if heat:
                await self.hass.services.async_call("climate", "turn_off", {"entity_id": heat}, blocking=False)
