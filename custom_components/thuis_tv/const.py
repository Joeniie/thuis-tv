"""Constanten en standaardinstellingen voor Thuis TV."""

from __future__ import annotations

DOMAIN = "thuis_tv"
VERSION = "0.15.0"

URL_BASE = "/thuis_tv"
CARD_FILE = "thuis-tv.js"
CARD_URL = f"{URL_BASE}/{CARD_FILE}"
DASHBOARD_URL_PATH = "thuis-tv"
VIEW_PATH = "tv"
CONTROL_URL_PATH = "thuis-bediening"
CONTROL_VIEW_PATH = "bediening"

# Chromecast app-ID's
CAST_APP_HA = "A078F6B0"  # Home Assistant Lovelace
CAST_APP_BACKDROP = "E8C28D3C"  # Ambient/fotolijst-modus

SCENES = [
    "welkom",
    "thuis",
    "comfort",
    "weer",
    "radar",
    "batterij",
    "stroom",
    "prijzen",
    "zonverbruik",
    "zon",
    "huis",
]

# (sectie, sleutel, soort, standaardwaarde)
# soorten: entity, entities, text, number:min:max:step, bool, scenes, media_player
OPTIONS: list[tuple[str, str, str, object]] = [
    # Algemeen
    ("algemeen", "house_name", "text", "THUIS"),
    ("algemeen", "scene_seconds", "number:5:120:1", 16),
    ("algemeen", "scenes", "scenes", list(SCENES)),
    ("algemeen", "battery_kwh", "number:0.5:100:0.1", 7.0),
    ("algemeen", "nordpool_entry", "text", "01KVB0E8BTRC2WXTD23Y4DX27B"),
    ("algemeen", "nordpool_area", "text", "NL"),
    ("algemeen", "fallback_surcharge", "number:0:1:0.001", 0.164),
    ("algemeen", "hide_header", "bool", True),
    # Nieuws
    ("nieuws", "news_feed", "text_opt", "https://feeds.nos.nl/nosnieuwsalgemeen"),
    ("nieuws", "news_count", "number:0:8:1", 6),
    # Bediening (tweede dashboard)
    ("bediening", "quick_actions", "entities", ["scene.verlichting_normaal", "scene.verlichting_helder", "scene.duidelijk", "script.verlichting_veranda_aan", "script.skyradio"]),
    ("bediening", "appliances", "textarea", "Vaatwasser: 3 uur, 0.9 kWh, startuitstel\nWasmachine: 2 uur, 0.8 kWh, startuitstel\nDroger: 2.5 uur, 2 kWh, klaar voor 23:00"),
    ("bediening", "day_layout", "bool", True),
    ("bediening", "evening_from", "number:15:20:1", 17),
    ("bediening", "goodnight", "bool", True),
    ("bediening", "goodnight_from", "number:17:23:1", 21),
    ("bediening", "goodnight_keep", "entities", []),
    ("bediening", "climate_toggles", "entities", []),
    ("bediening", "climate_scripts", "entities", ["script.cv_radiatoren_maximaal_1_uur"]),
    ("bediening", "energy_toggles", "entities", []),
    ("bediening", "cameras", "entities", []),
    ("bediening", "rtsp_cameras", "textarea", ""),
    ("bediening", "covers", "entities", []),
    ("bediening", "light_layout", "textarea", "Woonkamer: light.woonkamer_lightener, light.plafond_lamp_licht\nEethoek: light.eethoek_eethoek\nKeuken: light.keuken\nGang beneden: light.gang_all, input_boolean.gang_kerstsfeer_gang"),
    ("bediening", "light_scenes", "textarea", "scene.verlichting_normaal: Relax\nscene.verlichting_helder: Normaal\nscene.duidelijk: Duidelijk"),
    ("bediening", "light_auto_rest", "bool", False),
    ("bediening", "show_presence", "bool", True),
    ("bediening", "house_up", "textarea", "Slaapkamer: light.slaapkamer\nIvy: light.ivy\nLiam: light.baby_kamer"),
    ("bediening", "house_down", "textarea", "Woonkamer: light.woonkamer_lightener, light.plafond_lamp_licht\nEethoek: light.eethoek_eethoek\nKeuken: light.keuken\nGang: light.gang_all"),
    ("bediening", "light_exclude", "entities", []),
    ("bediening", "doors", "entities", []),
    # Media (Music Assistant)
    ("media", "radio_stations", "textarea", "Sky Radio\nNPO Radio 2\nNPO 3FM\nRMF MAXX\nRadio Eska"),
    ("media", "media_players", "entities", ["media_player.q_series_soundbar_2"]),
    ("media", "soundbar", "media_player", "media_player.huiskamer_soundbar_192_168_86_153"),
    ("media", "soundbar_sources", "textarea", "E_ARC: TV\nWIFI_IDLE: Wifi\nBT: Bluetooth\nHDMI_IN1: HDMI"),
    ("media", "media_recent", "bool", True),
    # Casten
    ("casten", "cast_target", "media_player", ""),
    ("casten", "keep_alive", "bool", True),
    ("casten", "active_entity", "entity", ""),
    # Beveiliging
    ("beveiliging", "lock", "entity", "lock.voordeur"),
    ("beveiliging", "lock_batt", "entity", "sensor.voordeur_batterij"),
    ("beveiliging", "alarm", "entity", "alarm_control_panel.thuis_security_mode"),
    ("beveiliging", "doors_open", "entity", "sensor.deuren_open"),
    ("beveiliging", "lights_on", "entity", "sensor.verlichting_status"),
    ("beveiliging", "vacation", "entity", "input_boolean.vakantie_modus"),
    ("beveiliging", "persons", "entities", []),
    ("beveiliging", "attention_notify", "bool", True),
    ("beveiliging", "attention_notify_targets", "notify", ["notify.mobile_app_iphone_van_jeroen", "notify.mobile_app_iphone_van_natalia"]),
    ("beveiliging", "attention_delay", "number:1:240:1", 10),
    # Klimaat
    ("klimaat", "temp_in", "entity", "sensor.pelletkachel_air_temperature"),
    ("klimaat", "temp_out", "entity", "sensor.knmi_temperatuur"),
    ("klimaat", "target", "entity", "input_number.gewenste_kamertemperatuur"),
    ("klimaat", "pellet", "entity", "climate.pelletkachel"),
    ("klimaat", "pellet_status", "entity", "sensor.pelletkachel_status"),
    ("klimaat", "pellet_power", "entity", "number.pelletkachel_power"),
    ("klimaat", "pellet_show_power", "bool", False),
    ("klimaat", "pellet_stock", "entity", "number.meterkast_smart_house_heating_pellet_pellet_bags_in_stock"),
    ("klimaat", "pellet_days_low", "number:0:30:1", 3),
    ("klimaat", "airco", "entity", "climate.air_conditioning_huiskamer"),
    (
        "klimaat",
        "radiators",
        "entities",
        [
            "climate.radiator_huiskamer",
            "climate.radiator_gang",
            "climate.radiator_badkamer",
            "climate.radiator_slaapkamer",
            "climate.radiator_slaapkamer_gasten",
            "climate.radiator_zolder",
        ],
    ),
    ("klimaat", "heaters", "entities", ["climate.readywarm_thermal_2", "climate.verwarming_liam"]),
    ("klimaat", "heat_advice", "entity", "sensor.meterkast_smart_house_heating_pellet_recommended_source"),
    ("klimaat", "heat_override", "entity", "input_boolean.pelletkachel_schema_negeren"),
    ("klimaat", "heat_pellet", "entity", "sensor.meterkast_smart_house_heating_pellet_boiler_heat_price"),
    ("klimaat", "heat_airco", "entity", "sensor.meterkast_smart_house_heating_pellet_heat_pump_airco_heat_price"),
    ("klimaat", "cop", "entity", "sensor.meterkast_smart_house_heating_pellet_estimated_cop"),
    # Weer
    ("weer", "weather", "entity", "weather.knmi_thuis"),
    ("weer", "weather_alt", "entity", "weather.openweathermap"),
    ("weer", "knmi_text", "entity", "sensor.knmi_weersverwachting"),
    ("weer", "knmi_code", "entity", "sensor.knmi_weercode"),
    ("weer", "knmi_warn", "entity", "binary_sensor.knmi_waarschuwing"),
    ("weer", "knmi_notify", "bool", True),
    ("weer", "knmi_notify_targets", "notify", ["notify.mobile_app_iphone_van_jeroen", "notify.mobile_app_iphone_van_natalia"]),
    ("weer", "humidity", "entity", "sensor.knmi_luchtvochtigheid"),
    ("weer", "wind", "entity", "sensor.openweathermap_wind_speed"),
    ("weer", "wind_dir", "entity", "sensor.openweathermap_wind_bearing"),
    ("weer", "feels", "entity", "sensor.openweathermap_feels_like_temperature"),
    ("weer", "pressure", "entity", "sensor.openweathermap_pressure"),
    ("weer", "cloud_cover", "entity", "sensor.openweathermap_cloud_coverage"),
    ("weer", "rain_chance", "entity", "sensor.regenkans_1d"),
    ("weer", "rain_today", "entity", "sensor.knmi_neerslag_vandaag"),
    ("weer", "rain_2h", "entity", "sensor.neerslagverwachting_totaal"),
    ("weer", "radar", "entity", "camera.buienradar"),
    ("weer", "stook", "entity", "sensor.stookwijzer_advies_code"),
    # Batterij
    ("batterij", "soc", "entity", "sensor.anker_solix_solarbank_max_ac_526_soc"),
    ("batterij", "batt_in", "entity", "sensor.anker_solix_solarbank_max_ac_526_laadvermogen_van_de_batterij"),
    ("batterij", "batt_out", "entity", "sensor.anker_solix_solarbank_max_ac_526_ontlaadvermogen_van_de_batterij"),
    ("batterij", "batt_mode", "entity", "select.anker_solix_solarbank_max_ac_526_bedrijfsmodus_apparaat_werkt_in_externe_modus"),
    ("batterij", "batt_status", "entity", "sensor.anker_solix_solarbank_max_ac_526_apparaatstatus"),
    ("batterij", "batt_full", "entity", "sensor.batterij_batterij_vol_over"),
    ("batterij", "batt_empty", "entity", "sensor.batterij_batterij_leeg_over"),
    ("batterij", "batt_val_day", "entity", "sensor.batterij_waarde_vandaag"),
    ("batterij", "batt_val_month", "entity", "sensor.batterij_waarde_deze_maand"),
    ("batterij", "batt_val_total", "entity", "sensor.batterij_waarde_totaal"),
    # Energie
    ("energie", "load", "entity", "sensor.werkelijk_huisverbruik"),
    ("energie", "grid_import", "entity", "sensor.power_consumed"),
    ("energie", "grid_export", "entity", "sensor.power_produced"),
    ("energie", "solar_now", "entity", "sensor.solaredge_zolder_ac_power"),
    ("energie", "price_now", "entity", "sensor.nextenergy_huidige_prijs"),
    ("energie", "price_base", "entity", "sensor.nord_pool_nl_huidige_prijs"),
    ("energie", "price_feed", "entity", "sensor.nextenergy_terugleverprijs"),
    ("energie", "gas_price", "entity", "sensor.nextenergy_gasprijs"),
    ("energie", "co2", "entity", "sensor.electricity_maps_co2_intensiteit"),
    ("energie", "fossil", "entity", "sensor.electricity_maps_elektriciteitsnet_percentage_fossiele_brandstoffen"),
    ("energie", "power_today", "entity", "sensor.stroom_vandaag"),
    ("energie", "gas_today", "entity", "sensor.gas_vandaag"),
    ("energie", "water_today", "entity", "sensor.water_vandaag"),
    ("energie", "feed_today", "entity", "sensor.teruglevering_vandaag_tot"),
    ("energie", "self_use", "entity", "sensor.zelfconsumptie_percentage"),
    ("energie", "fc_today", "entities", ["sensor.energy_production_today_2", "sensor.energy_production_today_3"]),
    ("energie", "fc_tomorrow", "entities", ["sensor.energy_production_tomorrow_2", "sensor.energy_production_tomorrow_3"]),
    ("energie", "stats_import", "entities", ["sensor.energy_consumed_tariff_1", "sensor.energy_consumed_tariff_2"]),
    ("energie", "stats_export", "entities", ["sensor.energy_produced_tariff_1", "sensor.energy_produced_tariff_2"]),
    ("energie", "stats_solar", "entities", ["sensor.solaredge_zolder_ac_energy_kwh"]),
    ("energie", "stats_batt_in", "entities", ["sensor.anker_solix_solarbank_max_ac_526_laadenergie_van_de_batterij"]),
    ("energie", "stats_batt_out", "entities", ["sensor.anker_solix_solarbank_max_ac_526_ontlaadenergie_van_de_batterij"]),
    ("energie", "month_overview", "bool", True),
    ("energie", "cost_power", "entities", ["sensor.energy_consumed_tariff_1_cost", "sensor.energy_consumed_tariff_2_cost"]),
    ("energie", "cost_feed", "entities", ["sensor.energy_produced_tariff_1_compensation", "sensor.energy_produced_tariff_2_compensation"]),
    ("energie", "cost_gas", "entities", ["sensor.gas_consumed_cost"]),
    ("energie", "cost_water", "entities", ["sensor.watermeter_totaal_water_verbruik_cost"]),
    ("energie", "stats_gas", "entities", ["sensor.gas_consumed"]),
    ("energie", "stats_water", "entities", ["sensor.watermeter_totaal_water_verbruik"]),
    ("energie", "airco_today", "entity", "sensor.huiskamer_air_conditioning_energy_today"),
    ("energie", "airco_month", "entity", "sensor.air_conditioning_energie_deze_maand"),
    ("energie", "airco_prev_month", "entity", "sensor.air_conditioning_energie_vorige_maand"),
    ("energie", "pellet_today", "entity", "sensor.meterkast_smart_house_heating_pellet_estimated_pellet_bags_today"),
    ("energie", "pellet_bag_price", "number:0:20:0.05", 6.5),
    # Zon & huis
    ("zon_huis", "sun", "entity", "sun.sun"),
    ("zon_huis", "sun_rise", "entity", "sensor.sun_next_rising"),
    ("zon_huis", "sun_set", "entity", "sensor.sun_next_setting"),
    ("zon_huis", "sun_elev", "entity", "sensor.sun_solar_elevation"),
    ("zon_huis", "sun_azimuth", "entity", "sensor.sun_solar_azimuth"),
    ("zon_huis", "waste_next", "entity", "sensor.hvc_eerstvolgende"),
    ("zon_huis", "waste_tomorrow", "entity", "sensor.hvc_morgen"),
    ("zon_huis", "waste_gft", "entity", "sensor.hvc_gft"),
    ("zon_huis", "waste_pmd", "entity", "sensor.hvc_pmd"),
    ("zon_huis", "waste_papier", "entity", "sensor.hvc_papier"),
    ("zon_huis", "vacuum", "entity", "vacuum.roborock_s6_maxv"),
    ("zon_huis", "vacuum_last", "entity", "sensor.roborock_s6_maxv_einde_laatste_schoonmaak"),
    ("zon_huis", "vacuum_batt", "entity", "sensor.roborock_s6_maxv_batterij"),
]

LEGACY_SCENES = ["welkom", "comfort", "weer", "radar", "batterij", "stroom", "prijzen", "zonverbruik", "zon", "huis"]

SECTIONS: list[str] = list(dict.fromkeys(s for s, *_ in OPTIONS))


def empty_value(kind: str) -> object:
    """Waarde voor een leeggemaakt veld."""
    if kind in ("entities", "scenes", "notify"):
        return []
    if kind == "bool":
        return False
    return ""


def default_options() -> dict[str, dict[str, object]]:
    """Standaardopties, gegroepeerd per sectie."""
    out: dict[str, dict[str, object]] = {s: {} for s in SECTIONS}
    for section, key, _kind, default in OPTIONS:
        out[section][key] = list(default) if isinstance(default, list) else default
    return out


CLEARABLE = {"entity", "entities", "media_player", "text_opt", "textarea", "notify"}


def flatten(options: dict) -> dict[str, object]:
    """Zet opgeslagen (geneste) opties om naar één platte dict.

    In een opgeslagen sectie betekent een ontbrekend entity-veld "leeggemaakt";
    een ontbrekende schakelaar/getal/tekst is een nieuwere optie en krijgt de
    standaardwaarde. Een nooit opgeslagen sectie krijgt de standaardwaarden.
    """
    flat: dict[str, object] = {}
    for section, key, kind, default in OPTIONS:
        saved = options.get(section)
        known = options.get("_keys")
        if isinstance(saved, dict) and key in saved:
            flat[key] = saved[key]
        elif isinstance(saved, dict) and isinstance(known, list):
            # opgeslagen met sleutellijst: bekend veld ontbreekt = leeggemaakt, onbekend = nieuwe optie
            flat[key] = empty_value(kind) if key in known else (list(default) if isinstance(default, list) else default)
        elif isinstance(saved, dict) and kind in CLEARABLE and kind != "textarea":
            # leegmaakbaar veld ontbreekt in een opgeslagen sectie: bewust leeggemaakt
            flat[key] = empty_value(kind)
        else:
            # verplicht veld (getal, schakelaar, tekst) ontbreekt: optie is na het opslaan toegevoegd
            flat[key] = list(default) if isinstance(default, list) else default
    # scènes die bestonden toen de opties werden opgeslagen; nieuwere scènes staan standaard aan
    flat["scenes_known"] = options.get("_scenes", LEGACY_SCENES)
    return flat
