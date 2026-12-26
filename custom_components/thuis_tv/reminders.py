"""Herinneringen voor apparaten: één bericht vlak voor het goedkoopste moment, ook na een herstart."""

from __future__ import annotations

from collections.abc import Callable
from datetime import datetime, time, timedelta
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.event import async_track_point_in_utc_time
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .attention import AttentionNotifier

BEFORE = timedelta(minutes=15)
EVENING = time(21, 0)             # na dit tijdstip geen berichten meer
MORNING = time(7, 0)
LATE = timedelta(minutes=30)      # stond HA uit, dan tot een half uur na het moment alsnog sturen
AHEAD = timedelta(hours=48)
MAX_ITEMS = 12
LINK = "/thuis-bediening"


def send_time(at: datetime, now: datetime) -> datetime:
    """Een kwartier van tevoren; valt dat in de nacht, dan om 21:00 de avond ervoor.

    Is het al later dan die 21:00, dan meteen (nachtelijk moment) of om 07:00 (vroege ochtend).
    """
    at, now = dt_util.as_local(at), dt_util.as_local(now)
    send = at - BEFORE
    if send.time() < MORNING or send.time() > EVENING:
        day = send.date() - timedelta(days=1) if send.time() < MORNING else send.date()
        send = datetime.combine(day, EVENING, tzinfo=at.tzinfo)
        if send <= now and at.time() >= MORNING and at.time() < EVENING:
            send = datetime.combine(at.date(), MORNING, tzinfo=at.tzinfo)
    return max(send, now)


class Reminders:
    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self._helper = AttentionNotifier(hass, entry)   # zelfde telefoons als 'Aandacht'
        self._store: Store[dict[str, Any]] = Store(hass, 1, "thuis_tv.reminders")
        # apparaat → {at, send (unix), delay: heeft startuitstel, sent}
        self._items: dict[str, dict[str, Any]] = {}
        self._timers: dict[str, Callable[[], None]] = {}

    async def async_start(self) -> None:
        now = dt_util.utcnow()
        for name, it in (await self._store.async_load() or {}).items():
            if not isinstance(it, dict):                # tot 0.13.4: alleen het tijdstip
                it = {"at": it, "delay": False, "sent": False,
                      "send": send_time(dt_util.utc_from_timestamp(it), now).timestamp()}
            if now.timestamp() > it["at"] + (0 if it["sent"] else LATE.total_seconds()):
                continue
            self._items[name] = it
            if not it["sent"]:
                # gemist tijdens een herstart: even wachten tot de meldingsdiensten er zijn
                self._schedule(name, max(dt_util.utc_from_timestamp(it["send"]), now + timedelta(seconds=60)))

    @callback
    def async_stop(self) -> None:
        for cancel in self._timers.values():
            cancel()
        self._timers.clear()

    def _text(self, name: str, it: dict[str, Any]) -> tuple[str, str]:
        now, at = dt_util.now(), dt_util.as_local(dt_util.utc_from_timestamp(it["at"]))
        left = at - now
        clock = f"{at:%H:%M}"
        if left <= timedelta(minutes=2):
            return f"⚡ {name} aanzetten", "Dit is het goedkoopste moment om te starten."
        night = at.date() != now.date() and at.time() < MORNING
        when = f"vannacht om {clock}" if night else f"morgen om {clock}" if at.date() != now.date() else f"om {clock}"
        hours = round(left.total_seconds() / 3600)
        if it["delay"] and hours >= 1:
            return f"⚡ {name} klaarzetten", f"Stroom is {when} het goedkoopst. Zet hem nu aan met {hours} uur startuitstel."
        return f"⚡ {name} {when} aanzetten", "Dan is stroom het goedkoopst."

    def _schedule(self, name: str, when: datetime) -> None:
        if cancel := self._timers.pop(name, None):
            cancel()

        async def _fire(_now: datetime) -> None:
            self._timers.pop(name, None)
            it = self._items.get(name)
            if it is None:
                return
            it["sent"] = True                           # blijft zichtbaar tot het moment zelf
            await self._store.async_save(self._items)
            title, message = self._text(name, it)
            tag = "thuistv_apparaat_" + "".join(c if c.isalnum() else "_" for c in name.lower())
            await self._helper._send(  # noqa: SLF001
                {
                    "title": title,
                    "message": message,
                    "data": {"url": LINK, "clickAction": LINK, "tag": tag, "group": "thuistv-apparaten"},
                }
            )

        self._timers[name] = async_track_point_in_utc_time(self.hass, _fire, when)

    def _clean(self) -> None:
        now = dt_util.utcnow().timestamp()
        self._items = {n: it for n, it in self._items.items() if not (it["sent"] and it["at"] < now)}

    async def async_set(self, name: str, ts: float, delay: bool = False) -> bool:
        now = dt_util.utcnow()
        at = dt_util.utc_from_timestamp(ts)
        self._clean()
        if not now < at <= now + AHEAD or (name not in self._items and len(self._items) >= MAX_ITEMS):
            return False
        send = send_time(at, now)
        self._items[name] = {"at": ts, "send": send.timestamp(), "delay": delay, "sent": False}
        self._schedule(name, max(dt_util.as_utc(send), now + timedelta(seconds=1)))
        await self._store.async_save(self._items)
        return True

    async def async_cancel(self, name: str) -> None:
        if cancel := self._timers.pop(name, None):
            cancel()
        if self._items.pop(name, None) is not None:
            await self._store.async_save(self._items)

    def items(self) -> dict[str, dict[str, Any]]:
        self._clean()
        return {n: {"at": int(i["at"] * 1000), "send": int(i["send"] * 1000), "sent": i["sent"]} for n, i in self._items.items()}
