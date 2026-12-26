"""Config- en optiesflow voor Thuis TV."""

from __future__ import annotations

from typing import Any

try:  # HA 2027.1+ gebruikt probatio, oudere versies voluptuous
    import probatio as vol  # type: ignore[import-not-found]
except ImportError:  # pragma: no cover
    import voluptuous as vol  # type: ignore[no-redef]

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import callback
from homeassistant.data_entry_flow import section
from homeassistant.helpers import selector

from .const import DOMAIN, OPTIONS, SCENES, SECTIONS, default_options, flatten


def _selector(kind: str, notify: list[str] | None = None) -> Any:
    if kind == "notify":
        return selector.SelectSelector(
            selector.SelectSelectorConfig(options=notify or [], multiple=True, custom_value=True, mode=selector.SelectSelectorMode.DROPDOWN)
        )
    if kind == "entity":
        return selector.EntitySelector(selector.EntitySelectorConfig())
    if kind == "entities":
        return selector.EntitySelector(selector.EntitySelectorConfig(multiple=True))
    if kind == "media_player":
        return selector.EntitySelector(selector.EntitySelectorConfig(domain="media_player"))
    if kind == "bool":
        return selector.BooleanSelector()
    if kind == "scenes":
        return selector.SelectSelector(
            selector.SelectSelectorConfig(
                options=SCENES,
                multiple=True,
                translation_key="scenes",
                mode=selector.SelectSelectorMode.LIST,
            )
        )
    if kind.startswith("number"):
        _n, lo, hi, step = kind.split(":")
        return selector.NumberSelector(
            selector.NumberSelectorConfig(
                min=float(lo), max=float(hi), step=float(step), mode=selector.NumberSelectorMode.BOX
            )
        )
    if kind == "textarea":
        return selector.TextSelector(selector.TextSelectorConfig(multiline=True))
    return selector.TextSelector()  # text en text_opt


def _required(kind: str) -> bool:
    return kind.startswith("number") or kind in ("bool", "scenes") or kind == "text"


def _build_schema(values: dict[str, Any], notify: list[str] | None = None) -> vol.Schema:
    """Opties-formulier met inklapbare secties, gevuld met de huidige waarden."""
    fields: dict[Any, Any] = {}
    for sec in SECTIONS:
        inner: dict[Any, Any] = {}
        for s, key, kind, _default in OPTIONS:
            if s != sec:
                continue
            current = values.get(key)
            if _required(kind):
                inner[vol.Required(key, default=current)] = _selector(kind, notify)
            else:
                # Optional + suggested_value: het veld kan worden leeggemaakt
                inner[vol.Optional(key, description={"suggested_value": current or None})] = _selector(kind, notify)
        fields[vol.Required(sec)] = section(vol.Schema(inner), {"collapsed": sec != "algemeen"})
    return vol.Schema(fields)


class ThuisTvConfigFlow(ConfigFlow, domain=DOMAIN):
    """Eenmalige installatie."""

    VERSION = 1
    MINOR_VERSION = 2

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()

        if user_input is not None:
            opts = default_options()
            opts["algemeen"]["house_name"] = user_input.get("house_name") or "THUIS"
            if user_input.get("cast_target"):
                opts["casten"]["cast_target"] = user_input["cast_target"]
            return self.async_create_entry(title="Thuis TV", data={}, options=opts)

        schema = vol.Schema(
            {
                vol.Required("house_name", default="THUIS"): selector.TextSelector(),
                vol.Optional("cast_target"): selector.EntitySelector(
                    selector.EntitySelectorConfig(domain="media_player")
                ),
            }
        )
        return self.async_show_form(step_id="user", data_schema=schema)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return ThuisTvOptionsFlow()


class ThuisTvOptionsFlow(OptionsFlow):
    """Alle entities en weergave-instellingen aanpassen."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            # onthoud welke opties er bij het opslaan bestonden (nieuwe opties krijgen later hun standaardwaarde)
            return self.async_create_entry(data={**user_input, "_keys": [k for _s, k, _k, _d in OPTIONS], "_scenes": list(SCENES)})
        values = flatten(dict(self.config_entry.options))
        notify = sorted(f"notify.{s}" for s in self.hass.services.async_services().get("notify", {}) if s not in ("send_message", "persistent_notification"))
        for t in [*(values.get("knmi_notify_targets") or []), *(values.get("attention_notify_targets") or [])]:
            if t not in notify:
                notify.append(t)
        return self.async_show_form(step_id="init", data_schema=_build_schema(values, notify))
