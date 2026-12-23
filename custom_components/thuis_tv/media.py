"""Radio en recent afgespeeld, via Music Assistant."""

from __future__ import annotations

import asyncio
from collections import OrderedDict
import hashlib
import logging
import re
import secrets
import time
from typing import Any
import unicodedata

from aiohttp import ClientTimeout, web

from homeassistant.components.http import HomeAssistantView
from homeassistant.config_entries import ConfigEntry, ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .const import DOMAIN, flatten

_LOGGER = logging.getLogger(__name__)

IMAGE_URL = "/api/thuis_tv/media_image"
RADIO_BROWSER = "https://de1.api.radio-browser.info/json/stations/search"
NOISE = {"radio", "fm", "am", "live", "nl", "the"}
MAX_STATIONS = 6
MAX_RECENT = 8
MAX_IMAGE = 3_000_000
FOUND_TTL, MISSING_TTL, RECENT_TTL = 24 * 3600, 300, 20
SAFE_IMAGES = {"image/png", "image/jpeg", "image/jpg", "image/webp", "image/gif", "image/x-icon", "image/vnd.microsoft.icon"}


def parse_stations(text: str | None) -> list[tuple[str, str]]:
    """Eén zender per regel: 'Naam' of 'Naam: link'."""
    out: list[tuple[str, str]] = []
    for line in str(text or "").splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        m = re.match(r"^(.*?)\s*:\s+(\S+://\S+)$", line) or re.match(r"^([^:]+):(\S+://\S+)$", line)
        name, link = (m.group(1).strip(), m.group(2)) if m else (line.rstrip(":").strip(), "")
        if name and name.lower() not in {n.lower() for n, _ in out}:
            out.append((name, link))
    return out[:MAX_STATIONS]


def _tokens(name: str) -> list[str]:
    plain = unicodedata.normalize("NFKD", name.replace("ł", "l").replace("Ł", "L")).encode("ascii", "ignore").decode().lower()
    return [re.sub(r"x{2,}$", "xx", t) for t in re.findall(r"[a-z0-9]+", plain)]


def match_score(wanted: str, found: str) -> int:
    """Hoe goed past een gevonden zender? 0 = niet, 100 = precies."""
    want, have = _tokens(wanted), _tokens(found)
    if not want or not have:
        return 0
    if want == have:
        return 100
    need = [t for t in want if t not in NOISE] or want
    if any(t not in have for t in need):
        return 0
    extra = [t for t in have if t not in want and t not in NOISE and not t.isdigit()]
    return max(1, 95 - 12 * len(extra) - (len(have) != len(want)))


def best_match(wanted: str, items: list[dict[str, Any]]) -> dict[str, Any] | None:
    scored = [(match_score(wanted, i["name"]), -n, i) for n, i in enumerate(items)]
    scored = [s for s in scored if s[0] > 0]
    return max(scored, key=lambda s: s[:2])[2] if scored else None


class MediaHub:
    """Zoekt de zenders op en haalt op wat er laatst gespeeld is."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self._secret = secrets.token_hex(16)
        self._stations: dict[str, tuple[float, dict[str, Any]]] = {}
        self._recent: tuple[float, list[dict[str, Any]]] | None = None
        self._urls: OrderedDict[str, str] = OrderedDict()
        self._images: OrderedDict[str, tuple[bytes, str]] = OrderedDict()
        self._lock = asyncio.Lock()

    def _mass(self) -> Any | None:
        for entry in self.hass.config_entries.async_entries("music_assistant"):
            if entry.state is ConfigEntryState.LOADED:
                return getattr(getattr(entry, "runtime_data", None), "mass", None)
        return None

    # ---------- plaatjes: via HA, zodat het ook over https en buiten huis werkt ----------
    def _image(self, url: str | None) -> str:
        if not url or not url.startswith(("http://", "https://")):
            return ""
        key = hashlib.sha256((self._secret + url).encode()).hexdigest()[:40]
        self._urls[key] = url
        self._urls.move_to_end(key)
        while len(self._urls) > 200:
            self._urls.popitem(last=False)
        return f"{IMAGE_URL}/{key}"

    async def async_image(self, key: str) -> tuple[bytes, str] | None:
        if key in self._images:
            return self._images[key]
        if not (url := self._urls.get(key)):
            return None
        try:
            async with async_get_clientsession(self.hass).get(url, timeout=ClientTimeout(total=10)) as r:
                kind = r.headers.get("Content-Type", "").split(";")[0].strip().lower()
                if r.status != 200 or kind not in SAFE_IMAGES:
                    return None
                body = bytearray()
                async for chunk in r.content.iter_chunked(65536):
                    body += chunk
                    if len(body) > MAX_IMAGE:
                        return None
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Plaatje ophalen mislukt: %s", err)
            return None
        self._images[key] = (bytes(body), kind)
        while len(self._images) > 40:
            self._images.popitem(last=False)
        return self._images[key]

    # ---------- zenders ----------
    async def _search_mass(self, mass: Any, name: str) -> dict[str, Any] | None:
        from music_assistant_models.enums import MediaType

        async def library() -> list[Any]:
            return await mass.music.get_library_radios(search=name, limit=25)

        async def everywhere() -> list[Any]:
            return (await mass.music.search(search_query=name, media_types=[MediaType.RADIO], limit=25)).radio

        for source in (library, everywhere):
            try:
                found = await asyncio.wait_for(source(), 15)
            except Exception as err:  # noqa: BLE001
                _LOGGER.debug("Zoeken naar %s in Music Assistant mislukt: %s", name, err)
                continue
            hit = best_match(name, [{"name": i.name, "uri": i.uri, "image": mass.get_media_item_image_url(i)} for i in found])
            if hit:
                return hit
        return None

    async def _search_browser(self, name: str) -> dict[str, Any] | None:
        """Reserve als Music Assistant de zender niet kent: de openbare lijst van radio-browser.info."""
        params = {"name": name, "order": "clickcount", "reverse": "true", "hidebroken": "true", "limit": "40"}
        try:
            async with async_get_clientsession(self.hass).get(
                RADIO_BROWSER, params=params, headers={"User-Agent": "thuis-tv/HomeAssistant"}, timeout=ClientTimeout(total=10)
            ) as r:
                rows = await r.json(content_type=None) if r.status == 200 else []
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Zoeken naar %s op radio-browser mislukt: %s", name, err)
            return None
        return best_match(name, [
            {"name": str(x.get("name") or "").strip(), "uri": x.get("url_resolved") or x.get("url"), "image": x.get("favicon")}
            for x in rows if str(x.get("url_resolved") or x.get("url") or "").startswith("http")
        ])

    async def _station(self, mass: Any, name: str, link: str) -> dict[str, Any]:
        cached = self._stations.get(name)
        if cached and time.monotonic() - cached[0] < (FOUND_TTL if cached[1]["uri"] else MISSING_TTL):
            return cached[1]
        hit = await self._search_mass(mass, name)
        if not link and not hit:
            hit = await self._search_browser(name)
        hit = hit or {}
        result = {"name": name, "uri": link or hit.get("uri") or "", "found": hit.get("name") or "", "image": self._image(hit.get("image"))}
        self._stations[name] = (time.monotonic(), result)
        return result

    # ---------- recent ----------
    async def _recently(self, mass: Any) -> list[dict[str, Any]]:
        if self._recent and time.monotonic() - self._recent[0] < RECENT_TTL:
            return self._recent[1]
        out: list[dict[str, Any]] = []
        try:
            try:
                call = mass.music.recently_played(limit=30, fully_played_only=False, user_initiated_only=True)
            except TypeError:  # oudere Music Assistant-client
                call = mass.music.recently_played(limit=30)
            for i in await asyncio.wait_for(call, 15):
                if not i.uri or not i.name:
                    continue
                kind = str(getattr(i.media_type, "value", i.media_type))
                artists = ", ".join(a.name for a in (getattr(i, "artists", None) or [])[:2])
                out.append({"name": i.name, "sub": artists, "type": kind, "uri": i.uri, "image": self._image(mass.get_media_item_image_url(i))})
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Recent afgespeeld ophalen mislukt: %s", err)
        self._recent = (time.monotonic(), out)
        return out

    async def async_data(self) -> dict[str, Any]:
        opts = flatten(dict(self.entry.options))
        stations = parse_stations(opts.get("radio_stations"))
        mass = self._mass()
        if mass is None:
            return {"ready": False, "stations": [{"name": n, "uri": "", "found": "", "image": ""} for n, _ in stations], "recent": []}
        async with self._lock:
            radio = list(await asyncio.gather(*(self._station(mass, n, u) for n, u in stations)))
            recent = await self._recently(mass) if opts.get("media_recent", True) else []
        uris = {s["uri"] for s in radio}
        names = [s["name"] for s in radio]
        seen: set[tuple[str, str]] = set()
        rest = []
        for i in recent:   # favoriete zenders staan er al, en alles maar één keer
            key = (i["name"].lower(), i["sub"].lower())
            if i["uri"] in uris or key in seen or (i["type"] == "radio" and any(match_score(n, i["name"]) >= 90 for n in names)):
                continue
            seen.add(key)
            rest.append(i)
        return {"ready": True, "stations": radio, "recent": rest[:MAX_RECENT]}


class MediaImageView(HomeAssistantView):
    """Alleen plaatjes die MediaHub zelf heeft doorgegeven (onraadbare sleutel)."""

    url = IMAGE_URL + "/{key}"
    name = "api:thuis_tv:media_image"
    requires_auth = False

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass

    async def get(self, request: web.Request, key: str) -> web.Response:
        hub = self.hass.data.get(DOMAIN, {}).get("media")
        image = await hub.async_image(key) if hub else None
        if image is None:
            return web.Response(status=404)
        return web.Response(body=image[0], content_type=image[1], headers={"Cache-Control": "private, max-age=86400", "X-Content-Type-Options": "nosniff"})
