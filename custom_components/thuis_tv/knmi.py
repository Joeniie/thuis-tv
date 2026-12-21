"""Meldingen bij een KNMI-waarschuwing (en als het weer groen is)."""

from __future__ import annotations

from datetime import datetime
import logging
import re
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers.event import async_call_later, async_track_state_change_event
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import CONTROL_URL_PATH, CONTROL_VIEW_PATH, DOMAIN, flatten

_LOGGER = logging.getLogger(__name__)
NAMES = ["groen", "geel", "oranje", "rood"]
DOTS = ["🟢", "🟡", "🟠", "🔴"]
DAYS = ["maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag", "zondag"]
DEBOUNCE = 30  # seconden: korte schommelingen van de sensor negeren


def warn_level(code: str | None, warn_on: bool) -> int:
    c = str(code or "").lower()
    lvl = 3 if re.search(r"rood|red", c) else 2 if re.search(r"oranje|orange", c) else 1 if re.search(r"geel|yellow", c) else 0
    return lvl or (1 if warn_on else 0)


def _pick(attrs: dict[str, Any], *patterns: str) -> str:
    for pat in patterns:
        rx = re.compile(pat, re.I)
        for k, v in attrs.items():
            if rx.search(k) and v not in (None, "") and not isinstance(v, (dict, list)):
                return str(v)
    return ""


def _when(value: str) -> str:
    d = dt_util.parse_datetime(value) if value else None
    if d is None:
        return value
    d = dt_util.as_local(d)
    today = dt_util.now().date()
    day = "vandaag" if d.date() == today else "morgen" if (d.date() - today).days == 1 else DAYS[d.weekday()]
    return f"{day} {d:%H:%M}"


def warn_details(attrs: dict[str, Any], fallback_text: str = "") -> dict[str, str]:
    a = dict(attrs or {})
    for v in list(a.values()):
        if isinstance(v, list) and v and isinstance(v[0], dict):
            a = {**a, **v[0]}
            break
    title = _pick(a, r"^(title|titel|onderwerp|phenomenon|event|headline|name|naam|type)$", r"title|titel|phenomenon|event|headline")
    text = _pick(a, r"^(description|omschrijving|beschrijving|text|tekst|message|bericht|waarschuwing|details?)$", r"descr|omschr|tekst|text|message")
    start = _pick(a, r"^(start|from|van|begin|valid_from|onset|effective)")
    end = _pick(a, r"^(end|eind|until|tot|valid_until|valid_to|expires|vervalt)")
    if title.lower() in ("thuis waarschuwing", a.get("friendly_name", "").lower()):
        title = ""
    text = text or fallback_text
    if start and end:
        until = f"Geldig {_when(start)} – {_when(end).split(' ')[-1]}."
    elif end:
        until = f"Geldig tot {_when(end)}."
    else:
        until = ""
    return {"title": title or "Weerwaarschuwing", "text": text, "until": until}


def build_message(level: int, prev_level: int, details: dict[str, str], prev_title: str) -> tuple[str, str]:
    if level == 0:
        what = f"voor {prev_title.lower()}" if prev_title and prev_title != "Weerwaarschuwing" else ""
        return f"{DOTS[0]} KNMI code groen: weer veilig", f"De waarschuwing {what} is voorbij. Alles weer rustig buiten.".replace("  ", " ")
    title = f"{DOTS[level]} KNMI code {NAMES[level]}: {details['title']}"
    parts = []
    if prev_level and level > prev_level:
        parts.append(f"Code verhoogd van {NAMES[prev_level]} naar {NAMES[level]}.")
    elif prev_level and level < prev_level:
        parts.append(f"Code verlaagd van {NAMES[prev_level]} naar {NAMES[level]}.")
    if details.get("text"):
        parts.append(details["text"].strip())
    if details.get("until"):
        parts.append(details["until"])
    return title, "\n".join(parts) or "Er is een weerwaarschuwing van kracht."


class KnmiNotifier:
    """Stuurt een melding bij een nieuwe of andere KNMI-code, en als het weer groen is."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self._store: Store = Store(hass, 1, f"{DOMAIN}.knmi_notify")
        self._state: dict[str, Any] = {"level": 0, "title": ""}
        self._unsubs: list = []
        self._pending = None

    @property
    def opts(self) -> dict[str, Any]:
        return flatten(dict(self.entry.options))

    async def async_start(self) -> None:
        o = self.opts
        if not o.get("knmi_notify") or not o.get("knmi_notify_targets"):
            return
        self._state = (await self._store.async_load()) or self._state
        ids = [i for i in (o.get("knmi_code"), o.get("knmi_warn")) if i]
        if not ids:
            return
        self._unsubs.append(async_track_state_change_event(self.hass, ids, self._changed))
        self._schedule(5)  # na (her)start: alleen melden als het anders is dan de vorige keer

    @callback
    def async_stop(self) -> None:
        for u in self._unsubs:
            u()
        self._unsubs.clear()
        if self._pending:
            self._pending()
            self._pending = None

    @callback
    def _changed(self, _event: Event) -> None:
        self._schedule(DEBOUNCE)

    @callback
    def _schedule(self, delay: float) -> None:
        if self._pending:
            self._pending()
        self._pending = async_call_later(self.hass, delay, self._evaluate)

    def current(self) -> tuple[int, dict[str, str]] | None:
        o = self.opts
        code = self.hass.states.get(o.get("knmi_code") or "")
        warn = self.hass.states.get(o.get("knmi_warn") or "")
        if code is None and warn is None:
            return None
        bad = ("unavailable", "unknown")
        if (code is None or code.state in bad) and (warn is None or warn.state in bad):
            return None  # sensor even weg: niets concluderen
        level = warn_level(code.state if code else "", bool(warn and warn.state == "on"))
        text_state = self.hass.states.get(o.get("knmi_text") or "")
        fallback = text_state.state if text_state and text_state.state not in bad else ""
        return level, warn_details(dict(warn.attributes) if warn else {}, fallback)

    async def _evaluate(self, _now: datetime | None = None) -> None:
        self._pending = None
        cur = self.current()
        if cur is None:
            return
        level, details = cur
        prev_level, prev_title = int(self._state.get("level", 0)), str(self._state.get("title", ""))
        if level == prev_level and (level == 0 or details["title"] == prev_title):
            return
        title, message = build_message(level, prev_level, details, prev_title)
        self._state = {"level": level, "title": details["title"] if level else ""}
        await self._store.async_save(self._state)
        await self.async_send(title, message, level)

    async def async_test(self, code: str = "oranje") -> int:
        """Stuur een testmelding (ook als de meldingen uit staan). Geeft het aantal ontvangers terug."""
        level = NAMES.index(code) if code in NAMES else 2
        cur = self.current()
        details = cur[1] if cur and cur[0] else {"title": "Zware windstoten", "text": "Windstoten van 90–100 km/u. Zet tuinmeubels en kliko's vast.", "until": "Geldig vandaag 14:00 – 21:00."}
        if level == 0:
            title, message = build_message(0, 2, details, details["title"])
        else:
            title, message = build_message(level, 0, details, "")
        return await self.async_send("🧪 TEST · " + title, message + "\n(Dit is een testmelding van Thuis TV.)", level)

    async def async_send(self, title: str, message: str, level: int) -> int:
        data: dict[str, Any] = {
            "url": f"/{CONTROL_URL_PATH}/{CONTROL_VIEW_PATH}",
            "clickAction": f"/{CONTROL_URL_PATH}/{CONTROL_VIEW_PATH}",
            "group": "knmi",
            "tag": "knmi",
            # Thuis TV-plaatje met de kleur van de code (rechts in de melding, groot bij openklappen)
            "image": f"/thuis_tv/knmi-{NAMES[max(0, min(3, level))]}.png",
        }
        if level >= 2:
            data["push"] = {"interruption-level": "time-sensitive"}
            data["ttl"] = 0
            data["priority"] = "high"
        sent = 0
        targets = self.opts.get("knmi_notify_targets") or []
        if not targets:
            _LOGGER.warning("Thuis TV: geen ontvangers ingesteld voor KNMI-meldingen")
        for target in targets:
            svc = str(target).strip()
            if svc.startswith("notify."):
                svc = svc[len("notify."):]
            if not svc or not self.hass.services.has_service("notify", svc):
                _LOGGER.warning("Thuis TV: meldingsdienst notify.%s bestaat niet", svc)
                continue
            try:
                await self.hass.services.async_call("notify", svc, {"title": title, "message": message, "data": data}, blocking=True)
                sent += 1
            except Exception:  # noqa: BLE001
                _LOGGER.exception("Thuis TV: melding naar notify.%s mislukt", svc)
        return sent
