"""Een ingebouwd (alleen-lezen) dashboard en de kaart-resource registreren."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.components import frontend
from homeassistant.core import HomeAssistant, callback

from .const import CARD_URL, DASHBOARD_URL_PATH, VIEW_PATH

_LOGGER = logging.getLogger(__name__)

DASHBOARD_CONFIG: dict[str, Any] = {
    "title": "Thuis TV",
    "views": [
        {
            "title": "TV",
            "path": VIEW_PATH,
            "type": "panel",
            "cards": [{"type": "custom:thuis-tv-card"}],
        }
    ],
}


def _lovelace_data(hass: HomeAssistant) -> Any:
    return hass.data.get("lovelace")


def _get(obj: Any, name: str) -> Any:
    """Werkt met zowel de oude dict- als de nieuwe dataclass-vorm."""
    if obj is None:
        return None
    if isinstance(obj, dict):
        return obj.get(name)
    return getattr(obj, name, None)


def _make_dashboard_class() -> type | None:
    try:
        from homeassistant.components.lovelace.dashboard import LovelaceConfig
        from homeassistant.helpers.json import json_bytes, json_fragment
    except ImportError:  # pragma: no cover
        _LOGGER.exception("Kan Lovelace niet laden")
        return None

    class ThuisTvDashboard(LovelaceConfig):
        """Dashboard dat uit code komt, niet uit een bestand of opslag."""

        @property
        def mode(self) -> str:
            return "yaml"

        async def async_get_info(self) -> dict[str, Any]:
            return {"mode": "yaml", "views": len(DASHBOARD_CONFIG["views"])}

        async def async_load(self, force: bool) -> dict[str, Any]:
            return DASHBOARD_CONFIG

        async def async_json(self, force: bool) -> Any:
            return json_fragment(json_bytes(DASHBOARD_CONFIG))

    return ThuisTvDashboard


@callback
def async_register_dashboard(hass: HomeAssistant, title: str) -> None:
    """Zet het dashboard 'thuis-tv' in de zijbalk (castbaar met cast.show_lovelace_view)."""
    dashboards = _get(_lovelace_data(hass), "dashboards")
    cls = _make_dashboard_class()
    if dashboards is None or cls is None:
        _LOGGER.warning("Lovelace niet gevonden; dashboard '%s' niet aangemaakt", DASHBOARD_URL_PATH)
        return
    existing = dashboards.get(DASHBOARD_URL_PATH)
    if existing is not None and existing.__class__.__name__ != "ThuisTvDashboard":
        _LOGGER.warning(
            "Er bestaat al een dashboard op /%s; verwijder of hernoem dat om Thuis TV te gebruiken",
            DASHBOARD_URL_PATH,
        )
        return
    dashboards[DASHBOARD_URL_PATH] = cls(
        hass,
        DASHBOARD_URL_PATH,
        {"mode": "yaml", "title": title, "icon": "mdi:television-ambient-light", "show_in_sidebar": True, "require_admin": False},
    )
    frontend.async_register_built_in_panel(
        hass,
        "lovelace",
        sidebar_title=title,
        sidebar_icon="mdi:television-ambient-light",
        frontend_url_path=DASHBOARD_URL_PATH,
        config={"mode": "yaml"},
        require_admin=False,
        update=existing is not None,
    )


@callback
def async_remove_dashboard(hass: HomeAssistant) -> None:
    dashboards = _get(_lovelace_data(hass), "dashboards")
    if dashboards is not None:
        existing = dashboards.get(DASHBOARD_URL_PATH)
        if existing is not None and existing.__class__.__name__ == "ThuisTvDashboard":
            dashboards.pop(DASHBOARD_URL_PATH)
            frontend.async_remove_panel(hass, DASHBOARD_URL_PATH)


async def async_ensure_resource(hass: HomeAssistant, url: str) -> None:
    """Kaart als Lovelace-resource toevoegen of bijwerken (nodig voor casten)."""
    frontend.add_extra_js_url(hass, url)  # laadt de kaart in de browser
    resources = _get(_lovelace_data(hass), "resources")
    mode = _get(_lovelace_data(hass), "resource_mode") or _get(_lovelace_data(hass), "mode")
    if resources is None or not hasattr(resources, "async_create_item"):
        _LOGGER.info(
            "Lovelace-resources staan in YAML-modus. Voeg voor casten zelf toe: url %s, type module",
            url,
        )
        return
    try:
        if hasattr(resources, "async_get_info"):
            await resources.async_get_info()  # zorgt dat de collectie geladen is
        for item in resources.async_items():
            if str(item.get("url", "")).split("?")[0] == CARD_URL:
                if item["url"] != url:
                    await resources.async_update_item(item["id"], {"res_type": "module", "url": url})
                return
        await resources.async_create_item({"res_type": "module", "url": url})
    except Exception:  # noqa: BLE001
        _LOGGER.warning("Kon resource %s niet toevoegen (modus %s); voeg hem handmatig toe", url, mode, exc_info=True)
