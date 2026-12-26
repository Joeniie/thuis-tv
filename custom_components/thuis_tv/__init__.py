"""Thuis TV — een ambient TV-dashboard voor Home Assistant."""

from __future__ import annotations

from datetime import timedelta
import logging
from pathlib import Path
import time
from typing import Any

try:
    import probatio as vol  # type: ignore[import-not-found]
except ImportError:  # pragma: no cover
    import voluptuous as vol  # type: ignore[no-redef]

from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import ATTR_ENTITY_ID, STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import Event, HomeAssistant, ServiceCall, callback
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.event import async_track_state_change_event, async_track_time_interval
from homeassistant.helpers.typing import ConfigType

from .const import (
    CARD_URL,
    CAST_APP_BACKDROP,
    CAST_APP_HA,
    DASHBOARD_URL_PATH,
    DOMAIN,
    URL_BASE,
    VERSION,
    VIEW_PATH,
    flatten,
)
from .news import NewsFeed
from .dashboard import async_ensure_resource, async_register_dashboards, async_remove_dashboards

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

PLATFORMS = ["button", "camera"]
SERVICE_CAST = "cast"
SERVICE_STOP = "stop"
SERVICE_GOODNIGHT = "goodnight"
SERVICE_SCHEMA = vol.Schema({vol.Optional(ATTR_ENTITY_ID): cv.entity_id})


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Statische bestanden, websocket-API en acties registreren."""
    from homeassistant.components.http import StaticPathConfig

    await hass.http.async_register_static_paths(
        [StaticPathConfig(URL_BASE, str(Path(__file__).parent / "frontend"), False)]
    )
    websocket_api.async_register_command(hass, ws_get_config)
    websocket_api.async_register_command(hass, ws_get_news)
    websocket_api.async_register_command(hass, ws_get_article)
    websocket_api.async_register_command(hass, ws_get_media)
    websocket_api.async_register_command(hass, ws_goodnight)
    websocket_api.async_register_command(hass, ws_reminders)
    websocket_api.async_register_command(hass, ws_pellets)
    websocket_api.async_register_command(hass, ws_airco)
    from .media import MediaImageView

    hass.http.register_view(MediaImageView(hass))

    async def _cast(call: ServiceCall) -> None:
        keeper = _keeper(hass)
        if keeper is None:
            _LOGGER.warning("Thuis TV is nog niet ingesteld")
            return
        await keeper.async_cast(call.data.get(ATTR_ENTITY_ID), manual=True)

    async def _stop(call: ServiceCall) -> None:
        keeper = _keeper(hass)
        if keeper is not None:
            await keeper.async_stop(call.data.get(ATTR_ENTITY_ID))

    hass.services.async_register(DOMAIN, SERVICE_CAST, _cast, schema=SERVICE_SCHEMA)
    hass.services.async_register(DOMAIN, SERVICE_STOP, _stop, schema=SERVICE_SCHEMA)

    async def _goodnight(call: ServiceCall) -> None:
        runner = hass.data.get(DOMAIN, {}).get("goodnight")
        if runner:
            await runner.async_start()

    hass.services.async_register(DOMAIN, SERVICE_GOODNIGHT, _goodnight, schema=vol.Schema({}))

    async def _knmi_test(call: ServiceCall) -> None:
        knmi = hass.data.get(DOMAIN, {}).get("knmi")
        if knmi:
            await knmi.async_test(call.data.get("code", "oranje"))

    hass.services.async_register(
        DOMAIN, "knmi_test", _knmi_test, schema=vol.Schema({vol.Optional("code", default="oranje"): vol.In(["groen", "geel", "oranje", "rood"])})
    )
    return True


def _keeper(hass: HomeAssistant) -> CastKeeper | None:
    entries = hass.config_entries.async_loaded_entries(DOMAIN) if hasattr(
        hass.config_entries, "async_loaded_entries"
    ) else hass.config_entries.async_entries(DOMAIN)
    for entry in entries:
        keeper = getattr(entry, "runtime_data", None)
        if isinstance(keeper, CastKeeper):
            return keeper
    return None


async def async_migrate_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """1.2: 'Slaap mode' uit de snelle acties, want de knop Welterusten vervangt hem."""
    if entry.version == 1 and entry.minor_version < 2:
        opts = {k: dict(v) if isinstance(v, dict) else v for k, v in entry.options.items()}
        quick = opts.get("bediening", {}).get("quick_actions")
        if quick:
            opts["bediening"]["quick_actions"] = [i for i in quick if i != "input_boolean.slaap_mode"]
        hass.config_entries.async_update_entry(entry, options=opts, minor_version=2)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Dashboard, kaart-resource en cast-bewaking starten."""
    await async_ensure_resource(hass, f"{CARD_URL}?v={VERSION}")
    opts0 = flatten(dict(entry.options))
    house = opts0.get("house_name") or "Thuis"
    async_register_dashboards(hass, str(house).title(), bool(opts0.get("hide_header", True)))

    opts = flatten(dict(entry.options))
    feed = NewsFeed(hass, str(opts.get("news_feed") or "") if opts.get("news_count") else "")
    hass.data.setdefault(DOMAIN, {})["news"] = feed
    hass.async_create_task(feed.async_start())
    entry.async_on_unload(feed.async_stop)

    keeper = CastKeeper(hass, entry)
    entry.runtime_data = keeper
    keeper.async_start()
    entry.async_on_unload(keeper.async_shutdown)
    from .media import MediaHub

    hass.data[DOMAIN]["media"] = MediaHub(hass, entry)
    from .knmi import KnmiNotifier

    knmi = KnmiNotifier(hass, entry)
    hass.data[DOMAIN]["knmi"] = knmi
    await knmi.async_start()
    entry.async_on_unload(knmi.async_stop)
    from .attention import AttentionNotifier

    attention = AttentionNotifier(hass, entry)
    hass.data[DOMAIN]["attention"] = attention
    await attention.async_start()
    entry.async_on_unload(attention.async_stop)
    from .goodnight import Goodnight

    goodnight = Goodnight(hass, entry)
    hass.data[DOMAIN]["goodnight"] = goodnight
    entry.async_on_unload(goodnight.async_stop)
    from .reminders import Reminders

    reminders = Reminders(hass, entry)
    hass.data[DOMAIN]["reminders"] = reminders
    await reminders.async_start()
    entry.async_on_unload(reminders.async_stop)
    from .pellets import PelletLog

    pellets = PelletLog(hass, opts0.get("pellet_today"))
    hass.data[DOMAIN]["pellets"] = pellets
    await pellets.async_start()
    entry.async_on_unload(pellets.async_stop)
    from .aircolog import AircoLog

    airco = AircoLog(hass, opts0.get("airco_today"), opts0.get("price_now"), opts0.get("airco"))
    hass.data[DOMAIN]["airco"] = airco
    await airco.async_start()
    entry.async_on_unload(airco.async_stop)
    entry.async_on_unload(entry.add_update_listener(_async_reload))
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def _async_reload(hass: HomeAssistant, entry: ConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    async_remove_dashboards(hass)
    return ok


@websocket_api.websocket_command({vol.Required("type"): "thuis_tv/config"})
@callback
def ws_get_config(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Geef de huidige instellingen aan de kaart."""
    entries = hass.config_entries.async_entries(DOMAIN)
    if not entries:
        connection.send_error(msg["id"], "not_configured", "Thuis TV is niet ingesteld")
        return
    opts = flatten(dict(entries[0].options))
    opts.pop("rtsp_cameras", None)  # bevat wachtwoorden: niet naar de browser
    from homeassistant.helpers import entity_registry as er

    reg = er.async_get(hass)
    opts["rtsp_camera_ids"] = [
        e.entity_id for e in er.async_entries_for_config_entry(reg, entries[0].entry_id) if e.domain == "camera"
    ]
    connection.send_result(msg["id"], {"version": VERSION, "options": opts})


@websocket_api.websocket_command({vol.Required("type"): "thuis_tv/news"})
@callback
def ws_get_news(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Laatste nieuwskoppen voor de kaart."""
    feed = hass.data.get(DOMAIN, {}).get("news")
    connection.send_result(msg["id"], {"items": feed.items if feed else []})


@websocket_api.websocket_command({vol.Required("type"): "thuis_tv/article", vol.Required("link"): str})
@callback
def ws_get_article(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Tekst van één nieuwsartikel, zoals meegestuurd in de feed."""
    feed = hass.data.get(DOMAIN, {}).get("news")
    connection.send_result(msg["id"], {"article": feed.articles.get(msg["link"]) if feed else None})


@websocket_api.websocket_command({vol.Required("type"): "thuis_tv/media"})
@websocket_api.async_response
async def ws_get_media(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Favoriete zenders en recent afgespeeld uit Music Assistant."""
    hub = hass.data.get(DOMAIN, {}).get("media")
    connection.send_result(msg["id"], await hub.async_data() if hub else {"ready": False, "stations": [], "recent": []})


@websocket_api.websocket_command(
    {vol.Required("type"): "thuis_tv/goodnight", vol.Optional("action", default="status"): vol.In(["status", "start", "arm", "undo"])}
)
@websocket_api.async_response
async def ws_goodnight(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Welterusten: starten, alarm toch aan, lampen terug, of alleen de stand opvragen."""
    runner = hass.data.get(DOMAIN, {}).get("goodnight")
    if runner is None:
        connection.send_error(msg["id"], "not_ready", "Thuis TV is nog niet gestart")
        return
    if msg["action"] == "start":
        await runner.async_start()
    elif msg["action"] == "arm":
        runner.async_arm()
    elif msg["action"] == "undo":
        await runner.async_undo()
    connection.send_result(msg["id"], runner.status())


@websocket_api.websocket_command(
    {
        vol.Required("type"): "thuis_tv/reminders",
        vol.Optional("action", default="list"): vol.In(["list", "set", "cancel"]),
        vol.Optional("name", default=""): vol.All(str, vol.Length(max=40)),
        vol.Optional("at", default=0): vol.Coerce(float),
        vol.Optional("delay", default=False): bool,
    }
)
@websocket_api.async_response
async def ws_reminders(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Herinneringen voor apparaten: opvragen, zetten (at in ms) of weghalen."""
    rem = hass.data.get(DOMAIN, {}).get("reminders")
    if rem is None:
        connection.send_error(msg["id"], "not_ready", "Thuis TV is nog niet gestart")
        return
    name = msg["name"].strip()
    if msg["action"] == "set" and not (name and await rem.async_set(name, msg["at"] / 1000, msg["delay"])):
        connection.send_error(msg["id"], "invalid", "Dit tijdstip kan niet")
        return
    if msg["action"] == "cancel":
        await rem.async_cancel(name)
    connection.send_result(msg["id"], {"items": rem.items()})


@websocket_api.websocket_command({vol.Required("type"): "thuis_tv/pellets"})
@callback
def ws_pellets(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Gestookte zakken pellets per dag."""
    log = hass.data.get(DOMAIN, {}).get("pellets")
    connection.send_result(msg["id"], {"days": log.days if log else {}})


@websocket_api.websocket_command({vol.Required("type"): "thuis_tv/airco"})
@callback
def ws_airco(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Verbruik en kosten van de airco per dag: [kWh, euro]."""
    log = hass.data.get(DOMAIN, {}).get("airco")
    connection.send_result(msg["id"], {"days": log.days if log else {}})


class CastKeeper:
    """Houdt het dashboard op de cast-speler zichtbaar.

    Cast opnieuw als de speler terugvalt naar uit/stand-by/fotolijst, maar
    laat hem met rust als er iets anders speelt (muziek, YouTube).
    """

    COOLDOWN = 90  # seconden tussen twee cast-pogingen

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self._unsubs: list = []
        self._last_cast = -1e9
        self._suspended = False
        self._active_target: str | None = None

    @property
    def opts(self) -> dict[str, Any]:
        return flatten(dict(self.entry.options))

    @property
    def target(self) -> str | None:
        return self._active_target or self.opts.get("cast_target") or None

    @callback
    def async_start(self) -> None:
        self._unsubs.append(async_track_time_interval(self.hass, self._async_check, timedelta(seconds=60)))
        active = self.opts.get("active_entity")
        if active:
            self._unsubs.append(async_track_state_change_event(self.hass, [active], self._async_active_changed))

    @callback
    def async_shutdown(self) -> None:
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()

    def _active(self) -> bool:
        active = self.opts.get("active_entity")
        if not active:
            return True
        state = self.hass.states.get(active)
        return state is not None and state.state in ("on", "home", "open", "true")

    async def _async_active_changed(self, event: Event) -> None:
        new = event.data.get("new_state")
        if new is None:
            return
        if new.state in ("on", "home", "open", "true"):
            self._suspended = False
            await self._async_check()
        elif self.opts.get("keep_alive") and self.target and self._is_showing(self.target):
            await self.hass.services.async_call(
                "media_player", "turn_off", {ATTR_ENTITY_ID: self.target}, blocking=False
            )

    def _is_showing(self, target: str) -> bool:
        state = self.hass.states.get(target)
        return state is not None and state.attributes.get("app_id") == CAST_APP_HA

    async def _async_check(self, _now: Any = None) -> None:
        target = self.target
        if not target or self._suspended or not self.opts.get("keep_alive") or not self._active():
            return
        state = self.hass.states.get(target)
        if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
            return
        app_id = state.attributes.get("app_id")
        if app_id == CAST_APP_HA:
            return
        if state.state in ("off", "idle", "standby") or app_id in (None, CAST_APP_BACKDROP):
            await self.async_cast(target)

    async def async_cast(self, target: str | None = None, manual: bool = False) -> None:
        target = target or self.target
        if not target:
            _LOGGER.warning("Geen cast-apparaat: kies er een in de opties of geef entity_id mee")
            return
        if manual:
            self._suspended = False
            self._active_target = target
        elif time.monotonic() - self._last_cast < self.COOLDOWN:
            return
        self._last_cast = time.monotonic()
        _LOGGER.debug("Dashboard casten naar %s", target)
        await self.hass.services.async_call(
            "cast",
            "show_lovelace_view",
            {ATTR_ENTITY_ID: target, "dashboard_path": DASHBOARD_URL_PATH, "view_path": VIEW_PATH},
            blocking=False,
        )

    async def async_stop(self, target: str | None = None) -> None:
        target = target or self.target
        self._suspended = True
        if target:
            await self.hass.services.async_call(
                "media_player", "turn_off", {ATTR_ENTITY_ID: target}, blocking=False
            )
