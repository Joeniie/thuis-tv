"""Nieuwskoppen ophalen uit een RSS-feed (standaard NOS Nieuws Algemeen).

Alleen koppen, tijd en link: de NOS-voorwaarden staan het overnemen van de
kop met bronvermelding toe voor particulier, niet-commercieel gebruik.
"""

from __future__ import annotations

from datetime import timedelta
from email.utils import parsedate_to_datetime
import logging
from typing import Any

try:
    from defusedxml import ElementTree as ET  # type: ignore[import-untyped]
except ImportError:  # pragma: no cover
    from xml.etree import ElementTree as ET  # noqa: S405

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.event import async_track_time_interval

_LOGGER = logging.getLogger(__name__)

REFRESH = timedelta(minutes=10)
MAX_ITEMS = 15


def parse_feed(text: str, limit: int = MAX_ITEMS) -> list[dict[str, Any]]:
    """RSS 2.0 of Atom → [{title, t (ms), link}]."""
    root = ET.fromstring(text)
    out: list[dict[str, Any]] = []
    atom = "{http://www.w3.org/2005/Atom}"
    items = root.findall("./channel/item") or root.findall(f"{atom}entry")
    for item in items:
        title = (item.findtext("title") or item.findtext(f"{atom}title") or "").strip()
        if not title:
            continue
        raw = item.findtext("pubDate") or item.findtext(f"{atom}updated") or item.findtext(f"{atom}published")
        ts = None
        if raw:
            try:
                ts = parsedate_to_datetime(raw)
            except (TypeError, ValueError):
                try:
                    from datetime import datetime

                    ts = datetime.fromisoformat(raw.replace("Z", "+00:00"))
                except ValueError:
                    ts = None
        link = item.findtext("link") or ""
        if not link:
            el = item.find(f"{atom}link")
            link = el.get("href", "") if el is not None else ""
        out.append({"title": title, "t": int(ts.timestamp() * 1000) if ts else None, "link": link})
        if len(out) >= limit:
            break
    return out


class NewsFeed:
    """Haalt periodiek koppen op en bewaart de laatste lijst."""

    def __init__(self, hass: HomeAssistant, url: str) -> None:
        self.hass = hass
        self.url = url
        self.items: list[dict[str, Any]] = []
        self._unsub = None

    async def async_start(self) -> None:
        if not self.url:
            return
        await self.async_refresh()
        self._unsub = async_track_time_interval(self.hass, self.async_refresh, REFRESH)

    @callback
    def async_stop(self) -> None:
        if self._unsub:
            self._unsub()
            self._unsub = None

    async def async_refresh(self, _now: Any = None) -> None:
        try:
            session = async_get_clientsession(self.hass)
            async with session.get(self.url, timeout=15, headers={"User-Agent": "HomeAssistant-ThuisTV"}) as resp:
                resp.raise_for_status()
                text = await resp.text()
            self.items = await self.hass.async_add_executor_job(parse_feed, text)
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Nieuwsfeed %s niet opgehaald: %s", self.url, err)
