"""Kosten van de airco: elke stijging van de dagteller maal de stroomprijs van die periode."""

from __future__ import annotations

from datetime import datetime, timedelta

from homeassistant.core import Event, EventStateChangedData, HomeAssistant, State, callback
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

KEEP = timedelta(days=800)
IDLE = ("off", "unavailable", "unknown")


def _float(state: State | None) -> float | None:
    try:
        return float(state.state) if state else None
    except (TypeError, ValueError):
        return None


class AircoLog:
    """Tussen twee metingen kunnen uren zitten. Daarom telt de gemiddelde prijs over de tijd
    dat de airco in die periode aan stond, en niet de prijs op het moment van de meting."""

    def __init__(self, hass: HomeAssistant, energy: str | None, price: str | None, climate: str | None) -> None:
        self.hass = hass
        self.energy, self.price, self.climate = energy, price, climate
        self._store: Store[dict] = Store(hass, 1, "thuis_tv.airco")
        self.days: dict[str, list[float]] = {}     # datum → [kWh, euro]
        self._last: float | None = None
        self._unsub = None
        self._reset()

    def _reset(self) -> None:
        self._on = [0.0, 0.0]                      # [seconden, seconden × prijs] terwijl hij aan stond
        self._all = [0.0, 0.0]
        self._since: datetime = dt_util.utcnow()
        self._now = self._current()

    def _current(self) -> tuple[float | None, bool]:
        state = self.hass.states.get(self.climate) if self.climate else None
        return _float(self.hass.states.get(self.price)), bool(state) and state.state not in IDLE

    async def async_start(self) -> None:
        data = await self._store.async_load() or {}
        self.days, self._last = dict(data.get("days") or {}), data.get("last")
        if self.energy and self.price:
            self._reset()
            ids = [e for e in (self.energy, self.price, self.climate) if e]
            self._unsub = async_track_state_change_event(self.hass, ids, self._changed)
            self._read(self.hass.states.get(self.energy))

    @callback
    def async_stop(self) -> None:
        if self._unsub:
            self._unsub()
            self._unsub = None

    @callback
    def _tally(self) -> None:
        """Verstreken tijd bijschrijven tegen de prijs die tot nu gold."""
        now = dt_util.utcnow()
        price, on = self._now
        sec = (now - self._since).total_seconds()
        if price is not None and sec > 0:
            for acc in (self._all, self._on) if on else (self._all,):
                acc[0] += sec
                acc[1] += sec * price
        self._since, self._now = now, self._current()

    @callback
    def _changed(self, event: Event[EventStateChangedData]) -> None:
        self._tally()
        if event.data["entity_id"] == self.energy:
            self._read(event.data["new_state"])

    @callback
    def _read(self, state: State | None) -> None:
        new, last = _float(state), self._last
        if new is None or new < 0:
            return
        if state.attributes.get("unit_of_measurement") == "Wh":
            new /= 1000
        if new == last:
            return
        # hoger = bijgekomen; lager = nieuwe dag, dan telt alles vanaf nul
        add = 0 if last is None else new - last if new > last else new
        acc = self._on if self._on[0] > 0 else self._all
        price = acc[1] / acc[0] if acc[0] > 0 else self._now[0]
        if add > 0 and price is None:
            return                                 # nog geen prijs: bij de volgende meting alsnog meenemen
        self._last = new
        if add > 0:
            today = dt_util.now().date()
            kwh, eur = self.days.get(today.isoformat(), (0, 0))
            self.days[today.isoformat()] = [round(kwh + add, 4), round(eur + add * price, 5)]
            first = (today - KEEP).isoformat()
            self.days = {d: v for d, v in self.days.items() if d >= first}
        self._reset()
        self._store.async_delay_save(lambda: {"days": self.days, "last": self._last}, 30)
