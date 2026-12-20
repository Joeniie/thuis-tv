"""Een ingebouwd (alleen-lezen) dashboard en de kaart-resource registreren."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.components import frontend
from homeassistant.core import HomeAssistant, callback

from .const import CARD_URL, CONTROL_URL_PATH, CONTROL_VIEW_PATH, DASHBOARD_URL_PATH, VIEW_PATH

_LOGGER = logging.getLogger(__name__)

def _panel_config(title: str, path: str, card: str, hide_header: bool) -> dict[str, Any]:
    config: dict[str, Any] = {"title": title, "views": [{"title": title, "path": path, "type": "panel", "cards": [{"type": card}]}]}
    if hide_header:
        # Gebruikt door de HACS-plugin Kiosk Mode; zonder die plugin heeft dit geen effect.
        # Tijdelijk tonen: voeg ?disable_km toe aan de URL.
        config["kiosk_mode"] = {"hide_header": True}
    return config


def _dashboards(hide_header: bool) -> dict[str, tuple[str, str, dict[str, Any]]]:
    # url_path: (titel-achtervoegsel, icoon, config)
    return {
        DASHBOARD_URL_PATH: ("TV", "mdi:television-ambient-light", _panel_config("Thuis TV", VIEW_PATH, "custom:thuis-tv-card", hide_header)),
        CONTROL_URL_PATH: ("Bediening", "mdi:gesture-tap-button", _panel_config("Thuis Bediening", CONTROL_VIEW_PATH, "custom:thuis-bediening-card", hide_header)),
    }


DASHBOARDS = _dashboards(False)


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

        thuis_config: dict[str, Any] = {}

        async def async_get_info(self) -> dict[str, Any]:
            return {"mode": "yaml", "views": len(self.thuis_config["views"])}

        async def async_load(self, force: bool) -> dict[str, Any]:
            return self.thuis_config

        async def async_json(self, force: bool) -> Any:
            return json_fragment(json_bytes(self.thuis_config))

    return ThuisTvDashboard


@callback
def async_register_dashboards(hass: HomeAssistant, house: str, hide_header: bool = True) -> None:
    """Zet 'thuis-tv' en 'thuis-bediening' in de zijbalk (castbaar met cast.show_lovelace_view)."""
    dashboards = _get(_lovelace_data(hass), "dashboards")
    cls = _make_dashboard_class()
    if dashboards is None or cls is None:
        _LOGGER.warning("Lovelace niet gevonden; dashboards niet aangemaakt")
        return
    for url_path, (suffix, icon, config) in _dashboards(hide_header).items():
        title = f"{house} {suffix}"
        existing = dashboards.get(url_path)
        if existing is not None and existing.__class__.__name__ != "ThuisTvDashboard":
            _LOGGER.warning("Er bestaat al een dashboard op /%s; verwijder of hernoem dat", url_path)
            continue
        dash = cls(hass, url_path, {"mode": "yaml", "title": title, "icon": icon, "show_in_sidebar": True, "require_admin": False})
        dash.thuis_config = config
        dashboards[url_path] = dash
        frontend.async_register_built_in_panel(
            hass,
            "lovelace",
            sidebar_title=title,
            sidebar_icon=icon,
            frontend_url_path=url_path,
            config={"mode": "yaml"},
            require_admin=False,
            update=existing is not None,
        )


@callback
def async_remove_dashboards(hass: HomeAssistant) -> None:
    dashboards = _get(_lovelace_data(hass), "dashboards")
    if dashboards is None:
        return
    for url_path in DASHBOARDS:
        existing = dashboards.get(url_path)
        if existing is not None and existing.__class__.__name__ == "ThuisTvDashboard":
            dashboards.pop(url_path)
            frontend.async_remove_panel(hass, url_path)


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
