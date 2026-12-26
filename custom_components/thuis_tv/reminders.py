"""Herinneringen voor apparaten: één bericht op het goedkoopste moment, ook na een herstart."""

from __future__ import annotations

from collections.abc import Callable
from datetime import datetime, timedelta
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.event import async_track_point_in_utc_time
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .attention import AttentionNotifier

LATE = timedelta(minutes=30)      # stond HA uit, dan tot een half uur later alsnog sturen
AHEAD = timedelta(hours=48)
MAX_ITEMS = 12
LINK = "/thuis-bediening"


class Reminders:
    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self._helper = AttentionNotifier(hass, entry)   # zelfde telefoons als 'Aandacht'
        self._store: Store[dict[str, float]] = Store(hass, 1, "thuis_tv.reminders")
        self._items: dict[str, float] = {}              # apparaat → tijdstip (unix)
        self._timers: dict[str, Callable[[], None]] = {}

    async def async_start(self) -> None:
        self._items = dict(await self._store.async_load() or {})
        now = dt_util.utcnow()
        for name, ts in list(self._items.items()):
            at = dt_util.utc_from_timestamp(ts)
            if at > now:
                self._schedule(name, at)
            elif now - at <= LATE:
                # even wachten tot de meldingsdiensten er zijn
                self._schedule(name, now + timedelta(seconds=60))
            else:
                self._items.pop(name)

    @callback
    def async_stop(self) -> None:
        for cancel in self._timers.values():
            cancel()
        self._timers.clear()

    def _schedule(self, name: str, at: datetime) -> None:
        if cancel := self._timers.pop(name, None):
            cancel()

        async def _fire(_now: datetime) -> None:
            self._timers.pop(name, None)
            self._items.pop(name, None)
            await self._store.async_save(self._items)
            tag = "thuistv_apparaat_" + "".join(c if c.isalnum() else "_" for c in name.lower())
            await self._helper._send(  # noqa: SLF001
                {
                    "title": f"⚡ {name} aanzetten",
                    "message": "Dit is het goedkoopste moment om te starten.",
                    "data": {"url": LINK, "clickAction": LINK, "tag": tag, "group": "thuistv-apparaten"},
                }
            )

        self._timers[name] = async_track_point_in_utc_time(self.hass, _fire, at)

    async def async_set(self, name: str, ts: float) -> bool:
        now = dt_util.utcnow()
        at = dt_util.utc_from_timestamp(ts)
        if not now < at <= now + AHEAD or (name not in self._items and len(self._items) >= MAX_ITEMS):
            return False
        self._items[name] = ts
        self._schedule(name, at)
        await self._store.async_save(self._items)
        return True

    async def async_cancel(self, name: str) -> None:
        if cancel := self._timers.pop(name, None):
            cancel()
        if self._items.pop(name, None) is not None:
            await self._store.async_save(self._items)

    def items(self) -> dict[str, int]:
        return {n: int(ts * 1000) for n, ts in self._items.items()}
