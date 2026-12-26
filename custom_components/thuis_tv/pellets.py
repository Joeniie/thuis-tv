"""Houdt per dag bij hoeveel zakken pellets er gestookt zijn, voor het maandoverzicht."""

from __future__ import annotations

from datetime import timedelta

from homeassistant.core import Event, EventStateChangedData, HomeAssistant, State, callback
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

KEEP = timedelta(days=800)


def _num(state: object) -> float | None:
    try:
        v = float(getattr(state, "state", ""))
    except (TypeError, ValueError):
        return None
    return v if 0 <= v < 50 else None


class PelletLog:
    """Leest een 'zakken vandaag'-sensor die elke nacht op nul springt."""

    def __init__(self, hass: HomeAssistant, entity_id: str | None) -> None:
        self.hass = hass
        self.entity_id = entity_id
        self._store: Store[dict] = Store(hass, 1, "thuis_tv.pellets")
        self.days: dict[str, float] = {}
        self._last: float | None = None      # laatst gelezen stand, ook over een herstart heen
        self._unsub = None

    async def async_start(self) -> None:
        data = await self._store.async_load() or {}
        self.days, self._last = dict(data.get("days") or {}), data.get("last")
        if self.entity_id:
            self._unsub = async_track_state_change_event(self.hass, [self.entity_id], self._changed)
            self._read(self.hass.states.get(self.entity_id))

    @callback
    def async_stop(self) -> None:
        if self._unsub:
            self._unsub()
            self._unsub = None

    @callback
    def _changed(self, event: Event[EventStateChangedData]) -> None:
        self._read(event.data["new_state"])

    @callback
    def _read(self, state: State | None) -> None:
        new, last = _num(state), self._last
        if new is None or new == last:
            return
        self._last = new
        # hoger = bijgestookt; lager = teller op nul gezet (nacht of herstart), dan telt alles vanaf nul
        add = 0 if last is None else new - last if new > last else new
        if add > 0:
            today = dt_util.now().date()
            key = today.isoformat()
            self.days[key] = round(self.days.get(key, 0) + add, 4)
            first = (today - KEEP).isoformat()
            self.days = {d: v for d, v in self.days.items() if d >= first}
        self._store.async_delay_save(lambda: {"days": self.days, "last": self._last}, 30)
