"""Camera's op basis van een RTSP-link (Instellingen → Bediening → RTSP-camera's)."""

from __future__ import annotations

import asyncio
import re
import time

from homeassistant.components.camera import Camera, CameraEntityFeature
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.util import slugify

from .const import flatten

LINE = re.compile(r"^\s*(?:(?P<name>.+?)\s*:\s+)?(?P<url>(?:rtsps?|rtmp|https?)://\S+)\s*$", re.I)
SNAPSHOT_TTL = 2.0


def parse_rtsp(text: str) -> list[tuple[str, str]]:
    """'Naam: rtsp://…' per regel → [(naam, url)]; een losse link krijgt een standaardnaam."""
    out: list[tuple[str, str]] = []
    for raw in str(text or "").splitlines():
        if not raw.strip() or raw.strip().startswith("#"):
            continue
        m = LINE.match(raw)
        if not m:
            continue
        name = (m.group("name") or "").strip() or f"Camera {len(out) + 1}"
        out.append((name, m.group("url")))
    return out


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    cams = parse_rtsp(flatten(dict(entry.options)).get("rtsp_cameras") or "")
    seen: set[str] = set()
    entities = []
    for name, url in cams:
        key = slugify(name) or "camera"
        while key in seen:
            key += "_2"
        seen.add(key)
        entities.append(RtspCamera(entry.entry_id, key, name, url))
    async_add_entities(entities)


class RtspCamera(Camera):
    """Een camera die rechtstreeks een RTSP-stream gebruikt."""

    _attr_supported_features = CameraEntityFeature.STREAM
    _attr_should_poll = False

    def __init__(self, entry_id: str, key: str, name: str, url: str) -> None:
        super().__init__()
        self._url = url
        self._attr_name = name
        self._attr_unique_id = f"{entry_id}_rtsp_{key}"
        self._attr_brand = "RTSP"
        self._image: bytes | None = None
        self._image_at = 0.0
        self._lock = asyncio.Lock()

    async def stream_source(self) -> str | None:
        return self._url

    def _ffmpeg_input(self) -> str:
        if self._url.lower().startswith("rtsp"):
            return f"-rtsp_transport tcp -i {self._url}"
        return self._url

    async def async_camera_image(self, width: int | None = None, height: int | None = None) -> bytes | None:
        async with self._lock:
            if self._image is not None and time.monotonic() - self._image_at < SNAPSHOT_TTL:
                return self._image
            from homeassistant.components.ffmpeg import async_get_image

            image = await async_get_image(self.hass, self._ffmpeg_input(), width=width, height=height)
            if image:
                self._image, self._image_at = image, time.monotonic()
            return image or self._image

    async def handle_async_mjpeg_stream(self, request):
        """Live beeld als MJPEG via ffmpeg (werkt in elke browser, ook op iPhone)."""
        from haffmpeg.camera import CameraMjpeg
        from homeassistant.components.ffmpeg import get_ffmpeg_manager
        from homeassistant.helpers.aiohttp_client import async_aiohttp_proxy_stream

        manager = get_ffmpeg_manager(self.hass)
        stream = CameraMjpeg(manager.binary)
        await stream.open_camera(self._ffmpeg_input(), extra_cmd="-q:v 5 -r 10 -vf scale='min(1280,iw)':-2")
        try:
            reader = await stream.get_reader()
            return await async_aiohttp_proxy_stream(self.hass, request, reader, manager.ffmpeg_stream_content_type)
        finally:
            await stream.close()
