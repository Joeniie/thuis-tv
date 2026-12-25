"""Nieuwskoppen ophalen uit een RSS-feed (standaard NOS Nieuws Algemeen).

De kaart krijgt koppen, tijd en link. Wie op een kop tikt, leest de tekst die
de uitgever zelf in de feed meestuurt: ongewijzigd, met bronvermelding en een
link naar het origineel. Bedoeld voor particulier, niet-commercieel gebruik.
"""

from __future__ import annotations

from datetime import timedelta
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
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
MAX_ARTICLES = 60  # ook koppen die net uit de feed zijn, blijven leesbaar


class _Blocks(HTMLParser):
    """HTML uit de feed → [[soort, tekst]] met soort h, li of p.

    Alleen platte tekst gaat naar de browser, dus nooit opmaak of scripts uit de feed.
    """

    _BLOCK = {"p", "div", "h1", "h2", "h3", "h4", "li", "ul", "ol", "blockquote", "figure", "figcaption", "tr", "table"}
    _SKIP = {"script", "style", "iframe"}

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.out: list[list[str]] = []
        self._buf: list[str] = []
        self._kind = "p"
        self._skip = 0

    def flush(self) -> None:
        text = " ".join("".join(self._buf).split())
        if text:
            self.out.append([self._kind, text])
        self._buf = []
        self._kind = "p"

    def handle_starttag(self, tag: str, attrs: Any) -> None:
        if tag in self._SKIP:
            self._skip += 1
        elif tag in self._BLOCK:
            self.flush()
            self._kind = "h" if tag in ("h1", "h2", "h3", "h4") else "li" if tag == "li" else "p"
        elif tag == "br":
            self._buf.append(" ")

    def handle_endtag(self, tag: str) -> None:
        if tag in self._SKIP:
            self._skip = max(0, self._skip - 1)
        elif tag in self._BLOCK:
            self.flush()

    def handle_data(self, data: str) -> None:
        if not self._skip:
            self._buf.append(data)


def parse_body(html: str) -> list[list[str]]:
    """Artikeltekst als lijst van blokken."""
    parser = _Blocks()
    parser.feed(html or "")
    parser.close()
    parser.flush()
    return parser.out


def _image(item: Any) -> str:
    for el in item.findall("enclosure"):
        url = el.get("url", "")
        if url.startswith("https://") and el.get("type", "image/").startswith("image/"):
            return url
    return ""


def parse_feed(text: str, limit: int = MAX_ITEMS) -> list[dict[str, Any]]:
    """RSS 2.0 of Atom → [{title, t (ms), link, image, body}]."""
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
        html = (
            item.findtext("{http://purl.org/rss/1.0/modules/content/}encoded")
            or item.findtext("description")
            or item.findtext(f"{atom}content")
            or item.findtext(f"{atom}summary")
            or ""
        )
        out.append(
            {
                "title": title,
                "t": int(ts.timestamp() * 1000) if ts else None,
                "link": link.strip(),
                "image": _image(item),
                "body": parse_body(html),
            }
        )
        if len(out) >= limit:
            break
    return out


class NewsFeed:
    """Haalt periodiek koppen op en bewaart de laatste lijst."""

    def __init__(self, hass: HomeAssistant, url: str) -> None:
        self.hass = hass
        self.url = url
        self.items: list[dict[str, Any]] = []
        self.articles: dict[str, dict[str, Any]] = {}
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
            parsed = await self.hass.async_add_executor_job(parse_feed, text)
            self.items = [{k: a[k] for k in ("title", "t", "link")} for a in parsed]
            for art in reversed(parsed):  # nieuwste achteraan, oudste valt eraf
                if art["link"]:
                    self.articles.pop(art["link"], None)
                    self.articles[art["link"]] = art
            for link in list(self.articles)[:-MAX_ARTICLES]:
                del self.articles[link]
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Nieuwsfeed %s niet opgehaald: %s", self.url, err)
