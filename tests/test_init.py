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
    keeper._last_cast = -1e9
    await keeper._async_check(); await hass.async_block_till_done()
    assert len(calls) == n
    # terug naar fotolijst -> opnieuw casten
    hass.states.async_set("media_player.hub", "idle", {"app_id": "E8C28D3C"})
    await keeper._async_check(); await hass.async_block_till_done()
    assert len(calls) == n + 1
    # stop -> uit en geen keep-alive meer
    await hass.services.async_call(DOMAIN, "stop", {}, blocking=True); await hass.async_block_till_done()
    assert off
    keeper._last_cast = -1e9
    await keeper._async_check(); await hass.async_block_till_done()
    assert len(calls) == n + 1


async def test_options_schema_serializes(hass: HomeAssistant):
    import voluptuous_serialize
    from homeassistant.helpers import config_validation as cv
    from custom_components.thuis_tv.config_flow import _build_schema
    out = voluptuous_serialize.convert(_build_schema(flatten(default_options())), custom_serializer=cv.custom_serializer)
    names = [f["name"] for f in out]
    assert names[0] == "algemeen" and len(names) == 11


def test_parse_rss():
    from custom_components.thuis_tv.news import parse_feed
    xml = """<?xml version="1.0"?><rss version="2.0"><channel><title>NOS</title>
    <item><title>Kop een</title><link>https://nos.nl/a</link><pubDate>Sat, 19 Dec 2026 20:00:00 +0100</pubDate></item>
    <item><title>Kop twee</title><link>https://nos.nl/b</link><pubDate>Sat, 19 Dec 2026 19:30:00 +0100</pubDate></item>
    </channel></rss>"""
    items = parse_feed(xml)
    assert [i["title"] for i in items] == ["Kop een", "Kop twee"]
    assert items[0]["t"] > items[1]["t"]


async def test_news_ws(hass: HomeAssistant, hass_ws_client, aioclient_mock):
    aioclient_mock.get("https://feeds.nos.nl/nosnieuwsalgemeen", text="""<rss version="2.0"><channel><item><title>Testkop</title><pubDate>Sat, 19 Dec 2026 20:00:00 +0100</pubDate></item></channel></rss>""")
    await _setup(hass)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "thuis_tv/news"})
    msg = await client.receive_json()
    assert msg["success"] and msg["result"]["items"][0]["title"] == "Testkop"


async def test_control_dashboard(hass: HomeAssistant, hass_ws_client):
    from custom_components.thuis_tv.const import CONTROL_URL_PATH
    await _setup(hass)
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "lovelace/config", "url_path": CONTROL_URL_PATH})
    msg = await client.receive_json()
    assert msg["success"], msg
    assert msg["result"]["views"][0]["cards"][0]["type"] == "custom:thuis-bediening-card"


async def test_kiosk_header(hass: HomeAssistant, hass_ws_client):
    from custom_components.thuis_tv.const import CONTROL_URL_PATH
    await _setup(hass)
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "lovelace/config", "url_path": CONTROL_URL_PATH})
    msg = await client.receive_json()
    assert msg["result"]["kiosk_mode"] == {"hide_header": True}


def test_flatten_new_option_after_save():
    """Opties opgeslagen vóór hide_header bestond: die moet standaard aan staan."""
    opts = default_options()
    del opts["algemeen"]["hide_header"]
    del opts["beveiliging"]["lock"]
    flat = flatten(opts)
    assert flat["hide_header"] is True
    assert flat["lock"] == ""


def test_flatten_with_keys():
    opts = default_options()
    del opts["bediening"]["light_scenes"]        # nieuw na opslaan
    del opts["bediening"]["cameras"]             # bewust leeggemaakt
    opts["_keys"] = [k for k in [o[1] for o in __import__("custom_components.thuis_tv.const", fromlist=["OPTIONS"]).OPTIONS] if k != "light_scenes"]
    flat = flatten(opts)
    assert flat["light_scenes"].startswith("scene.verlichting_normaal")
    assert flat["cameras"] == []


def test_parse_rtsp():
    from custom_components.thuis_tv.camera import parse_rtsp

    got = parse_rtsp("Ivy: rtsp://u:p@192.168.1.20:554/stream1\n\n# test\nrtsp://10.0.0.5/live\nLiam kamer: rtsps://cam.local/x\nonzin")
    assert got == [
        ("Ivy", "rtsp://u:p@192.168.1.20:554/stream1"),
        ("Camera 2", "rtsp://10.0.0.5/live"),
        ("Liam kamer", "rtsps://cam.local/x"),
    ]


async def test_rtsp_cameras(hass: HomeAssistant, hass_ws_client):
    opts = default_options()
    opts["bediening"]["rtsp_cameras"] = "Ivy: rtsp://u:geheim@192.168.1.20:554/stream1\nLiam: rtsp://192.168.1.21/live"
    await _setup(hass, opts)
    assert hass.states.get("camera.ivy") is not None
    assert hass.states.get("camera.liam") is not None
    from homeassistant.components.camera import async_get_image

    with patch("homeassistant.components.ffmpeg.async_get_image", return_value=b"jpg") as g:
        img = await async_get_image(hass, "camera.ivy")
        assert img.content == b"jpg"
        assert "-rtsp_transport tcp -i rtsp://u:geheim@" in g.call_args.args[1]
        img = await async_get_image(hass, "camera.ivy")   # uit de cache
        assert g.call_count == 1
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "thuis_tv/config"})
    msg = await client.receive_json()
    assert "rtsp_cameras" not in msg["result"]["options"]
    assert "geheim" not in str(msg["result"])
    assert sorted(msg["result"]["options"]["rtsp_camera_ids"]) == ["camera.ivy", "camera.liam"]


async def test_rtsp_mjpeg(hass: HomeAssistant, hass_client):
    from unittest.mock import AsyncMock, MagicMock

    opts = default_options()
    opts["bediening"]["rtsp_cameras"] = "Ivy: rtsp://u:p@1.2.3.4/s"
    await _setup(hass, opts)
    cam = MagicMock()
    cam.open_camera = AsyncMock(return_value=True)
    cam.get_reader = AsyncMock(return_value=MagicMock())
    cam.close = AsyncMock()
    with patch("haffmpeg.camera.CameraMjpeg", return_value=cam), patch(
        "homeassistant.helpers.aiohttp_client.async_aiohttp_proxy_stream", AsyncMock(return_value=None)
    ) as proxy:
        client = await hass_client()
        await client.get("/api/camera_proxy_stream/camera.ivy")
        assert "-rtsp_transport tcp -i rtsp://u:p@1.2.3.4/s" == cam.open_camera.call_args.args[0]
        assert proxy.called
        assert cam.close.called


async def test_knmi_notify(hass: HomeAssistant, hass_storage):
    from datetime import timedelta
    from homeassistant.util import dt as dt_util
    from pytest_homeassistant_custom_component.common import async_fire_time_changed

    j = async_mock_service(hass, "notify", "mobile_app_iphone_van_jeroen")
    n = async_mock_service(hass, "notify", "mobile_app_iphone_van_natalia")
    hass.states.async_set("sensor.knmi_weercode", "groen")
    hass.states.async_set("binary_sensor.knmi_waarschuwing", "off")
    hass.states.async_set("sensor.knmi_weersverwachting", "Veel wind vandaag.")
    await _setup(hass)
    await hass.async_block_till_done(); async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=10)); await hass.async_block_till_done()
    assert not j and not n   # groen bij start: geen melding

    hass.states.async_set("sensor.knmi_weercode", "oranje")
    hass.states.async_set("binary_sensor.knmi_waarschuwing", "on", {"friendly_name": "Thuis Waarschuwing", "title": "Zware windstoten", "description": "Windstoten tot 100 km/u."})
    await hass.async_block_till_done(); async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=40)); await hass.async_block_till_done()
    assert len(j) == 1 and len(n) == 1
    d = j[0].data
    assert d["title"] == "🟠 KNMI code oranje: Zware windstoten"
    assert "Windstoten tot 100 km/u." in d["message"]
    assert d["data"]["push"]["interruption-level"] == "time-sensitive"

    # zelfde waarschuwing: geen herhaling
    hass.states.async_set("binary_sensor.knmi_waarschuwing", "on", {"title": "Zware windstoten", "description": "Windstoten tot 100 km/u.", "x": 1})
    await hass.async_block_till_done(); async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=80)); await hass.async_block_till_done()
    assert len(j) == 1

    # naar rood
    hass.states.async_set("sensor.knmi_weercode", "rood")
    await hass.async_block_till_done(); async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=120)); await hass.async_block_till_done()
    assert len(j) == 2 and "verhoogd van oranje naar rood" in j[1].data["message"]

    # weer groen
    hass.states.async_set("sensor.knmi_weercode", "groen")
    hass.states.async_set("binary_sensor.knmi_waarschuwing", "off")
    await hass.async_block_till_done(); async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=160)); await hass.async_block_till_done()
    assert len(j) == 3 and j[2].data["title"] == "🟢 KNMI code groen: weer veilig"
    assert "zware windstoten" in j[2].data["message"]
    assert "push" not in j[2].data["data"]

    # uit (unavailable) zegt niets
    hass.states.async_set("sensor.knmi_weercode", "unavailable")
    hass.states.async_set("binary_sensor.knmi_waarschuwing", "unavailable")
    await hass.async_block_till_done(); async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=200)); await hass.async_block_till_done()
    assert len(j) == 3


async def test_knmi_notify_off(hass: HomeAssistant):
    from datetime import timedelta
    from homeassistant.util import dt as dt_util
    from pytest_homeassistant_custom_component.common import async_fire_time_changed

    j = async_mock_service(hass, "notify", "mobile_app_iphone_van_jeroen")
    hass.states.async_set("sensor.knmi_weercode", "geel")
    opts = default_options(); opts["weer"]["knmi_notify"] = False
    await _setup(hass, opts)
    await hass.async_block_till_done(); async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=60)); await hass.async_block_till_done()
    assert not j


def test_knmi_details():
    from custom_components.thuis_tv.knmi import build_message, warn_details, warn_level

    assert warn_level("Code Geel", False) == 1 and warn_level("groen", True) == 1 and warn_level("groen", False) == 0
    d = warn_details({"warnings": [{"phenomenon": "Gladheid", "omschrijving": "Glad."}]})
    assert d["title"] == "Gladheid" and d["text"] == "Glad."
    t, m = build_message(1, 0, d, "")
    assert t == "🟡 KNMI code geel: Gladheid" and m == "Glad."


async def test_knmi_test_message(hass: HomeAssistant):
    j = async_mock_service(hass, "notify", "mobile_app_iphone_van_jeroen")
    n = async_mock_service(hass, "notify", "mobile_app_iphone_van_natalia")
    opts = default_options(); opts["weer"]["knmi_notify"] = False   # test werkt ook als het uit staat
    await _setup(hass, opts)
    await hass.services.async_call(DOMAIN, "knmi_test", {"code": "rood"}, blocking=True)
    assert len(j) == 1 and len(n) == 1
    assert j[0].data["title"].startswith("🧪 TEST · 🔴 KNMI code rood")
    assert "testmelding" in j[0].data["message"]
    assert "image" not in j[0].data["data"]
    btn = [s for s in hass.states.async_entity_ids("button")]
    assert btn
    await hass.services.async_call("button", "press", {"entity_id": btn[0]}, blocking=True)
    assert len(j) == 2 and "oranje" in j[1].data["title"]
    await hass.services.async_call(DOMAIN, "knmi_test", {"code": "groen"}, blocking=True)
    assert "groen" in j[2].data["title"]


async def test_knmi_images_public(hass: HomeAssistant, hass_client_no_auth):
    await _setup(hass)
    client = await hass_client_no_auth()
    for n in ("groen", "geel", "oranje", "rood"):
        r = await client.get(f"/thuis_tv/knmi-{n}.png")
        assert r.status == 200 and r.headers["Content-Type"] == "image/png"


async def test_attention_notify(hass: HomeAssistant):
    from datetime import timedelta
    from homeassistant.util import dt as dt_util
    from pytest_homeassistant_custom_component.common import async_fire_time_changed

    j = async_mock_service(hass, "notify", "mobile_app_iphone_van_jeroen")
    async_mock_service(hass, "notify", "mobile_app_iphone_van_natalia")
    locks = async_mock_service(hass, "lock", "lock")
    lights_off = async_mock_service(hass, "light", "turn_off")
    hass.states.async_set("person.jeroen", "home")
    hass.states.async_set("lock.voordeur", "locked")
    await _setup(hass)
    att = hass.data[DOMAIN]["attention"]
    await att.async_evaluate()
    assert not [c for c in j if c.data.get("title")]

    hass.states.async_set("lock.voordeur", "unlocked")
    await hass.async_block_till_done()
    await att.async_evaluate()
    assert not [c for c in j if c.data.get("title")]          # nog geen 10 minuten
    att._first["lock"] = dt_util.utcnow() - timedelta(minutes=11)
    await att.async_evaluate()
    sent = [c for c in j if c.data.get("title")]
    assert len(sent) == 1 and sent[0].data["title"] == "🔓 Voordeur niet op slot"
    d = sent[0].data["data"]
    assert d["url"].endswith("?aandacht=1") and d["actions"][0]["action"] == "THUISTV_LOCK"
    await att.async_evaluate()
    assert len([c for c in j if c.data.get("title")]) == 1     # geen herhaling

    hass.bus.async_fire("mobile_app_notification_action", {"action": "THUISTV_LOCK"})
    await hass.async_block_till_done()
    assert locks and locks[0].data["entity_id"] == "lock.voordeur"

    hass.states.async_set("lock.voordeur", "locked")
    await att.async_evaluate()
    assert j[-1].data["message"] == "clear_notification"          # opgelost: weg van het scherm

    # iedereen weg, lamp aan
    hass.states.async_set("person.jeroen", "not_home")
    hass.states.async_set("light.keuken", "on", {"friendly_name": "Keuken"})
    await att.async_evaluate()
    att._first["lights_away"] = dt_util.utcnow() - timedelta(minutes=11)
    await att.async_evaluate()
    assert j[-1].data["title"] == "💡 1 lamp aan, niemand thuis"
    hass.bus.async_fire("mobile_app_notification_action", {"action": "THUISTV_LIGHTS_OFF"})
    await hass.async_block_till_done()
    assert lights_off and lights_off[0].data["entity_id"] == ["light.keuken"]

    # alarm: direct, tijdgevoelig
    hass.states.async_set("alarm_control_panel.thuis_security_mode", "triggered")
    await att.async_evaluate()
    assert j[-1].data["title"] == "🚨 Alarm gaat af" and j[-1].data["data"]["push"]["interruption-level"] == "time-sensitive"


def test_radio_parse_and_match():
    from custom_components.thuis_tv.media import best_match, match_score, parse_stations

    assert parse_stations("Sky Radio\n\n# x\nEska: https://a.b/c.mp3\nSky radio\nRMF MAXX") == [
        ("Sky Radio", ""), ("Eska", "https://a.b/c.mp3"), ("RMF MAXX", "")]
    pick = lambda w, *n: (best_match(w, [{"name": x} for x in n]) or {}).get("name")
    assert pick("NPO Radio 2", "BBC Radio 2", "NPO Radio 2 Soul & Jazz", "NPO Radio 2") == "NPO Radio 2"
    assert pick("Sky Radio", "Sky Radio Christmas", "Sky Radio 101 FM", "Sky News") == "Sky Radio 101 FM"
    assert pick("RMF MAXX", "RMF FM", "RMF MAXX Śląsk", "RMF MAXXX") == "RMF MAXXX"
    assert pick("Radio Eska", "Eska Rock", "Radio ESKA Warszawa", "ESKA") == "ESKA"
    assert pick("NPO 3FM", "NPO Radio 1", "538") is None
    assert match_score("NPO 3FM", "NPO 3FM") == 100


async def test_media_ws(hass: HomeAssistant, hass_ws_client, hass_client_no_auth, aioclient_mock):
    from types import SimpleNamespace as NS
    from unittest.mock import AsyncMock
    from homeassistant.config_entries import ConfigEntryState

    await _setup(hass)
    ws = await hass_ws_client(hass)
    await ws.send_json({"id": 1, "type": "thuis_tv/media"})
    r = (await ws.receive_json())["result"]
    assert r["ready"] is False and [s["name"] for s in r["stations"]][:2] == ["Sky Radio", "NPO Radio 2"]

    radio = lambda n: NS(name=n, uri=f"radiobrowser://radio/{n}", media_type="radio")
    known = [radio("Sky Radio"), radio("NPO Radio 2"), radio("NPO 3FM"), radio("RMF MAXXX")]
    song = NS(name="Album X", uri="spotify://album/1", media_type="album", artists=[NS(name="Band")])

    async def recent(limit, media_types=None):   # oudere client: kent de extra opties niet
        return [song, radio("Sky Radio"), song]

    music = NS(get_library_radios=AsyncMock(return_value=[]), search=AsyncMock(return_value=NS(radio=known)), recently_played=recent)
    mass = NS(music=music, get_media_item_image_url=lambda i: "http://mass.local/a.png" if i is song else None)
    e = MockConfigEntry(domain="music_assistant", state=ConfigEntryState.LOADED)
    e.add_to_hass(hass)
    e.runtime_data = NS(mass=mass)
    aioclient_mock.get("https://de1.api.radio-browser.info/json/stations/search", json=[
        {"name": "Radio ESKA", "url_resolved": "https://x.pl/eska.mp3", "favicon": ""}])
    aioclient_mock.get("http://mass.local/a.png", content=b"PNG", headers={"Content-Type": "image/png"})
    await ws.send_json({"id": 2, "type": "thuis_tv/media"})
    r = (await ws.receive_json())["result"]
    assert r["ready"] is True
    by = {s["name"]: s for s in r["stations"]}
    assert by["RMF MAXX"]["uri"] == "radiobrowser://radio/RMF MAXXX"
    assert by["Radio Eska"]["uri"] == "https://x.pl/eska.mp3"
    assert [(i["name"], i["sub"]) for i in r["recent"]] == [("Album X", "Band")]
    img = r["recent"][0]["image"]
    assert "mass.local" not in img
    http = await hass_client_no_auth()
    ok = await http.get(img)
    assert ok.status == 200 and await ok.read() == b"PNG"
    e.mock_state(hass, ConfigEntryState.NOT_LOADED)
    assert (await http.get("/api/thuis_tv/media_image/onbekend")).status == 404


async def test_pellets_low(hass: HomeAssistant, freezer):
    freezer.move_to("2026-12-23 14:00:00+00:00")
    j = async_mock_service(hass, "notify", "mobile_app_iphone_van_jeroen")
    async_mock_service(hass, "notify", "mobile_app_iphone_van_natalia")
    await hass.config.async_set_time_zone("Europe/Amsterdam")
    await _setup(hass)
    att = hass.data[DOMAIN]["attention"]
    eid = "number.meterkast_smart_house_heating_pellet_pellet_bags_in_stock"
    sent = lambda: [c for c in j if c.data.get("title")]

    async def stock(value, days):
        hass.states.async_set(eid, value, {"estimated_days_left": days, "low_threshold": 3})
        await att.async_evaluate()

    await stock("unknown", None)
    await stock("20", None)
    await stock("10", 5.2)
    assert not sent()
    freezer.move_to("2026-12-24 02:00:00+00:00")
    await stock("6", 2.9)
    assert not sent()                                   # 's nachts niet
    freezer.move_to("2026-12-24 08:00:00+00:00")
    await stock("5.5", 2.9)
    assert len(sent()) == 1 and sent()[0].data["title"] == "🪵 Pellets bijna op"
    assert sent()[0].data["message"] == "Nog ongeveer 5,5 zakken, goed voor zo'n 3 dagen."
    await stock("5.2", 3.6)
    await stock("2", None)
    assert len(sent()) == 1 and j[-1] is sent()[0]       # schommelen: geen nieuwe melding
    await stock("40", 20)
    assert j[-1].data["message"] == "clear_notification"


async def test_door_sensor_unreachable(hass: HomeAssistant):
    from datetime import timedelta
    from homeassistant.helpers import entity_registry as er
    from homeassistant.util import dt as dt_util

    j = async_mock_service(hass, "notify", "mobile_app_iphone_van_jeroen")
    async_mock_service(hass, "notify", "mobile_app_iphone_van_natalia")
    oven = er.async_get(hass).async_get_or_create("binary_sensor", "home_connect", "x", suggested_object_id="oven_door").entity_id
    hass.states.async_set(oven, "on", {"device_class": "door"})
    hass.states.async_set("binary_sensor.achterdeur", "unavailable", {"device_class": "door", "friendly_name": "Achterdeur"})
    await _setup(hass)
    att = hass.data[DOMAIN]["attention"]
    assert [i.key for i in att.items() if i.key.startswith("door")] == ["door_unknown:binary_sensor.achterdeur"]
    await att.async_evaluate()
    assert not j
    att._first["door_unknown:binary_sensor.achterdeur"] = dt_util.utcnow() - timedelta(minutes=61)
    await att.async_evaluate()
    await att.async_evaluate()
    assert len(j) == 1 and j[0].data["title"] == "🚪 Achterdeur: sensor niet bereikbaar"
    hass.states.async_set("binary_sensor.achterdeur", "off", {"device_class": "door"})
    await att.async_evaluate()
    assert j[-1].data["message"] == "clear_notification"


async def test_news_article(hass: HomeAssistant, hass_ws_client, aioclient_mock):
    aioclient_mock.get("https://feeds.nos.nl/nosnieuwsalgemeen", text="""<rss version="2.0"><channel><item><title>Kop</title>
    <link>https://nos.nl/a</link><enclosure type="image/webp" url="https://cdn.nos.nl/x.webp"/>
    <description><![CDATA[<p>Eerste <a href="https://x">alinea</a> &amp; meer.</p><h2>Tussenkop</h2><script>alert(1)</script><p>Tweede<br>regel</p>]]></description></item></channel></rss>""")
    await _setup(hass)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "thuis_tv/news"})
    assert (await client.receive_json())["result"]["items"] == [{"title": "Kop", "t": None, "link": "https://nos.nl/a"}]
    await client.send_json({"id": 2, "type": "thuis_tv/article", "link": "https://nos.nl/a"})
    art = (await client.receive_json())["result"]["article"]
    assert art["image"] == "https://cdn.nos.nl/x.webp"
    assert art["body"] == [["p", "Eerste alinea & meer."], ["h", "Tussenkop"], ["p", "Tweede regel"]]
    await client.send_json({"id": 3, "type": "thuis_tv/article", "link": "https://nos.nl/weg"})
    assert (await client.receive_json())["result"]["article"] is None


async def _gn_setup(hass, back="off"):
    st = hass.states.async_set
    st("light.a", "on", {"brightness": 90}); st("light.b", "on"); st("light.nacht", "on"); st("light.c", "off")
    st("light.groep", "on", {"entity_id": ["light.a", "light.b"]})
    st("lock.voordeur", "unlocked"); st("alarm_control_panel.thuis_security_mode", "armed_home")
    st("binary_sensor.achterdeur", back, {"device_class": "door", "friendly_name": "Achterdeur"})
    st("media_player.q_series_soundbar_2", "playing", {"friendly_name": "Soundbar"})
    calls = {}
    for dom, svc, new in (("light", "turn_off", "off"), ("lock", "lock", "locked"), ("media_player", "media_stop", "idle"),
                          ("alarm_control_panel", "alarm_arm_night", "armed_night"), ("light", "turn_on", "on")):
        async def h(call, k=f"{dom}.{svc}", new=new):
            ids = call.data["entity_id"]; ids = [ids] if isinstance(ids, str) else ids
            calls.setdefault(k, []).append(call.data)
            for i in ids:
                hass.states.async_set(i, new, hass.states.get(i).attributes)
        hass.services.async_register(dom, svc, h)
    return calls


async def test_goodnight_ok_and_undo(hass: HomeAssistant, hass_ws_client):
    calls = await _gn_setup(hass)
    opts = default_options(); opts["bediening"]["goodnight_keep"] = ["light.nacht"]
    await _setup(hass, opts)
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "thuis_tv/goodnight", "action": "start"})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done(wait_background_tasks=True)
    await client.send_json({"id": 2, "type": "thuis_tv/goodnight"})
    r = (await client.receive_json())["result"]
    assert r["phase"] == "ok" and r["can_undo"], r
    assert {s["key"]: s["title"] for s in r["steps"]}["lights"] == "2 lampen uit"
    assert hass.states.get("light.nacht").state == "on"
    assert len(calls["lock.lock"]) == len(calls["alarm_control_panel.alarm_arm_night"]) == len(calls["media_player.media_stop"]) == 1
    await client.send_json({"id": 3, "type": "thuis_tv/goodnight", "action": "undo"})
    r = (await client.receive_json())["result"]
    await hass.async_block_till_done()
    assert not r["can_undo"] and hass.states.get("light.a").state == "on" and hass.states.get("light.c").state == "off"
    assert any(c.get("brightness") == 90 for c in calls["light.turn_on"])


async def test_goodnight_waits_for_door(hass: HomeAssistant, freezer):
    calls = await _gn_setup(hass, back="on")
    await _setup(hass)
    gn = hass.data[DOMAIN]["goodnight"]
    await gn.async_start(); await hass.async_block_till_done(wait_background_tasks=True)
    r = gn.status()
    assert r["phase"] == "attention" and r["waiting"] and "alarm_control_panel.alarm_arm_night" not in calls
    assert hass.states.get("lock.voordeur").state == "locked"
    hass.states.async_set("binary_sensor.achterdeur", "off", {"device_class": "door", "friendly_name": "Achterdeur"})
    await gn._tick(); assert gn.waiting
    freezer.tick(11); await gn._tick(); await hass.async_block_till_done(wait_background_tasks=True)
    assert len(calls["alarm_control_panel.alarm_arm_night"]) == 1 and gn.status()["phase"] == "ok"
    gn.async_stop()


async def test_goodnight_expires_and_force(hass: HomeAssistant, freezer):
    calls = await _gn_setup(hass, back="on")
    sent = async_mock_service(hass, "notify", "mobile_app_iphone_van_jeroen")
    await _setup(hass)
    gn = hass.data[DOMAIN]["goodnight"]
    await gn.async_start(); await hass.async_block_till_done(wait_background_tasks=True)
    freezer.tick(3700); await gn._tick(); await hass.async_block_till_done()
    assert not gn.waiting and any("Alarm staat niet op nacht" in str(c.data.get("title")) for c in sent)
    # daarna dicht: alarm gaat niet alsnog midden in de nacht aan
    hass.states.async_set("binary_sensor.achterdeur", "off", {"device_class": "door"})
    freezer.tick(60); await gn._tick(); assert "alarm_control_panel.alarm_arm_night" not in calls
    hass.states.async_set("binary_sensor.achterdeur", "on", {"device_class": "door"})
    await gn.async_start(); assert gn.waiting
    gn.async_arm(); await hass.async_block_till_done(wait_background_tasks=True)
    assert len(calls["alarm_control_panel.alarm_arm_night"]) == 1


async def test_goodnight_failures(hass: HomeAssistant, freezer):
    await _gn_setup(hass, back="unavailable")
    async def fail(call):
        raise RuntimeError("kapot")
    hass.services.async_register("lock", "lock", fail)
    await _setup(hass)
    gn = hass.data[DOMAIN]["goodnight"]
    await gn.async_start(); await hass.async_block_till_done(wait_background_tasks=True)
    s = {x["key"]: x["state"] for x in gn.status()["steps"]}
    assert s["lock"] == "busy" and s["alarm"] == "ok" and s["unknown:binary_sensor.achterdeur"] == "warn"
    freezer.tick(30)
    r = gn.status()
    assert r["phase"] == "attention" and {x["key"]: x["state"] for x in r["steps"]}["lock"] == "bad"
    # opnieuw proberen onthoudt de lampen die al uit waren gegaan
    await gn.async_start(); await hass.async_block_till_done(wait_background_tasks=True)
    assert {x.entity_id for x in gn.lights} >= {"light.a", "light.b"}
    # open voordeur: niet op slot draaien
    hass.states.async_set("binary_sensor.voordeur", "on", {"device_class": "door", "friendly_name": "Voordeur"})
    freezer.tick(30); await gn.async_start(); assert gn.skip_lock
    gn.async_stop()


async def test_migrate_quick_actions(hass: HomeAssistant):
    opts = default_options(); opts["bediening"]["quick_actions"] = ["scene.x", "input_boolean.slaap_mode"]
    entry = await _setup(hass, opts)
    assert entry.minor_version == 2 and entry.options["bediening"]["quick_actions"] == ["scene.x"]


async def test_goodnight_hue_groups(hass: HomeAssistant):
    calls = await _gn_setup(hass)
    st = hass.states.async_set
    st("light.lampje", "on", {"friendly_name": "Lampje"}); st("light.bed", "on", {"friendly_name": "Bed"})
    st("light.kamer", "on", {"is_hue_group": True, "lights": ["Bed"], "friendly_name": "Kamer"})
    st("light.kind", "on", {"is_hue_group": True, "lights": ["Lampje"], "friendly_name": "Kind"})
    st("light.eethoek", "on", {"is_hue_group": True, "lights": ["Onzichtbaar"], "friendly_name": "Eethoek"})
    opts = default_options(); opts["bediening"]["goodnight_keep"] = ["light.kind"]
    await _setup(hass, opts)
    gn = hass.data[DOMAIN]["goodnight"]
    await gn.async_start(); await hass.async_block_till_done(wait_background_tasks=True)
    assert hass.states.get("light.kind").state == hass.states.get("light.lampje").state == "on"
    assert hass.states.get("light.bed").state == hass.states.get("light.eethoek").state == "off"
    assert "light.eethoek" in {s.entity_id for s in gn.lights} and "light.kamer" in gn.groups


async def test_reminders(hass: HomeAssistant, hass_ws_client, freezer):
    from datetime import timedelta
    from homeassistant.util import dt as dt_util
    from pytest_homeassistant_custom_component.common import async_fire_time_changed
    await hass.config.async_set_time_zone("Europe/Amsterdam")
    freezer.move_to("2026-12-26 12:00:00+00:00")
    j = async_mock_service(hass, "notify", "mobile_app_iphone_van_jeroen")
    n = async_mock_service(hass, "notify", "mobile_app_iphone_van_natalia")
    entry = await _setup(hass)
    rem = hass.data[DOMAIN]["reminders"]
    now = dt_util.utcnow()
    ts = lambda s: dt_util.parse_datetime(s).timestamp()  # noqa: E731
    mine = lambda calls: [(c.data["title"], c.data["message"]) for c in calls if "zetten" in str(c.data.get("title"))]  # noqa: E731

    async def at(when):
        freezer.move_to(when); async_fire_time_changed(hass, dt_util.utcnow()); await hass.async_block_till_done()

    assert await rem.async_set("Droger", ts("2026-12-26T18:00:00+01:00"))
    assert await rem.async_set("Vaatwasser", ts("2026-12-27T03:00:00+01:00"), True)
    assert await rem.async_set("Weg", ts("2026-12-26T18:00:00+01:00"))
    assert not await rem.async_set("Oud", now.timestamp() - 60)
    await rem.async_cancel("Weg")
    assert {k: dt_util.as_local(dt_util.utc_from_timestamp(v["send"] / 1000)).strftime("%d %H:%M") for k, v in rem.items().items()} == {
        "Droger": "26 17:45", "Vaatwasser": "26 21:00"}
    # overleeft herladen
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    rem = hass.data[DOMAIN]["reminders"]
    await at("2026-12-26 16:44:00+00:00"); assert not mine(j)
    await at("2026-12-26 16:45:01+00:00")
    assert mine(j) == mine(n) == [("⚡ Droger om 18:00 aanzetten", "Dan is stroom het goedkoopst.")]
    assert rem.items()["Droger"]["sent"]
    await at("2026-12-26 20:00:01+00:00")
    assert mine(j)[-1] == ("⚡ Vaatwasser klaarzetten", "Stroom is vannacht om 03:00 het goedkoopst. Zet hem nu aan met 6 uur startuitstel.")
    assert list(rem.items()) == ["Vaatwasser"]        # droger is voorbij
    await at("2026-12-27 02:30:00+00:00")
    assert len(mine(j)) == 2 and rem.items() == {}


async def test_reminder_send_time(hass: HomeAssistant):
    from homeassistant.util import dt as dt_util
    from custom_components.thuis_tv.reminders import send_time
    await hass.config.async_set_time_zone("Europe/Amsterdam")
    p = lambda s: dt_util.parse_datetime(f"2026-12-{s}:00+01:00")  # noqa: E731
    for at, now, want in (
        ("26T20:00", "26T13:00", "26T19:45"), ("26T21:10", "26T13:00", "26T20:55"), ("26T21:15", "26T13:00", "26T21:00"),
        ("26T22:30", "26T13:00", "26T21:00"), ("27T00:05", "26T13:00", "26T21:00"), ("27T07:00", "26T13:00", "26T21:00"),
        ("27T07:15", "26T13:00", "27T07:00"),
        ("27T03:00", "26T22:00", "26T22:00"),   # al later dan 21:00: meteen
        ("27T07:05", "26T22:00", "27T07:00"),   # vroege ochtend: om zeven uur
        ("26T13:10", "26T13:00", "26T13:00"),
    ):
        assert send_time(p(at), p(now)) == p(want), (at, now)


async def test_reminders_migrate_ws(hass: HomeAssistant, hass_ws_client, hass_storage):
    from datetime import timedelta
    from homeassistant.util import dt as dt_util
    at = (dt_util.utcnow() + timedelta(hours=5)).timestamp()
    hass_storage["thuis_tv.reminders"] = {"version": 1, "data": {"Vaatwasser": at, "Oud": at - 9 * 3600}}
    await _setup(hass)
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "thuis_tv/reminders"})
    assert list((await client.receive_json())["result"]["items"]) == ["Vaatwasser"]
    await client.send_json({"id": 2, "type": "thuis_tv/reminders", "action": "set", "name": "Wasmachine", "at": at * 1000, "delay": True})
    assert set((await client.receive_json())["result"]["items"]) == {"Vaatwasser", "Wasmachine"}
    hass.data[DOMAIN]["reminders"].async_stop()


async def test_pellet_log(hass: HomeAssistant, freezer):
    from homeassistant.util import dt as dt_util
    eid = "sensor.meterkast_smart_house_heating_pellet_estimated_pellet_bags_today"
    hass.states.async_set(eid, "0.5")
    await _setup(hass)
    freezer.move_to("2026-12-26 12:00:00+00:00")
    log = hass.data[DOMAIN]["pellets"]
    for v in ("0.8", "unavailable", "1.2"):
        hass.states.async_set(eid, v); await hass.async_block_till_done()
    d1 = dt_util.now().date().isoformat()
    assert log.days == {d1: 0.7}
    freezer.move_to("2026-12-27 12:00:00+00:00")
    for v in ("0", "0.3"):
        hass.states.async_set(eid, v); await hass.async_block_till_done()
    assert log.days == {d1: 0.7, dt_util.now().date().isoformat(): 0.3}


async def test_pellets_ws(hass: HomeAssistant, hass_ws_client):
    await _setup(hass)
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "thuis_tv/pellets"})
    assert (await client.receive_json())["result"] == {"days": {}}


async def test_airco_log(hass: HomeAssistant, freezer):
    import pytest
    from datetime import timedelta
    E, P, C = "sensor.huiskamer_air_conditioning_energy_today", "sensor.nextenergy_huidige_prijs", "climate.air_conditioning_huiskamer"
    st = hass.states.async_set
    freezer.move_to("2026-12-26 09:00:00+00:00")
    st(E, "1.0", {"unit_of_measurement": "kWh"}); st(P, "0.40"); st(C, "off")
    await _setup(hass)
    log = hass.data[DOMAIN]["airco"]
    assert log.days == {}

    async def step(minutes, eid, val, **attr):
        freezer.tick(timedelta(minutes=minutes)); st(eid, val, attr); await hass.async_block_till_done()

    await step(60, P, "0.20")                        # een uur uit bij 0,40
    await step(0, C, "heat")
    await step(60, P, "0.30")                        # een uur aan bij 0,20
    await step(60, E, "3.0", unit_of_measurement="kWh")  # een uur aan bij 0,30
    assert log.days["2026-12-26"] == [2.0, pytest.approx(0.5)]   # 2 kWh a 0,25; het uur uit telt niet mee
    await step(10, E, "unavailable"); await step(10, E, "3.0", unit_of_measurement="kWh")
    assert log.days["2026-12-26"][0] == 2.0
    await step(24 * 60, E, "400", unit_of_measurement="Wh")      # nieuwe dag, teller terug naar 0,4 kWh
    assert log.days["2026-12-27"] == [0.4, pytest.approx(0.12)]
    # zonder prijs niets kwijtraken
    await step(1, P, "unavailable"); log._reset()
    await step(5, E, "0.9", unit_of_measurement="kWh"); assert log.days["2026-12-27"][0] == 0.4
    await step(5, P, "0.10"); await step(30, E, "1.4", unit_of_measurement="kWh")
    assert log.days["2026-12-27"] == [1.4, pytest.approx(0.22)]


async def test_airco_ws(hass: HomeAssistant, hass_ws_client):
    await _setup(hass)
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "thuis_tv/airco"})
    assert (await client.receive_json())["result"] == {"days": {}}
