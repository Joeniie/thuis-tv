from unittest.mock import patch
import pytest
from homeassistant.core import HomeAssistant
from homeassistant.setup import async_setup_component
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_mock_service

from custom_components.thuis_tv.const import DOMAIN, default_options, flatten, DASHBOARD_URL_PATH


async def _setup(hass, options=None):
    assert await async_setup_component(hass, "http", {})
    assert await async_setup_component(hass, "lovelace", {})
    entry = MockConfigEntry(domain=DOMAIN, options=options or default_options(), unique_id=DOMAIN)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def test_config_flow(hass: HomeAssistant):
    with patch("custom_components.thuis_tv.async_setup_entry", return_value=True):
        r = await hass.config_entries.flow.async_init(DOMAIN, context={"source": "user"})
        assert r["type"] is FlowResultType.FORM
        r = await hass.config_entries.flow.async_configure(r["flow_id"], {"house_name": "THUIS", "cast_target": "media_player.hub_huiskamer"})
        assert r["type"] is FlowResultType.CREATE_ENTRY
        assert r["options"]["casten"]["cast_target"] == "media_player.hub_huiskamer"


async def test_setup_dashboard_resource_ws(hass: HomeAssistant, hass_ws_client):
    entry = await _setup(hass)
    ll = hass.data["lovelace"]
    dashboards = ll.dashboards if hasattr(ll, "dashboards") else ll["dashboards"]
    assert DASHBOARD_URL_PATH in dashboards
    cfg = await dashboards[DASHBOARD_URL_PATH].async_load(False)
    assert cfg["views"][0]["cards"][0]["type"] == "custom:thuis-tv-card"
    res = ll.resources if hasattr(ll, "resources") else ll["resources"]
    assert any(i["url"].startswith("/thuis_tv/thuis-tv.js") for i in res.async_items())

    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "thuis_tv/config"})
    msg = await client.receive_json()
    assert msg["success"], msg
    assert msg["result"]["options"]["lock"] == "lock.voordeur"

    await client.send_json({"id": 2, "type": "lovelace/config", "url_path": DASHBOARD_URL_PATH})
    msg = await client.receive_json()
    assert msg["success"], msg

    # unload + reload verwijdert/herregistreert zonder fouten
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert DASHBOARD_URL_PATH in dashboards
    assert len([i for i in res.async_items() if i["url"].startswith("/thuis_tv/")]) == 1


async def test_options_flow_and_clear_field(hass: HomeAssistant):
    entry = await _setup(hass)
    r = await hass.config_entries.options.async_init(entry.entry_id)
    assert r["type"] is FlowResultType.FORM
    user = {sec: {k: v for k, v in vals.items() if v not in ("", [], None)} for sec, vals in default_options().items()}
    user["beveiliging"].pop("lock")  # veld leeggemaakt
    r = await hass.config_entries.options.async_configure(r["flow_id"], user)
    assert r["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    assert flatten(dict(entry.options))["lock"] == ""


async def test_cast_and_keepalive(hass: HomeAssistant):
    calls = async_mock_service(hass, "cast", "show_lovelace_view")
    off = async_mock_service(hass, "media_player", "turn_off")
    opts = default_options(); opts["casten"]["cast_target"] = "media_player.hub"
    entry = await _setup(hass, opts)
    hass.states.async_set("media_player.hub", "off", {})
    await hass.services.async_call(DOMAIN, "cast", {}, blocking=True)
    await hass.async_block_till_done()
    assert calls and calls[-1].data["dashboard_path"] == DASHBOARD_URL_PATH and calls[-1].data["view_path"] == "tv"
    keeper = entry.runtime_data
    # speelt muziek -> niet overnemen
    n = len(calls)
    hass.states.async_set("media_player.hub", "playing", {"app_id": "CC32E753"})
    keeper._last_cast = 0
    await keeper._async_check(); await hass.async_block_till_done()
    assert len(calls) == n
    # terug naar fotolijst -> opnieuw casten
    hass.states.async_set("media_player.hub", "idle", {"app_id": "E8C28D3C"})
    await keeper._async_check(); await hass.async_block_till_done()
    assert len(calls) == n + 1
    # stop -> uit en geen keep-alive meer
    await hass.services.async_call(DOMAIN, "stop", {}, blocking=True); await hass.async_block_till_done()
    assert off
    keeper._last_cast = 0
    await keeper._async_check(); await hass.async_block_till_done()
    assert len(calls) == n + 1


async def test_options_schema_serializes(hass: HomeAssistant):
    import voluptuous_serialize
    from homeassistant.helpers import config_validation as cv
    from custom_components.thuis_tv.config_flow import _build_schema
    out = voluptuous_serialize.convert(_build_schema(flatten(default_options())), custom_serializer=cv.custom_serializer)
    names = [f["name"] for f in out]
    assert names[0] == "algemeen" and len(names) == 8
