/*! Thuis TV kaarten v0.16.0 — https://github.com/Joeniie/thuis-tv
 *  GEGENEREERD door tools/build.py uit src/ — niet met de hand bewerken. */
const THUIS_TV_VERSION = "0.16.0";
const THUIS_TV_DEFAULTS = {"houseName": "THUIS", "sceneSeconds": 16, "scenes": ["welkom", "thuis", "comfort", "weer", "radar", "batterij", "stroom", "prijzen", "zonverbruik", "zon", "huis"], "batteryKwh": 7.0, "nordpoolEntry": "01KVB0E8BTRC2WXTD23Y4DX27B", "nordpoolArea": "NL", "fallbackSurcharge": 0.164, "hideHeader": true, "newsFeed": "https://feeds.nos.nl/nosnieuwsalgemeen", "newsCount": 6, "quickActions": ["scene.verlichting_normaal", "scene.verlichting_helder", "scene.duidelijk", "script.verlichting_veranda_aan", "script.skyradio"], "appliances": "Vaatwasser: 3 uur, 0.9 kWh, startuitstel\nWasmachine: 2 uur, 0.8 kWh, startuitstel\nDroger: 2.5 uur, 2 kWh, klaar voor 23:00", "dayLayout": true, "eveningFrom": 17, "goodnight": true, "goodnightFrom": 21, "goodnightKeep": [], "climateToggles": [], "climateScripts": ["script.cv_radiatoren_maximaal_1_uur"], "energyToggles": [], "cameras": [], "rtspCameras": "", "covers": [], "lightLayout": "Woonkamer: light.woonkamer_lightener, light.plafond_lamp_licht\nEethoek: light.eethoek_eethoek\nKeuken: light.keuken\nGang beneden: light.gang_all, input_boolean.gang_kerstsfeer_gang", "lightScenes": "scene.verlichting_normaal: Relax\nscene.verlichting_helder: Normaal\nscene.duidelijk: Duidelijk", "lightAutoRest": false, "showPresence": true, "houseUp": "Slaapkamer: light.slaapkamer\nIvy: light.ivy\nLiam: light.baby_kamer", "houseDown": "Woonkamer: light.woonkamer_lightener, light.plafond_lamp_licht\nEethoek: light.eethoek_eethoek\nKeuken: light.keuken\nGang: light.gang_all", "lightExclude": [], "doors": [], "radioStations": "Sky Radio\nNPO Radio 2\nNPO 3FM\nRMF MAXX\nRadio Eska", "mediaPlayers": ["media_player.q_series_soundbar_2"], "soundbar": "media_player.huiskamer_soundbar_192_168_86_153", "soundbarSources": "E_ARC: TV\nWIFI_IDLE: Wifi\nBT: Bluetooth\nHDMI_IN1: HDMI", "mediaRecent": true, "castTarget": "", "keepAlive": true, "activeEntity": "", "lock": "lock.voordeur", "lockBatt": "sensor.voordeur_batterij", "alarm": "alarm_control_panel.thuis_security_mode", "doorsOpen": "sensor.deuren_open", "lightsOn": "sensor.verlichting_status", "vacation": "input_boolean.vakantie_modus", "persons": [], "attentionNotify": true, "attentionNotifyTargets": ["notify.mobile_app_iphone_van_jeroen", "notify.mobile_app_iphone_van_natalia"], "attentionDelay": 10, "tempIn": "sensor.pelletkachel_air_temperature", "tempOut": "sensor.knmi_temperatuur", "target": "input_number.gewenste_kamertemperatuur", "pellet": "climate.pelletkachel", "pelletStatus": "sensor.pelletkachel_status", "pelletPower": "number.pelletkachel_power", "pelletShowPower": false, "pelletStock": "number.meterkast_smart_house_heating_pellet_pellet_bags_in_stock", "pelletDaysLow": 3, "airco": "climate.air_conditioning_huiskamer", "radiators": ["climate.radiator_huiskamer", "climate.radiator_gang", "climate.radiator_badkamer", "climate.radiator_slaapkamer", "climate.radiator_slaapkamer_gasten", "climate.radiator_zolder"], "heaters": ["climate.readywarm_thermal_2", "climate.verwarming_liam"], "heatAdvice": "sensor.meterkast_smart_house_heating_pellet_recommended_source", "heatOverride": "input_boolean.pelletkachel_schema_negeren", "heatPellet": "sensor.meterkast_smart_house_heating_pellet_boiler_heat_price", "heatAirco": "sensor.meterkast_smart_house_heating_pellet_heat_pump_airco_heat_price", "cop": "sensor.meterkast_smart_house_heating_pellet_estimated_cop", "weather": "weather.knmi_thuis", "weatherAlt": "weather.openweathermap", "knmiText": "sensor.knmi_weersverwachting", "knmiCode": "sensor.knmi_weercode", "knmiWarn": "binary_sensor.knmi_waarschuwing", "knmiNotify": true, "knmiNotifyTargets": ["notify.mobile_app_iphone_van_jeroen", "notify.mobile_app_iphone_van_natalia"], "humidity": "sensor.knmi_luchtvochtigheid", "wind": "sensor.openweathermap_wind_speed", "windDir": "sensor.openweathermap_wind_bearing", "feels": "sensor.openweathermap_feels_like_temperature", "pressure": "sensor.openweathermap_pressure", "cloudCover": "sensor.openweathermap_cloud_coverage", "rainChance": "sensor.regenkans_1d", "rainToday": "sensor.knmi_neerslag_vandaag", "rain2h": "sensor.neerslagverwachting_totaal", "radar": "camera.buienradar", "stook": "sensor.stookwijzer_advies_code", "soc": "sensor.anker_solix_solarbank_max_ac_526_soc", "battIn": "sensor.anker_solix_solarbank_max_ac_526_laadvermogen_van_de_batterij", "battOut": "sensor.anker_solix_solarbank_max_ac_526_ontlaadvermogen_van_de_batterij", "battMode": "select.anker_solix_solarbank_max_ac_526_bedrijfsmodus_apparaat_werkt_in_externe_modus", "battStatus": "sensor.anker_solix_solarbank_max_ac_526_apparaatstatus", "battFull": "sensor.batterij_batterij_vol_over", "battEmpty": "sensor.batterij_batterij_leeg_over", "battValDay": "sensor.batterij_waarde_vandaag", "battValMonth": "sensor.batterij_waarde_deze_maand", "battValTotal": "sensor.batterij_waarde_totaal", "load": "sensor.werkelijk_huisverbruik", "gridImport": "sensor.power_consumed", "gridExport": "sensor.power_produced", "solarNow": "sensor.solaredge_zolder_ac_power", "priceNow": "sensor.nextenergy_huidige_prijs", "priceBase": "sensor.nord_pool_nl_huidige_prijs", "priceFeed": "sensor.nextenergy_terugleverprijs", "gasPrice": "sensor.nextenergy_gasprijs", "co2": "sensor.electricity_maps_co2_intensiteit", "fossil": "sensor.electricity_maps_elektriciteitsnet_percentage_fossiele_brandstoffen", "powerToday": "sensor.stroom_vandaag", "gasToday": "sensor.gas_vandaag", "waterToday": "sensor.water_vandaag", "feedToday": "sensor.teruglevering_vandaag_tot", "selfUse": "sensor.zelfconsumptie_percentage", "fcToday": ["sensor.energy_production_today_2", "sensor.energy_production_today_3"], "fcTomorrow": ["sensor.energy_production_tomorrow_2", "sensor.energy_production_tomorrow_3"], "statsImport": ["sensor.energy_consumed_tariff_1", "sensor.energy_consumed_tariff_2"], "statsExport": ["sensor.energy_produced_tariff_1", "sensor.energy_produced_tariff_2"], "statsSolar": ["sensor.solaredge_zolder_ac_energy_kwh"], "statsBattIn": ["sensor.anker_solix_solarbank_max_ac_526_laadenergie_van_de_batterij"], "statsBattOut": ["sensor.anker_solix_solarbank_max_ac_526_ontlaadenergie_van_de_batterij"], "monthOverview": true, "costPower": ["sensor.energy_consumed_tariff_1_cost", "sensor.energy_consumed_tariff_2_cost"], "costFeed": ["sensor.energy_produced_tariff_1_compensation", "sensor.energy_produced_tariff_2_compensation"], "costGas": ["sensor.gas_consumed_cost"], "costWater": ["sensor.watermeter_totaal_water_verbruik_cost"], "statsGas": ["sensor.gas_consumed"], "statsWater": ["sensor.watermeter_totaal_water_verbruik"], "aircoToday": "sensor.huiskamer_air_conditioning_energy_today", "aircoMonth": "sensor.air_conditioning_energie_deze_maand", "aircoPrevMonth": "sensor.air_conditioning_energie_vorige_maand", "pelletToday": "sensor.meterkast_smart_house_heating_pellet_estimated_pellet_bags_today", "pelletBagPrice": 6.5, "sun": "sun.sun", "sunRise": "sensor.sun_next_rising", "sunSet": "sensor.sun_next_setting", "sunElev": "sensor.sun_solar_elevation", "sunAzimuth": "sensor.sun_solar_azimuth", "wasteNext": "sensor.hvc_eerstvolgende", "wasteTomorrow": "sensor.hvc_morgen", "wasteGft": "sensor.hvc_gft", "wastePmd": "sensor.hvc_pmd", "wastePapier": "sensor.hvc_papier", "vacuum": "vacuum.roborock_s6_maxv", "vacuumLast": "sensor.roborock_s6_maxv_einde_laatste_schoonmaak", "vacuumBatt": "sensor.roborock_s6_maxv_batterij"};
const THUIS_TV_CSS = "\n:host{\n  --ink:#f4f6f8; --dim:rgba(235,242,248,.62); --faint:rgba(235,242,248,.38);\n  --glass:rgba(10,20,32,.46); --glass2:rgba(14,28,44,.62); --line:rgba(255,255,255,.12);\n  --green:#7fe0a8; --amber:#ffc65c; --red:#ff7a6b; --blue:#7cc4ff; --violet:#b9a2ff; --sun:#ffd35c;\n}\n*{box-sizing:border-box;margin:0;padding:0}\n:host{display:block;position:relative;width:100%;overflow:hidden;background:#000;font-family:Inter,Roboto,\"Segoe UI\",system-ui,sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased;user-select:none}\n#wrap{position:absolute;inset:0;overflow:hidden}\n#stage{position:absolute;left:50%;top:50%;width:1920px;height:1080px;transform-origin:50% 50%;overflow:hidden;background:#0b1622}\n#sky{position:absolute;inset:0;width:100%;height:100%}\n#mill{position:absolute;left:0;top:0;pointer-events:none}\n#fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n#rotor .xl{animation:twinkle 1.4s ease-in-out infinite alternate}\n@keyframes twinkle{from{opacity:.35}to{opacity:1}}\n#rotor{animation:spin 12s linear infinite;will-change:transform}\n@keyframes spin{to{transform:rotate(360deg)}}\n.clouds{position:absolute;inset:0;pointer-events:none;overflow:hidden}\n.cloud{position:absolute;border-radius:50%;background:rgba(255,255,255,.55);filter:blur(28px);animation:drift linear infinite}\n@keyframes drift{from{transform:translateX(-600px)}to{transform:translateX(2600px)}}\n#shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.28) 0%,rgba(0,0,0,.05) 30%,rgba(0,0,0,.25) 62%,rgba(0,0,0,.62) 100%),radial-gradient(120% 90% at 30% 60%,rgba(0,0,0,.25),transparent 70%)}\n#ui{position:absolute;inset:0;transition:transform 4s ease}\n\n/* top bar */\n#brand{position:absolute;left:64px;top:48px;display:flex;align-items:center;gap:16px}\n#brand .logo{position:relative;width:46px;height:46px;border-radius:12px;background:linear-gradient(135deg,#3b8ee8,#55d0c4);display:grid;place-items:center;box-shadow:0 4px 16px rgba(0,0,0,.3)}\n#brand .kb{position:absolute;right:-7px;bottom:-7px;width:22px;height:22px;border-radius:50%;border:2.5px solid #fff;display:none;place-items:center;font:900 13px/1 Inter,system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#brand .kb.on{display:grid}\n#brand .kb.pulse{animation:kbp 1.8s ease-in-out infinite}\n@keyframes kbp{0%,100%{box-shadow:0 0 0 0 var(--kc)}60%{box-shadow:0 0 0 8px transparent}}\n#brand .t1{font-size:17px;letter-spacing:.22em;font-weight:700}\n#brand .t2{font-size:12px;letter-spacing:.24em;color:var(--dim);margin-top:3px}\n#live{margin-left:10px;font-size:12px;font-weight:800;letter-spacing:.16em;padding:4px 10px;border-radius:6px;background:#e0413b;display:flex;gap:7px;align-items:center}\n#live.off{background:#6b7480}\n#live i{width:7px;height:7px;border-radius:50%;background:#fff;animation:blink 1.6s infinite}\n@keyframes blink{50%{opacity:.25}}\n#clock{position:absolute;right:64px;top:40px;text-align:right}\n#clock .time{font-size:64px;font-weight:700;letter-spacing:-.02em;line-height:1}\n#clock .date{font-size:17px;letter-spacing:.2em;color:var(--dim);margin-top:8px;text-transform:uppercase}\n\n/* scenes */\n.scene{position:absolute;left:64px;right:64px;top:150px;bottom:120px;opacity:0;transform:translateY(18px) scale(.995);transition:opacity 1.4s ease,transform 1.4s ease;pointer-events:none}\n.scene.on{opacity:1;transform:none}\n.kicker{font-size:14px;letter-spacing:.26em;color:var(--dim);text-transform:uppercase;font-weight:600;margin-bottom:10px}\n.h{font-size:66px;font-weight:700;letter-spacing:-.02em;line-height:1.05;text-shadow:0 2px 24px rgba(0,0,0,.35)}\n.h em{font-style:normal;color:var(--accent,var(--green))}\n.sub{font-size:22px;color:var(--dim);margin-top:12px;max-width:900px;line-height:1.4}\n.grid{display:grid;gap:16px}\n.tile{background:var(--glass);border:1px solid var(--line);border-radius:18px;padding:20px 22px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}\n.tile .l{font-size:12.5px;letter-spacing:.18em;color:var(--faint);text-transform:uppercase;font-weight:700}\n.tile .v{font-size:38px;font-weight:700;margin-top:8px;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.tile .v small{font-size:20px;color:var(--dim);font-weight:600;margin-left:4px}\n.tile .n{font-size:15px;color:var(--dim);margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.ok{color:var(--green)} .warn{color:var(--amber)} .bad{color:var(--red)} .cool{color:var(--blue)}\n.big{font-size:190px;font-weight:300;letter-spacing:-.05em;line-height:.9}\n.big sup{font-size:90px;vertical-align:top;margin-left:4px}\n.bar{position:absolute;left:0;right:0;bottom:0;background:var(--glass2);border:1px solid var(--line);border-radius:18px;padding:18px 24px;display:flex;align-items:center;gap:28px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}\n.bar .l{font-size:12.5px;letter-spacing:.18em;color:var(--faint);text-transform:uppercase;font-weight:700}\n.pill{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.1);font-size:16px;font-weight:600}\n.dot{width:10px;height:10px;border-radius:50%;display:inline-block}\nsvg text{font-family:inherit}\n\n/* ticker */\n#ticker{position:absolute;left:0;right:0;bottom:0;height:56px;background:rgba(6,12,20,.78);border-top:1px solid var(--line);display:flex;align-items:center;overflow:hidden}\n#ticker .tag{flex:none;height:100%;display:flex;align-items:center;padding:0 22px;background:#1f6fd1;font-weight:800;letter-spacing:.18em;font-size:15px;z-index:2}\n#tickwrap{flex:1;overflow:hidden;height:100%;position:relative}\n#tick{position:absolute;top:0;height:100%;display:flex;align-items:center;white-space:nowrap;font-size:19px;will-change:transform}\n#tick span{padding:0 22px}\n#tick b{color:var(--blue);font-weight:700;margin-right:8px;letter-spacing:.06em}\n#tick .sep{color:var(--faint);padding:0}\n#progress{position:absolute;left:0;bottom:56px;height:3px;background:var(--blue);opacity:.75;width:0}\n#dots{position:absolute;right:64px;bottom:76px;display:flex;gap:8px}\n#dots i{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.25);transition:all .4s}\n#dots i.on{background:#fff;width:22px;border-radius:4px}\n#paused{position:absolute;left:64px;bottom:76px;font-size:14px;letter-spacing:.2em;color:var(--amber);display:none}\n#msg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:var(--glass2);border:1px solid var(--line);border-radius:20px;padding:36px 44px;max-width:1100px;font-size:22px;line-height:1.5;display:none;z-index:10}\n#msg code{background:rgba(255,255,255,.1);padding:2px 8px;border-radius:6px;font-size:19px}\n";
const THUIS_TV_MARKUP = "<div id=\"wrap\"><div id=\"stage\">\n  <canvas id=\"sky\" width=\"1920\" height=\"1080\"></canvas>\n  <svg id=\"mill\" viewBox=\"0 0 1920 1080\" width=\"1920\" height=\"1080\"><g transform=\"translate(1010 628)\"><g id=\"rotor\"><g transform=\"rotate(0)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-110\" stroke-width=\"5\"/><rect x=\"-2\" y=\"-108\" width=\"16\" height=\"80\"/></g><g transform=\"rotate(90)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-110\" stroke-width=\"5\"/><rect x=\"-2\" y=\"-108\" width=\"16\" height=\"80\"/></g><g transform=\"rotate(180)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-110\" stroke-width=\"5\"/><rect x=\"-2\" y=\"-108\" width=\"16\" height=\"80\"/></g><g transform=\"rotate(270)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-110\" stroke-width=\"5\"/><rect x=\"-2\" y=\"-108\" width=\"16\" height=\"80\"/></g><circle r=\"6\"/></g></g></svg>\n  <div class=\"clouds\" id=\"clouds\"></div>\n  <canvas id=\"fx\" width=\"960\" height=\"540\"></canvas>\n  <div id=\"shade\"></div>\n  <div id=\"ui\">\n    <div id=\"brand\">\n      <div class=\"logo\"><svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 11l9-7 9 7\"/><path d=\"M5 10v10h14V10\"/><path d=\"M10 20v-6h4v6\"/></svg><span class=\"kb\"></span></div>\n      <div><div class=\"t1\" id=\"brandName\">THUIS</div><div class=\"t2\">HOME ASSISTANT</div></div>\n      <div id=\"live\"><i></i>LIVE</div>\n    </div>\n    <div id=\"clock\"><div class=\"time\" id=\"time\">--:--</div><div class=\"date\" id=\"date\"></div></div>\n    <div id=\"scenes\"></div>\n    <div id=\"dots\"></div>\n    <div id=\"paused\">\u23f8 GEPAUZEERD</div>\n    <div id=\"progress\"></div>\n  </div>\n  <div id=\"ticker\"><div class=\"tag\">THUIS</div><div id=\"tickwrap\"><div id=\"tick\"></div></div></div>\n  <div id=\"msg\"></div>\n</div>\n</div>";
const THUIS_BEDIENING_CSS = "/* ---------- Bediening: extra stijlen bovenop de TV-stijl ---------- */\n#sky,#fx{object-fit:cover}\n#topbar{position:absolute;left:40px;right:40px;top:calc(26px + var(--sat,0px));height:78px;display:flex;align-items:center;gap:24px}\n#topbar #brand{position:static}\n#topbar #clock{position:static;margin-left:auto;text-align:right}\n#topbar #clock .time{font-size:46px}\n#topbar #clock .date{font-size:13px;margin-top:4px}\n#tabs{display:flex;gap:6px;background:rgba(10,20,32,.5);border:1px solid var(--line);border-radius:999px;padding:6px;margin-left:28px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}\n#tabs button{all:unset;cursor:pointer;padding:13px 24px;border-radius:999px;font-size:18px;font-weight:650;color:var(--dim);display:flex;align-items:center;gap:9px;transition:background .25s,color .25s}\n#tabs button svg{width:20px;height:20px}\n#tabs button.on{background:rgba(255,255,255,.16);color:#fff}\n#content{position:absolute;left:40px;right:40px;top:calc(122px + var(--sat,0px));bottom:66px;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:12px}\n#content::-webkit-scrollbar{display:none}\n.page{animation:pagein .45s ease}\n@keyframes pagein{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n.card{background:var(--glass);border:1px solid var(--line);border-radius:22px;padding:22px 24px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}\n.card h3{font-size:14px;letter-spacing:.2em;color:var(--faint);text-transform:uppercase;font-weight:750;margin-bottom:14px;display:flex;align-items:center;gap:12px}\n.card h3 .spacer{flex:1}\n.row{display:flex;gap:16px;align-items:center}\n.cols{display:grid;gap:18px}\n.btn{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:58px;padding:0 22px;border-radius:16px;background:rgba(255,255,255,.1);font-size:18px;font-weight:650;color:#fff;transition:background .2s,transform .1s;white-space:nowrap}\n.btn:active{transform:scale(.96)}\n.btn.on{background:rgba(127,224,168,.22);color:var(--green)}\n.btn.warn{background:rgba(255,198,92,.2);color:var(--amber)}\n.btn.bad{background:rgba(255,122,107,.22);color:var(--red)}\n.btn.round{width:64px;min-height:64px;padding:0;border-radius:50%;font-size:30px;font-weight:400}\n.btn.small{min-height:44px;padding:0 16px;font-size:15px;border-radius:12px}\n.btn svg{width:22px;height:22px}\n.seg{display:flex;background:rgba(255,255,255,.07);border-radius:16px;padding:5px;gap:4px;flex-wrap:wrap}\n.seg .btn{min-height:50px;background:transparent;font-size:16px;padding:0 16px}\n.seg .btn.on{background:rgba(255,255,255,.18);color:#fff}\n.chips{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}\n.chips::-webkit-scrollbar{display:none}\n.chip{all:unset;cursor:pointer;flex:none;padding:11px 18px;border-radius:999px;background:rgba(255,255,255,.09);font-size:16px;font-weight:600;white-space:nowrap}\n.chip:active{background:rgba(255,255,255,.22)}\n.light{position:relative;overflow:hidden;cursor:pointer;border-radius:16px;background:rgba(255,255,255,.07);padding:16px 18px;min-height:86px;touch-action:pan-y;user-select:none}\n.light .fill{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,rgba(255,211,92,.38),rgba(255,211,92,.2));transition:width .3s}\n.light.on{background:rgba(255,211,92,.1)}\n.light .nm{position:relative;font-size:17px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.light .pc{position:relative;font-size:14px;color:var(--dim);margin-top:5px}\n.light.off .pc{color:var(--faint)}\n.light.na{opacity:.38}\n.light .ic{position:absolute;right:14px;top:14px;width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.12)}\n.light.on .ic{background:#ffd35c;box-shadow:0 0 18px #ffd35c}\n.switch{all:unset;cursor:pointer;width:66px;height:38px;border-radius:999px;background:rgba(255,255,255,.16);position:relative;flex:none;transition:background .25s}\n.switch::after{content:\"\";position:absolute;left:4px;top:4px;width:30px;height:30px;border-radius:50%;background:#fff;transition:transform .25s}\n.switch.on{background:var(--green)}\n.switch.on::after{transform:translateX(28px)}\n.toggle-row{display:flex;align-items:center;gap:16px;padding:14px 0;border-top:1px solid var(--line)}\n.toggle-row:first-of-type{border-top:0}\n.toggle-row .t{flex:1;font-size:18px;font-weight:600}\n.toggle-row .s{font-size:14px;color:var(--faint)}\n.stepper{display:flex;align-items:center;gap:18px}\n.stepper .val{font-size:54px;font-weight:300;min-width:150px;text-align:center;letter-spacing:-.02em}\n.stepper .val small{font-size:24px;color:var(--dim)}\n.cam{position:relative;border-radius:18px;overflow:hidden;background:#0c1724;aspect-ratio:16/9;cursor:pointer;border:1px solid var(--line)}\n.cam img{width:100%;height:100%;object-fit:cover;display:block}\n.cam .lbl{position:absolute;left:12px;bottom:10px;padding:5px 12px;border-radius:999px;background:rgba(0,0,0,.55);font-size:15px;font-weight:650}\n.cam .na{position:absolute;inset:0;display:grid;place-items:center;color:var(--faint);font-size:16px}\n#overlay{position:absolute;inset:0;background:rgba(0,0,0,.82);display:none;align-items:center;justify-content:center;z-index:20;padding:60px}\n#overlay.on{display:flex}\n#overlay .camwrap{position:relative;max-width:100%;max-height:100%;display:flex;align-items:center;justify-content:center}\n#overlay img,#overlay video{max-width:100%;max-height:100%;border-radius:18px;display:block}\n#overlay .live{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .3s;background:#000}\n#overlay .camwrap.on .live{opacity:1}\n#overlay .camstat{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);padding:4px 12px;border-radius:999px;background:rgba(0,0,0,.6);color:#cfd8e3;font-size:13px;font-weight:600;white-space:nowrap}\n#overlay .livebadge{position:absolute;left:14px;top:12px;padding:4px 10px;border-radius:8px;background:#d33;color:#fff;font-size:13px;font-weight:800;letter-spacing:.08em;opacity:0;transition:opacity .3s}\n#overlay .camwrap.on .livebadge{opacity:1}\n#overlay .close{position:absolute;right:40px;top:30px}\n#toast{position:absolute;left:50%;bottom:90px;transform:translateX(-50%) translateY(20px);background:rgba(20,30,44,.95);border:1px solid var(--line);padding:16px 26px;border-radius:16px;font-size:18px;opacity:0;transition:all .3s;z-index:30;pointer-events:none}\n#toast.on{opacity:1;transform:translateX(-50%)}\n#toast.err{border-color:rgba(255,122,107,.6)}\n.flow{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}\n.flow .tile .v{font-size:34px}\n.news-item{display:flex;gap:16px;align-items:baseline;padding:12px 0;border-top:1px solid var(--line)}\n.news-item:first-of-type{border-top:0}\n.news-item .ago{width:64px;flex:none;text-align:right;font-size:14px;color:var(--faint);font-weight:600}\n.news-item .tt{font-size:19px;font-weight:600;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.tile.tap{cursor:pointer}\n.tile.tap:active{transform:scale(.98)}\n.empty{color:var(--faint);font-size:16px;padding:8px 0}\n\n/* ---------- Telefoon (staand): virtuele breedte 440 ---------- */\n.m #topbar{left:16px;right:16px;top:calc(14px + var(--sat,0px));height:52px;gap:10px}\n.m #brand .logo{width:38px;height:38px;border-radius:10px}\n.m #brand .t1{font-size:14px}\n.m #brand .t2{font-size:9px;letter-spacing:.12em}\n.m #brand .hn{display:none}\n.m #topbar #clock .date{white-space:nowrap}\n.m #live{font-size:10px;padding:3px 7px;margin-left:4px}\n.m #topbar #clock .time{font-size:32px}\n.m #topbar #clock .date{font-size:10px;letter-spacing:.14em}\n.m #tabs{position:absolute;left:0;right:0;bottom:0;margin:0;border-radius:0;border:0;border-top:1px solid var(--line);padding:8px 6px 22px;justify-content:space-around;background:rgba(8,16,26,.88);z-index:5}\n.m #tabs button{flex-direction:column;gap:4px;padding:8px 4px;font-size:11px;border-radius:14px;flex:1;justify-content:center;text-align:center}\n.m #tabs button svg{width:24px;height:24px}\n.m #tabs button.on{background:rgba(255,255,255,.12)}\n.m #content{left:14px;right:14px;top:calc(78px + var(--sat,0px));bottom:126px}\n.m #ticker{bottom:84px;height:40px}\n.m #ticker .tag{padding:0 12px;font-size:12px}\n.m #tick{font-size:15px}\n.m #tick span{padding:0 14px}\n.m .card{padding:18px 18px;border-radius:20px}\n.m .cols,.m .grid{gap:12px}\n.m .cols{margin-bottom:12px}\n.m .tile{padding:15px 16px}\n.m .tile .v{font-size:30px}\n.m .flow .tile .v{font-size:28px}\n.m .stepper{gap:12px}\n.m .stepper .val{font-size:46px;min-width:110px}\n.m .btn.round{width:60px;min-height:60px}\n.m .seg .btn{padding:0 12px;font-size:15px}\n.m .news-item .tt{font-size:17px}\n.m .light{min-height:80px;padding:14px 14px}\n.m #toast{bottom:150px;font-size:16px;max-width:90%;text-align:center}\n.m #overlay{padding:20px}\n.m .kicker{font-size:12px}\n.m .sub{font-size:19px !important}\n\n\n\n/* lange teksten mogen een kolom nooit breder maken dan het scherm */\n.cols>*,.grid>*,.card{min-width:0}\n#aandacht.flash .card,#aandacht.card.flash{box-shadow:0 0 0 3px rgba(255,198,92,.8);transition:box-shadow .4s}\n\n/* Media */\n.cut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;min-width:0}\n.art{position:relative;flex:none;display:grid;place-items:center;overflow:hidden;font-weight:850;letter-spacing:-.02em;color:#fff;box-shadow:0 8px 22px rgba(0,0,0,.3)}\n.art img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#fff}\n.stations{display:grid;gap:12px}\n.station{all:unset;box-sizing:border-box;cursor:pointer;min-width:0;border-radius:20px;padding:16px 6px 14px;background:rgba(255,255,255,.06);display:grid;justify-items:center;gap:10px;transition:background .2s,transform .1s}\n.station:active{transform:scale(.96)}\n.station>span{font-size:14.5px;font-weight:650;max-width:100%;text-align:center;overflow-wrap:anywhere;line-height:1.2}\n.station.on{background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 2px var(--green)}\n.station.na{opacity:.45}\n.recent{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:14px;padding:8px;border-radius:14px;min-width:0;width:100%}\n.recent:active{background:rgba(255,255,255,.1)}\n.recent .tx{flex:1;min-width:0}\n.recent b{font-size:17px;font-weight:650}\n.recent small{font-size:14px;color:var(--faint);margin-top:2px}\n.recent .go{width:22px;height:22px;color:var(--dim);flex:none}\n.vol{flex:1;cursor:pointer;padding:16px 0;margin:-16px 0;touch-action:pan-y;user-select:none}\n.vol .track{height:10px;border-radius:9px;background:rgba(255,255,255,.12)}\n.vol .fill{position:relative;height:100%;border-radius:9px;background:#fff}\n.vol .fill::after{content:\"\";position:absolute;right:-13px;top:50%;margin-top:-13px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.4)}\n.eq{display:inline-flex;gap:3px;align-items:flex-end;height:16px;flex:none}\n.eq i{width:3px;height:100%;border-radius:2px;background:var(--green);transform-origin:bottom;animation:eq 1.1s ease-in-out infinite alternate}\n.eq i:nth-child(1){animation-delay:-.2s}.eq i:nth-child(2){animation-delay:-.9s}.eq i:nth-child(3){animation-delay:-.5s}.eq i:nth-child(4){animation-delay:-1.3s}\n@keyframes eq{from{transform:scaleY(.25)}to{transform:scaleY(1)}}\n@media (prefers-reduced-motion:reduce){.eq i{animation:none;transform:scaleY(.6)}}\n#topbar #clock .date{white-space:nowrap}\n#tabs button{padding-left:20px;padding-right:20px}\n.m #tabs button{min-width:0;padding-left:0;padding-right:0}\n.btn.round[data-act=playpause] svg{width:32px;height:32px}\n\n/* Nieuws lezen */\nbutton.news-item{all:unset;box-sizing:border-box;width:100%;cursor:pointer;display:flex;gap:16px;align-items:baseline;padding:12px 0;border-top:1px solid var(--line)}\nbutton.news-item:first-of-type{border-top:0}\nbutton.news-item:active .tt{opacity:.6}\nbutton.news-item:focus-visible{outline:2px solid var(--line);outline-offset:4px;border-radius:6px}\n#tick [data-act]{cursor:pointer}\n.artback{position:absolute;inset:0}\n.article{position:relative;display:flex;flex-direction:column;width:min(780px,100%);max-height:100%;background:#142033;border:1px solid var(--line);border-radius:22px;overflow:hidden}\n.arthead{flex:none;display:flex;align-items:center;gap:14px;padding:12px 12px 12px 28px;font-size:15px;color:var(--dim);border-bottom:1px solid var(--line)}\n.arthead span{flex:1;min-width:0}\n.arthead .btn.round{width:48px;min-height:48px;font-size:20px}\n.artbody{overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:24px 28px 30px}\n#overlay .artbody img{width:100%;max-height:none;aspect-ratio:16/9;object-fit:cover;border-radius:14px;margin-bottom:22px}\n.artbody h2{font-size:32px;line-height:1.18;letter-spacing:-.015em;font-weight:700;margin:0 0 18px;text-wrap:balance}\n.artbody h4{font-size:21px;line-height:1.3;font-weight:700;margin:26px 0 8px}\n.artbody p{font-size:19px;line-height:1.6;margin:0 0 16px;color:#dde5ef;overflow-wrap:anywhere}\n.artbody p.li{padding-left:22px;position:relative}\n.artbody p.li::before{content:\"\u2022\";position:absolute;left:4px}\n.artbody a.btn{margin-top:10px;text-decoration:none}\n.m #overlay:has(.article){padding:calc(14px + var(--sat,0px)) 10px 14px}\n.m .arthead{padding-left:20px}\n.m .artbody{padding:18px 20px 26px}\n.m .artbody h2{font-size:26px}\n.m .artbody p{font-size:18px}\n\n/* Welterusten */\n.goodnight{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:18px;width:100%;margin-top:20px;padding:16px 20px;border-radius:22px;background:linear-gradient(100deg,#3a4a86,#2a3565);border:1px solid rgba(190,205,255,.22);transition:transform .1s}\n.goodnight:active{transform:scale(.98)}\n.goodnight:focus-visible{outline:3px solid #cdd7f3;outline-offset:3px}\n.moon{flex:none;width:54px;height:54px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.13);color:#ffe3a0}\n.moon svg{width:28px;height:28px}\n.goodnight .tx,.step span{flex:1;min-width:0}\n.goodnight b{display:block;font-size:21px;font-weight:700}\n.goodnight small{display:block;font-size:16px;color:#cdd7f3;margin-top:3px}\n.article.gn{width:min(560px,100%)}\n.gn .moon{width:64px;height:64px;background:linear-gradient(140deg,#3a4a86,#2a3565);margin-bottom:18px}\n.gn .artbody h2{margin:0 0 6px}\n.gn .artbody .lead{color:var(--dim);font-size:18px;line-height:1.45;margin:0 0 16px;min-height:26px}\n.step{display:flex;align-items:center;gap:14px;padding:12px 0;border-top:1px solid var(--line)}\n.step.ok,.step.bad,.step.warn{color:#fff}\n.step i{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font:900 16px/1 Inter,system-ui,sans-serif;background:rgba(255,255,255,.1);color:var(--dim)}\n.step.ok i{background:rgba(127,224,168,.18);color:var(--green)}\n.step.bad i,.step.warn i,.step.wait i{background:rgba(255,198,92,.2);color:var(--amber)}\n.step.busy i{box-sizing:border-box;background:none;border:3px solid rgba(255,255,255,.16);border-top-color:#fff;animation:gnspin 1s linear infinite}\n@keyframes gnspin{to{transform:rotate(360deg)}}\n@media (prefers-reduced-motion:reduce){.step.busy i{animation-duration:4s}}\n.step b{display:block;font-size:18px;font-weight:650}\n.step small{display:block;font-size:15px;color:var(--dim);margin-top:2px}\n.gnbtns{display:flex;gap:12px;margin-top:18px}\n.gnbtns .btn{flex:1;min-width:0;padding:0 12px;font-size:17px}\n\n/* Overzicht per dagdeel */\n.rcol>:first-child{margin-top:0!important}\n.lrow{display:flex;align-items:center;gap:14px;padding:13px 0;border-top:1px solid var(--line)}\n.list h3+.lrow{border-top:0;padding-top:0}\n.list .lrow:last-child{padding-bottom:0}\n.lrow .ic{flex:none;width:36px;display:grid;place-items:center;font-size:24px}\n.lrow .tx{flex:1;min-width:0}\n.lrow b{display:block;font-size:18px;font-weight:650}\n.lrow small{display:block;font-size:15px;color:var(--dim);margin-top:2px}\n.chip.st{font-size:17px;padding:13px 18px}\n.chip.st.on{background:rgba(127,224,168,.22);color:var(--green)}\n.chip.st.stop{background:#fff;color:#0b1426}\n\n/* Maandoverzicht */\n.goodnight.month{background:linear-gradient(100deg,#23605a,#1c3f57)}\n.mnav .spacer{flex:1}\n.mnav{gap:10px;margin-bottom:18px;font-size:18px;font-weight:650}\n.mnav .btn.round{width:48px;min-height:48px;font-size:21px;flex:none}\n.mnav .btn[disabled]{opacity:.3;pointer-events:none}\n.mbar{display:flex;gap:4px;height:22px;margin:2px 0 14px}\n.mbar i{border-radius:6px;min-width:5px}\n.mrow{display:flex;align-items:baseline;gap:12px;padding:12px 0;border-top:1px solid var(--line)}\n.mrow:last-child{padding-bottom:0}\nh3+.mrow{border-top:0;padding-top:0}\n.mrow>span:first-child{flex:1;min-width:0;font-size:18px;font-weight:600}\n.mrow>span:last-child{text-align:right}\n.mrow b{font-size:20px;font-weight:700}\n.mrow small{display:block;font-size:14px;margin-top:2px}\n.dot{display:inline-block;width:11px;height:11px;border-radius:4px;margin-right:9px}\n.mnote{font-size:16px;line-height:1.55;color:var(--dim);margin-top:10px}\n.mchart{width:100%;display:block}\n.mchart [data-act]{cursor:pointer;-webkit-tap-highlight-color:transparent}\n.mday{display:flex;align-items:center;gap:10px;min-height:64px;margin-top:10px;padding:8px;border-radius:16px;background:rgba(255,255,255,.06);box-sizing:border-box}\n.mday .hint{flex:1;text-align:center;font-size:16px;color:var(--dim)}\n.mday .btn.round{width:44px;min-height:44px;font-size:20px;flex:none}\n.mday .btn[disabled]{opacity:.3;pointer-events:none}\n.mday .tx{flex:1;min-width:0;text-align:center}\n.mday b{display:block;font-size:18px;font-weight:700}\n.mday small{display:block;font-size:14px;line-height:1.35;color:var(--dim);margin-top:2px}\n.lrow .ic{position:relative}\n.lrow.better small{color:var(--amber)}\n.excl{position:absolute;right:-6px;top:-9px;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--amber);color:#2b1c00;font:900 15px/1 Inter,system-ui,sans-serif;box-shadow:0 0 0 4px rgba(255,198,92,.25)}\n.lmove{font-size:15px;color:var(--dim)}\nbutton.lmove{flex:none;background:var(--amber);color:#2b1c00;font-weight:700}\n.m .lrow.better{flex-wrap:wrap}\n.m .lmove{flex:1 0 100%}\n";
const THUIS_BEDIENING_MARKUP = "<div id=\"wrap\"><div id=\"stage\">\n  <canvas id=\"sky\" width=\"1920\" height=\"1080\"></canvas>\n  <svg id=\"mill\" viewBox=\"0 0 1920 1080\" width=\"1920\" height=\"1080\"><g transform=\"translate(1010 628)\"><g id=\"rotor\"><g transform=\"rotate(0)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-110\" stroke-width=\"5\"/><rect x=\"-2\" y=\"-108\" width=\"16\" height=\"80\"/></g><g transform=\"rotate(90)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-110\" stroke-width=\"5\"/><rect x=\"-2\" y=\"-108\" width=\"16\" height=\"80\"/></g><g transform=\"rotate(180)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-110\" stroke-width=\"5\"/><rect x=\"-2\" y=\"-108\" width=\"16\" height=\"80\"/></g><g transform=\"rotate(270)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-110\" stroke-width=\"5\"/><rect x=\"-2\" y=\"-108\" width=\"16\" height=\"80\"/></g><circle r=\"6\"/></g></g></svg>\n  <div class=\"clouds\" id=\"clouds\"></div>\n  <canvas id=\"fx\" width=\"960\" height=\"540\"></canvas>\n  <div id=\"shade\"></div>\n  <div id=\"ui\">\n    <div id=\"topbar\"><div id=\"brand\">\n      <div class=\"logo\"><svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 11l9-7 9 7\"/><path d=\"M5 10v10h14V10\"/><path d=\"M10 20v-6h4v6\"/></svg><span class=\"kb\"></span></div>\n      <div><div class=\"t1\" id=\"brandName\">THUIS</div><div class=\"t2\">HOME ASSISTANT</div></div>\n      <div id=\"live\"><i></i>LIVE</div>\n    </div>\n    <div id=\"tabs\"></div><div id=\"clock\"><div class=\"time\" id=\"time\">--:--</div><div class=\"date\" id=\"date\"></div></div></div>\n    <div id=\"content\"></div>\n  </div>\n  <div id=\"ticker\"><div class=\"tag\">THUIS</div><div id=\"tickwrap\"><div id=\"tick\"></div></div></div>\n  <div id=\"overlay\" data-act=\"closecam\"></div><div id=\"toast\"></div>\n</div>\n</div>";

function thuisTvEngine(root, opts, getHass, demoMode) {
let hass = getHass();
const camel = k => k.replace(/_([a-z0-9])/g,(m,c)=>c.toUpperCase());
const O = {...THUIS_TV_DEFAULTS};
for (const [k,v] of Object.entries(opts||{})) O[camel(k)] = v;
const E = O;
E.waste = {GFT:O.wasteGft, PMD:O.wastePmd, Papier:O.wastePapier};
E.persons = O.persons||[]; E.radiators = O.radiators||[]; E.fcToday = O.fcToday||[]; E.fcTomorrow = O.fcTomorrow||[];
const CONFIG = {
  houseName: O.houseName||"THUIS", sceneSeconds: Math.max(5, +O.sceneSeconds||16), scenes: O.scenes,
  nordpoolEntry: O.nordpoolEntry, nordpoolArea: O.nordpoolArea||"NL", fallbackSurcharge: +O.fallbackSurcharge||0,
  batteryKwh: +O.batteryKwh||7, newsCount: O.newsCount==null?6:+O.newsCount,
  stats: { imp:O.statsImport||[], exp:O.statsExport||[], solar:O.statsSolar||[], bIn:O.statsBattIn||[], bOut:O.statsBattOut||[] },
};
let alive = true; const timers = [];
const every = (f,ms) => { const t=setInterval(f,ms); timers.push(t); return t; };
const raf = f => { if(alive) requestAnimationFrame(f); };

/* ===================== helpers ===================== */
const $ = s => root.querySelector(s);
const S = {};                          // entity states
let prices = null, forecast = null, hourly = null, connected = false, demo = false, news = [];
const ent = id => { if(!id) return undefined; if(demo) return S[id]; const o=hass&&hass.states[id]; return o?{s:o.state,a:o.attributes,lc:o.last_changed}:undefined; };
const st = id => { const e=ent(id); return e?e.s:undefined; };
const at = (id,k) => { const e=ent(id); return e&&e.a?e.a[k]:undefined; };
const ok = v => v !== undefined && v !== null && v !== "unavailable" && v !== "unknown" && v !== "" && v !== "None";
const num = id => { const v = parseFloat(st(id)); return isFinite(v) ? v : null; };
const pw = id => { const v=num(id); if(v===null) return null; const u=String(at(id,"unit_of_measurement")||"W").toLowerCase(); return u==="kw"?v*1000:u==="mw"?v*1e6:v; }; // vermogen altijd in W
const sum = ids => { let t = 0, any = false; ids.forEach(i => { const v = num(i); if (v !== null) { t += v; any = true; } }); return any ? t : null; };
const nl = (v,d=1) => v===null||v===undefined||!isFinite(v) ? "–" : v.toLocaleString("nl-NL",{minimumFractionDigits:d,maximumFractionDigits:d});
const eur = (v,d=2) => v===null||!isFinite(v) ? "–" : (v<0&&nl(-v,d)!==nl(0,d)?"-":"") + "€" + nl(Math.abs(v),d);
/* Opbrengst van de batterij uit de totaalteller: die gaat ook omlaag als er van het net geladen wordt.
   Een dag- of maandteller zonder 'nettoverbruik' telt alleen omhoog. Zonder statistieken vallen we daarop terug. */
let battBase=null;
function setBattBase(rows){
  const n=new Date(), r=(rows||[]).filter(x=>x.change!=null&&x.state!=null); if(!r.length){ battBase=null; return; }
  const sum=t=>r.filter(x=>+new Date(x.start)>=t).reduce((a,x)=>a+x.change,0), d0=new Date(n.getFullYear(),n.getMonth(),n.getDate()), m0=new Date(n.getFullYear(),n.getMonth(),1);
  battBase={date:n.toDateString(),mon:n.getMonth(),day:sum(+d0),month:sum(+m0),last:r[r.length-1].state};
}
function battVal(k){
  const now=num(E.battValTotal), n=new Date(), b=battBase;
  if(!b||now===null) return num(k==="day"?E.battValDay:E.battValMonth);
  return (k==="day"?(b.date===n.toDateString()?b.day:0):(b.mon===n.getMonth()?b.month:0))+now-b.last;
}
const battReq=()=>{ const n=new Date(); return {type:"recorder/statistics_during_period",start_time:new Date(n.getFullYear(),n.getMonth(),1).toISOString(),end_time:n.toISOString(),statistic_ids:[E.battValTotal],period:"day",types:["change","state"]}; };
const watt = w => w===null ? "–" : Math.abs(w) >= 1000 ? nl(w/1000,2)+"<small>kW</small>" : Math.round(w)+"<small>W</small>";
const pad = n => String(n).padStart(2,"0");
const hhmm = d => pad(d.getHours())+":"+pad(d.getMinutes());
const DAYS = ["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"];
const MONTHS = ["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"];
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tile = (l,v,n="",cls="") => { const plain=String(v).replace(/<small>.*?<\/small>/g,"").replace(/<[^>]+>/g,"").replace(/&[a-z]+;/g,"x"); const fs=plain.length>13?24:plain.length>10?30:0; return `<div class="tile"><div class="l">${l}</div><div class="v ${cls}"${fs?` style="font-size:${fs}px;padding-top:${(38-fs)/2}px"`:""}>${v}</div>${n?`<div class="n">${n}</div>`:""}</div>`; };
function greet(){ const h=new Date().getHours(); return h<6?"Goedenacht":h<12?"Goedemorgen":h<18?"Goedemiddag":"Goedenavond"; }
function parseNLDate(s){ const m=/(\d{1,2})-(\d{1,2})-(\d{4})/.exec(s||""); return m?new Date(+m[3],+m[2]-1,+m[1]):null; }
function dayWord(d){ if(!d) return "–"; const t=new Date(); t.setHours(0,0,0,0); const diff=Math.round((d-t)/864e5);
  return diff===0?"vandaag":diff===1?"morgen":diff<7?DAYS[d.getDay()]:d.getDate()+" "+MONTHS[d.getMonth()].slice(0,3); }

/* ===================== weather icons ===================== */
function wIcon(c,size=64){
  const sun=`<circle cx="32" cy="30" r="11" fill="#ffd35c"/><g stroke="#ffd35c" stroke-width="3" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<line x1="${32+Math.cos(r)*17}" y1="${30+Math.sin(r)*17}" x2="${32+Math.cos(r)*22}" y2="${30+Math.sin(r)*22}"/>`}).join("")}</g>`;
  const moon=`<path d="M38 14a16 16 0 1 0 12 26A13 13 0 0 1 38 14z" fill="#dfe8ff"/>`;
  const cl=(x=0,y=0,f="#e8eef5")=>`<path transform="translate(${x} ${y})" d="M20 48h26a10 10 0 0 0 0-20 14 14 0 0 0-27-2A9 9 0 0 0 20 48z" fill="${f}"/>`;
  const drops=n=>`<g stroke="#7cc4ff" stroke-width="3" stroke-linecap="round">${Array.from({length:n},(_,i)=>`<line x1="${24+i*8}" y1="52" x2="${21+i*8}" y2="60"/>`).join("")}</g>`;
  let b;
  switch(c){
    case "sunny": b=sun; break;
    case "clear-night": b=moon; break;
    case "partlycloudy": b=`<g transform="translate(-8 -6) scale(.8)">${sun}</g>`+cl(4,2); break;
    case "cloudy": b=cl(-6,-6,"#aab6c4")+cl(4,2); break;
    case "fog": b=cl(0,-6)+`<g stroke="#cfd8e3" stroke-width="3" stroke-linecap="round"><line x1="14" y1="50" x2="50" y2="50"/><line x1="18" y1="57" x2="46" y2="57"/></g>`; break;
    case "rainy": b=cl(0,-6)+drops(3); break;
    case "pouring": b=cl(0,-6,"#aab6c4")+drops(4); break;
    case "snowy": case "snowy-rainy": b=cl(0,-6)+`<g fill="#fff">${[24,32,40].map(x=>`<circle cx="${x}" cy="56" r="3"/>`).join("")}</g>`; break;
    case "lightning": case "lightning-rainy": b=cl(0,-8,"#aab6c4")+`<path d="M34 44l-8 12h7l-4 9 11-14h-7l4-7z" fill="#ffd35c"/>`; break;
    case "windy": case "windy-variant": b=`<g fill="none" stroke="#e8eef5" stroke-width="3.5" stroke-linecap="round"><path d="M8 26h32a7 7 0 1 0-7-7"/><path d="M8 36h42a7 7 0 1 1-7 7"/><path d="M8 46h22"/></g>`; break;
    default: b=cl(0,-2);
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64">${b}</svg>`;
}
const COND = {"sunny":"Zonnig","clear-night":"Helder","partlycloudy":"Half bewolkt","cloudy":"Bewolkt","fog":"Mist","rainy":"Regen","pouring":"Zware regen","snowy":"Sneeuw","snowy-rainy":"Natte sneeuw","lightning":"Onweer","lightning-rainy":"Onweersbuien","windy":"Winderig","windy-variant":"Winderig","hail":"Hagel","exceptional":"Extreem"};
const windDir = d => d===null?"":["N","NO","O","ZO","Z","ZW","W","NW"][Math.round(d/45)%8];
const bft = ms => ms===null?null:[0.3,1.6,3.4,5.5,8,10.8,13.9,17.2,20.8,24.5,28.5,32.7].findIndex(x=>ms<x) === -1 ? 12 : [0.3,1.6,3.4,5.5,8,10.8,13.9,17.2,20.8,24.5,28.5,32.7].findIndex(x=>ms<x);


/* ===== huisje: wie is er thuis + energie + sfeer van seizoen en feestdagen =====
   voorvertonen: ?house=kerst|oudnieuw|koningsdag|pasen|halloween|lente|zomer|herfst|winter  (en ?hour=20) */
function nowH(){ const n=new Date(); try{ const h=new URLSearchParams(location.search).get("hour"); if(h!==null&&h!=="") n.setHours(+h,0,0,0); }catch(e){} return n; }
function houseTheme(){
  let q=""; try{ const u=new URLSearchParams(location.search); q=u.get("house")||""; if(!q){ const f=u.get("fx")||""; q=/kerst/.test(f)?"kerst":/oudnieuw/.test(f)?"oudnieuw":/koningsdag/.test(f)?"koningsdag":""; } }catch(e){}
  if(q) return q;
  const n=nowH(), y=n.getFullYear(), m=n.getMonth()+1, d=n.getDate(), md=m*100+d;
  const a=y%19,b=Math.floor(y/100),c=y%100,dd=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-dd-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,mm=Math.floor((a+11*h+22*l)/451);
  const easter=new Date(y,Math.floor((h+l-7*mm+114)/31)-1,((h+l-7*mm+114)%31)+1), dE=Math.round((new Date(y,m-1,d)-easter)/864e5);
  const kd=new Date(y,3,27).getDay()===0?26:27;
  if(md===1231||md===101) return "oudnieuw";
  if(md>=1201||md<=106) return "kerst";
  if(m===4&&d===kd) return "koningsdag";
  if(dE>=-2&&dE<=1) return "pasen";
  if(m===10&&d>=24) return "halloween";
  return m<=2||m===12?"winter":m<=5?"lente":m<=8?"zomer":"herfst";
}
function themeLine(th){
  const n=nowH(), m=n.getMonth()+1, d=n.getDate(), h=n.getHours();
  switch(th){
    case "kerst": if(m===12&&d>=24&&d<=26) return "fijne kerst"; if(m===12&&d<24){ const x=24-d; return x===1?"morgen is het kerstavond":"nog "+x+" nachten tot kerst"; } if(m===12) return "fijne feestdagen"; return "gelukkig nieuwjaar";
    case "oudnieuw": if(m===1) return "gelukkig nieuwjaar"; { const left=24-h; return h>=12&&left>0?(left===1?"nog 1 uur tot "+(n.getFullYear()+1):"nog "+left+" uur tot "+(n.getFullYear()+1)):"oliebollen!"; }
    case "koningsdag": return "oranje boven";
    case "pasen": return "vrolijk Pasen";
    case "halloween": return "griezelig gezellig";
    case "lente": return "de lente is begonnen";
    case "zomer": return "lekker zomers";
    case "herfst": return "lekker binnen";
    default: return "warm binnen";
  }
}
const THEME_NAME={kerst:"Kerst",oudnieuw:"Oud & nieuw",koningsdag:"Koningsdag",pasen:"Pasen",halloween:"Halloween",lente:"Lente",zomer:"Zomer",herfst:"Herfst",winter:"Winter"};
// deur- en raamsensoren (de deur van de oven e.d. telt niet mee); 'onbekend' = sensor geeft niets door
function doorIds(){
  const own=(typeof O!=="undefined"&&O&&O.doors)||[]; if(own.length) return own.filter(id=>st(id)!==undefined);
  const live=typeof hass!=="undefined"&&hass&&hass.states;
  return Object.keys(demo||!live?S:hass.states).filter(id=>{ if(!id.startsWith("binary_sensor.")||!["door","window","garage_door","opening"].includes(at(id,"device_class"))) return false;
    const r=live&&hass.entities&&hass.entities[id]; return !(r&&(r.hidden||r.entity_category||/^home_connect/.test(r.platform||""))); });
}
const doorsUnknown = () => doorIds().filter(id=>!ok(st(id)));
const doorName = id => String(at(id,"friendly_name")||id.split(".")[1].replace(/_/g," "));
const calmLine = () => { const u=doorsUnknown(); return u.length?"Rustig, maar "+(u.length===1?"de sensor van "+doorName(u[0])+" geeft":u.length+" deursensoren geven")+" niets door.":"Alles veilig en rustig."; };
const personIds = () => { let ids=(E.persons&&E.persons.length)?E.persons:(demo?Object.keys(S):Object.keys((typeof hass!=="undefined"&&hass&&hass.states)||{})).filter(i=>i.startsWith("person."));
  return ids.filter(i=>st(i)!==undefined); };
const lcOf = id => { const e=(typeof ent==="function")?ent(id):S[id]; return e&&e.lc?new Date(e.lc):null; };
const AV_COLORS=[["#e8634f","#f39a6b"],["#2aa7a0","#55d0c4"],["#e86b9a","#f3a96b"],["#8a6be8","#6bb8e8"],["#e8a23b","#e8d055"],["#4fbf7f","#3b8ee8"]];
let PRES_N=0;
// SMIL-animaties lopen op de klok: na opnieuw tekenen gaan ze naadloos verder
function syncAnim(el){ if(!el) return; el.querySelectorAll("svg.pres-svg").forEach(s=>{ try{ s.setCurrentTime((performance.now()/1000)%3600); }catch(e){} }); }
const fmtW = w => w===null||w===undefined?"–":Math.abs(w)<1000?Math.round(Math.abs(w))+" W":nl(Math.abs(w)/1000,1)+" kW";
/* KNMI-waarschuwing: kleur uit de weercode, details uit de waarschuwing zelf (als die er zijn) */
const WCOL={geel:["#ffd21f","#3a2c00"],oranje:["#ff8a1e","#2a1400"],rood:["#ff3b3b","#ffffff"]};
function knmiWarnInfo(){
  let code=String(st(E.knmiCode)||"").toLowerCase(); try{ const q=new URLSearchParams(location.search).get("knmi"); if(q) code=q; }catch(e){}
  const on=st(E.knmiWarn)==="on";
  let lvl=/rood|red/.test(code)?3:/oranje|orange/.test(code)?2:/geel|yellow/.test(code)?1:0;
  if(!lvl&&on) lvl=1;
  const green = !lvl && ok(st(E.knmiCode));
  if(!lvl) return green?{level:0}:null;
  let a=(E.knmiWarn&&(typeof ent==="function"?(ent(E.knmiWarn)||{}).a:(S[E.knmiWarn]||{}).attributes))||{};
  for(const v of Object.values(a)) if(Array.isArray(v)&&v.length&&typeof v[0]==="object"){ a={...a,...v[0]}; break; }
  const pick=(re)=>{ for(const [k,v] of Object.entries(a)) if(re.test(k)&&v!==null&&v!==""&&typeof v!=="object") return String(v); return ""; };
  const when=v=>{ if(!v) return ""; const d=new Date(v); if(isNaN(d)) return v; const t=new Date(), tm=new Date(t); tm.setDate(t.getDate()+1);
    const day=d.toDateString()===t.toDateString()?"vandaag":d.toDateString()===tm.toDateString()?"morgen":DAYS[d.getDay()].toLowerCase(); return day+" "+hhmm(d); };
  let title=pick(/^(title|titel|onderwerp|phenomenon|event|headline|name|naam|type)$/i)||pick(/title|titel|phenomenon|event|headline/i);
  let text=pick(/^(description|omschrijving|beschrijving|text|tekst|message|bericht|waarschuwing|details?)$/i)||pick(/descr|omschr|tekst|text|message/i);
  const from=pick(/^(start|from|van|begin|valid_from|onset|effective)/i), till=pick(/^(end|eind|until|tot|valid_until|valid_to|expires|vervalt)/i);
  if(!text&&ok(st(E.knmiText))) text=st(E.knmiText);
  if(!title) title="Weerwaarschuwing";
  if(text.length>170) text=text.slice(0,167).replace(/\s+\S*$/,"")+"…";
  const until = from&&till?"geldig "+when(from)+" – "+(when(till).split(" ").pop()):till?"geldig tot "+when(till):"";
  const name=["","geel","oranje","rood"][lvl];
  return {level:lvl,name,title,text,until,col:WCOL[name],key:name+"|"+title,line:lvl>=3?"blijf binnen":lvl===2?"blijf liefst binnen":"let op "+title.toLowerCase()};
}
function logoBadge(){ const b=$("#brand .kb"); if(!b) return; let w=null; try{ w=knmiWarnInfo(); }catch(e){}
  // ook wat aandacht verdient in huis (alleen in Thuis Bediening) telt mee
  let items=[]; try{ if(typeof attentionItems==="function") items=attentionItems(); }catch(e){}
  const top=items.reduce((m,i)=>Math.max(m,i.lvl),0), lvl=Math.max(w&&w.level||0, top);
  if(!lvl){ b.className="kb"; b.removeAttribute("title"); return; }
  const c=WCOL[["","geel","oranje","rood"][lvl]]; const n=items.length+((w&&w.level)?(items.some(i=>i.knmi)?0:1):0);
  b.className="kb on"+(lvl>=2?" pulse":""); b.style.background=c[0]; b.style.color=c[1]; b.style.setProperty("--kc",c[0]); b.textContent=n>1?String(Math.min(n,9)):"!";
  b.title=[...(w&&w.level&&!items.some(i=>i.knmi)?["KNMI code "+w.name+": "+w.title]:[]),...items.map(i=>i.text)].join(" · "); }
every(logoBadge,5000); setTimeout(logoBadge,1500);
/* ---- levend huisje: ramen per kamer, rook, buitenunit, kliko ---- */
// "Naam: light.a, light.b" per regel → kamers met of er licht brandt, hoe fel en in welke kleur
function houseRooms(txt){
  return String(txt||"").split(/\n/).map(l=>/^\s*([^:]+?)\s*:\s*(.+)$/.exec(l)).filter(Boolean).map(m=>{
    const ids=m[2].split(/[\s,]+/).filter(id=>st(id)!==undefined), on=ids.filter(id=>st(id)==="on");
    const b=on.length?Math.max(...on.map(id=>at(id,"brightness")??255))/255:0; let col=null;
    for(const id of on){ const c=at(id,"rgb_color"); if(Array.isArray(c)&&Math.max(...c)-Math.min(...c)>150&&!(c[0]>200&&c[1]>120&&c[2]<140)){ col=c; break; } }
    return {name:m[1],n:ids.length,on:on.length,b,col}; }).filter(x=>x.n);
}
const O_=k=>(typeof O!=="undefined"&&O)?O[k]:undefined;
function binsOut(){   // kliko's: morgen of vandaag aan de weg; op de dag zelf tot de middag
  const kinds=[[/gft|groen/i,"GFT","#3f9a4a"],[/pmd|plastic/i,"PMD","#f08a24"],[/papier/i,"Papier","#3b7fe0"],[/rest/i,"Rest","#8a94a6"]];
  const t=st(E.wasteTomorrow), h=nowH().getHours();
  return ok(t)&&t!=="Geen"&&h>=16?kinds.filter(k=>k[0].test(t)).map(k=>({name:k[1],col:k[2]})):[];
}
const stoveOn=()=>{ const s=st(E.pelletStatus); return ok(s)?/work|start|igni|stab|flame|fire|heat|modul|brazier/i.test(s):at(E.pellet,"hvac_action")==="heating"; };
const aircoOn=()=>["heat","cool","heat_cool","dry","auto"].includes(st(E.airco))&&!["off","idle"].includes(at(E.airco,"hvac_action"));

function presence(W,H,opt={}){
  const ids=personIds(); if(!ids.length) return null;
  const uid="p"+(++PRES_N);
  const ppl=ids.map((id,i)=>{ const n=String(at(id,"friendly_name")||id.split(".")[1]).trim(); const s=st(id);
    let h=0; for(const ch of n) h=(h*31+ch.charCodeAt(0))>>>0;
    return {id,name:n.split(" ")[0],ini:n.charAt(0).toUpperCase(),home:s==="home",zone:s==="not_home"?"Weg":String(s).replace(/_/g," ").replace(/^./,c=>c.toUpperCase()),pic:at(id,"entity_picture"),col:AV_COLORS[h%AV_COLORS.length],lc:lcOf(id)}; });
  const home=ppl.filter(p=>p.home), away=ppl.filter(p=>!p.home);
  const elev = num(E.sunElev) ?? at(E.sun,"elevation") ?? 10, night = elev<0;
  const th=houseTheme(), now=nowH();
  const since = d => { if(!d) return ""; const t=new Date(); return d.toDateString()===t.toDateString()?hhmm(d):d.getDate()+" "+MONTHS[d.getMonth()].slice(0,3); };
  // ---- energie ----
  const has=id=>id&&st(id)!==undefined&&ok(st(id));
  const solar=has(E.solarNow)?Math.max(0,pw(E.solarNow)||0):null;
  const imp=has(E.gridImport)?Math.max(0,pw(E.gridImport)||0):null, exp=has(E.gridExport)?Math.max(0,pw(E.gridExport)||0):null;
  const net=(imp===null&&exp===null)?null:(imp||0)-(exp||0);
  const bIn=has(E.battIn)?Math.max(0,pw(E.battIn)||0):0, bOut=has(E.battOut)?Math.max(0,pw(E.battOut)||0):0, soc=has(E.soc)?num(E.soc):null;
  const batt=(soc===null&&!has(E.battIn)&&!has(E.battOut))?null:bIn-bOut;
  let load=has(E.load)?Math.max(0,pw(E.load)||0):null;
  if(load===null&&(solar!==null||net!==null)) load=Math.max(0,(solar||0)+(net||0)-(batt||0));
  let mix="";
  if(load>0){ const fN=Math.max(0,net||0), fB=Math.max(0,-(batt||0)), fS=Math.max(0,load-fN-fB), tot=fN+fB+fS||1;
    const parts=[["zon",fS],["batterij",fB],["net",fN]].map(([k,v])=>[k,Math.round(v/tot*100)]).filter(p=>p[1]>=5).sort((a,b)=>b[1]-a[1]);
    mix=parts.length===1||parts[0][1]>=95?"100% "+parts[0][0]:parts.slice(0,2).map(p=>p[1]+"% "+p[0]).join(" · "); }
  // ---- opbouw (virtueel canvas, daarna geschaald) ----
  const compact = W/H < 1.6, KW=knmiWarnInfo();
  const warnH=0;
  const VH = (compact?826:666)+warnH, VW = compact?760:Math.max(away.length?1330:1130,W/H*666);
  const s = Math.min(W/VW,H/VH), k=1/s, ox=(W-VW*s)/2;
  const VH0=VH-warnH;
  const ground=compact?748:595, wallY=compact?350:265, roofY=compact?190:118;
  const upR=houseRooms(O_("houseUp")).slice(0,3), dnR=houseRooms(O_("houseDown")).slice(0,4), rooms=[...upR,...dnR], bins=binsOut(), stove=stoveOn(), airco=aircoOn();
  const hw=compact?460:440, hx=compact?150:Math.round(VW*.344), cx=hx+hw/2;
  const mastX=compact?46:Math.max(80,hx-300), treeX=hx-125, batX=compact?hx+hw+40:hx+hw+110, batW=compact?52:62, batH=compact?84:96;
  const fLab=Math.max(11,9.5*k), fVal=Math.max(22,16*k), fName=Math.max(15,12*k);
  const L=[hx-34,wallY+12], A=[cx,roofY], R=[hx+hw+34,wallY+12], on=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
  const chimX=cx+hw*.24, chimW=26, chimY=roofY+(compact?46:42);
  const svg=[], over=[], chipsC=[];
  const ACC={kerst:"#ff7b7b",oudnieuw:"#ffd35c",koningsdag:"#ff8a1e",pasen:"#ffb3c7",halloween:"#f0a040",lente:"#ff9cc2",zomer:"#ffd35c",herfst:"#f0a040",winter:"#9fd0ff"};   // svg = tekening, over = html erboven (mensen, getallen)
  const blob=(x,y,r,c,op=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${op}"/>`;
  const rep=(attr,vals,dur,begin)=>`<animate attributeName="${attr}" values="${vals}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>`;
  // grond
  const groundFill={kerst:["#e9f0fb",.85],winter:["#e9f0fb",.7],koningsdag:["#4c9a52",.55],lente:["#5aa35a",.55],pasen:["#5aa35a",.55],zomer:["#5f9e4a",.55],herfst:["#6b4a2a",.45],halloween:["#3a2a1e",.6],oudnieuw:["#1a2238",.8]}[th]||["#fff",.1];
  svg.push(`<rect x="0" y="${ground-6}" width="${VW}" height="${VH-ground+6}" fill="${groundFill[0]}" opacity="${groundFill[1]}"/>`);
  if(th==="herfst"||th==="halloween") for(let i=0;i<Math.round(VW/50);i++){ const x=(i*97)%VW; svg.push(`<ellipse cx="${x}" cy="${ground-3}" rx="8" ry="4" fill="${["#e8781e","#c8432b","#e8b62a"][i%3]}" transform="rotate(${i*23%50-25} ${x} ${ground-3})"/>`); }
  svg.push(`<path d="M0 ${ground} H${VW}" stroke="rgba(255,255,255,.2)" stroke-width="2"/>`);
  // vallende dingen
  const fall=(n,mk)=>{ for(let i=0;i<n;i++){ const x=(i*157+37)%VW, d=6+(i%5)*1.7; svg.push(mk(x,i,d,-(i*d/n))); } };
  if(th==="kerst"||th==="winter") fall(Math.round(VW/18),(x,i,d,b)=>`<circle cx="${x}" cy="-10" r="${2+(i%3)}" fill="#fff" opacity=".85">${rep("cy",`-10;${ground+10}`,d,b)}</circle>`);
  if(th==="lente"||th==="pasen") fall(Math.round(VW/55),(x,i,d,b)=>`<ellipse cx="${x}" cy="-10" rx="5" ry="3" fill="${i%2?"#ffc4dc":"#ffe0ec"}">${rep("cy",`-10;${ground}`,d+3,b)}${rep("cx",`${x};${x+30};${x}`,d+3,b)}</ellipse>`);
  if(th==="herfst"||th==="halloween") fall(Math.round(VW/70),(x,i,d,b)=>`<ellipse cx="${x}" cy="-10" rx="7" ry="4" fill="${["#e8781e","#c8432b","#e8b62a"][i%3]}">${rep("cy",`-10;${ground}`,d+2,b)}${rep("cx",`${x};${x+40};${x}`,d+2,b)}</ellipse>`);
  if(th==="koningsdag") fall(Math.round(VW/42),(x,i,d,b)=>`<rect x="${x}" y="-10" width="7" height="4" fill="${["#ff7a00","#fff","#ae1c28","#21468b"][i%4]}">${rep("y",`-10;${ground}`,d,b)}</rect>`);
  const fireworks = th==="oudnieuw" && ((now.getMonth()===11&&now.getHours()>=18)||(now.getMonth()===0&&now.getHours()<3));
  if(fireworks){ const spots=compact?[[110,90,"#5ad1ff"],[640,70,"#ffb03c"],[560,190,"#ff5a8a"]]:[[mastX+150,185,"#5ad1ff"],[cx+140,70,"#ffb03c"],[cx+310,150,"#ff5a8a"],[VW-60,230,"#9dff8a"],[cx+370,40,"#c78aff"]];
    spots.forEach(([x,y,c],j)=>{ const r=50+(j%3)*14; let g=""; for(let q=0;q<16;q++){ const a=q*Math.PI/8; g+=`<line x1="${x+Math.cos(a)*r*.3}" y1="${y+Math.sin(a)*r*.3}" x2="${x+Math.cos(a)*r}" y2="${y+Math.sin(a)*r}"/><circle cx="${x+Math.cos(a)*r*1.1}" cy="${y+Math.sin(a)*r*1.1}" r="3" fill="${c}" stroke="none"/>`; }
      svg.push(`<g stroke="${c}" stroke-width="3" stroke-linecap="round" opacity="0" style="filter:drop-shadow(0 0 8px ${c})"><animateTransform attributeName="transform" type="scale" additive="sum" values="0.1;1.2" dur="2.6s" begin="${-j*.45}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" additive="sum" values="${x*.9} ${y*.9};${-x*.2} ${-y*.2}" dur="2.6s" begin="${-j*.45}s" repeatCount="indefinite"/>${rep("opacity","0;1;.9;0",2.6,-j*.45)}${g}</g>`); });
    if(!compact) svg.push(`<text x="${VW-250}" y="120" font-size="74" font-weight="900" fill="none" stroke="#ffd35c" stroke-width="2" opacity=".35" style="filter:drop-shadow(0 0 12px #ffd35c)">${now.getMonth()===11?now.getFullYear()+1:now.getFullYear()}</text>`); }
  // 's avonds op de bediening: de echte maan en een lantaarn bij het huisje
  if(opt.avond&&elev<-2){ const c=(hass&&hass.config)||{}, mo=moonNow(skyTime(),c.latitude??52.1,c.longitude??5.3);
    const bad=/rain|pouring|fog|snowy|hail|lightning/.test(String(st(ok(st(E.weather))?E.weather:E.weatherAlt)||""));
    if(mo.alt>0&&!bad){ const x=compact?682:hx-215, y=compact?266:112, q=compact?30:34, kk=1-2*mo.lit, g=uid+"m";
      svg.push(`<defs><radialGradient id="${g}g"><stop offset=".2" stop-color="#d6e2ff" stop-opacity="${(.12+.4*mo.lit).toFixed(2)}"/><stop offset="1" stop-color="#b4c8fa" stop-opacity="0"/></radialGradient><radialGradient id="${g}f" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#fffdf4"/><stop offset="1" stop-color="#d6d6d2"/></radialGradient><clipPath id="${g}c"><path transform="rotate(${(-mo.limb*57.2958-90).toFixed(1)})" d="M0 ${-q} A${q} ${q} 0 0 1 0 ${q} A${(Math.abs(kk)*q).toFixed(2)} ${q} 0 0 ${kk>0?0:1} 0 ${-q}Z"/></clipPath></defs><g transform="translate(${x} ${y})"><circle r="${Math.min(compact?78:120,q*(2+1.6*mo.lit)).toFixed(0)}" fill="url(#${g}g)"/><circle r="${q}" fill="#2a3654"/><g clip-path="url(#${g}c)"><circle r="${q}" fill="url(#${g}f)"/><g fill="#969caa" opacity=".38">${[[-.35,-.3,.3,.24],[-.02,-.42,.2,.16],[.3,-.22,.24,.2],[.42,.06,.17,.2],[-.45,.1,.26,.34],[-.12,.3,.22,.15]].map(([u,v,a,b])=>`<ellipse cx="${(u*q).toFixed(1)}" cy="${(v*q).toFixed(1)}" rx="${(a*q).toFixed(1)}" ry="${(b*q).toFixed(1)}"/>`).join("")}</g></g></g>`); }
    const lx=compact?737:mastX-64, h=compact?214:150, d=compact?-1:1, ax=lx+d*26, ay=ground-h+9, l=uid+"l";
    svg.push(`<defs><linearGradient id="${l}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc878" stop-opacity=".42"/><stop offset="1" stop-color="#ffc878" stop-opacity="0"/></linearGradient><radialGradient id="${l}h"><stop offset="0" stop-color="#ffe6b4" stop-opacity=".9"/><stop offset=".3" stop-color="#ffc878" stop-opacity=".32"/><stop offset="1" stop-color="#ffc878" stop-opacity="0"/></radialGradient></defs><path d="M${ax-7} ${ay} L${ax+7} ${ay} L${ax+(compact?36:46)} ${ground} L${ax-(compact?52:46)} ${ground}Z" fill="url(#${l}b)" style="filter:blur(5px)"/><ellipse cx="${ax}" cy="${ground+2}" rx="62" ry="9" fill="#ffc878" opacity=".3" style="filter:blur(5px)"/><path d="M${lx} ${ground} V${ground-h+16} Q${lx} ${ground-h} ${lx+d*15} ${ground-h} H${ax}" fill="none" stroke="#8090ad" stroke-width="4.5" stroke-linecap="round"/><path d="M${lx} ${ground} v-20" stroke="#8090ad" stroke-width="8"/><path d="M${ax-12} ${ay} l5 -9 h14 l5 9z" fill="#8090ad"/><circle cx="${ax}" cy="${ay+2}" r="36" fill="url(#${l}h)"/><ellipse cx="${ax}" cy="${ay+2}" rx="8" ry="4" fill="#fff4d6"/>`); }
  // gloed om het huis
  if(night&&home.length) over.push(`<div style="position:absolute;left:${hx-hw*.3}px;top:${wallY-120}px;width:${hw*1.6}px;height:${ground-wallY+200}px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,198,107,.22),rgba(255,198,107,0));pointer-events:none"></div>`);
  // boom / rekwisiet naast het huis (alleen in de brede versie)
  const tx=treeX;
  const crown=(c1,c2)=>blob(tx,ground-150,58,c1)+blob(tx-40,ground-120,42,c1)+blob(tx+42,ground-118,44,c1)+blob(tx-12,ground-185,40,c2)+blob(tx+24,ground-160,30,c2,.8);
  const trunk=`<path d="M${tx-7} ${ground} L${tx-4} ${ground-110} L${tx+4} ${ground-110} L${tx+7} ${ground}Z" fill="#5b3a24"/>`;
  const bare=c=>`<path d="M${tx-7} ${ground} L${tx-4} ${ground-120} L${tx+4} ${ground-120} L${tx+7} ${ground}Z M${tx} ${ground-80} L${tx-46} ${ground-150} M${tx} ${ground-100} L${tx+40} ${ground-170} M${tx-2} ${ground-120} L${tx-10} ${ground-200} M${tx-30} ${ground-125} L${tx-60} ${ground-140} M${tx+24} ${ground-140} L${tx+56} ${ground-150}" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="${c}"/>`;
  const xtree=()=>{ let o=`<rect x="${tx-8}" y="${ground-26}" width="16" height="26" fill="#5b3a24"/>`; [[ground-26,80,70],[ground-80,64,60],[ground-128,46,52]].forEach(([b,w,h])=>o+=`<path d="M${tx-w} ${b} L${tx} ${b-h-30} L${tx+w} ${b}Z" fill="#1f6b3e"/><path d="M${tx-w+8} ${b-4} Q${tx} ${b-14} ${tx+w-8} ${b-4}" stroke="#f4f8ff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/>`);
    const cols=["#ff5a5a","#ffd35c","#5ad1ff","#ff8ad8"]; [[0,-60],[-36,-44],[30,-40],[-18,-96],[20,-104],[-50,-14],[48,-18],[0,-140],[-28,-128],[10,-30]].forEach(([dx,dy],i)=>o+=`<circle cx="${tx+dx}" cy="${ground+dy}" r="5.5" fill="${cols[i%4]}" style="filter:drop-shadow(0 0 6px ${cols[i%4]})">${rep("opacity","1;.3;1",1.6,-i*.4)}</circle>`);
    return o+`<path d="M${tx} ${ground-205} l6 13 14 1-11 9 4 14-13-8-13 8 4-14-11-9 14-1z" fill="#ffd35c" style="filter:drop-shadow(0 0 10px #ffd35c)"/><rect x="${tx+30}" y="${ground-24}" width="28" height="24" rx="3" fill="#e8434b"/><rect x="${tx+42}" y="${ground-24}" width="4" height="24" fill="#ffd35c"/><rect x="${tx-62}" y="${ground-20}" width="24" height="20" rx="3" fill="#3b8ee8"/><rect x="${tx-52}" y="${ground-20}" width="4" height="20" fill="#fff"/>`; };
  const olie=()=>{ let o=`<ellipse cx="${tx}" cy="${ground-4}" rx="70" ry="10" fill="#d9e2f0"/><path d="M${tx-62} ${ground-8} Q${tx} ${ground+16} ${tx+62} ${ground-8}Z" fill="#c9d4e6"/>`;
    [[-34,-14],[-6,-18],[22,-14],[-20,-36],[8,-38],[36,-30],[-44,-30],[-6,-56]].forEach(([dx,dy])=>o+=`<circle cx="${tx+dx}" cy="${ground+dy}" r="17" fill="#a8642a"/><circle cx="${tx+dx-4}" cy="${ground+dy-6}" r="9" fill="#f4efe6" opacity=".85"/>`);
    const gl=(x,rot)=>`<g transform="rotate(${rot} ${x} ${ground})"><path d="M${x-14} ${ground-92} L${x+14} ${ground-92} L${x+6} ${ground-52} L${x-6} ${ground-52}Z" fill="rgba(255,236,170,.75)" stroke="#fff" stroke-width="2"/><path d="M${x} ${ground-52} L${x} ${ground-12} M${x-14} ${ground-10} L${x+14} ${ground-10}" stroke="#fff" stroke-width="3"/></g>`;
    return o+(fireworks||now.getMonth()===0?gl(tx-94,-6)+gl(tx+88,6):""); };
  if(!compact) svg.push(({kerst:xtree,oudnieuw:olie,koningsdag:()=>trunk+crown("#3f8f4a","#62b35a"),pasen:()=>trunk+crown("#f6b8cf","#ffd6e6"),lente:()=>trunk+crown("#f6b8cf","#ffd6e6"),zomer:()=>trunk+crown("#2f8a3e","#4fae4a"),herfst:()=>trunk+crown("#d9661f","#e8a22a"),halloween:()=>bare("#2a1e18"),winter:()=>bare("#5b3a24")+`<path d="M${tx-46} ${ground-152} L${tx-30} ${ground-128} M${tx+40} ${ground-172} L${tx+26} ${ground-148}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`}[th]||(()=>""))());
  // energie-stromen
  const flow=(d,col,w,rev)=>{ const kw=Math.abs(w)/1000, n=Math.max(2,Math.min(8,Math.round(kw*2.5))), dur=Math.max(1.4,3.4-kw*.5); let o=`<path d="${d}" stroke="${col}" stroke-opacity=".22" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    for(let i=0;i<n;i++) o+=`<circle r="5" fill="${col}" style="filter:drop-shadow(0 0 5px ${col})"><animateMotion dur="${dur}s" begin="${-i*dur/n}s" repeatCount="indefinite" path="${d}" ${rev?'keyPoints="1;0" keyTimes="0;1" calcMode="linear"':''}/></circle>`; return o; };
  if(net!==null){ const mh=compact?150:175, top=ground-mh;
    svg.push(`<path d="M${mastX} ${ground} L${mastX} ${top} M${mastX-22} ${top+12} H${mastX+22} M${mastX-16} ${top+30} H${mastX+16}" stroke="#a9b8cc" stroke-width="4" stroke-linecap="round"/>`);
    if(!compact&&!(opt.avond&&elev<-2)) svg.push(`<path d="M${mastX-80} ${ground} L${mastX-80} ${ground-120} M${mastX-96} ${ground-112} H${mastX-64} M${mastX-80} ${ground-112} Q${mastX-40} ${ground-120} ${mastX} ${top+12}" stroke="#a9b8cc" stroke-opacity=".45" stroke-width="3" fill="none"/>`);
    const gp=`M${mastX} ${top+12} C ${mastX+(hx-mastX)*.5} ${top+12}, ${hx-60} ${ground-60}, ${hx+4} ${ground-50}`;
    if(Math.abs(net)>30) svg.push(flow(gp,net>0?"#ff8a5c":"#7fe08a",net,net<0)); else svg.push(`<path d="${gp}" stroke="#a9b8cc" stroke-opacity=".18" stroke-width="3" fill="none"/>`);
    (compact?chipsC:over).push(chip(mastX,top-56,net>0?"Van het net":Math.abs(net)<=30?"Net":"Naar het net",fmtW(net),net>30?"#ff9a70":net<-30?"#8ae69a":"#cfd8e3","center")); }
  if(batt!==null){ const bp=`M${hx+hw-4} ${ground-50} C ${hx+hw+(batX-hx-hw)*.4} ${ground-50}, ${batX-(batX-hx-hw)*.4} ${ground-40}, ${batX} ${ground-40}`;
    if(Math.abs(batt)>30) svg.push(flow(bp,"#5ad1ff",batt,batt<0));
    const lvl=Math.max(0,Math.min(100,soc||0)), inner=batH-14;
    svg.push(`<rect x="${batX}" y="${ground-batH}" width="${batW}" height="${batH}" rx="10" fill="rgba(255,255,255,.06)" stroke="#cfe6ff" stroke-width="3.5"/><rect x="${batX+batW/2-10}" y="${ground-batH-10}" width="20" height="10" rx="3" fill="#cfe6ff"/><rect x="${batX+7}" y="${ground-7-inner*lvl/100}" width="${batW-14}" height="${inner*lvl/100}" rx="5" fill="${lvl<15?"#ff8a5c":"#5ad1ff"}" opacity=".85"/>`);
    (compact?chipsC:over).push(chip(batX+batW/2,ground-batH-58,"Batterij"+(soc!==null?" "+Math.round(soc)+"%":""),Math.abs(batt)<=30?"rust":(batt>0?"+":"−")+fmtW(batt),"#6fd8ff","center")); }
  // huis
  const roofSnow = th==="kerst"||th==="winter";
  svg.push(`<rect x="${chimX}" y="${chimY}" width="${chimW}" height="${compact?62:58}" fill="rgba(255,255,255,.72)"/>`);
  if(stove) for(let i=0;i<4;i++) svg.push(`<circle cx="${chimX+chimW/2}" cy="${chimY-12}" r="14" fill="rgba(220,228,240,.5)" opacity="0">${rep("cy",`${chimY-12};${chimY-150}`,6,-i*2)}${rep("cx",`${chimX+chimW/2};${chimX+chimW/2-(compact?34:-40)}`,6,-i*2)}${rep("r","9;30",6,-i*2)}${rep("opacity","0;.95;.7;0",6,-i*2)}</circle>`);
  if(roofSnow||th==="oudnieuw") svg.push(`<rect x="${chimX-3}" y="${chimY-6}" width="${chimW+6}" height="11" rx="5" fill="#f4f8ff"/>`);
  if(rooms.length) svg.push(`<path d="M${L[0]+22} ${L[1]-4} L${A[0]} ${A[1]+4} L${R[0]-22} ${R[1]-4}Z" fill="#1c2742"/>`);
  svg.push(`<path d="M${L[0]} ${L[1]} L${A[0]} ${A[1]} L${R[0]} ${R[1]}" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`);
  if(roofSnow) svg.push(`<path d="M${L[0]} ${L[1]-7} L${A[0]} ${A[1]-8} L${R[0]} ${R[1]-7}" fill="none" stroke="#f4f8ff" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity=".92"/>`);
  if(solar!==null){ const sunOn=solar>30; for(let i=0;i<4;i++){ const a=on(L,A,.2+i*.17), b=on(L,A,.33+i*.17); svg.push(`<path d="M${a[0]} ${a[1]-3} L${b[0]} ${b[1]-3} L${b[0]+6} ${b[1]+(rooms.length?12:20)} L${a[0]+6} ${a[1]+(rooms.length?12:20)}Z" fill="${sunOn?"#2f6fd8":"#1d2d4c"}" stroke="#a9c8ff" stroke-width="1.4" stroke-linejoin="round"/>`); }
    // uit het onderste paneel, onder de dakrand door en buiten langs de muur naar de meterkast
    if(sunOn){ const p=on(L,A,.22), wx=hx-15; svg.push(flow(`M${p[0]+6} ${p[1]+(rooms.length?10:16)} Q ${wx} ${wallY+2}, ${wx} ${wallY+34} L ${wx} ${ground-96} Q ${wx} ${ground-66}, ${hx-2} ${ground-62}`,"#ffd35c",solar,false));
      (compact?chipsC:over).push(chip(hx-40,roofY+20,"Zon",fmtW(solar),"#ffd35c","center")); } }
  const facade=rooms.length>0;
  const glow = night ? ["#ffd98a",".75","#ffb84d",".45"] : ["#ffdc96",".8","#ffb84d",".5"];
  svg.push(`<defs><linearGradient id="${uid}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${glow[0]}" stop-opacity="${home.length?glow[1]:.08}"/><stop offset="1" stop-color="${glow[2]}" stop-opacity="${home.length?glow[3]:.04}"/></linearGradient></defs>`);
  // gevel met een raam per kamer; brandt er licht, dan gloeit het raam (in de kleur van de lamp)
  const bwT=wallY+(dnR.length?compact?142:112:24), bwB=ground-(compact?64:50), dW=compact?88:84, bwX=hx+22, bwW=hw-44-dW-(compact?26:28);
  if(facade){
    svg.push(`<rect x="${hx}" y="${wallY}" width="${hw}" height="${ground-wallY}" rx="14" fill="#25314f" stroke="rgba(255,255,255,.8)" stroke-width="6"/>`);
    const win=(q,x,y,w,h)=>{ const c=q.col?`rgb(${q.col.join(",")})`:"#ffc964", o=.5+q.b*.5, fs=Math.max(compact?19:15,10.5*k)*Math.min(1,7.6/q.name.length);
      svg.push((q.on?`<rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}" opacity="${o*.6}" style="filter:blur(${10+q.b*10}px)"/>`:"")+`<rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" rx="5" fill="${q.on?c:"#111a30"}" fill-opacity="${q.on?o:1}" stroke="${q.on?"#fff6df":"#7c8bab"}" stroke-width="3.5"/><path d="M${x} ${y+2}V${y+h-2}M${x-w/2+2} ${y+h*.42}H${x+w/2-2}" stroke="${q.on?"#fff6df":"#7c8bab"}" stroke-width="2.5" opacity=".85"/>`);
      over.push(`<div style="position:absolute;left:${x}px;top:${y+h+3}px;transform:translateX(-50%);font-size:${fs}px;font-weight:650;line-height:1.15;white-space:nowrap;color:${q.on?"#ffe2a6":"#93a2c0"}">${esc(q.name)}</div>`); };
    upR.forEach((q,i)=>win(q,cx+(i-(upR.length-1)/2)*(compact?90:88)+4,wallY-(compact?69:67),58,36));
    dnR.forEach((q,i)=>win(q,hx+hw*(i+.5)/dnR.length,wallY+22,compact?78:74,compact?72:54));
    // groot raam met wie er thuis is
    svg.push(`<rect x="${bwX}" y="${bwT}" width="${bwW}" height="${bwB-bwT}" rx="8" fill="#10192e"/><rect x="${bwX}" y="${bwT}" width="${bwW}" height="${bwB-bwT}" rx="8" fill="url(#${uid}w)" fill-opacity="${dnR.some(q=>q.on)||!night?1:.22}" stroke="rgba(255,255,255,.75)" stroke-width="4"/><rect x="${bwX-8}" y="${bwB+1}" width="${bwW+16}" height="9" rx="4" fill="${roofSnow?"#f4f8ff":"#c3cde0"}"/><rect x="${hx+3}" y="${ground-13}" width="${hw-6}" height="11" fill="#1b2540"/>`);
    // voordeur: lampje ernaast is groen als hij op slot is, oranje als hij open is
    const dx=hx+hw-22-dW, dH=compact?206:172, dy=ground-dH, lk=st(E.lock), lc=lk==="locked"?"#7fe0a8":lk==="unlocked"?"#ff9a4d":"#8a96b0", hall=dnR.some(q=>q.on)||!night;
    svg.push(`<rect x="${dx}" y="${dy}" width="${dW}" height="${dH-2}" rx="6" fill="#dfe6f1"/><rect x="${dx+7}" y="${dy+7}" width="${dW-14}" height="${dH-9}" rx="3" fill="#2c5a4c"/><rect x="${dx+18}" y="${dy+18}" width="${dW-36}" height="${dH*.22}" rx="3" fill="${hall?"#ffcf75":"#15203a"}"/><path d="M${dx+dW/2} ${dy+18}v${dH*.22}" stroke="#2c5a4c" stroke-width="3"/><rect x="${dx+18}" y="${dy+dH*.62}" width="${dW-36}" height="${dH*.26}" rx="3" fill="none" stroke="#21463b" stroke-width="3"/><rect x="${dx+dW-22}" y="${dy+dH*.5}" width="6" height="22" rx="3" fill="#dfe6f1"/><circle cx="${dx+dW-19}" cy="${dy+dH*.5-9}" r="5" fill="${lc}" style="filter:drop-shadow(0 0 5px ${lc})"/><rect x="${dx-8}" y="${ground-7}" width="${dW+16}" height="9" rx="3" fill="#aeb9cd"/>`);
    if(th==="kerst"){ const wx=dx+dW/2-3, wy=dy+dH*.48; svg.push(`<circle cx="${wx}" cy="${wy}" r="12" fill="none" stroke="#58b077" stroke-width="8"/>${[20,110,200,290].map(a=>`<circle cx="${wx+12*Math.cos(a/57.3)}" cy="${wy+12*Math.sin(a/57.3)}" r="2.6" fill="#ffd35c"/>`).join("")}<path d="M${wx} ${wy+12}l-9 -5v11zM${wx} ${wy+12}l9 -5v11z" fill="#e8434b"/>`); }
  } else svg.push(`<rect x="${hx}" y="${wallY}" width="${hw}" height="${ground-wallY}" rx="16" fill="url(#${uid}w)" stroke="rgba(255,255,255,.8)" stroke-width="6"/>`);
  // buitenunit van de airco: de ventilator draait als hij aan is
  if(ok(st(E.airco))){ const ux=hx+hw+10, uy=wallY+(compact?96:70), c=airco?(st(E.airco)==="cool"?"#6fd8ff":"#ffb070"):"#6d7c9a";
    svg.push(`<rect x="${ux}" y="${uy}" width="74" height="54" rx="7" fill="#dfe6f1"/><circle cx="${ux+29}" cy="${uy+27}" r="21" fill="#1c2742"/><g>${[0,120,240].map(a=>`<path d="M${ux+29} ${uy+27}q10 -5 8 -18q-13 1 -8 18z" fill="${c}" transform="rotate(${a} ${ux+29} ${uy+27})"/>`).join("")}${airco?`<animateTransform attributeName="transform" type="rotate" from="0 ${ux+29} ${uy+27}" to="360 ${ux+29} ${uy+27}" dur="1.4s" repeatCount="indefinite"/>`:""}</g><path d="M${ux+57} ${uy+14}h10M${ux+57} ${uy+22}h10M${ux+57} ${uy+30}h10" stroke="#9aa8c0" stroke-width="2.5"/>`+(airco?[0,1,2].map(i=>`<path d="M${ux+84} ${uy+13+i*14}q7 -6 14 0t14 0" stroke="${c}" stroke-width="3.5" fill="none" stroke-linecap="round">${rep("opacity","0;1;0",1.8,-i*.6)}</path>`).join(""):"")); }
  // dakversiering
  if(th==="kerst"||th==="oudnieuw"){ const cols=["#ff5a5a","#ffd35c","#5ad1ff","#7fe08a","#ff8ad8"]; for(let i=1;i<22;i++){ const t=i/22, p=t<.5?on(L,A,t*2):on(A,R,(t-.5)*2); if(solar!==null&&t<.44) continue; svg.push(`<circle cx="${p[0]}" cy="${p[1]+13}" r="5" fill="${cols[i%5]}" style="filter:drop-shadow(0 0 5px ${cols[i%5]})">${rep("opacity","1;.3;1",1.6,-(i*.37)%1.6)}</circle>`); } }
  if(th==="koningsdag"){ const cols=["#ff7a00","#ae1c28","#ffffff","#21468b"], pts=[L]; for(let i=1;i<=8;i++) pts.push(on(L,A,i/8)); for(let i=1;i<=8;i++) pts.push(on(A,R,i/8));
    for(let i=0;i<pts.length-1;i++){ const p=pts[i], q=pts[i+1], m=[(p[0]+q[0])/2,(p[1]+q[1])/2]; svg.push(`<path d="M${p[0]} ${p[1]+8} L${q[0]} ${q[1]+8} L${m[0]} ${m[1]+40}Z" fill="${cols[i%4]}"/>`); }
    const fx=chimX+chimW/2, fy=chimY-70; svg.push(`<path d="M${fx} ${chimY} L${fx} ${fy}" stroke="#ddd" stroke-width="3"/><rect x="${fx}" y="${fy}" width="54" height="12" fill="#ae1c28"/><rect x="${fx}" y="${fy+12}" width="54" height="12" fill="#fff"/><rect x="${fx}" y="${fy+24}" width="54" height="12" fill="#21468b"/><rect x="${fx+54}" y="${fy}" width="22" height="9" fill="#ff7a00"/>`); }
  // voor het huis (hoeken)
  const tulip=(x,i)=>{ const c=["#ff4d5e","#ffd35c","#ff8ad8","#ff9a3c"][i%4], h=34+(i%3)*8; return `<path d="M${x} ${ground} Q${x+4} ${ground-h/2} ${x} ${ground-h}" stroke="#4caf50" stroke-width="3" fill="none"/><path d="M${x-9} ${ground-h-2} L${x-8} ${ground-h-16} L${x-3} ${ground-h-10} L${x} ${ground-h-18} L${x+3} ${ground-h-10} L${x+8} ${ground-h-16} L${x+9} ${ground-h-2} Q${x} ${ground-h+8} ${x-9} ${ground-h-2}Z" fill="${c}"/>`; };
  const sunflower=(x,i)=>{ const h=i%2?58:76, r=17; return `<path d="M${x} ${ground} L${x} ${ground-h}" stroke="#4caf50" stroke-width="4"/><ellipse cx="${x+10}" cy="${ground-h*.45}" rx="10" ry="4" fill="#4caf50" transform="rotate(-30 ${x+10} ${ground-h*.45})"/><circle cx="${x}" cy="${ground-h}" r="${r}" fill="none" stroke="#ffcf33" stroke-width="${r*.9}" stroke-dasharray="${r*.42} ${r*.18}"/><circle cx="${x}" cy="${ground-h}" r="${r*.55}" fill="#6b3d1f"/>`; };
  const pumpkin=(x,i)=>{ const r=i?18:22, y=ground-r*.8, eye=night?"#ffd35c":"#5a2a00"; return `<ellipse cx="${x-r*.45}" cy="${y}" rx="${r*.6}" ry="${r*.8}" fill="#e8781e"/><ellipse cx="${x+r*.45}" cy="${y}" rx="${r*.6}" ry="${r*.8}" fill="#e8781e"/><ellipse cx="${x}" cy="${y}" rx="${r*.6}" ry="${r*.82}" fill="#f28a2a"/><rect x="${x-3}" y="${y-r*1.05}" width="6" height="${r*.3}" fill="#3d7a2a"/>`+(th==="halloween"?`<path d="M${x-r*.5} ${y-r*.1} l${r*.18} ${-r*.28} l${r*.18} ${r*.28}Z M${x+r*.14} ${y-r*.1} l${r*.18} ${-r*.28} l${r*.18} ${r*.28}Z M${x-r*.45} ${y+r*.25} Q${x} ${y+r*.6} ${x+r*.45} ${y+r*.25}Z" fill="${eye}" ${night?`style="filter:drop-shadow(0 0 6px #ffb33c)"`:""}/>`:""); };
  const egg=(x,i)=>{ const c=["#ffb3c7","#b3e0ff","#fff0a0","#c7f0b3"][i%4], r=11, y=ground-r*1.25; return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.3}" fill="${c}"/><path d="M${x-r} ${y} l${r*.4} ${-r*.3} l${r*.4} ${r*.3} l${r*.4} ${-r*.3} l${r*.4} ${r*.3} l${r*.4} ${-r*.3}" stroke="#fff" stroke-width="2" fill="none"/>`; };
  const present=(x,i)=>{ const w=i?22:28, c=i?"#3b8ee8":"#e8434b"; return `<rect x="${x-w/2}" y="${ground-w}" width="${w}" height="${w}" rx="3" fill="${c}"/><rect x="${x-2}" y="${ground-w}" width="4" height="${w}" fill="#ffd35c"/>`; };
  const at_=(fn,xs)=>xs.forEach((f,i)=>svg.push(fn(hx+(facade&&f>hw/2?f-(compact?142:140):f),i)));
  ({koningsdag:()=>at_(tulip,[18,34,hw-34,hw-18]),lente:()=>at_(tulip,[16,30,44,58,hw-58,hw-44,hw-30,hw-16]),pasen:()=>{at_(tulip,[16,hw-16]);at_(egg,[36,56,hw-56,hw-36]);},zomer:()=>at_(sunflower,[24,50,hw-50,hw-24]),herfst:()=>at_(pumpkin,[40,hw-40]),halloween:()=>at_(pumpkin,[40,hw-40]),kerst:()=>{ if(compact) at_(present,[34,hw-34]); }}[th]||(()=>{}))();
  // mensen
  const avImg = p => { const u=p.pic?((typeof hass!=="undefined"&&hass&&hass.hassUrl)?hass.hassUrl(p.pic):p.pic):""; return u?`<img src="${esc(u)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%" onerror="this.previousElementSibling.style.display='';this.remove()">`:""; };
  const bubble=(p,x,y,size,dim)=>`<div style="position:absolute;left:${x-size/2}px;top:${y-size/2}px;width:${size}px;height:${size}px;border-radius:50%;background:linear-gradient(135deg,${p.col[0]},${p.col[1]});border:${Math.max(2,size*.045)}px solid rgba(255,255,255,.92);box-shadow:0 6px 18px rgba(0,0,0,.35);display:grid;place-items:center;font-size:${size*.42}px;font-weight:700;color:#fff;overflow:hidden;${dim?"filter:grayscale(.3);opacity:.92":""}"><span style="position:absolute;${p.pic?"display:none":""}">${esc(p.ini)}</span>${avImg(p)}</div>`;
  const name=(txt,x,y,size,col,mw)=>`<div style="position:absolute;left:${x}px;top:${y}px;transform:translateX(-50%);font-size:${size}px;font-weight:650;white-space:nowrap;${mw?`max-width:${mw}px;overflow:hidden;text-overflow:ellipsis;text-align:center;`:""}color:${col||"#fff"};text-shadow:0 1px 3px rgba(0,0,0,.95),0 0 10px rgba(0,0,0,.6)">${txt}</div>`;
  const energyChip = load!==null;
  const wallBottom = facade ? bwB : energyChip ? ground-(compact?92:78) : ground-14, wallTop = facade ? bwT : wallY;
  const per=facade&&compact&&home.length>3?Math.min(4,Math.ceil(home.length/2)):Math.min(4,Math.max(1,home.length)), rows=Math.ceil(home.length/per)||1, rowH=(wallBottom-wallTop)/rows;
  const pX=facade?bwX:hx, pW=facade?bwW:hw;
  const av0=Math.min(compact?Math.max(96,40*k):Math.max(facade?84:74,38*k), rowH*.62, facade?pW*.88/per-10:pW/(per+.7));
  home.forEach((p,i)=>{ const r=Math.floor(i/per), c=i%per, cnt=Math.min(per,home.length-r*per), x=facade?pX+pW*(.06+.88*(c+.5)/cnt):pX+pW*(c+1)/(cnt+1), y=wallTop+rowH*(r+(facade?rows>1?.38:.43:.4));
    const sp=facade?pW*.88/cnt:pW/(cnt+1); over.push(bubble(p,x,y,av0,false)+name(esc(p.name),x,y+av0/2+(rows>1?1:4),Math.min(facade&&rows>1?fName*.78:fName,facade?sp/(.6*Math.max(4,...home.map(q=>q.name.length))):sp/5.2),null,sp*.96)); });
  if(!home.length) over.push(`<div style="position:absolute;left:${pX+pW/2}px;top:${(wallTop+wallBottom)/2}px;transform:translate(-50%,-50%);font-size:${fName*1.2}px;color:rgba(255,255,255,.55);font-weight:600">niemand thuis</div>`);
  if(away.length){ const avA=av0*.8;
    if(compact){ const avC=Math.max(64,30*k), p=away[0], x=VW-avC/2-18, y=56; over.push(bubble(p,x,y,avC,true)+`<div style="position:absolute;right:${avC+30}px;top:${y-fName*1.05}px;text-align:right;white-space:nowrap;text-shadow:0 1px 3px rgba(0,0,0,.9)"><div style="font-size:${fName}px;font-weight:650">${esc(p.name)}${away.length>1?` <span style="color:#9fb0c8">+${away.length-1}</span>`:""}</div><div style="font-size:${fName*.85}px;color:#ffc65c;font-weight:600">${esc(p.zone)}${p.lc?" · "+since(p.lc):""}</div></div>`); }
    else { const x0=batX+batW+60, x1=VW-50, wA=x1-x0; svg.push(`<path d="M${batX+batW+20} ${ground} C ${x0+wA*.3} ${ground}, ${x0+wA*.5} ${ground-20}, ${x1+20} ${ground-30}" stroke="rgba(255,255,255,.28)" stroke-width="3" stroke-dasharray="6 9" fill="none"/>`);
      away.forEach((p,i)=>{ const n=away.length, x=n===1?x0+wA*.6:x0+wA*(i+.5)/n, y=ground-avA*.95-(i%2)*avA*.3; over.push(bubble(p,x,y,avA,true)+name(esc(p.name),x,y+avA/2+3,fName)+name(esc(p.zone)+(p.lc?" · sinds "+since(p.lc):""),x,y+avA/2+3+fName*1.2,fName*.85,"#ffc65c")); }); } }
  if(bins.length){ const fs=Math.max(compact?19:15,10.5*k), bx0=compact?100:hx-206;
    bins.slice(0,2).forEach((q,i)=>{ const x=bx0-i*(compact?46:66), g=ground+(compact?26:20), hB=compact?98:104, w=compact?62:66; svg.push(`<path d="M${x-w/2+3} ${g-hB+14}h${w-6}l-6 ${hB-20}h${-(w-18)}z" fill="#3b4558"/><path d="M${x-w/2+14} ${g-hB+26}l3 ${hB-44}M${x+w/2-14} ${g-hB+26}l-3 ${hB-44}" stroke="#2b3344" stroke-width="4"/><path d="M${x-w/2-3} ${g-hB+16}v-8q0-8 9-9l${w-18}-4q14 0 15 12v9z" fill="${q.col}"/><circle cx="${x-w/2+13}" cy="${g-6}" r="8" fill="#141b2a" stroke="#8a94a6" stroke-width="3"/>`); });
    const x=bx0-(bins.length>1?(compact?23:33):0); over.push(`<div style="position:absolute;left:${x}px;top:${ground+(compact?-84:-96)}px;transform:translate(-50%,-100%);background:${bins[0].col};color:#fff;font-size:${fs}px;font-weight:750;padding:${fs*.3}px ${fs*.65}px;border-radius:${fs*.6}px;line-height:1.15;text-align:center;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,.35)"><span style="font-size:.82em;font-weight:600">Morgen</span><br>${esc(bins.map(b=>b.name).join(" + "))}</div>`); }
  const fV=fLab*(compact?1:1.35);
  if(energyChip&&facade) over.push(`<div style="position:absolute;left:${cx}px;top:${ground+(compact?39:36)}px;transform:translate(-50%,-50%);display:flex;align-items:baseline;gap:${fV*.7}px;background:#17213a;border-radius:999px;padding:${fV*.28}px ${fV*1.3}px;white-space:nowrap;color:#fff;font-size:${fV*1.2}px;font-weight:600"><span style="color:#b4c1da">Verbruik</span><b style="font-size:${fV*1.55}px;font-weight:750">${fmtW(load)}</b>${mix?`<span style="color:#b4c1da">${esc(mix)}</span>`:""}</div>`);
  else if(energyChip) over.push(`<div style="position:absolute;left:${cx}px;top:${ground-(compact?48:38)}px;transform:translate(-50%,-50%);background:rgba(255,248,235,.86);border:1px solid rgba(255,255,255,.5);border-radius:16px;padding:${fLab*.6}px ${fLab*1.2}px;text-align:center;white-space:nowrap;color:#3a2408"><div style="font-size:${fLab}px;letter-spacing:.18em;color:#7a5420;font-weight:700">VERBRUIK NU</div><b style="font-size:${fVal}px;font-weight:800">${fmtW(load)}</b>${mix?` <span style="font-size:${fLab*1.15}px;color:#7a5420;font-weight:600">· ${esc(mix)}</span>`:""}</div>`);
  if(compact){ chipsC.forEach((c,i)=>over.push(c.replace(/left:[\d.]+px;top:[\d.]+px;/,`left:${chipsC.length===2?(i?VW-128:128):VW*(2*i+1)/(2*chipsC.length)}px;top:${away.length?160:120}px;`)));
    over.push(`<div style="position:absolute;left:24px;top:${away.length?56:40}px;transform:translateY(-50%);max-width:${away.length?VW*.5:VW-48}px;font-size:${fVal*.9}px;font-weight:800;color:${(KW&&KW.level)?KW.col[0]:(ACC[th]||"#fff")};line-height:1.15;text-shadow:0 1px 4px rgba(0,0,0,.6)">${esc(((KW&&KW.level)?KW.line:themeLine(th)).replace(/^./,c=>c.toUpperCase()))}</div>`); }
  function chip(x,y,lab,val,col,anchor){ const tr=anchor==="left"?"translate(0,-50%)":anchor==="right"?"translate(-100%,-50%)":"translate(-50%,-50%)";
    return `<div style="position:absolute;left:${x}px;top:${y}px;transform:${tr};background:rgba(12,20,40,.62);border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:${fLab*.6}px ${fLab*1.2}px;text-align:center;white-space:nowrap;color:${col}"><div style="font-size:${fLab}px;letter-spacing:.18em;color:#9fb0c8;font-weight:700;text-transform:uppercase">${esc(lab)}</div><b style="font-size:${fVal}px;font-weight:800">${esc(val)}</b></div>`; }
  let warnBox="", warnEdge="";
  if(KW&&KW.level){ const [c,ink]=KW.col, fT=compact?20:Math.max(26,19*k), fX=compact?14:Math.max(16,12.5*k), fK=compact?11:Math.max(13,10*k), ic=compact?38:Math.max(54,40*k);
    const tri=`<svg width="${ic}" height="${ic*.89}" viewBox="0 0 54 48" style="flex:none"><path d="M27 3 L51 45 H3Z" fill="${ink}" opacity=".18"/><path d="M27 3 L51 45 H3Z" fill="none" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><rect x="24.5" y="16" width="5" height="16" rx="2.5" fill="${ink}"/><circle cx="27" cy="38" r="3" fill="${ink}"/></svg>`;
    const pos=compact?`position:relative;margin:10px 10px 0;`:`position:absolute;right:30px;top:${opt.edge===false?120:24}px;width:${Math.max(470,330*k)}px;`;
    warnBox=`<div style="${pos}z-index:3;border-radius:20px;background:${c};color:${ink};padding:${fX}px ${fX*1.25}px;display:flex;gap:${fX}px;align-items:flex-start;box-shadow:0 10px 30px rgba(0,0,0,.35)">${tri}<div style="min-width:0">
      <div style="font-size:${fK}px;font-weight:800;letter-spacing:.2em;opacity:.8">KNMI · CODE ${KW.name.toUpperCase()}</div>
      <div style="font-size:${fT}px;font-weight:850;line-height:1.1;margin-top:2px">${esc(KW.title)}</div>
      ${KW.text?`<div style="font-size:${fX}px;font-weight:600;margin-top:6px;opacity:.9;line-height:1.3;">${esc(KW.text)}</div>`:""}
      ${KW.until?`<div style="font-size:${fK}px;font-weight:800;margin-top:8px;opacity:.75;letter-spacing:.06em;text-transform:uppercase">${esc(KW.until)}</div>`:""}</div></div>`;
    if(opt.edge!==false) warnEdge=`<div style="position:absolute;inset:0;border:${KW.level>1?4:3}px solid ${c};border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 ${KW.level>1?50:30}px ${c}66">${KW.level>1?`<div style="position:absolute;inset:0;box-shadow:inset 0 0 40px ${c};animation:knmiPulse 2s ease-in-out infinite"></div>`:""}</div><style>@keyframes knmiPulse{0%,100%{opacity:0}50%{opacity:.7}}</style>`; }
  else if(KW&&!compact) over.push(`<div style="position:absolute;right:40px;top:40px;padding:${fLab*.55}px ${fLab*1.2}px;border-radius:999px;background:rgba(30,60,40,.7);border:1px solid rgba(120,220,150,.5);color:#8ae69a;font-size:${fLab*1.2}px;font-weight:700;letter-spacing:.08em;white-space:nowrap">● KNMI CODE GROEN</div>`);
  const html=`<div style="position:relative;width:${W}px">${compact?warnBox:""}<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden"><div style="position:absolute;left:${ox}px;top:${H-VH*s}px;width:${VW}px;height:${VH}px;transform:scale(${s});transform-origin:0 0">
    ${compact?"":warnBox}<div style="position:absolute;left:0;top:${warnH}px;width:${VW}px;height:${VH0}px"><svg class="pres-svg" width="${VW}" height="${VH0}" viewBox="0 0 ${VW} ${VH0}" style="position:absolute;left:0;top:0;overflow:visible">${svg.join("")}</svg>${over.join("")}</div></div></div>${warnEdge}</div>`;
  return {html, home:home.length, total:ppl.length, theme:th, line:(KW&&KW.level)?KW.line:themeLine(th), acc:(KW&&KW.level)?KW.col[0]:(ACC[th]||"var(--green)"), warn:KW};
}
const presenceTitle = pr => !pr ? "" : pr.home===pr.total ? "Iedereen thuis" : pr.home===0 ? "Niemand thuis" : pr.home+" van "+pr.total+" thuis";

/* ===================== scenes ===================== */

const SCENES = [
 { id:"welkom", accent:"var(--green)", render(){
    const lock=st(E.lock), alarm=st(E.alarm), doors=num(E.doorsOpen)||0, lights=num(E.lightsOn);
    const issues=[];
    if(lock==="unlocked"||lock==="open") issues.push("voordeur niet op slot");
    if(doors>0) issues.push(doors===1?"1 deur open":doors+" deuren open");
    if(st(E.pelletStatus)==="ALARM") issues.push("pelletkachel in storing");
    if(st(E.knmiWarn)==="on") issues.push("KNMI-waarschuwing");
    const home=E.persons.filter(p=>st(p)==="home").map(p=>(at(p,"friendly_name")||p.split(".")[1]).replace(/^./,c=>c.toUpperCase()));
    const alarmTxt={armed_home:"Thuis-modus",armed_away:"Afwezig",armed_night:"Nacht",disarmed:"Uit",triggered:"ALARM"}[alarm]||alarm||"–";
    const soc=num(E.soc), price=num(E.priceNow);
    const pst=st(E.pelletStatus);
    const wE=st(E.weather)&&ok(st(E.weather))?E.weather:E.weatherAlt, wc=st(wE), wt=at(wE,"temperature")??num(E.tempOut);
    const today=(forecast||[])[0];
    const nextW=st(E.wasteNext)||"", wm=/(\d{1,2}-\d{1,2}-\d{4}):?\s*(.*)/.exec(nextW), wDate=wm?parseNLDate(wm[1]):null;
    const fut=(prices||[]).filter(d=>d.t+36e5>Date.now()), lo=fut.length?fut.reduce((a,b)=>b.p<a.p?b:a):null;
    const row=(icon,label,val)=>`<div style="display:flex;align-items:center;gap:18px;padding:13px 0;border-top:1px solid var(--line)"><div style="width:56px;display:grid;place-items:center">${icon}</div><div style="width:150px;font-size:13px;letter-spacing:.18em;color:var(--faint);font-weight:700;text-transform:uppercase">${label}</div><div style="font-size:24px;font-weight:600;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${val}</div></div>`;
    const ago=t=>{ const m=Math.max(0,Math.round((Date.now()-t)/6e4)); return m<1?"zojuist":m<60?m+" min":Math.floor(m/60)+" uur"; };
    const items=(news||[]).slice(0,CONFIG.newsCount==null?6:CONFIG.newsCount);
    const binIcon=`<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#ffc65c" stroke-width="2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>`;
    const boltIcon=`<svg width="34" height="34" viewBox="0 0 24 24" fill="#7fe0a8"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>`;
    return `<div style="position:absolute;left:0;top:0;width:${items.length?"880px":"100%"}">
      <div class="kicker">${esc(CONFIG.houseName.toLowerCase().replace(/^./,c=>c.toUpperCase()))} · overzicht</div>
      <div class="h">${greet()},<br><em>${home.length?esc(home.join(" & ")):"iedereen"}.</em></div>
      <div class="sub" style="font-size:28px;font-weight:600;color:${issues.length?"var(--amber)":doorsUnknown().length?"#ffd21f":"var(--green)"}">${issues.length?"Let op: "+esc(issues.join(", "))+".":esc(calmLine())}</div>
      <div style="margin-top:26px;max-width:860px">
        ${row(wIcon(wc,48),"Weer",`${nl(wt,0)}° · ${esc(COND[wc]||wc||"–")}${today?` <span style="color:var(--dim);font-weight:500">· vandaag ${nl(today.temperature,0)}°/${nl(today.templow,0)}°${today.precipitation_probability!=null?" · "+today.precipitation_probability+"% regen":""}</span>`:""}`)}
        ${wm?row(binIcon,"Afval",`${esc(wm[2])} <span style="color:var(--dim);font-weight:500">· ${dayWord(wDate)}</span>`):""}
        ${lo?row(boltIcon,"Goedkoopst",`${pad(new Date(lo.t).getHours())}:00 <span style="color:var(--dim);font-weight:500">· ${eur(lo.p,3)}/kWh${lo.t>Date.now()+12*36e5?"":""}</span>`):""}
      </div>
    </div>
    ${items.length?`<div class="tile" style="position:absolute;right:0;top:0;width:860px;bottom:150px;padding:22px 26px;overflow:hidden">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:6px"><span style="background:#e3001b;color:#fff;font-weight:900;font-size:17px;letter-spacing:.04em;padding:3px 9px;border-radius:5px">NOS</span><span class="l">Laatste nieuws</span></div>
      ${items.map((n,i)=>`<div style="display:flex;gap:18px;align-items:baseline;padding:${i?14:10}px 0;${i?"border-top:1px solid var(--line)":""}">
        <div style="width:74px;flex:none;font-size:16px;color:var(--faint);font-weight:600;text-align:right">${ago(n.t)}</div>
        <div style="font-size:${i?23:29}px;font-weight:${i?600:700};line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(n.title)}</div></div>`).join("")}
      <div style="position:absolute;right:24px;bottom:16px;font-size:13px;color:var(--faint)">Bron: NOS</div>
    </div>`:""}
      <div class="grid" style="grid-template-columns:repeat(6,1fr);position:absolute;left:0;right:0;bottom:0">
        ${tile("Voordeur", lock==="locked"?"Op slot":lock==="unlocked"?"Open":ok(lock)?esc(lock):"–", ok(st(E.lockBatt))?"Batterij slot "+num(E.lockBatt)+"%":"", lock==="locked"?"ok":"warn")}
        ${tile("Beveiliging", esc(alarmTxt), "Eufy", alarm==="triggered"?"bad":"ok")}
        ${tile("Deuren", doors?doors+" open":"Dicht", "Contactsensoren", doors?"warn":"ok")}
        ${tile("Verlichting", lights!==null?lights+" aan":"–", "lampen in huis")}
        ${tile("Thuisbatterij", soc!==null?soc+"%":"–", soc!==null?nl(soc/100*CONFIG.batteryKwh,1)+" kWh opgeslagen":"", soc!==null&&soc<15?"warn":"cool")}
        ${tile("Stroom nu", price!==null?eur(price):"–", ok(pst)?"Kachel: "+esc(pst.toLowerCase()):"per kWh all-in")}
      </div>`;
 }},
 { id:"thuis", accent:"var(--green)", skip:()=>!personIds().length, render(){
    const pr=presence(1792,780,{edge:false});
    return `<div class="kicker">Thuis${pr?" · "+esc(THEME_NAME[pr.theme]||""):""}</div>
      <div class="h">${pr?esc(presenceTitle(pr)):"Wie is er thuis?"}${pr?`, <em style="color:${pr.acc}">${esc(pr.line)}</em>`:""}</div>
      <div style="position:absolute;left:0;right:0;bottom:0">${pr?pr.html:""}</div>`;
 }},
 { id:"comfort", accent:"var(--green)", render(){
    const tin=num(E.tempIn)??at(E.pellet,"current_temperature"), tout=num(E.tempOut), target=num(E.target);
    const pState=st(E.pellet), pStat=st(E.pelletStatus), aState=st(E.airco);
    const pelletOn = pState && pState!=="off" && pStat && /WORK|START|IGNI|STAB/i.test(pStat);
    const aircoOn = aState && aState!=="off" && ok(aState);
    const source = pelletOn&&aircoOn?"Kachel + airco":pelletOn?"Pelletkachel":aircoOn?"Airco":"Uit";
    const pp=num(E.heatPellet), pa=num(E.heatAirco), adv=st(E.heatAdvice), cop=num(E.cop);
    const radsOn=E.radiators.filter(r=>ok(st(r))&&st(r)!=="off").length;
    const advNL = adv==="Air Conditioning"?"Airco":adv&&/pellet/i.test(adv)?"Pelletkachel":adv;
    const max=Math.max(pp||0,pa||0,0.01);
    const diff = tin!==null&&target!==null ? tin-target : null;
    return `<div class="kicker">Binnenklimaat · woonkamer</div>
      <div class="h">Comfort, <em>in context.</em></div>
      <div class="sub">Binnen ${nl(tin,1)}°, buiten ${nl(tout,1)}°. ${diff===null?"":Math.abs(diff)<0.4?"Precies op temperatuur.":diff<0?"Nog "+nl(-diff,1)+"° tot de gewenste temperatuur.":nl(diff,1)+"° boven de gewenste temperatuur."}</div>
      <div style="display:flex;align-items:flex-end;gap:60px;margin-top:26px">
        <div><div class="l" style="font-size:13px;letter-spacing:.2em;color:var(--faint);font-weight:700">BINNEN</div><div class="big">${nl(tin,1)}<sup>°</sup></div></div>
        <div style="padding-bottom:22px"><div class="l" style="font-size:13px;letter-spacing:.2em;color:var(--faint);font-weight:700">BUITEN</div><div style="font-size:84px;font-weight:300;color:var(--dim)">${nl(tout,1)}°</div></div>
        <div class="grid" style="grid-template-columns:repeat(3,250px);margin-left:auto;padding-bottom:10px">
          ${tile("Gewenst", nl(target,1)+"°", "input_number")}
          ${tile("Verwarming", source, pelletOn&&ok(num(E.pelletPower))?"Kachelstand "+num(E.pelletPower):ok(pStat)?"Kachel: "+esc(pStat):"", source==="Uit"?"":"warn")}
          ${tile("Advies nu", esc(advNL||"–"), cop!==null?"COP airco ≈ "+nl(cop,1):"", "ok")}
          ${tile("Radiatoren", radsOn+" / "+E.radiators.length, "CV-zones actief")}
          ${tile("Luchtvocht.", ok(st(E.humidity))?num(E.humidity)+"%":"–", "buiten (KNMI)")}
          ${tile("Gevoel buiten", nl(num(E.feels),1)+"°", "OpenWeatherMap")}
        </div>
      </div>
      <div class="bar">
        <div><div class="l">Warmteprijs nu</div><div style="font-size:15px;color:var(--dim);margin-top:4px">per kWh warmte</div></div>
        <div style="flex:1;display:grid;gap:10px">
          ${[["Airco",pa,"var(--blue)"],["Pelletkachel",pp,"var(--amber)"]].map(([n,v,c])=>`<div style="display:flex;align-items:center;gap:14px"><div style="width:150px;font-size:17px;font-weight:600">${n}</div><div style="flex:1;height:12px;border-radius:6px;background:rgba(255,255,255,.08)"><div style="height:100%;border-radius:6px;width:${v?Math.max(4,v/max*100):0}%;background:${c}"></div></div><div style="width:110px;text-align:right;font-size:20px;font-weight:700">${v!==null?eur(v,3):"–"}</div></div>`).join("")}
        </div>
        <div class="pill" style="background:rgba(127,224,168,.16);color:var(--green)">${pp&&pa?(pa<pp?"Airco "+Math.round((1-pa/pp)*100)+"% goedkoper":"Kachel "+Math.round((1-pp/pa)*100)+"% goedkoper"):"–"}</div>
      </div>`;
 }},
 { id:"weer", accent:"var(--blue)", render(){
    const w=st(E.weather)&&ok(st(E.weather))?E.weather:E.weatherAlt;
    const cond=st(w), t=at(w,"temperature")??num(E.tempOut);
    const days=(forecast||[]).slice(0,7);
    const ws=num(E.wind), wd=num(E.windDir);
    return `<div class="kicker">Het weer · thuis</div>
      <div style="display:flex;gap:56px;align-items:flex-start">
        <div style="min-width:640px">
          <div style="display:flex;align-items:center;gap:26px">
            <div class="big">${nl(t,0)}<sup>°</sup></div>
            <div>${wIcon(cond,128)}</div>
          </div>
          <div style="font-size:34px;font-weight:600;margin-top:6px">${esc(COND[cond]||cond||"–")}</div>
          <div class="sub" style="font-size:20px;max-width:640px">${ok(st(E.knmiText))?esc(st(E.knmiText)):""}</div>
        </div>
        <div class="grid" style="grid-template-columns:repeat(3,1fr);flex:1">
          ${tile("Gevoel", nl(num(E.feels),1)+"°", "schijnbare temp.")}
          ${tile("Wind", ws!==null?bft(ws)+"<small>Bft</small>":"–", ws!==null?windDir(wd)+" · "+nl(ws*3.6,0)+" km/u":"")}
          ${tile("Vocht", ok(st(E.humidity))?num(E.humidity)+"<small>%</small>":"–", ok(st(E.pressure))?num(E.pressure)+" hPa":"")}
          ${tile("Regen 2 uur", ok(st(E.rain2h))?nl(num(E.rain2h),1)+"<small>mm</small>":"–", "Buienradar")}
          ${tile("Regenkans", ok(st(E.rainChance))?num(E.rainChance)+"<small>%</small>":"–", "vandaag")}
          ${tile("KNMI-code", ok(st(E.knmiCode))?esc(st(E.knmiCode)):"–", st(E.knmiWarn)==="on"?"waarschuwing actief":"geen waarschuwing", /oranje|rood/.test(st(E.knmiCode)||"")?"bad":/geel/.test(st(E.knmiCode)||"")?"warn":"ok")}
        </div>
      </div>
      <div class="grid" style="grid-template-columns:repeat(${Math.max(days.length,1)},1fr);position:absolute;left:0;right:0;bottom:0">
        ${days.length?days.map((d,i)=>{const dt=new Date(d.datetime);return `<div class="tile" style="text-align:center;padding:16px 10px">
          <div class="l">${i===0?"Vandaag":DAYS[dt.getDay()].slice(0,2)}</div>
          <div style="margin:6px 0">${wIcon(d.condition,54)}</div>
          <div style="font-size:26px;font-weight:700">${nl(d.temperature,0)}°<span style="color:var(--faint);font-weight:500"> / ${nl(d.templow,0)}°</span></div>
          <div class="n" style="color:var(--blue)">${d.precipitation_probability!=null?d.precipitation_probability+"% · ":""}${d.precipitation!=null?nl(d.precipitation,1)+" mm":""}</div></div>`}).join(""):`<div class="tile"><div class="n">Verwachting wordt geladen…</div></div>`}
      </div>`;
 }},
 { id:"radar", accent:"var(--blue)", skip:()=>!ok(at(E.radar,"entity_picture")) && !demo, render(){
    const pic=at(E.radar,"entity_picture");
    const src = pic ? ((hass&&hass.hassUrl?hass.hassUrl(pic):pic) + (pic.includes("?")?"&":"?") + "t=" + Math.floor(Date.now()/60000)) : "";
    return `<div class="kicker">Neerslag · actueel</div>
      <div class="h" style="font-size:52px">Buien<em>radar.</em></div>
      <div style="position:absolute;left:0;top:96px;bottom:0;width:1080px;border-radius:20px;overflow:hidden;border:1px solid var(--line);background:#0e1d2c">
        ${src?`<img src="${src}" style="width:100%;height:100%;object-fit:cover">`:`<div style="display:grid;place-items:center;height:100%;color:var(--faint);font-size:22px">Radarbeeld van camera.buienradar verschijnt hier</div>`}
      </div>
      <div class="grid" style="position:absolute;left:1112px;right:0;top:96px;grid-template-columns:1fr">
        ${tile("Komende 2 uur", ok(st(E.rain2h))?nl(num(E.rain2h),1)+"<small>mm</small>":"–", num(E.rain2h)>0?"neem een jas mee":"droog verwacht", num(E.rain2h)>0?"cool":"ok")}
        ${tile("Vandaag gevallen", ok(st(E.rainToday))?nl(num(E.rainToday),0)+"<small>%</small>":"–", "KNMI neerslagkans vandaag")}
        ${tile("Wind", num(E.wind)!==null?windDir(num(E.windDir))+" "+bft(num(E.wind))+"<small>Bft</small>":"–", "")}
        ${tile("Stookwijzer", ok(st(E.stook))?({code_yellow:"Geel",code_orange:"Oranje",code_red:"Rood"}[st(E.stook)]||esc(st(E.stook))):"–", "advies houtstook", st(E.stook)==="code_red"?"bad":st(E.stook)==="code_orange"||st(E.stook)==="code_yellow"?"warn":"ok")}
      </div>`;
 }},
 { id:"batterij", accent:"var(--green)", render(){
    const soc=num(E.soc), bin=pw(E.battIn)||0, bout=pw(E.battOut)||0;
    const mode=st(E.battMode), status=st(E.battStatus);
    const dir = bin>5?"Laden":bout>5?"Ontladen":"Stand-by";
    const r=150, C=2*Math.PI*r, frac=Math.max(0,Math.min(1,(soc||0)/100));
    const col = soc===null?"#888":soc<15?"var(--red)":soc<35?"var(--amber)":"var(--green)";
    const modeNL={smart_mode:"Slimme modus",third_party_control:"Externe sturing",self_consumption:"Zelfverbruik",tou_mode:"Tijdtarief",custom_mode:"Aangepast",dynamic_pricing:"Dynamische prijs"}[mode]||mode||"–";
    const t=dir==="Laden"?st(E.battFull):dir==="Ontladen"?st(E.battEmpty):null;
    return `<div class="kicker">Energie-opslag · Anker Solix</div>
      <div class="h">De <em>thuisbatterij.</em></div>
      <div style="display:flex;align-items:center;gap:70px;margin-top:20px">
        <svg width="380" height="380" viewBox="0 0 380 380">
          <circle cx="190" cy="190" r="${r}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="26"/>
          <circle cx="190" cy="190" r="${r}" fill="none" stroke="${col}" stroke-width="26" stroke-linecap="round" stroke-dasharray="${C*frac} ${C}" transform="rotate(-90 190 190)" style="filter:drop-shadow(0 0 18px ${col})"/>
          <text x="190" y="200" text-anchor="middle" font-size="96" font-weight="700" fill="#fff">${soc??"–"}<tspan font-size="44" fill="rgba(255,255,255,.6)">%</tspan></text>
          <text x="190" y="250" text-anchor="middle" font-size="20" letter-spacing="4" fill="rgba(255,255,255,.55)">${dir.toUpperCase()}</text>
        </svg>
        <div class="grid" style="grid-template-columns:repeat(3,1fr);flex:1">
          ${tile(dir==="Ontladen"?"Ontlaadvermogen":"Laadvermogen", watt(dir==="Ontladen"?bout:bin), dir==="Stand-by"?esc(status||""):(ok(t)?esc(t):""), dir==="Laden"?"ok":dir==="Ontladen"?"warn":"")}
          ${tile("Opgeslagen", soc!==null?nl(soc/100*CONFIG.batteryKwh,1)+"<small>kWh</small>":"–", "van "+nl(CONFIG.batteryKwh,1)+" kWh")}
          ${tile("Modus", esc(modeNL), "bedrijfsmodus")}
          ${tile("Opbrengst vandaag", eur(battVal("day")), "batterijwaarde", "ok")}
          ${tile("Deze maand", eur(battVal("month")), "", "ok")}
          ${tile("Totaal", eur(num(E.battValTotal),0), "sinds start meting", "ok")}
        </div>
      </div>`;
 }},
 { id:"stroom", accent:"var(--amber)", render(){
    const load=pw(E.load), imp=pw(E.gridImport), exp=pw(E.gridExport), sol=pw(E.solarNow);
    const bin=pw(E.battIn)||0, bout=pw(E.battOut)||0;
    const net = imp!==null&&exp!==null ? (imp>exp?imp:-exp) : null;
    const p=num(E.priceNow), f=num(E.priceFeed), g=num(E.gasPrice), co2=num(E.co2), fos=num(E.fossil);
    const cheap = prices ? prices.reduce((a,b)=>b.p<a.p&&b.t>=Date.now()-36e5?b:a,{p:1e9}) : null;
    const flow = [
      ["Zon", sol, "var(--sun)"], ["Batterij", bout>5?bout:bin>5?-bin:0, "var(--green)"], ["Net", net, "var(--blue)"],
    ];
    return `<div class="kicker">Energie · live</div>
      <div class="h">Stroom &amp; <em>kosten.</em></div>
      <div style="display:grid;grid-template-columns:1.05fr 1fr;gap:28px;margin-top:28px">
        <div class="grid" style="grid-template-columns:repeat(2,1fr)">
          ${tile("Huisverbruik", watt(load), "werkelijk verbruik nu", "warn")}
          ${tile("Zon nu", sol!==null?watt(sol):"0<small>W</small>", "SolarEdge zolder", "")}
          ${tile(net!==null&&net<0?"Teruglevering":"Van het net", net!==null?watt(Math.abs(net)):"–", "P1 slimme meter", net!==null&&net<0?"ok":"cool")}
          ${tile("Batterij", bout>5?watt(bout):bin>5?watt(bin):"0<small>W</small>", bout>5?"levert aan huis":bin>5?"wordt geladen":"stand-by", bout>5?"warn":bin>5?"ok":"")}
          ${tile("Vandaag stroom", ok(st(E.powerToday))?nl(num(E.powerToday),1)+"<small>kWh</small>":"–", ok(st(E.feedToday))?"terug: "+nl(num(E.feedToday),1)+" kWh":"")}
          ${tile("Gas &amp; water", ok(st(E.gasToday))?nl(num(E.gasToday),1)+"<small>m³</small>":"–", ok(st(E.waterToday))?nl(num(E.waterToday),0)+" liter water":"")}
        </div>
        <div class="grid" style="grid-template-columns:repeat(2,1fr);align-content:start">
          <div class="tile" style="grid-column:span 2;border-color:rgba(255,198,92,.35)"><div class="l">Stroomprijs nu · NextEnergy</div>
            <div class="v" style="font-size:64px">${eur(p,3)}<small>/kWh</small></div>
            <div class="n">${cheap&&cheap.p<1e9?"Goedkoopste uur nog: "+hhmm(new Date(cheap.t))+" · "+eur(cheap.p,3):"incl. opslag &amp; belasting"}</div></div>
          ${tile("Teruglevering", eur(f,3), "zonnebonus 06–22u", "ok")}
          ${tile("Gas", eur(g,3), "per m³ all-in")}
          ${tile("CO₂ net", co2!==null?Math.round(co2)+"<small>g/kWh</small>":"–", fos!==null?Math.round(fos)+"% fossiel":"", co2!==null&&co2<200?"ok":co2!==null&&co2>400?"bad":"warn")}
          ${tile("Zelfverbruik", ok(st(E.selfUse))?nl(num(E.selfUse),0)+"<small>%</small>":"–", "van zonnestroom vandaag", "ok")}
        </div>
      </div>`;
 }},
 { id:"prijzen", accent:"var(--amber)", skip:()=>!prices||!prices.length, render(){
    const W=1792,H=430,pl=60,pb=40,pt=20;
    const data=prices, n=data.length, maxP=Math.max(...data.map(d=>d.p))*1.08, minP=Math.min(0,...data.map(d=>d.p));
    const bw=(W-pl)/n, now=Date.now();
    const y=v=>pt+(H-pt-pb)*(1-(v-minP)/(maxP-minP));
    const sorted=[...data].map(d=>d.p).sort((a,b)=>a-b), q25=sorted[Math.floor(n*.25)], q75=sorted[Math.floor(n*.75)];
    const cur=data.find(d=>now>=d.t&&now<d.t+36e5);
    const fut=data.filter(d=>d.t+36e5>now), lo=fut.reduce((a,b)=>b.p<a.p?b:a,fut[0]||data[0]), hi=fut.reduce((a,b)=>b.p>a.p?b:a,fut[0]||data[0]);
    const ticks=[]; for(let v=Math.ceil(minP*10)/10; v<=maxP; v+=0.1) ticks.push(v);
    const bars=data.map((d,i)=>{const x=pl+i*bw+3, h=y(minP)-y(d.p), c=d.p<=q25?"#7fe0a8":d.p>=q75?"#ff8a6b":"#ffc65c";
      const isCur=cur&&d.t===cur.t, past=d.t+36e5<now;
      const hr=new Date(d.t).getHours();
      return `<rect x="${x}" y="${y(d.p)}" width="${bw-6}" height="${Math.max(2,h)}" rx="4" fill="${c}" opacity="${past?.3:isCur?1:.85}" ${isCur?'stroke="#fff" stroke-width="3"':""}/>`+
        (hr%3===0?`<text x="${x+(bw-6)/2}" y="${H-12}" text-anchor="middle" font-size="16" fill="rgba(255,255,255,.55)">${hr===0&&i>0?"morgen":pad(hr)+":00"}</text>`:"");}).join("");
    return `<div class="kicker">Dynamisch tarief · all-in ≈</div>
      <div class="h">Prijzen <em>${data.length>26?"vandaag &amp; morgen":"vandaag"}.</em></div>
      <div class="grid" style="grid-template-columns:repeat(4,1fr);margin-top:22px">
        ${tile("Nu", cur?eur(cur.p,3):"–", "per kWh", cur&&cur.p<=q25?"ok":cur&&cur.p>=q75?"bad":"warn")}
        ${tile("Goedkoopst", lo?eur(lo.p,3):"–", lo?DAYS[new Date(lo.t).getDay()]+" "+pad(new Date(lo.t).getHours())+":00":"", "ok")}
        ${tile("Duurst", hi?eur(hi.p,3):"–", hi?DAYS[new Date(hi.t).getDay()]+" "+pad(new Date(hi.t).getHours())+":00":"", "bad")}
        ${tile("Gemiddeld", eur(data.reduce((a,b)=>a+b.p,0)/n,3), n+" uur in beeld")}
      </div>
      <div class="tile" style="position:absolute;left:0;right:0;bottom:0;padding:16px 0 8px">
        <svg width="100%" height="${H}" viewBox="0 0 ${W} ${H}">
          ${ticks.map(v=>`<line x1="${pl}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(255,255,255,.08)"/><text x="${pl-10}" y="${y(v)+5}" text-anchor="end" font-size="15" fill="rgba(255,255,255,.45)">${nl(v,2)}</text>`).join("")}
          ${bars}
        </svg>
      </div>`;
 }},
 { id:"zonverbruik", accent:"var(--sun)", skip:()=>!hourly, render(){
    const W=1792,H=440,pl=60,pb=40,pt=20, d=hourly, n=24, bw=(W-pl)/n;
    const maxV=Math.max(0.5,...d.map(h=>Math.max(h.load,h.solar)))*1.12, y=v=>pt+(H-pt-pb)*(1-v/maxV);
    const totLoad=d.reduce((a,h)=>a+h.load,0), totSol=d.reduce((a,h)=>a+h.solar,0), totSun=d.reduce((a,h)=>a+h.fromSun,0), totExp=d.reduce((a,h)=>a+h.exp,0);
    const bars=d.map((h,i)=>{const x=pl+i*bw+4,w=bw-8; let yy=y(0), out="";
      [["fromGrid","#7cc4ff"],["fromBatt","#7fe0a8"],["fromSun","#ffd35c"]].forEach(([k,c])=>{ if(h[k]>0){const hh=y(0)-y(h[k]); yy-=hh; out+=`<rect x="${x}" y="${yy}" width="${w}" height="${hh}" fill="${c}" rx="3"/>`;}});
      return out+(i%3===0?`<text x="${x+w/2}" y="${H-12}" text-anchor="middle" font-size="16" fill="rgba(255,255,255,.55)">${pad(i)}:00</text>`:"");}).join("");
    const lastIdx=d.reduce((a,h,i)=>h.load>0||h.solar>0?i:a,0);
    const line=d.slice(0,lastIdx+1).map((h,i)=>`${i?"L":"M"}${pl+i*bw+bw/2},${y(h.solar)}`).join(" ");
    const ticks=[]; const step=maxV>4?1:maxV>2?0.5:0.25; for(let v=0;v<=maxV;v+=step) ticks.push(v);
    const lg=(c,t)=>`<span class="pill" style="background:rgba(255,255,255,.08)"><i class="dot" style="background:${c}"></i>${t}</span>`;
    return `<div class="kicker">Vandaag · per uur</div>
      <div class="h">Zon &amp; <em>verbruik.</em></div>
      <div class="grid" style="grid-template-columns:repeat(4,1fr);margin-top:22px">
        ${tile("Huisverbruik", nl(totLoad,1)+"<small>kWh</small>", "vandaag tot nu")}
        ${tile("Zonne-opwek", nl(totSol,1)+"<small>kWh</small>", "verwacht: "+nl(sum(E.fcToday),1)+" kWh", "warn")}
        ${tile("Direct van de zon", totLoad?Math.round(totSun/totLoad*100)+"<small>%</small>":"–", nl(totSun,1)+" kWh zelf gebruikt", "ok")}
        ${tile("Teruggeleverd", nl(totExp,1)+"<small>kWh</small>", "aan het net", "cool")}
      </div>
      <div class="tile" style="position:absolute;left:0;right:0;bottom:0;padding:14px 0 6px">
        <div style="position:absolute;right:22px;top:14px;display:flex;gap:10px">${lg("#7cc4ff","Net")}${lg("#7fe0a8","Batterij")}${lg("#ffd35c","Zon")}${lg("#fff","Opwek")}</div>
        <svg width="100%" height="${H}" viewBox="0 0 ${W} ${H}">
          ${ticks.map(v=>`<line x1="${pl}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(255,255,255,.08)"/><text x="${pl-10}" y="${y(v)+5}" text-anchor="end" font-size="15" fill="rgba(255,255,255,.45)">${nl(v,v%1?2:0)}</text>`).join("")}
          ${bars}
          ${totSol>0.05?`<path d="${line}" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" opacity=".9"/>`:""}
        </svg>
      </div>`;
 }},
 { id:"zon", accent:"var(--sun)", render(){
    const rise=new Date(st(E.sunRise)||at(E.sun,"next_rising")), set=new Date(st(E.sunSet)||at(E.sun,"next_setting"));
    const now=new Date(); const elev=num(E.sunElev)??at(E.sun,"elevation");
    // vandaag: als next_rising morgen is, is de zon vandaag al op geweest → schuif 1 dag terug voor de boog
    const r0=new Date(rise), s0=new Date(set);
    if(r0>now && s0>r0) { /* nacht vóór zonsopkomst of na ondergang */ }
    let rT=new Date(r0), sT=new Date(s0);
    if(sT<rT) rT=new Date(rT-864e5);        // zon is op: opkomst was vandaag
    const dayLen=(sT-rT)/6e4;
    const up = now>=rT && now<=sT;
    const frac = up ? (now-rT)/(sT-rT) : (now<rT?0:1);
    const W=820,H=360,cx=W/2,cy=320,R=300;
    const ang=Math.PI*(1-frac), sx=cx+R*Math.cos(ang), sy=cy-R*Math.sin(ang);
    const nextLabel = up ? "Zonsondergang over "+fmtDur((sT-now)/6e4) : "Zonsopkomst over "+fmtDur((rise-now)/6e4);
    const fc1=sum(E.fcToday), fc2=sum(E.fcTomorrow);
    return `<div class="kicker">Zon · ${DAYS[now.getDay()]} ${now.getDate()} ${MONTHS[now.getMonth()]}</div>
      <div class="h">${up?"De zon staat <em>op.</em>":"De zon is <em>onder.</em>"}</div>
      <div class="sub">${nextLabel}. Daglengte ${Math.floor(dayLen/60)} uur ${Math.round(dayLen%60)} min.</div>
      <div style="display:flex;gap:50px;align-items:flex-end;position:absolute;left:0;right:0;bottom:0">
        <div class="tile" style="padding:16px 22px 8px">
          <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
            <line x1="20" x2="${W-20}" y1="${cy}" y2="${cy}" stroke="rgba(255,255,255,.25)" stroke-width="2"/>
            <path d="M${cx-R},${cy} A${R},${R} 0 0 1 ${cx+R},${cy}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="3" stroke-dasharray="6 10"/>
            ${up?`<path d="M${cx-R},${cy} A${R},${R} 0 0 1 ${sx},${sy}" fill="none" stroke="#ffd35c" stroke-width="5"/>`:""}
            <circle cx="${up?sx:(frac?cx+R:cx-R)}" cy="${up?sy:cy}" r="20" fill="${up?"#ffd35c":"#56606e"}" style="filter:drop-shadow(0 0 ${up?24:0}px #ffd35c)"/>
            <text x="${cx-R}" y="${cy+30}" text-anchor="middle" font-size="18" fill="rgba(255,255,255,.7)">${hhmm(rT)}</text>
            <text x="${cx+R}" y="${cy+30}" text-anchor="middle" font-size="18" fill="rgba(255,255,255,.7)">${hhmm(sT)}</text>
          </svg>
        </div>
        <div class="grid" style="grid-template-columns:repeat(2,1fr);flex:1">
          ${tile("Zonsopkomst", hhmm(rise), dayWord(new Date(new Date(rise).setHours(0,0,0,0))), "warn")}
          ${tile("Zonsondergang", hhmm(set), dayWord(new Date(new Date(set).setHours(0,0,0,0))))}
          ${tile("Zonnestand", elev!==null?nl(elev,0)+"°":"–", "hoogte boven horizon")}
          ${tile("Opwek vandaag", fc1!==null?nl(fc1,1)+"<small>kWh</small>":"–", "Forecast.Solar")}
          ${tile("Verwachting morgen", fc2!==null?nl(fc2,1)+"<small>kWh</small>":"–", fc1&&fc2?(fc2>fc1?"zonniger dan vandaag":"minder dan vandaag"):"", "ok")}
          ${tile("Stookwijzer", ok(st(E.stook))?({code_yellow:"Geel",code_orange:"Oranje",code_red:"Rood"}[st(E.stook)]||esc(st(E.stook))):"–", "luchtkwaliteit")}
        </div>
      </div>`;
 }},
 { id:"huis", accent:"var(--violet)", render(){
    const nextW=st(E.wasteNext)||"", m=/(\d{1,2}-\d{1,2}-\d{4}):?\s*(.*)/.exec(nextW);
    const wDate=m?parseNLDate(m[1]):null, wType=m?m[2]:"";
    const tom=st(E.wasteTomorrow);
    const vac=st(E.vacuum), vLast=st(E.vacuumLast);
    const lastClean= ok(vLast)?new Date(vLast):null;
    const daysAgo= lastClean?Math.floor((Date.now()-lastClean)/864e5):null;
    const vacNL={docked:"In het dock",cleaning:"Aan het zuigen",returning:"Terug naar dock",idle:"Wacht",paused:"Gepauzeerd",error:"Fout"}[vac]||vac;
    const bins=Object.entries(E.waste).map(([k,id])=>({k,d:parseNLDate(st(id))})).filter(b=>b.d).sort((a,b)=>a.d-b.d);
    const binCol={GFT:"#7fe0a8",PMD:"#ffc65c",Papier:"#7cc4ff"};
    return `<div class="kicker">Huishouden</div>
      <div class="h">Het <em>huis.</em></div>
      <div class="sub">${ok(tom)&&tom!=="Geen"?"Morgen wordt <b style='color:#fff'>"+esc(tom)+"</b> opgehaald — zet de container buiten.":wType?"Volgende ophaling: "+esc(wType)+" ("+dayWord(wDate)+").":""}</div>
      <div style="display:grid;grid-template-columns:1fr 1.2fr;gap:28px;position:absolute;left:0;right:0;bottom:0">
        <div class="tile"><div class="l">Afvalkalender · HVC</div>
          ${bins.map(b=>`<div style="display:flex;align-items:center;gap:18px;margin-top:18px">
            <div style="width:54px;height:54px;border-radius:14px;background:${binCol[b.k]||"#999"};display:grid;place-items:center"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#14202c" stroke-width="2.2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg></div>
            <div style="flex:1"><div style="font-size:28px;font-weight:700">${b.k}</div><div class="n" style="font-size:16px;color:var(--dim)">${b.d.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"})}</div></div>
            <div class="pill" style="font-size:20px">${dayWord(b.d)}</div></div>`).join("")||`<div class="n">–</div>`}
        </div>
        <div class="grid" style="grid-template-columns:repeat(2,1fr)">
          ${tile("Robotstofzuiger", esc(vacNL||"–"), daysAgo!==null?"laatst "+(daysAgo===0?"vandaag":daysAgo===1?"gisteren":daysAgo+" dagen geleden")+(ok(st(E.vacuumBatt))?" · "+num(E.vacuumBatt)+"%":""):"", vac==="error"?"bad":vac==="cleaning"?"ok":"")}
          ${tile("Water vandaag", ok(st(E.waterToday))?nl(num(E.waterToday),0)+"<small>L</small>":"–", "HomeWizard watermeter", "cool")}
          ${tile("Gas vandaag", ok(st(E.gasToday))?nl(num(E.gasToday),2)+"<small>m³</small>":"–", "slimme meter")}
          ${tile("Stroom vandaag", ok(st(E.powerToday))?nl(num(E.powerToday),1)+"<small>kWh</small>":"–", "van het net")}
          ${tile("Vakantiemodus", st(E.vacation)==="on"?"Aan":"Uit", "", st(E.vacation)==="on"?"warn":"")}
          ${tile("Slot voordeur", ok(st(E.lockBatt))?num(E.lockBatt)+"<small>%</small>":"–", "batterij Loqed", num(E.lockBatt)!==null&&num(E.lockBatt)<25?"bad":"ok")}
        </div>
      </div>`;
 }},
];
function fmtDur(min){ if(!isFinite(min)) return "–"; min=Math.max(0,Math.round(min)); const h=Math.floor(min/60), m=min%60; return h?h+" u "+m+" min":m+" min"; }

/* ===================== scene engine ===================== */
let idx=0, paused=false, timer=null, startedAt=0, els=[], lastWarnKey=null, lastWarnChk=0;
function buildScenes(){
  const box=$("#scenes"); box.innerHTML="";
  els=SCENES.map(s=>{const d=document.createElement("div"); d.className="scene"; d.style.setProperty("--accent",s.accent); box.appendChild(d); return d;});
  $("#dots").innerHTML=SCENES.map(()=>"<i></i>").join("");
}
const active = () => { const known=O.scenesKnown||[]; const l=SCENES.map((s,i)=>i).filter(i=>(!CONFIG.scenes||!CONFIG.scenes.length||CONFIG.scenes.includes(SCENES[i].id)||(known.length&&!known.includes(SCENES[i].id))) && (!SCENES[i].skip||!SCENES[i].skip())); return l.length?l:[0]; };
function show(i){
  const list=active(); if(!list.includes(i)) i=list.find(x=>x>i) ?? list[0];
  idx=i;
  els.forEach((e,k)=>{ if(k===i){ try{ e.innerHTML=SCENES[k].render(); syncAnim(e); }catch(err){ console.error(err); e.innerHTML=`<div class="h">${SCENES[k].id}</div><div class="sub">${esc(err.message)}</div>`; } e.classList.add("on"); } else e.classList.remove("on"); });
  [...$("#dots").children].forEach((d,k)=>{ d.classList.toggle("on",k===i); d.style.display=list.includes(k)?"":"none"; });
  startedAt=Date.now();
}
function step(dir=1){ const list=active(); const p=list.indexOf(idx); show(list[(p+dir+list.length)%list.length]); }
function refreshCurrent(){ const e=els[idx]; if(e) try{ e.innerHTML=SCENES[idx].render(); syncAnim(e); }catch(err){ console.error(err); } }
function loop(){
  const dur=CONFIG.sceneSeconds*1000, el=(Date.now()-startedAt);
  $("#progress").style.width = paused?"0":Math.min(100,el/dur*100)+"%";
  if(!paused && el>=dur) step(1);
  if(Date.now()-lastWarnChk>5000){ lastWarnChk=Date.now(); try{ const w=knmiWarnInfo();
    if(w&&w.level>=2){ if(w.key!==lastWarnKey){ lastWarnKey=w.key; const t=SCENES.findIndex(x=>x.id==="thuis"); if(t>=0&&active().includes(t)&&idx!==t) show(t); } } else lastWarnKey=null; }catch(e){} }
  raf(loop);
}
const onKey = (e=>{
  if(e.key==="ArrowRight"||e.key==="MediaTrackNext"){ step(1); }
  else if(e.key==="ArrowLeft"||e.key==="MediaTrackPrevious"){ step(-1); }
  else if(e.key==="Enter"||e.key===" "||e.key==="MediaPlayPause"){ paused=!paused; $("#paused").style.display=paused?"block":"none"; startedAt=Date.now(); }
});
const onClick = (e=>{ const r=root.host.getBoundingClientRect(); step(e.clientX>r.left+r.width/2?1:-1); });

/* ===================== clock, scale, burn-in shift ===================== */
function fit(){ const host=root.host; const w=host.clientWidth||1920; const fixed=getComputedStyle(host).position==="fixed"; let h; if(fixed){ host.style.removeProperty("height"); h=host.clientHeight||innerHeight; } else { const top=host.getBoundingClientRect().top; const avail=Math.max(200,innerHeight-Math.max(0,top)); h=Math.min(w*9/16,avail); host.style.height=h+"px"; } const s=Math.min(w/1920,h/1080); $("#stage").style.transform=`translate(-50%,-50%) scale(${s})`; }
function tickClock(){ const d=new Date(); $("#time").textContent=hhmm(d); $("#date").textContent=DAYS[d.getDay()]+" "+d.getDate()+" "+MONTHS[d.getMonth()]; }
every(tickClock,1000);
every(()=>{ const x=Math.round(Math.random()*8-4), y=Math.round(Math.random()*6-3); $("#ui").style.transform=`translate(${x}px,${y}px)`; },60000);

/* ===================== background: Hollandse polder, kleurt mee met de zon ===================== */
const sky=$("#sky"), cx=sky.getContext("2d");
function mix(a,b,t){ return a.map((v,i)=>Math.round(v+(b[i]-v)*t)); }
function rgb(a){ return `rgb(${a[0]},${a[1]},${a[2]})`; }
function seeded(n){ let s=n; return ()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; }
// ---- maan: echte stand (hoogte, richting) en fase, uitgerekend voor de plek van Home Assistant ----
function skyTime(){ try{ const q=new URLSearchParams(location.search).get("maan"); if(q){ const d=new Date(q); if(!isNaN(d)) return d; } }catch(e){} return new Date(); }
function moonNow(date, lat, lon){
  const R=Math.PI/180, d=date/864e5+2440587.5-2451545, ob=23.4393*R, sin=Math.sin, cos=Math.cos;
  const eq=(l,b)=>({ra:Math.atan2(sin(l)*cos(ob)-Math.tan(b)*sin(ob),cos(l)),dec:Math.asin(sin(b)*cos(ob)+cos(b)*sin(ob)*sin(l))});
  const Ms=(357.5291+.98560028*d)*R, Ls=Ms+(1.9148*sin(Ms)+.02*sin(2*Ms)+102.9372+180)*R, sun=eq(Ls,0);
  const L=(218.316+13.176396*d)*R, M=(134.963+13.064993*d)*R, F=(93.272+13.22935*d)*R, D=L-Ls;
  const l=L+(6.289*sin(M)+1.274*sin(2*D-M)+.658*sin(2*D)+.214*sin(2*M)-.186*sin(Ms)-.114*sin(2*F))*R, b=(5.128*sin(F)+.281*sin(M+F)+.278*sin(M-F)+.173*sin(2*D-F))*R, m=eq(l,b);
  const ph=lat*R, H=(280.16+360.9856235*d+lon)*R-m.ra, pos=(h,dec)=>({alt:Math.asin(sin(ph)*sin(dec)+cos(ph)*cos(dec)*cos(h)),az:Math.PI+Math.atan2(sin(h),cos(h)*sin(ph)-Math.tan(dec)*cos(ph))});
  const P=pos(H,m.dec), inc=Math.acos(Math.max(-1,Math.min(1,sin(sun.dec)*sin(m.dec)+cos(sun.dec)*cos(m.dec)*cos(sun.ra-m.ra))));
  const limb=Math.atan2(cos(sun.dec)*sin(sun.ra-m.ra),sin(sun.dec)*cos(m.dec)-cos(sun.dec)*sin(m.dec)*cos(sun.ra-m.ra)), par=Math.atan2(sin(H),Math.tan(ph)*cos(m.dec)-sin(m.dec)*cos(H));
  return {alt:P.alt/R-.95*cos(P.alt), az:((P.az/R)%360+360)%360, lit:(1-cos(inc))/2, limb:limb-par};   // limb: richting van de lichte kant, vanaf boven linksom
}
function drawMoon(x,y,rad,lit,limb,a){
  cx.save(); cx.globalAlpha=a; cx.translate(x,y);
  const gl=rad*(3+5*lit), rg=cx.createRadialGradient(0,0,rad*.9,0,0,gl); rg.addColorStop(0,`rgba(214,226,255,${.1+.34*lit})`); rg.addColorStop(.35,`rgba(190,208,250,${.04+.12*lit})`); rg.addColorStop(1,"rgba(180,200,250,0)");
  cx.fillStyle=rg; cx.beginPath(); cx.arc(0,0,gl,0,7); cx.fill();
  cx.fillStyle="#26324e"; cx.beginPath(); cx.arc(0,0,rad,0,7); cx.fill();                                  // donkere kant, net zichtbaar
  cx.save(); cx.rotate(-limb-Math.PI/2);                                                                     // lichte kant naar rechts, dan draaien
  cx.beginPath(); cx.arc(0,0,rad,-Math.PI/2,Math.PI/2); const k=1-2*lit; cx.ellipse(0,0,Math.abs(k)*rad,rad,0,Math.PI/2,-Math.PI/2,k>0); cx.closePath(); cx.clip();
  cx.rotate(limb+Math.PI/2);
  const f=cx.createRadialGradient(-rad*.25,-rad*.3,rad*.1,0,0,rad*1.05); f.addColorStop(0,"#fffdf4"); f.addColorStop(.75,"#ece9dc"); f.addColorStop(1,"#cfd0cf"); cx.fillStyle=f; cx.fillRect(-rad,-rad,rad*2,rad*2);
  cx.fillStyle="rgba(150,156,170,.34)"; [[-.35,-.3,.3,.24],[-.02,-.42,.2,.16],[.3,-.22,.24,.2],[.42,.06,.17,.2],[-.45,.1,.26,.34],[-.12,.3,.22,.15],[.62,-.3,.1,.13]].forEach(([u,v,p,q])=>{ cx.beginPath(); cx.ellipse(u*rad,v*rad,p*rad,q*rad,.3,0,7); cx.fill(); });
  cx.fillStyle="rgba(255,255,255,.5)"; [[.08,.68,.07],[-.3,.02,.045],[.2,.3,.035]].forEach(([u,v,p])=>{ cx.beginPath(); cx.arc(u*rad,v*rad,p*rad,0,7); cx.fill(); });
  cx.restore(); cx.restore();
}
// lantaarns langs de dijk, boerderijen met licht achter de ramen en een dorp in de verte
function drawLamps(hz,a,snow){
  const warm=(o)=>`rgba(255,196,112,${o*a})`, r=seeded(11);
  for(let i=0;i<64;i++){ const x=r()*1920, far=(x>200&&x<620)||(x>1180&&x<1500)||x>1700; if(!far&&r()>.35) continue; cx.fillStyle=warm(.35+r()*.5); cx.fillRect(x,hz-3-r()*9,2.2,2.2); }
  [[420,1],[1480,-1],[690,1]].forEach(([x,d],i)=>{ const k=i===2?.7:1, y=hz+9; cx.save(); cx.translate(x,y); cx.scale(d*k,k); cx.globalAlpha=1; cx.fillStyle="#0c131d"; cx.fillRect(-34,-24,68,24); cx.beginPath(); cx.moveTo(-40,-22); cx.lineTo(-24,-50); cx.lineTo(26,-50); cx.lineTo(40,-22); cx.fill(); cx.fillRect(12,-60,7,14);
    cx.shadowColor=warm(1); cx.shadowBlur=14; cx.fillStyle=warm(.95); [[-25,-17],[-11,-17],[17,-17]].forEach(([u,v])=>cx.fillRect(u,v,8,9)); cx.restore(); });
  const base=hz+44; cx.strokeStyle=`rgba(8,13,20,.55)`; cx.lineWidth=9; cx.beginPath(); cx.moveTo(0,base+2); cx.lineTo(1920,base+2); cx.stroke();
  [70,300,545,775,1160,1375,1600,1830].forEach(x=>{ const h=104, d=1, lx=x+d*25, ly=base-h+7;
    cx.globalCompositeOperation="lighter";
    for(let q=0;q<7;q++){ const w=16+q*8, cone=cx.createLinearGradient(0,ly,0,base+4); cone.addColorStop(0,warm(.055)); cone.addColorStop(.75,warm(.014)); cone.addColorStop(1,warm(0)); cx.fillStyle=cone; cx.beginPath(); cx.moveTo(lx-3-q,ly); cx.lineTo(lx+3+q,ly); cx.lineTo(lx+w,base+4); cx.lineTo(lx-w,base+4); cx.fill(); }
    cx.save(); cx.translate(lx,base+5); cx.scale(1,.17); const pool=cx.createRadialGradient(0,0,4,0,0,96); pool.addColorStop(0,warm(snow?.75:.5)); pool.addColorStop(1,warm(0)); cx.fillStyle=pool; cx.beginPath(); cx.arc(0,0,96,0,7); cx.fill(); cx.restore();
    const ref=cx.createLinearGradient(0,base+34,0,base+128); ref.addColorStop(0,warm(.34)); ref.addColorStop(1,warm(0)); cx.fillStyle=ref; for(let j=0;j<11;j++){ const w=17-j*1.1+(j%2)*6; cx.fillRect(lx-w/2+(j%3-1)*2.5,base+34+j*8,w,3); }
    cx.globalCompositeOperation="source-over";
    cx.strokeStyle="#0a1018"; cx.lineCap="round"; cx.lineWidth=4; cx.beginPath(); cx.moveTo(x,base+4); cx.lineTo(x,base-h+14); cx.quadraticCurveTo(x,base-h,x+d*13,base-h); cx.lineTo(lx,base-h+1); cx.stroke(); cx.lineWidth=7; cx.beginPath(); cx.moveTo(x,base+4); cx.lineTo(x,base-12); cx.stroke();
    cx.fillStyle="#0a1018"; cx.beginPath(); cx.moveTo(lx-10,ly-1); cx.lineTo(lx-5,ly-8); cx.lineTo(lx+5,ly-8); cx.lineTo(lx+10,ly-1); cx.fill();
    const halo=cx.createRadialGradient(lx,ly,1,lx,ly,40); halo.addColorStop(0,`rgba(255,222,160,${.8*a})`); halo.addColorStop(.25,warm(.3)); halo.addColorStop(1,warm(0)); cx.globalCompositeOperation="lighter"; cx.fillStyle=halo; cx.beginPath(); cx.arc(lx,ly,40,0,7); cx.fill(); cx.globalCompositeOperation="source-over";
    cx.fillStyle=`rgba(255,244,214,${a})`; cx.beginPath(); cx.ellipse(lx,ly+1,7,3.4,0,0,7); cx.fill(); });
  cx.globalAlpha=1; cx.lineCap="butt";
}
const ease = t => { t=Math.max(0,Math.min(1,t)); return t*t*(3-2*t); };
const hzMoon = alt => 745-Math.pow(Math.max(0,Math.min(1,(alt+1)/62)),.8)*640;
function drawSky(){
  const elev = num(E.sunElev) ?? at(E.sun,"elevation") ?? (()=>{const h=new Date().getHours()+new Date().getMinutes()/60; return 40*Math.sin((h-6)/12*Math.PI);})();
  // paletten: nacht, schemer, dag
  const night=[[12,22,44],[34,50,86],[16,24,32]], dusk=[[40,52,98],[230,140,96],[40,34,40]], day=[[70,130,200],[176,210,236],[60,80,60]];
  let top,hor,land;
  if(elev<-8){ [top,hor,land]=night; }
  else if(elev<4){ const t=(elev+8)/12; top=mix(night[0],dusk[0],t); hor=mix(night[1],dusk[1],t); land=mix(night[2],dusk[2],t); }
  else if(elev<16){ const t=(elev-4)/12; top=mix(dusk[0],day[0],t); hor=mix(dusk[1],day[1],t); land=mix(dusk[2],day[2],t); }
  else { [top,hor,land]=day; }
  const FX=fxState=fxMode();
  const grim = FX.storm?.55 : FX.rain>1?.45 : (FX.rain||FX.fog)?.35 : FX.snow>1?.3 : 0;   // somber weer: grijzere lucht
  if(grim){ const grey=[108,116,128]; top=mix(top,mix(grey,top,.5),grim); hor=mix(hor,grey,grim); }
  if(FX.snow>1) land=mix(land,[220,228,240],.78);                                               // sneeuwdek
  const g=cx.createLinearGradient(0,0,0,760); g.addColorStop(0,rgb(top)); g.addColorStop(1,rgb(hor));
  cx.fillStyle=g; cx.fillRect(0,0,1920,1080);
  // sterren 's nachts (niet bij regen/mist)
  if(elev<-4 && !grim){ const r=seeded(7); cx.fillStyle="#fff"; for(let i=0;i<220;i++){ cx.globalAlpha=r()*.7*Math.min(1,(-4-elev)/6); cx.beginPath(); cx.arc(r()*1920,r()*620,r()*1.6+.2,0,7); cx.fill(); } cx.globalAlpha=1; }
  // zon of maan
  const az = num(E.sunAzimuth) ?? 180;
  const sx = 960 + (az-180)/90*800, sy = 720 - elev*14;
  if(elev>-6 && grim<.4){ const rg=cx.createRadialGradient(sx,sy,0,sx,sy,260); rg.addColorStop(0,"rgba(255,230,170,.9)"); rg.addColorStop(.15,"rgba(255,210,140,.45)"); rg.addColorStop(1,"rgba(255,200,120,0)"); cx.fillStyle=rg; cx.fillRect(0,0,1920,1080); }
  // maan: alleen als hij echt boven de horizon staat, met de echte fase
  const cov=num(E.cloudCover) ?? 40, cfg=(typeof hass!=="undefined"&&hass&&hass.config)||{};
  const mo=moonNow(skyTime(),cfg.latitude??52.1,cfg.longitude??5.3), box=sky.getBoundingClientRect(), vis=box.height?Math.min(1920,1080*box.width/box.height):1920;
  const moonA=mo.alt>-1&&elev<2?Math.min(1,(2-elev)/8)*(grim?0:cov>90?.55:cov>70?.8:1):0, mR=vis<900?30:42;
  // oost = links, west = rechts; het midden blijft vrij voor het huis
  const mt=Math.max(-1,Math.min(1,(mo.az-180)/110)), mX=vis<1900?960+mt*(vis/2-mR*2.2):mt<0?560+mt*430:1215+mt*580, mY=Math.max(hzMoon(mo.alt),90+225*Math.max(ease((1300-mX)/170),ease((mX-1450)/130)));   // niet achter de titel of de klok
  if(moonA>0){ if(elev<-4&&mo.lit>.3){ const v=cx.createRadialGradient(mX,mY,0,mX,mY,900); v.addColorStop(0,`rgba(150,178,240,${.20*mo.lit*moonA})`); v.addColorStop(1,"rgba(150,178,240,0)"); cx.fillStyle=v; cx.fillRect(0,0,1920,1080); } if(typeof TABS==="undefined") drawMoon(mX,mY,mR,mo.lit,mo.limb,moonA); }
  // polder: verre bomenrij, molen, sloten
  const hz=760, r=seeded(42);
  cx.fillStyle=rgb(mix(land,hor,.45));
  cx.beginPath(); cx.moveTo(0,hz);
  for(let x=0;x<=1920;x+=14){ const tree = (x>200&&x<620)||(x>1180&&x<1500)||(x>1700); cx.lineTo(x, hz - (tree? 18+r()*26 : 3+r()*4)); }
  cx.lineTo(1920,hz+10); cx.lineTo(0,hz+10); cx.fill();
  // molen (generiek silhouet)
  const mx=1010, my=hz-4; cx.fillStyle=rgb(mix(land,[0,0,0],.35));
  cx.beginPath(); cx.moveTo(mx-26,my); cx.lineTo(mx-14,my-120); cx.lineTo(mx+14,my-120); cx.lineTo(mx+26,my); cx.fill();
  cx.beginPath(); cx.moveTo(mx-18,my-120); cx.lineTo(mx,my-142); cx.lineTo(mx+18,my-120); cx.fill();
  // kerst: kerstboom naast de molen (lichtjes twinkelen in de fx-laag)
  if(FX.xmas){ const tx=1230, ty=hz+2; cx.fillStyle=rgb(mix(land,[0,0,0],.45));
    for(let k=0;k<4;k++){ const w=70-k*14, y0=ty-k*34; cx.beginPath(); cx.moveTo(tx-w,y0); cx.lineTo(tx,y0-62); cx.lineTo(tx+w,y0); cx.fill(); }
    cx.fillRect(tx-7,ty-2,14,10); }
  // koningsdag: vlaggetjeslijn
  if(FX.kd){ const cols=["#e8202a","#ffffff","#1e4ba8","#ff7b00"]; cx.strokeStyle="rgba(255,255,255,.6)"; cx.lineWidth=2; cx.beginPath();
    for(let x=0;x<=1920;x+=8){ const yy=70+Math.sin(x/1920*Math.PI*3)**2*40; x?cx.lineTo(x,yy):cx.moveTo(x,yy); } cx.stroke();
    for(let i=0,x=20;x<1920;x+=46,i++){ const yy=70+Math.sin(x/1920*Math.PI*3)**2*40; cx.fillStyle=cols[i%4]; cx.beginPath(); cx.moveTo(x-14,yy); cx.lineTo(x+14,yy); cx.lineTo(x,yy+34); cx.fill(); } }
  // wieken: los SVG-element dat met CSS draait, snelheid volgens de wind
  const rot=$("#rotor"); if(rot){ rot.setAttribute("fill",cx.fillStyle); rot.setAttribute("stroke",cx.fillStyle);
    // kerstmolen: lichtjes langs de wieken
    const wantXl=FX.xmas?1:0; if((rot.dataset.xl||"0")!==String(wantXl)){ rot.dataset.xl=wantXl; rot.querySelectorAll(".xl").forEach(n=>n.remove());
      if(wantXl){ const ns="http://www.w3.org/2000/svg"; for(let k=0;k<4;k++) for(let j=1;j<=7;j++){ const c=document.createElementNS(ns,"circle");
        const a=k*Math.PI/2, rr=j*15; c.setAttribute("cx",String(Math.sin(a)*rr+Math.cos(a)*16)); c.setAttribute("cy",String(-Math.cos(a)*rr+Math.sin(a)*16)); c.setAttribute("r","3.2");
        c.setAttribute("class","xl"); c.style.fill=["#ffd35c","#ff6b5e","#7fe0a8","#7cc4ff"][(k+j)%4]; c.style.stroke="none"; c.style.animationDelay=(-(j*0.37+k*0.21))+"s"; c.style.filter="drop-shadow(0 0 4px currentColor)"; rot.appendChild(c);} } }
    const wms=num(E.wind); const per = wms===null ? 14 : Math.max(3, Math.min(40, 36/Math.max(wms,0.9)));
    const cur=parseFloat(rot.style.animationDuration)||0; if(Math.abs(cur-per)/per>0.15) rot.style.animationDuration=per.toFixed(1)+"s"; }
  // land met sloten
  const lg=cx.createLinearGradient(0,hz,0,1080); lg.addColorStop(0,rgb(land)); lg.addColorStop(1,rgb(mix(land,[0,0,0],.5)));
  cx.fillStyle=lg; cx.fillRect(0,hz+8,1920,1080-hz);
  cx.strokeStyle=`rgba(${hor.join(",")},.35)`; cx.lineWidth=2;
  for(let i=1;i<9;i++){ const yy=hz+8+i*i*4.2; cx.globalAlpha=.6-i*.05; cx.beginPath(); cx.moveTo(0,yy); cx.lineTo(1920,yy); cx.stroke(); }
  for(let i=-12;i<=12;i++){ cx.globalAlpha=.25; cx.beginPath(); cx.moveTo(960+i*30,hz+8); cx.lineTo(960+i*330,1080); cx.stroke(); }
  cx.globalAlpha=1;
  // maanlicht op het water
  if(moonA>0&&mo.lit>.25&&elev<-4){ cx.globalCompositeOperation="lighter"; for(let j=0;j<16;j++){ const w=(26+j*7)*(.7+((j*37)%10)/18); cx.fillStyle=`rgba(205,220,255,${.22*mo.lit*moonA*(1-j/17)})`; cx.fillRect(mX-w/2+((j*53)%17-8),hz+22+j*15,w,3.4); } cx.globalCompositeOperation="source-over"; }
  if(elev<-2) drawLamps(hz,Math.min(1,(-2-elev)/4),FX.snow>1);
  // wolken dichtheid volgens bewolking
  const cover = num(E.cloudCover) ?? 40;
  const cl=$("#clouds"); const want=Math.round(2+cover/12);
  if(cl.children.length!==want){ cl.innerHTML=""; const rr=seeded(3);
    for(let i=0;i<want;i++){ const c=document.createElement("div"); c.className="cloud"; const w=260+rr()*420;
      Object.assign(c.style,{width:w+"px",height:w*.28+"px",top:(40+rr()*420)+"px",animationDuration:(220+rr()*240)+"s",animationDelay:(-rr()*400)+"s"}); cl.appendChild(c);} }
  const cloudA = (elev<-6 ? .10 : elev<4 ? .28 : .5) + grim*.25; const cc = grim ? "150,158,170" : "255,255,255";
  [...cl.children].forEach(c=>{ c.style.background=`rgba(${cc},${Math.min(.75,cloudA)})`; c.style.animationPlayState="running"; });
  if(!fxStarted){ fxStarted=true; raf(fxLoop); }
}

/* ===================== weer- en feestdag-effecten (eigen canvas, halve resolutie) ===================== */
let fxState={rain:0,snow:0,fog:0,storm:false,xmas:false,nye:false,kd:false}, fxStarted=false, fxParts=[], fxRockets=[], fxSparks=[], fxFlash=0, fxNextFlash=0, fxNextRocket=0, fxLast=0, fxClear=false;
function fxMode(){
  const s={rain:0,snow:0,fog:0,storm:false,xmas:false,nye:false,kd:false};
  const w=ok(st(E.weather))?E.weather:E.weatherAlt, c=String(st(w)||"");
  if(/pouring|hail/.test(c)) s.rain=2; else if(/rainy/.test(c)) s.rain=1;
  if(c==="snowy") s.snow=2; if(c==="snowy-rainy"){ s.snow=1; s.rain=1; }
  if(c==="fog") s.fog=1;
  if(/lightning/.test(c)){ s.storm=true; s.rain=Math.max(s.rain,c==="lightning-rainy"?2:0); }
  const now=new Date(), m=now.getMonth()+1, d=now.getDate(), h=now.getHours();
  if(m===12&&d>=20&&d<=26) s.xmas=true;
  if((m===12&&d===31&&h>=17)||(m===1&&d===1&&h<3)) s.nye=true;
  if(m===4&&d===27) s.kd=true;
  // testen/voorvertonen: ?fx=rain,pouring,snow,fog,storm,kerst,oudnieuw,koningsdag
  let q=""; try{ q=new URLSearchParams(location.search).get("fx")||""; }catch(e){}
  q.split(",").forEach(k=>{ if(k==="rain")s.rain=1; if(k==="pouring")s.rain=2; if(k==="snow")s.snow=2; if(k==="fog")s.fog=1; if(k==="storm"){s.storm=true;s.rain=2;} if(k==="kerst")s.xmas=true; if(k==="oudnieuw")s.nye=true; if(k==="koningsdag")s.kd=true; });
  if(s.xmas && !s.rain && !s.snow) s.snow=0.5;   // een beetje kerstsneeuw
  return s;
}
function fxLoop(t){
  raf(fxLoop);
  if(t-fxLast<33) return; const dt=Math.min(.1,(t-fxLast)/1000); fxLast=t;   // ±30 fps
  const c=$("#fx"); if(!c) return; const g=c.getContext("2d"), W=960, H=540, S=fxState;
  const active = S.rain||S.snow||S.fog||S.storm||S.xmas||S.nye;
  if(!active){ if(!fxClear){ g.clearRect(0,0,W,H); fxClear=true; } return; } fxClear=false;
  g.clearRect(0,0,W,H);
  const wind = Math.min(6, num(E.wind)||2);
  // mist: zachte banken die langzaam schuiven
  if(S.fog){ for(let i=0;i<6;i++){ const y=200+i*48, x=((t/90)*(i%2?1:-1)+i*300)%(W*2)-W/2;
      const gr=g.createLinearGradient(0,y-40,0,y+40); gr.addColorStop(0,"rgba(220,225,232,0)"); gr.addColorStop(.5,"rgba(220,225,232,.22)"); gr.addColorStop(1,"rgba(220,225,232,0)");
      g.fillStyle=gr; g.fillRect(x-W,y-40,W*3,80); } }
  // regen en sneeuw
  const wantRain=Math.round((S.rain||0)*110), wantSnow=Math.round((S.snow||0)*70);
  let nr=0, ns=0; for(const p of fxParts){ if(p.k==="r") nr++; else ns++; }
  while(nr<wantRain){ fxParts.push({k:"r",x:Math.random()*W*1.2-W*.1,y:Math.random()*H,v:420+Math.random()*220}); nr++; }
  while(ns<wantSnow){ fxParts.push({k:"s",x:Math.random()*W,y:Math.random()*H,v:18+Math.random()*28,r:.8+Math.random()*1.8,ph:Math.random()*6}); ns++; }
  if(nr>wantRain||ns>wantSnow) fxParts=fxParts.filter(p=>p.k==="r"?(nr-->wantRain?false:true):(ns-->wantSnow?false:true));
  g.lineWidth=1.1; g.strokeStyle="rgba(190,208,232,.42)"; g.beginPath();
  for(const p of fxParts){ if(p.k!=="r") continue; p.y+=p.v*dt; p.x+=wind*12*dt; if(p.y>H){ p.y=-12; p.x=Math.random()*W*1.2-W*.1; } g.moveTo(p.x,p.y); g.lineTo(p.x-wind*.9,p.y-11); }
  g.stroke();
  g.fillStyle="rgba(255,255,255,.85)";
  for(const p of fxParts){ if(p.k!=="s") continue; p.y+=p.v*dt; p.ph+=dt; p.x+=Math.sin(p.ph)*10*dt+wind*4*dt; if(p.y>H){ p.y=-4; p.x=Math.random()*W; } if(p.x>W) p.x-=W; g.beginPath(); g.arc(p.x,p.y,p.r,0,7); g.fill(); }
  // onweer: af en toe een flits
  if(S.storm){ if(t>fxNextFlash){ fxFlash=1; fxNextFlash=t+5000+Math.random()*9000; } if(fxFlash>0){ g.fillStyle=`rgba(235,240,255,${fxFlash*.55})`; g.fillRect(0,0,W,H); fxFlash-=dt*(fxFlash>.6?2.5:5); } }
  // kerst: lichtjes in de boom en een ster
  if(S.xmas){ const tx=615, ty=381, cols=["#ffd35c","#ff6b5e","#7fe0a8","#7cc4ff"];
    for(let i=0;i<26;i++){ const lvl=i%4, row=Math.floor(i/4); const y=ty-8-row*11-(lvl*2); const half=Math.max(4,33-(ty-y)*.3); const x=tx+((i*37)%(half*2))-half;
      const a=.45+.55*Math.abs(Math.sin(t/600+i*1.7)); g.globalAlpha=a; g.fillStyle=cols[i%4]; g.shadowColor=cols[i%4]; g.shadowBlur=6; g.beginPath(); g.arc(x,y,1.7,0,7); g.fill(); }
    g.globalAlpha=.8+.2*Math.sin(t/400); g.fillStyle="#ffe58a"; g.shadowColor="#ffe58a"; g.shadowBlur=12; g.beginPath();
    for(let k=0;k<10;k++){ const r=k%2?2.6:6.2, a=k*Math.PI/5-Math.PI/2; g.lineTo(tx+Math.cos(a)*r, ty-124+Math.sin(a)*r); } g.fill(); g.shadowBlur=0; g.globalAlpha=1; }
  // oud & nieuw: vuurwerk (rond middernacht veel meer)
  if(S.nye){ const now=new Date(), mm=now.getHours()*60+now.getMinutes(), mins=Math.min(mm,1440-mm);
    const rate = mins<20 ? 260 : mins<90 ? 700 : 1600;
    if(t>fxNextRocket){ fxRockets.push({x:80+Math.random()*800,y:H*.7,vx:(Math.random()-.5)*50,vy:-(330+Math.random()*110),fuse:.8+Math.random()*.5,col:`hsl(${Math.floor(Math.random()*360)},95%,65%)`}); fxNextRocket=t+rate*(.5+Math.random()); }
    for(const r of fxRockets){ r.x+=r.vx*dt; r.y+=r.vy*dt; r.vy+=60*dt; r.fuse-=dt; g.fillStyle="rgba(255,230,180,.9)"; g.fillRect(r.x,r.y,1.6,4);
      if(r.fuse<=0){ const n=70+Math.floor(Math.random()*40); for(let i=0;i<n;i++){ const a=i/n*Math.PI*2+Math.random()*.1, sp=70+Math.random()*90; fxSparks.push({x:r.x,y:r.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1.1+Math.random()*.6,col:r.col}); } } }
    fxRockets=fxRockets.filter(r=>r.fuse>0);
    g.globalCompositeOperation="lighter";
    g.lineWidth=2.2; g.lineCap="round";
    for(const p of fxSparks){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=45*dt; p.vx*=.985; p.vy*=.985; p.life-=dt; g.globalAlpha=Math.max(0,Math.min(1,p.life));
      g.strokeStyle=p.col; g.shadowColor=p.col; g.shadowBlur=8; g.beginPath(); g.moveTo(p.x-p.vx*.06,p.y-p.vy*.06); g.lineTo(p.x,p.y); g.stroke(); }
    g.shadowBlur=0;
    g.globalAlpha=1; g.globalCompositeOperation="source-over"; fxSparks=fxSparks.filter(p=>p.life>0); }
}
every(drawSky,60000);

/* ===================== ticker ===================== */
let tickX=0, tickW=0;
function buildTicker(){
  const items=[];
  { const n=new Date(), m=n.getMonth()+1, d=n.getDate();
    if(m===12&&d>=24&&d<=26) items.push(["KERST","Fijne kerstdagen!"]);
    else if(m===12&&d>=20&&d<24) items.push(["KERST","Nog "+(24-d)+(24-d===1?" nacht":" nachten")+" tot kerstavond"]);
    if(m===12&&d===31){ const ny=new Date(n.getFullYear()+1,0,1), mins=Math.max(0,Math.round((ny-n)/6e4)); items.push(["OUD & NIEUW", mins<60?"Nog "+mins+" minuten tot "+ny.getFullYear()+"!":"Nog "+Math.floor(mins/60)+" uur en "+(mins%60)+" min tot "+ny.getFullYear()]); }
    if(m===1&&d===1) items.push(["NIEUWJAAR","Gelukkig nieuwjaar!"]);
    if(m===4&&d===27) items.push(["KONINGSDAG","Fijne Koningsdag!"]); }
  const p=num(E.priceNow); if(p!==null) items.push(["STROOM", eur(p,3)+"/kWh nu" + (prices?(()=>{const f=prices.filter(d=>d.t+36e5>Date.now()); const lo=f.reduce((a,b)=>b.p<a.p?b:a,f[0]); return lo?" · goedkoopst om "+pad(new Date(lo.t).getHours())+":00 ("+eur(lo.p,3)+")":"";})():"")]);
  const soc=num(E.soc); if(soc!==null) items.push(["BATTERIJ", soc+"% · vandaag "+eur(battVal("day"))+" opgeleverd"]);
  (news||[]).slice(0,5).forEach(n=>items.push(["NOS", n.title, n.link]));
  if(ok(st(E.knmiText))) items.push(["KNMI", (ok(st(E.knmiCode))?"code "+st(E.knmiCode)+" — ":"")+st(E.knmiText)]);
  const tom=st(E.wasteTomorrow); if(ok(tom)&&tom!=="Geen") items.push(["AFVAL","morgen "+tom+" — container buiten zetten"]); else if(ok(st(E.wasteNext))) items.push(["AFVAL",st(E.wasteNext)]);
  const tin=num(E.tempIn); if(tin!==null) items.push(["BINNEN", nl(tin,1)+"° · buiten "+nl(num(E.tempOut),1)+"°"]);
  const adv=st(E.heatAdvice); if(ok(adv)) items.push(["WARMTE","advies: "+(adv==="Air Conditioning"?"airco":adv)]);
  const co2=num(E.co2); if(co2!==null) items.push(["NET", Math.round(co2)+" g CO₂/kWh · "+Math.round(num(E.fossil)||0)+"% fossiel"]);
  const fc=sum(E.fcTomorrow); if(fc!==null) items.push(["ZON MORGEN", nl(fc,1)+" kWh verwacht"]);
  if(ok(st(E.stook))&&st(E.stook)!=="code_green") items.push(["STOOKWIJZER", {code_yellow:"geel",code_orange:"oranje — liever niet stoken",code_red:"rood — niet stoken"}[st(E.stook)]||st(E.stook)]);
  if(st(E.lock)==="unlocked") items.push(["VOORDEUR","niet op slot"]);
  const html=items.map(([k,v,l])=>`<span${l?` data-act="article" data-link="${esc(l)}"`:""}><b>${esc(k)}</b>${esc(v)}</span><span class="sep">◆</span>`).join("");
  const t=$("#tick"); t.innerHTML=html+html; tickW=t.scrollWidth/2;
}
let lastT=performance.now();
function tickAnim(now){ const dt=(now-lastT)/1000; lastT=now; if(tickW){ tickX-=dt*90; if(-tickX>=tickW) tickX+=tickW; $("#tick").style.transform=`translate3d(${tickX}px,0,0)`; } raf(tickAnim); }


/* ===================== demo-data (voorbeeld als er geen token is) ===================== */
function loadDemo(){
  demo=true;
  const now=new Date(), iso=d=>d.toISOString();
  const set=(id,s,a={})=>S[id]={s:String(s),a};
  set(E.lock,"locked"); set(E.lockBatt,66); set(E.alarm,"armed_home"); set(E.doorsOpen,0); set(E.lightsOn,14);
  E.persons=["person.demo_a","person.demo_b","person.demo_c"]; S["person.demo_c"]={s:"Werk",a:{friendly_name:"Kim"},lc:new Date(Date.now()-3*36e5).toISOString()}; set("person.demo_a","home",{friendly_name:"Sam"}); set("person.demo_b","home",{friendly_name:"Robin"});
  set(E.tempIn,21.5); set(E.tempOut,8.3); set(E.target,22); set(E.pellet,"heat",{current_temperature:21.5}); set(E.pelletStatus,"WORK"); set(E.pelletPower,3);
  set(E.airco,"off"); E.radiators.forEach((r,i)=>set(r,i<2?"heat":"off"));
  set(E.heatAdvice,"Air Conditioning"); set(E.heatPellet,0.1003); set(E.heatAirco,0.0681); set(E.cop,4.59);
  set(E.weather,"partlycloudy",{temperature:8.3}); set(E.knmiText,"Vanavond enkele buien, later droog en opklaringen. Morgen wisselend bewolkt, 7 tot 9 graden."); set(E.knmiCode,"groen"); set(E.knmiWarn,"off");
  set(E.humidity,87); set(E.wind,3.2); set(E.windDir,123); set(E.feels,6.9); set(E.pressure,987); set(E.rainChance,100); set(E.rainToday,50); set(E.rain2h,0.4);
  set(E.soc,66); set(E.battIn,0); set(E.battOut,420); set(E.battMode,"smart_mode"); set(E.battStatus,"discharging"); set(E.battEmpty,"3 u 40 min");
  set(E.battValDay,0.86); set(E.battValMonth,78.87); set(E.battValTotal,103.23);
  set(E.load,1689); set(E.gridImport,1269); set(E.gridExport,0); set(E.solarNow,0);
  set(E.priceNow,0.3129); set(E.priceBase,0.1489); set(E.priceFeed,0.2703); set(E.gasPrice,1.6879); set(E.co2,313); set(E.fossil,45.9);
  set(E.powerToday,16.5); set(E.gasToday,1.32); set(E.waterToday,420); set(E.feedToday,0.05); set(E.selfUse,82);
  set(E.fcToday[0],0.475); set(E.fcToday[1],0.629); set(E.fcTomorrow[0],0.476); set(E.fcTomorrow[1],0.66);
  const t0=new Date(now); t0.setHours(8,46,0,0); const t1=new Date(now); t1.setHours(16,25,0,0);
  set(E.sunRise,iso(new Date(t0.getTime()+(now>t0?864e5:0)))); set(E.sunSet,iso(new Date(t1.getTime()+(now>t1?864e5:0))));
  const h=now.getHours()+now.getMinutes()/60, el=h>8.7&&h<16.4? 14*Math.sin((h-8.7)/7.7*Math.PI) : -10-Math.min(Math.abs(h-8.7),Math.abs(h-16.4))*5;
  set(E.sunElev,new URLSearchParams(location.search).get("elev")??el.toFixed(1)); set(E.sunAzimuth,130+(h-8)*12); set(E.cloudCover,45);
  const dd=n=>{const d=new Date(now.getTime()+n*864e5); return d.getDate()+"-"+(d.getMonth()+1)+"-"+d.getFullYear();};
  set(E.wasteNext,dd(2)+": PMD"); set(E.wasteTomorrow,"Geen"); set(E.waste.GFT,dd(9)); set(E.waste.PMD,dd(2)); set(E.waste.Papier,dd(11));
  set(E.vacuum,"docked"); set(E.vacuumLast,iso(new Date(now-10*864e5))); set(E.vacuumBatt,88); set(E.stook,"code_yellow");
  const conds=["partlycloudy","rainy","cloudy","sunny","partlycloudy","rainy","cloudy"];
  news=[1,2,3,4,5,6].map(i=>({title:"Voorbeeldkop "+i+" — hier komen de laatste NOS-koppen te staan",t:Date.now()-i*17*6e4}));
  forecast=conds.map((c,i)=>({datetime:iso(new Date(now.getTime()+i*864e5)),condition:c,temperature:[9,8,7,6,8,10,9][i],templow:[4,5,3,1,2,6,5][i],precipitation_probability:[30,80,40,5,20,70,40][i],precipitation:[0.4,3.2,0.6,0,0.2,4.1,0.8][i]}));
  const base=new Date(now); base.setHours(0,0,0,0);
  const curve=[.10,.095,.09,.088,.09,.10,.13,.17,.19,.16,.13,.11,.10,.105,.12,.15,.19,.22,.21,.18,.15,.13,.12,.11];
  prices=[]; for(let d=0;d<2;d++) curve.forEach((v,i)=>prices.push({t:base.getTime()+(d*24+i)*36e5,p:v*(d?1.05:1)+0.164}));
  hourly=Array.from({length:24},(_,i)=>{ if(i>now.getHours()) return {load:0,solar:0,exp:0,fromGrid:0,fromBatt:0,fromSun:0};
    const solar=i>=9&&i<=15?Math.sin((i-8.5)/7*Math.PI)*0.25:0, load=[.35,.3,.28,.27,.28,.3,.45,.7,.6,.45,.4,.42,.5,.45,.4,.5,.8,1.1,1.0,.9,.7,.6,.5,.4][i];
    const fromSun=Math.min(load,solar), fromBatt=i>=17&&i<=21?Math.min(load-fromSun,.35):0, exp=Math.max(0,solar-load);
    return {load,solar,exp,fromSun,fromBatt,fromGrid:load-fromSun-fromBatt}; });
}


/* ===================== data uit Home Assistant ===================== */
const call = (domain, service, data, target) => hass.callWS({type:"call_service",domain,service,service_data:data,target,return_response:true}).then(r=>r&&r.response!==undefined?r.response:r);
async function refreshData(){
  if(demo||!hass) return;
  try{ const r=await hass.callWS({type:"thuis_tv/news"}); news=(r&&r.items)||[]; }catch(e){ news=[]; }
  for(const w of [E.weather,E.weatherAlt].filter(Boolean)){
    try{ const r=await call("weather","get_forecasts",{type:"daily"},{entity_id:w}); const f=r&&r[w]; if(f&&f.forecast&&f.forecast.length){ forecast=f.forecast; break; } }catch(e){ console.warn("thuis-tv forecast",w,e); }
  }
  if(CONFIG.nordpoolEntry){ try{
    const surcharge = (num(E.priceNow)!==null && num(E.priceBase)!==null) ? num(E.priceNow)-num(E.priceBase) : CONFIG.fallbackSurcharge;
    const out=[];
    for(const add of [0,1]){
      const d=new Date(Date.now()+add*864e5), ds=d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
      try{ const r=await call("nordpool","get_prices_for_date",{config_entry:CONFIG.nordpoolEntry,date:ds,areas:CONFIG.nordpoolArea,currency:"EUR"});
        const arr=(r&&r[CONFIG.nordpoolArea])||[]; const byHour={};
        arr.forEach(x=>{ const t=new Date(x.start); t.setMinutes(0,0,0); (byHour[t.getTime()] = byHour[t.getTime()]||[]).push(x.price); });
        Object.entries(byHour).forEach(([t,v])=>out.push({t:+t,p:v.reduce((a,b)=>a+b,0)/v.length/1000+surcharge}));
      }catch(e){ if(add===0) throw e; }
    }
    out.sort((a,b)=>a.t-b.t); if(out.length) prices=out;
  }catch(e){ console.warn("thuis-tv prijzen",e); } }
  try{ if(E.battValTotal){ const r=await hass.callWS(battReq()); setBattBase(r[E.battValTotal]); } }catch(e){ battBase=null; }
  try{
    const ids=Object.values(CONFIG.stats).flat();
    if(ids.length){
      const start=new Date(); start.setHours(0,0,0,0);
      const r=await hass.callWS({type:"recorder/statistics_during_period",start_time:start.toISOString(),end_time:new Date().toISOString(),statistic_ids:ids,period:"hour",types:["change"],units:{energy:"kWh"}});
      const per=(group,h)=>CONFIG.stats[group].reduce((a,id)=>{ const row=(r[id]||[]).find(x=>new Date(x.start).getHours()===h); return a+(row&&row.change>0?row.change:0); },0);
      hourly=Array.from({length:24},(_,h)=>{ const imp=per("imp",h),exp=per("exp",h),solar=per("solar",h),bIn=per("bIn",h),bOut=per("bOut",h);
        const load=Math.max(0,imp-exp+solar+bOut-bIn); const fromGrid=Math.min(load,imp), fromBatt=Math.min(load-fromGrid,bOut);
        return {load,solar,exp,fromGrid,fromBatt,fromSun:Math.max(0,load-fromGrid-fromBatt)}; });
      if(!hourly.some(h=>h.load>0)) hourly=null;
    }
  }catch(e){ console.warn("thuis-tv statistiek",e); }
  buildTicker();
}

let renderQueued=false;
function onHass(h){
  hass=h; const live=$("#live"); if(live) live.classList.toggle("off", !(h&&h.connected!==false));
  if(renderQueued) return; renderQueued=true; setTimeout(()=>{ renderQueued=false; if(alive) refreshCurrent(); },1500);
}
function start(){
  $("#brandName").textContent=CONFIG.houseName;
  buildScenes(); fit(); tickClock();
  const q=new URLSearchParams(location.search);
  if(q.has("scene")){ const i=SCENES.findIndex(s=>s.id===q.get("scene")); if(i>=0) idx=i; if(q.has("pause")) paused=true; }
  if(demoMode) { loadDemo(); $("#live").classList.add("off"); }
  drawSky(); show(idx); buildTicker(); raf(loop); raf(tickAnim);
  every(()=>{ if(!demo) refreshData(); },15*60000); every(()=>buildTicker(),5*60000);
  refreshData().then(()=>{ if(alive) { show(idx); drawSky(); } });
  document.addEventListener("keydown",onKey); root.host.addEventListener("click",onClick);
}
function stop(){ alive=false; timers.forEach(clearInterval); document.removeEventListener("keydown",onKey); root.host.removeEventListener("click",onClick); }
return {start, stop, onHass, fit};
}

function thuisBedieningEngine(root, opts, getHass, demoMode) {
let hass = getHass();
const camel = k => k.replace(/_([a-z0-9])/g,(m,c)=>c.toUpperCase());
const O = {...THUIS_TV_DEFAULTS};
for (const [k,v] of Object.entries(opts||{})) O[camel(k)] = v;
const E = O;
E.waste = {GFT:O.wasteGft, PMD:O.wastePmd, Papier:O.wastePapier};
E.persons = O.persons||[]; E.radiators = O.radiators||[]; E.fcToday = O.fcToday||[]; E.fcTomorrow = O.fcTomorrow||[];
const CONFIG = {
  houseName: O.houseName||"THUIS", sceneSeconds: Math.max(5, +O.sceneSeconds||16), scenes: O.scenes,
  nordpoolEntry: O.nordpoolEntry, nordpoolArea: O.nordpoolArea||"NL", fallbackSurcharge: +O.fallbackSurcharge||0,
  batteryKwh: +O.batteryKwh||7, newsCount: O.newsCount==null?6:+O.newsCount,
  stats: { imp:O.statsImport||[], exp:O.statsExport||[], solar:O.statsSolar||[], bIn:O.statsBattIn||[], bOut:O.statsBattOut||[] },
};
let alive = true; const timers = [];
const every = (f,ms) => { const t=setInterval(f,ms); timers.push(t); return t; };
const raf = f => { if(alive) requestAnimationFrame(f); };

/* ===================== helpers ===================== */
const $ = s => root.querySelector(s);
const S = {};                          // entity states
let prices = null, forecast = null, hourly = null, connected = false, demo = false, news = [];
const ent = id => { if(!id) return undefined; if(demo) return S[id]; const o=hass&&hass.states[id]; return o?{s:o.state,a:o.attributes,lc:o.last_changed}:undefined; };
const st = id => { const e=ent(id); return e?e.s:undefined; };
const at = (id,k) => { const e=ent(id); return e&&e.a?e.a[k]:undefined; };
const ok = v => v !== undefined && v !== null && v !== "unavailable" && v !== "unknown" && v !== "" && v !== "None";
const num = id => { const v = parseFloat(st(id)); return isFinite(v) ? v : null; };
const pw = id => { const v=num(id); if(v===null) return null; const u=String(at(id,"unit_of_measurement")||"W").toLowerCase(); return u==="kw"?v*1000:u==="mw"?v*1e6:v; }; // vermogen altijd in W
const sum = ids => { let t = 0, any = false; ids.forEach(i => { const v = num(i); if (v !== null) { t += v; any = true; } }); return any ? t : null; };
const nl = (v,d=1) => v===null||v===undefined||!isFinite(v) ? "–" : v.toLocaleString("nl-NL",{minimumFractionDigits:d,maximumFractionDigits:d});
const eur = (v,d=2) => v===null||!isFinite(v) ? "–" : (v<0&&nl(-v,d)!==nl(0,d)?"-":"") + "€" + nl(Math.abs(v),d);
/* Opbrengst van de batterij uit de totaalteller: die gaat ook omlaag als er van het net geladen wordt.
   Een dag- of maandteller zonder 'nettoverbruik' telt alleen omhoog. Zonder statistieken vallen we daarop terug. */
let battBase=null;
function setBattBase(rows){
  const n=new Date(), r=(rows||[]).filter(x=>x.change!=null&&x.state!=null); if(!r.length){ battBase=null; return; }
  const sum=t=>r.filter(x=>+new Date(x.start)>=t).reduce((a,x)=>a+x.change,0), d0=new Date(n.getFullYear(),n.getMonth(),n.getDate()), m0=new Date(n.getFullYear(),n.getMonth(),1);
  battBase={date:n.toDateString(),mon:n.getMonth(),day:sum(+d0),month:sum(+m0),last:r[r.length-1].state};
}
function battVal(k){
  const now=num(E.battValTotal), n=new Date(), b=battBase;
  if(!b||now===null) return num(k==="day"?E.battValDay:E.battValMonth);
  return (k==="day"?(b.date===n.toDateString()?b.day:0):(b.mon===n.getMonth()?b.month:0))+now-b.last;
}
const battReq=()=>{ const n=new Date(); return {type:"recorder/statistics_during_period",start_time:new Date(n.getFullYear(),n.getMonth(),1).toISOString(),end_time:n.toISOString(),statistic_ids:[E.battValTotal],period:"day",types:["change","state"]}; };
const watt = w => w===null ? "–" : Math.abs(w) >= 1000 ? nl(w/1000,2)+"<small>kW</small>" : Math.round(w)+"<small>W</small>";
const pad = n => String(n).padStart(2,"0");
const hhmm = d => pad(d.getHours())+":"+pad(d.getMinutes());
const DAYS = ["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"];
const MONTHS = ["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"];
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tile = (l,v,n="",cls="") => { const plain=String(v).replace(/<small>.*?<\/small>/g,"").replace(/<[^>]+>/g,"").replace(/&[a-z]+;/g,"x"); const fs=plain.length>13?24:plain.length>10?30:0; return `<div class="tile"><div class="l">${l}</div><div class="v ${cls}"${fs?` style="font-size:${fs}px;padding-top:${(38-fs)/2}px"`:""}>${v}</div>${n?`<div class="n">${n}</div>`:""}</div>`; };
function greet(){ const h=new Date().getHours(); return h<6?"Goedenacht":h<12?"Goedemorgen":h<18?"Goedemiddag":"Goedenavond"; }
function parseNLDate(s){ const m=/(\d{1,2})-(\d{1,2})-(\d{4})/.exec(s||""); return m?new Date(+m[3],+m[2]-1,+m[1]):null; }
function dayWord(d){ if(!d) return "–"; const t=new Date(); t.setHours(0,0,0,0); const diff=Math.round((d-t)/864e5);
  return diff===0?"vandaag":diff===1?"morgen":diff<7?DAYS[d.getDay()]:d.getDate()+" "+MONTHS[d.getMonth()].slice(0,3); }

/* ===================== weather icons ===================== */
function wIcon(c,size=64){
  const sun=`<circle cx="32" cy="30" r="11" fill="#ffd35c"/><g stroke="#ffd35c" stroke-width="3" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<line x1="${32+Math.cos(r)*17}" y1="${30+Math.sin(r)*17}" x2="${32+Math.cos(r)*22}" y2="${30+Math.sin(r)*22}"/>`}).join("")}</g>`;
  const moon=`<path d="M38 14a16 16 0 1 0 12 26A13 13 0 0 1 38 14z" fill="#dfe8ff"/>`;
  const cl=(x=0,y=0,f="#e8eef5")=>`<path transform="translate(${x} ${y})" d="M20 48h26a10 10 0 0 0 0-20 14 14 0 0 0-27-2A9 9 0 0 0 20 48z" fill="${f}"/>`;
  const drops=n=>`<g stroke="#7cc4ff" stroke-width="3" stroke-linecap="round">${Array.from({length:n},(_,i)=>`<line x1="${24+i*8}" y1="52" x2="${21+i*8}" y2="60"/>`).join("")}</g>`;
  let b;
  switch(c){
    case "sunny": b=sun; break;
    case "clear-night": b=moon; break;
    case "partlycloudy": b=`<g transform="translate(-8 -6) scale(.8)">${sun}</g>`+cl(4,2); break;
    case "cloudy": b=cl(-6,-6,"#aab6c4")+cl(4,2); break;
    case "fog": b=cl(0,-6)+`<g stroke="#cfd8e3" stroke-width="3" stroke-linecap="round"><line x1="14" y1="50" x2="50" y2="50"/><line x1="18" y1="57" x2="46" y2="57"/></g>`; break;
    case "rainy": b=cl(0,-6)+drops(3); break;
    case "pouring": b=cl(0,-6,"#aab6c4")+drops(4); break;
    case "snowy": case "snowy-rainy": b=cl(0,-6)+`<g fill="#fff">${[24,32,40].map(x=>`<circle cx="${x}" cy="56" r="3"/>`).join("")}</g>`; break;
    case "lightning": case "lightning-rainy": b=cl(0,-8,"#aab6c4")+`<path d="M34 44l-8 12h7l-4 9 11-14h-7l4-7z" fill="#ffd35c"/>`; break;
    case "windy": case "windy-variant": b=`<g fill="none" stroke="#e8eef5" stroke-width="3.5" stroke-linecap="round"><path d="M8 26h32a7 7 0 1 0-7-7"/><path d="M8 36h42a7 7 0 1 1-7 7"/><path d="M8 46h22"/></g>`; break;
    default: b=cl(0,-2);
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64">${b}</svg>`;
}
const COND = {"sunny":"Zonnig","clear-night":"Helder","partlycloudy":"Half bewolkt","cloudy":"Bewolkt","fog":"Mist","rainy":"Regen","pouring":"Zware regen","snowy":"Sneeuw","snowy-rainy":"Natte sneeuw","lightning":"Onweer","lightning-rainy":"Onweersbuien","windy":"Winderig","windy-variant":"Winderig","hail":"Hagel","exceptional":"Extreem"};
const windDir = d => d===null?"":["N","NO","O","ZO","Z","ZW","W","NW"][Math.round(d/45)%8];
const bft = ms => ms===null?null:[0.3,1.6,3.4,5.5,8,10.8,13.9,17.2,20.8,24.5,28.5,32.7].findIndex(x=>ms<x) === -1 ? 12 : [0.3,1.6,3.4,5.5,8,10.8,13.9,17.2,20.8,24.5,28.5,32.7].findIndex(x=>ms<x);


/* ===== huisje: wie is er thuis + energie + sfeer van seizoen en feestdagen =====
   voorvertonen: ?house=kerst|oudnieuw|koningsdag|pasen|halloween|lente|zomer|herfst|winter  (en ?hour=20) */
function nowH(){ const n=new Date(); try{ const h=new URLSearchParams(location.search).get("hour"); if(h!==null&&h!=="") n.setHours(+h,0,0,0); }catch(e){} return n; }
function houseTheme(){
  let q=""; try{ const u=new URLSearchParams(location.search); q=u.get("house")||""; if(!q){ const f=u.get("fx")||""; q=/kerst/.test(f)?"kerst":/oudnieuw/.test(f)?"oudnieuw":/koningsdag/.test(f)?"koningsdag":""; } }catch(e){}
  if(q) return q;
  const n=nowH(), y=n.getFullYear(), m=n.getMonth()+1, d=n.getDate(), md=m*100+d;
  const a=y%19,b=Math.floor(y/100),c=y%100,dd=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-dd-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,mm=Math.floor((a+11*h+22*l)/451);
  const easter=new Date(y,Math.floor((h+l-7*mm+114)/31)-1,((h+l-7*mm+114)%31)+1), dE=Math.round((new Date(y,m-1,d)-easter)/864e5);
  const kd=new Date(y,3,27).getDay()===0?26:27;
  if(md===1231||md===101) return "oudnieuw";
  if(md>=1201||md<=106) return "kerst";
  if(m===4&&d===kd) return "koningsdag";
  if(dE>=-2&&dE<=1) return "pasen";
  if(m===10&&d>=24) return "halloween";
  return m<=2||m===12?"winter":m<=5?"lente":m<=8?"zomer":"herfst";
}
function themeLine(th){
  const n=nowH(), m=n.getMonth()+1, d=n.getDate(), h=n.getHours();
  switch(th){
    case "kerst": if(m===12&&d>=24&&d<=26) return "fijne kerst"; if(m===12&&d<24){ const x=24-d; return x===1?"morgen is het kerstavond":"nog "+x+" nachten tot kerst"; } if(m===12) return "fijne feestdagen"; return "gelukkig nieuwjaar";
    case "oudnieuw": if(m===1) return "gelukkig nieuwjaar"; { const left=24-h; return h>=12&&left>0?(left===1?"nog 1 uur tot "+(n.getFullYear()+1):"nog "+left+" uur tot "+(n.getFullYear()+1)):"oliebollen!"; }
    case "koningsdag": return "oranje boven";
    case "pasen": return "vrolijk Pasen";
    case "halloween": return "griezelig gezellig";
    case "lente": return "de lente is begonnen";
    case "zomer": return "lekker zomers";
    case "herfst": return "lekker binnen";
    default: return "warm binnen";
  }
}
const THEME_NAME={kerst:"Kerst",oudnieuw:"Oud & nieuw",koningsdag:"Koningsdag",pasen:"Pasen",halloween:"Halloween",lente:"Lente",zomer:"Zomer",herfst:"Herfst",winter:"Winter"};
// deur- en raamsensoren (de deur van de oven e.d. telt niet mee); 'onbekend' = sensor geeft niets door
function doorIds(){
  const own=(typeof O!=="undefined"&&O&&O.doors)||[]; if(own.length) return own.filter(id=>st(id)!==undefined);
  const live=typeof hass!=="undefined"&&hass&&hass.states;
  return Object.keys(demo||!live?S:hass.states).filter(id=>{ if(!id.startsWith("binary_sensor.")||!["door","window","garage_door","opening"].includes(at(id,"device_class"))) return false;
    const r=live&&hass.entities&&hass.entities[id]; return !(r&&(r.hidden||r.entity_category||/^home_connect/.test(r.platform||""))); });
}
const doorsUnknown = () => doorIds().filter(id=>!ok(st(id)));
const doorName = id => String(at(id,"friendly_name")||id.split(".")[1].replace(/_/g," "));
const calmLine = () => { const u=doorsUnknown(); return u.length?"Rustig, maar "+(u.length===1?"de sensor van "+doorName(u[0])+" geeft":u.length+" deursensoren geven")+" niets door.":"Alles veilig en rustig."; };
const personIds = () => { let ids=(E.persons&&E.persons.length)?E.persons:(demo?Object.keys(S):Object.keys((typeof hass!=="undefined"&&hass&&hass.states)||{})).filter(i=>i.startsWith("person."));
  return ids.filter(i=>st(i)!==undefined); };
const lcOf = id => { const e=(typeof ent==="function")?ent(id):S[id]; return e&&e.lc?new Date(e.lc):null; };
const AV_COLORS=[["#e8634f","#f39a6b"],["#2aa7a0","#55d0c4"],["#e86b9a","#f3a96b"],["#8a6be8","#6bb8e8"],["#e8a23b","#e8d055"],["#4fbf7f","#3b8ee8"]];
let PRES_N=0;
// SMIL-animaties lopen op de klok: na opnieuw tekenen gaan ze naadloos verder
function syncAnim(el){ if(!el) return; el.querySelectorAll("svg.pres-svg").forEach(s=>{ try{ s.setCurrentTime((performance.now()/1000)%3600); }catch(e){} }); }
const fmtW = w => w===null||w===undefined?"–":Math.abs(w)<1000?Math.round(Math.abs(w))+" W":nl(Math.abs(w)/1000,1)+" kW";
/* KNMI-waarschuwing: kleur uit de weercode, details uit de waarschuwing zelf (als die er zijn) */
const WCOL={geel:["#ffd21f","#3a2c00"],oranje:["#ff8a1e","#2a1400"],rood:["#ff3b3b","#ffffff"]};
function knmiWarnInfo(){
  let code=String(st(E.knmiCode)||"").toLowerCase(); try{ const q=new URLSearchParams(location.search).get("knmi"); if(q) code=q; }catch(e){}
  const on=st(E.knmiWarn)==="on";
  let lvl=/rood|red/.test(code)?3:/oranje|orange/.test(code)?2:/geel|yellow/.test(code)?1:0;
  if(!lvl&&on) lvl=1;
  const green = !lvl && ok(st(E.knmiCode));
  if(!lvl) return green?{level:0}:null;
  let a=(E.knmiWarn&&(typeof ent==="function"?(ent(E.knmiWarn)||{}).a:(S[E.knmiWarn]||{}).attributes))||{};
  for(const v of Object.values(a)) if(Array.isArray(v)&&v.length&&typeof v[0]==="object"){ a={...a,...v[0]}; break; }
  const pick=(re)=>{ for(const [k,v] of Object.entries(a)) if(re.test(k)&&v!==null&&v!==""&&typeof v!=="object") return String(v); return ""; };
  const when=v=>{ if(!v) return ""; const d=new Date(v); if(isNaN(d)) return v; const t=new Date(), tm=new Date(t); tm.setDate(t.getDate()+1);
    const day=d.toDateString()===t.toDateString()?"vandaag":d.toDateString()===tm.toDateString()?"morgen":DAYS[d.getDay()].toLowerCase(); return day+" "+hhmm(d); };
  let title=pick(/^(title|titel|onderwerp|phenomenon|event|headline|name|naam|type)$/i)||pick(/title|titel|phenomenon|event|headline/i);
  let text=pick(/^(description|omschrijving|beschrijving|text|tekst|message|bericht|waarschuwing|details?)$/i)||pick(/descr|omschr|tekst|text|message/i);
  const from=pick(/^(start|from|van|begin|valid_from|onset|effective)/i), till=pick(/^(end|eind|until|tot|valid_until|valid_to|expires|vervalt)/i);
  if(!text&&ok(st(E.knmiText))) text=st(E.knmiText);
  if(!title) title="Weerwaarschuwing";
  if(text.length>170) text=text.slice(0,167).replace(/\s+\S*$/,"")+"…";
  const until = from&&till?"geldig "+when(from)+" – "+(when(till).split(" ").pop()):till?"geldig tot "+when(till):"";
  const name=["","geel","oranje","rood"][lvl];
  return {level:lvl,name,title,text,until,col:WCOL[name],key:name+"|"+title,line:lvl>=3?"blijf binnen":lvl===2?"blijf liefst binnen":"let op "+title.toLowerCase()};
}
function logoBadge(){ const b=$("#brand .kb"); if(!b) return; let w=null; try{ w=knmiWarnInfo(); }catch(e){}
  // ook wat aandacht verdient in huis (alleen in Thuis Bediening) telt mee
  let items=[]; try{ if(typeof attentionItems==="function") items=attentionItems(); }catch(e){}
  const top=items.reduce((m,i)=>Math.max(m,i.lvl),0), lvl=Math.max(w&&w.level||0, top);
  if(!lvl){ b.className="kb"; b.removeAttribute("title"); return; }
  const c=WCOL[["","geel","oranje","rood"][lvl]]; const n=items.length+((w&&w.level)?(items.some(i=>i.knmi)?0:1):0);
  b.className="kb on"+(lvl>=2?" pulse":""); b.style.background=c[0]; b.style.color=c[1]; b.style.setProperty("--kc",c[0]); b.textContent=n>1?String(Math.min(n,9)):"!";
  b.title=[...(w&&w.level&&!items.some(i=>i.knmi)?["KNMI code "+w.name+": "+w.title]:[]),...items.map(i=>i.text)].join(" · "); }
every(logoBadge,5000); setTimeout(logoBadge,1500);
/* ---- levend huisje: ramen per kamer, rook, buitenunit, kliko ---- */
// "Naam: light.a, light.b" per regel → kamers met of er licht brandt, hoe fel en in welke kleur
function houseRooms(txt){
  return String(txt||"").split(/\n/).map(l=>/^\s*([^:]+?)\s*:\s*(.+)$/.exec(l)).filter(Boolean).map(m=>{
    const ids=m[2].split(/[\s,]+/).filter(id=>st(id)!==undefined), on=ids.filter(id=>st(id)==="on");
    const b=on.length?Math.max(...on.map(id=>at(id,"brightness")??255))/255:0; let col=null;
    for(const id of on){ const c=at(id,"rgb_color"); if(Array.isArray(c)&&Math.max(...c)-Math.min(...c)>150&&!(c[0]>200&&c[1]>120&&c[2]<140)){ col=c; break; } }
    return {name:m[1],n:ids.length,on:on.length,b,col}; }).filter(x=>x.n);
}
const O_=k=>(typeof O!=="undefined"&&O)?O[k]:undefined;
function binsOut(){   // kliko's: morgen of vandaag aan de weg; op de dag zelf tot de middag
  const kinds=[[/gft|groen/i,"GFT","#3f9a4a"],[/pmd|plastic/i,"PMD","#f08a24"],[/papier/i,"Papier","#3b7fe0"],[/rest/i,"Rest","#8a94a6"]];
  const t=st(E.wasteTomorrow), h=nowH().getHours();
  return ok(t)&&t!=="Geen"&&h>=16?kinds.filter(k=>k[0].test(t)).map(k=>({name:k[1],col:k[2]})):[];
}
const stoveOn=()=>{ const s=st(E.pelletStatus); return ok(s)?/work|start|igni|stab|flame|fire|heat|modul|brazier/i.test(s):at(E.pellet,"hvac_action")==="heating"; };
const aircoOn=()=>["heat","cool","heat_cool","dry","auto"].includes(st(E.airco))&&!["off","idle"].includes(at(E.airco,"hvac_action"));

function presence(W,H,opt={}){
  const ids=personIds(); if(!ids.length) return null;
  const uid="p"+(++PRES_N);
  const ppl=ids.map((id,i)=>{ const n=String(at(id,"friendly_name")||id.split(".")[1]).trim(); const s=st(id);
    let h=0; for(const ch of n) h=(h*31+ch.charCodeAt(0))>>>0;
    return {id,name:n.split(" ")[0],ini:n.charAt(0).toUpperCase(),home:s==="home",zone:s==="not_home"?"Weg":String(s).replace(/_/g," ").replace(/^./,c=>c.toUpperCase()),pic:at(id,"entity_picture"),col:AV_COLORS[h%AV_COLORS.length],lc:lcOf(id)}; });
  const home=ppl.filter(p=>p.home), away=ppl.filter(p=>!p.home);
  const elev = num(E.sunElev) ?? at(E.sun,"elevation") ?? 10, night = elev<0;
  const th=houseTheme(), now=nowH();
  const since = d => { if(!d) return ""; const t=new Date(); return d.toDateString()===t.toDateString()?hhmm(d):d.getDate()+" "+MONTHS[d.getMonth()].slice(0,3); };
  // ---- energie ----
  const has=id=>id&&st(id)!==undefined&&ok(st(id));
  const solar=has(E.solarNow)?Math.max(0,pw(E.solarNow)||0):null;
  const imp=has(E.gridImport)?Math.max(0,pw(E.gridImport)||0):null, exp=has(E.gridExport)?Math.max(0,pw(E.gridExport)||0):null;
  const net=(imp===null&&exp===null)?null:(imp||0)-(exp||0);
  const bIn=has(E.battIn)?Math.max(0,pw(E.battIn)||0):0, bOut=has(E.battOut)?Math.max(0,pw(E.battOut)||0):0, soc=has(E.soc)?num(E.soc):null;
  const batt=(soc===null&&!has(E.battIn)&&!has(E.battOut))?null:bIn-bOut;
  let load=has(E.load)?Math.max(0,pw(E.load)||0):null;
  if(load===null&&(solar!==null||net!==null)) load=Math.max(0,(solar||0)+(net||0)-(batt||0));
  let mix="";
  if(load>0){ const fN=Math.max(0,net||0), fB=Math.max(0,-(batt||0)), fS=Math.max(0,load-fN-fB), tot=fN+fB+fS||1;
    const parts=[["zon",fS],["batterij",fB],["net",fN]].map(([k,v])=>[k,Math.round(v/tot*100)]).filter(p=>p[1]>=5).sort((a,b)=>b[1]-a[1]);
    mix=parts.length===1||parts[0][1]>=95?"100% "+parts[0][0]:parts.slice(0,2).map(p=>p[1]+"% "+p[0]).join(" · "); }
  // ---- opbouw (virtueel canvas, daarna geschaald) ----
  const compact = W/H < 1.6, KW=knmiWarnInfo();
  const warnH=0;
  const VH = (compact?826:666)+warnH, VW = compact?760:Math.max(away.length?1330:1130,W/H*666);
  const s = Math.min(W/VW,H/VH), k=1/s, ox=(W-VW*s)/2;
  const VH0=VH-warnH;
  const ground=compact?748:595, wallY=compact?350:265, roofY=compact?190:118;
  const upR=houseRooms(O_("houseUp")).slice(0,3), dnR=houseRooms(O_("houseDown")).slice(0,4), rooms=[...upR,...dnR], bins=binsOut(), stove=stoveOn(), airco=aircoOn();
  const hw=compact?460:440, hx=compact?150:Math.round(VW*.344), cx=hx+hw/2;
  const mastX=compact?46:Math.max(80,hx-300), treeX=hx-125, batX=compact?hx+hw+40:hx+hw+110, batW=compact?52:62, batH=compact?84:96;
  const fLab=Math.max(11,9.5*k), fVal=Math.max(22,16*k), fName=Math.max(15,12*k);
  const L=[hx-34,wallY+12], A=[cx,roofY], R=[hx+hw+34,wallY+12], on=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
  const chimX=cx+hw*.24, chimW=26, chimY=roofY+(compact?46:42);
  const svg=[], over=[], chipsC=[];
  const ACC={kerst:"#ff7b7b",oudnieuw:"#ffd35c",koningsdag:"#ff8a1e",pasen:"#ffb3c7",halloween:"#f0a040",lente:"#ff9cc2",zomer:"#ffd35c",herfst:"#f0a040",winter:"#9fd0ff"};   // svg = tekening, over = html erboven (mensen, getallen)
  const blob=(x,y,r,c,op=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${op}"/>`;
  const rep=(attr,vals,dur,begin)=>`<animate attributeName="${attr}" values="${vals}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>`;
  // grond
  const groundFill={kerst:["#e9f0fb",.85],winter:["#e9f0fb",.7],koningsdag:["#4c9a52",.55],lente:["#5aa35a",.55],pasen:["#5aa35a",.55],zomer:["#5f9e4a",.55],herfst:["#6b4a2a",.45],halloween:["#3a2a1e",.6],oudnieuw:["#1a2238",.8]}[th]||["#fff",.1];
  svg.push(`<rect x="0" y="${ground-6}" width="${VW}" height="${VH-ground+6}" fill="${groundFill[0]}" opacity="${groundFill[1]}"/>`);
  if(th==="herfst"||th==="halloween") for(let i=0;i<Math.round(VW/50);i++){ const x=(i*97)%VW; svg.push(`<ellipse cx="${x}" cy="${ground-3}" rx="8" ry="4" fill="${["#e8781e","#c8432b","#e8b62a"][i%3]}" transform="rotate(${i*23%50-25} ${x} ${ground-3})"/>`); }
  svg.push(`<path d="M0 ${ground} H${VW}" stroke="rgba(255,255,255,.2)" stroke-width="2"/>`);
  // vallende dingen
  const fall=(n,mk)=>{ for(let i=0;i<n;i++){ const x=(i*157+37)%VW, d=6+(i%5)*1.7; svg.push(mk(x,i,d,-(i*d/n))); } };
  if(th==="kerst"||th==="winter") fall(Math.round(VW/18),(x,i,d,b)=>`<circle cx="${x}" cy="-10" r="${2+(i%3)}" fill="#fff" opacity=".85">${rep("cy",`-10;${ground+10}`,d,b)}</circle>`);
  if(th==="lente"||th==="pasen") fall(Math.round(VW/55),(x,i,d,b)=>`<ellipse cx="${x}" cy="-10" rx="5" ry="3" fill="${i%2?"#ffc4dc":"#ffe0ec"}">${rep("cy",`-10;${ground}`,d+3,b)}${rep("cx",`${x};${x+30};${x}`,d+3,b)}</ellipse>`);
  if(th==="herfst"||th==="halloween") fall(Math.round(VW/70),(x,i,d,b)=>`<ellipse cx="${x}" cy="-10" rx="7" ry="4" fill="${["#e8781e","#c8432b","#e8b62a"][i%3]}">${rep("cy",`-10;${ground}`,d+2,b)}${rep("cx",`${x};${x+40};${x}`,d+2,b)}</ellipse>`);
  if(th==="koningsdag") fall(Math.round(VW/42),(x,i,d,b)=>`<rect x="${x}" y="-10" width="7" height="4" fill="${["#ff7a00","#fff","#ae1c28","#21468b"][i%4]}">${rep("y",`-10;${ground}`,d,b)}</rect>`);
  const fireworks = th==="oudnieuw" && ((now.getMonth()===11&&now.getHours()>=18)||(now.getMonth()===0&&now.getHours()<3));
  if(fireworks){ const spots=compact?[[110,90,"#5ad1ff"],[640,70,"#ffb03c"],[560,190,"#ff5a8a"]]:[[mastX+150,185,"#5ad1ff"],[cx+140,70,"#ffb03c"],[cx+310,150,"#ff5a8a"],[VW-60,230,"#9dff8a"],[cx+370,40,"#c78aff"]];
    spots.forEach(([x,y,c],j)=>{ const r=50+(j%3)*14; let g=""; for(let q=0;q<16;q++){ const a=q*Math.PI/8; g+=`<line x1="${x+Math.cos(a)*r*.3}" y1="${y+Math.sin(a)*r*.3}" x2="${x+Math.cos(a)*r}" y2="${y+Math.sin(a)*r}"/><circle cx="${x+Math.cos(a)*r*1.1}" cy="${y+Math.sin(a)*r*1.1}" r="3" fill="${c}" stroke="none"/>`; }
      svg.push(`<g stroke="${c}" stroke-width="3" stroke-linecap="round" opacity="0" style="filter:drop-shadow(0 0 8px ${c})"><animateTransform attributeName="transform" type="scale" additive="sum" values="0.1;1.2" dur="2.6s" begin="${-j*.45}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" additive="sum" values="${x*.9} ${y*.9};${-x*.2} ${-y*.2}" dur="2.6s" begin="${-j*.45}s" repeatCount="indefinite"/>${rep("opacity","0;1;.9;0",2.6,-j*.45)}${g}</g>`); });
    if(!compact) svg.push(`<text x="${VW-250}" y="120" font-size="74" font-weight="900" fill="none" stroke="#ffd35c" stroke-width="2" opacity=".35" style="filter:drop-shadow(0 0 12px #ffd35c)">${now.getMonth()===11?now.getFullYear()+1:now.getFullYear()}</text>`); }
  // 's avonds op de bediening: de echte maan en een lantaarn bij het huisje
  if(opt.avond&&elev<-2){ const c=(hass&&hass.config)||{}, mo=moonNow(skyTime(),c.latitude??52.1,c.longitude??5.3);
    const bad=/rain|pouring|fog|snowy|hail|lightning/.test(String(st(ok(st(E.weather))?E.weather:E.weatherAlt)||""));
    if(mo.alt>0&&!bad){ const x=compact?682:hx-215, y=compact?266:112, q=compact?30:34, kk=1-2*mo.lit, g=uid+"m";
      svg.push(`<defs><radialGradient id="${g}g"><stop offset=".2" stop-color="#d6e2ff" stop-opacity="${(.12+.4*mo.lit).toFixed(2)}"/><stop offset="1" stop-color="#b4c8fa" stop-opacity="0"/></radialGradient><radialGradient id="${g}f" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#fffdf4"/><stop offset="1" stop-color="#d6d6d2"/></radialGradient><clipPath id="${g}c"><path transform="rotate(${(-mo.limb*57.2958-90).toFixed(1)})" d="M0 ${-q} A${q} ${q} 0 0 1 0 ${q} A${(Math.abs(kk)*q).toFixed(2)} ${q} 0 0 ${kk>0?0:1} 0 ${-q}Z"/></clipPath></defs><g transform="translate(${x} ${y})"><circle r="${Math.min(compact?78:120,q*(2+1.6*mo.lit)).toFixed(0)}" fill="url(#${g}g)"/><circle r="${q}" fill="#2a3654"/><g clip-path="url(#${g}c)"><circle r="${q}" fill="url(#${g}f)"/><g fill="#969caa" opacity=".38">${[[-.35,-.3,.3,.24],[-.02,-.42,.2,.16],[.3,-.22,.24,.2],[.42,.06,.17,.2],[-.45,.1,.26,.34],[-.12,.3,.22,.15]].map(([u,v,a,b])=>`<ellipse cx="${(u*q).toFixed(1)}" cy="${(v*q).toFixed(1)}" rx="${(a*q).toFixed(1)}" ry="${(b*q).toFixed(1)}"/>`).join("")}</g></g></g>`); }
    const lx=compact?737:mastX-64, h=compact?214:150, d=compact?-1:1, ax=lx+d*26, ay=ground-h+9, l=uid+"l";
    svg.push(`<defs><linearGradient id="${l}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc878" stop-opacity=".42"/><stop offset="1" stop-color="#ffc878" stop-opacity="0"/></linearGradient><radialGradient id="${l}h"><stop offset="0" stop-color="#ffe6b4" stop-opacity=".9"/><stop offset=".3" stop-color="#ffc878" stop-opacity=".32"/><stop offset="1" stop-color="#ffc878" stop-opacity="0"/></radialGradient></defs><path d="M${ax-7} ${ay} L${ax+7} ${ay} L${ax+(compact?36:46)} ${ground} L${ax-(compact?52:46)} ${ground}Z" fill="url(#${l}b)" style="filter:blur(5px)"/><ellipse cx="${ax}" cy="${ground+2}" rx="62" ry="9" fill="#ffc878" opacity=".3" style="filter:blur(5px)"/><path d="M${lx} ${ground} V${ground-h+16} Q${lx} ${ground-h} ${lx+d*15} ${ground-h} H${ax}" fill="none" stroke="#8090ad" stroke-width="4.5" stroke-linecap="round"/><path d="M${lx} ${ground} v-20" stroke="#8090ad" stroke-width="8"/><path d="M${ax-12} ${ay} l5 -9 h14 l5 9z" fill="#8090ad"/><circle cx="${ax}" cy="${ay+2}" r="36" fill="url(#${l}h)"/><ellipse cx="${ax}" cy="${ay+2}" rx="8" ry="4" fill="#fff4d6"/>`); }
  // gloed om het huis
  if(night&&home.length) over.push(`<div style="position:absolute;left:${hx-hw*.3}px;top:${wallY-120}px;width:${hw*1.6}px;height:${ground-wallY+200}px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,198,107,.22),rgba(255,198,107,0));pointer-events:none"></div>`);
  // boom / rekwisiet naast het huis (alleen in de brede versie)
  const tx=treeX;
  const crown=(c1,c2)=>blob(tx,ground-150,58,c1)+blob(tx-40,ground-120,42,c1)+blob(tx+42,ground-118,44,c1)+blob(tx-12,ground-185,40,c2)+blob(tx+24,ground-160,30,c2,.8);
  const trunk=`<path d="M${tx-7} ${ground} L${tx-4} ${ground-110} L${tx+4} ${ground-110} L${tx+7} ${ground}Z" fill="#5b3a24"/>`;
  const bare=c=>`<path d="M${tx-7} ${ground} L${tx-4} ${ground-120} L${tx+4} ${ground-120} L${tx+7} ${ground}Z M${tx} ${ground-80} L${tx-46} ${ground-150} M${tx} ${ground-100} L${tx+40} ${ground-170} M${tx-2} ${ground-120} L${tx-10} ${ground-200} M${tx-30} ${ground-125} L${tx-60} ${ground-140} M${tx+24} ${ground-140} L${tx+56} ${ground-150}" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="${c}"/>`;
  const xtree=()=>{ let o=`<rect x="${tx-8}" y="${ground-26}" width="16" height="26" fill="#5b3a24"/>`; [[ground-26,80,70],[ground-80,64,60],[ground-128,46,52]].forEach(([b,w,h])=>o+=`<path d="M${tx-w} ${b} L${tx} ${b-h-30} L${tx+w} ${b}Z" fill="#1f6b3e"/><path d="M${tx-w+8} ${b-4} Q${tx} ${b-14} ${tx+w-8} ${b-4}" stroke="#f4f8ff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/>`);
    const cols=["#ff5a5a","#ffd35c","#5ad1ff","#ff8ad8"]; [[0,-60],[-36,-44],[30,-40],[-18,-96],[20,-104],[-50,-14],[48,-18],[0,-140],[-28,-128],[10,-30]].forEach(([dx,dy],i)=>o+=`<circle cx="${tx+dx}" cy="${ground+dy}" r="5.5" fill="${cols[i%4]}" style="filter:drop-shadow(0 0 6px ${cols[i%4]})">${rep("opacity","1;.3;1",1.6,-i*.4)}</circle>`);
    return o+`<path d="M${tx} ${ground-205} l6 13 14 1-11 9 4 14-13-8-13 8 4-14-11-9 14-1z" fill="#ffd35c" style="filter:drop-shadow(0 0 10px #ffd35c)"/><rect x="${tx+30}" y="${ground-24}" width="28" height="24" rx="3" fill="#e8434b"/><rect x="${tx+42}" y="${ground-24}" width="4" height="24" fill="#ffd35c"/><rect x="${tx-62}" y="${ground-20}" width="24" height="20" rx="3" fill="#3b8ee8"/><rect x="${tx-52}" y="${ground-20}" width="4" height="20" fill="#fff"/>`; };
  const olie=()=>{ let o=`<ellipse cx="${tx}" cy="${ground-4}" rx="70" ry="10" fill="#d9e2f0"/><path d="M${tx-62} ${ground-8} Q${tx} ${ground+16} ${tx+62} ${ground-8}Z" fill="#c9d4e6"/>`;
    [[-34,-14],[-6,-18],[22,-14],[-20,-36],[8,-38],[36,-30],[-44,-30],[-6,-56]].forEach(([dx,dy])=>o+=`<circle cx="${tx+dx}" cy="${ground+dy}" r="17" fill="#a8642a"/><circle cx="${tx+dx-4}" cy="${ground+dy-6}" r="9" fill="#f4efe6" opacity=".85"/>`);
    const gl=(x,rot)=>`<g transform="rotate(${rot} ${x} ${ground})"><path d="M${x-14} ${ground-92} L${x+14} ${ground-92} L${x+6} ${ground-52} L${x-6} ${ground-52}Z" fill="rgba(255,236,170,.75)" stroke="#fff" stroke-width="2"/><path d="M${x} ${ground-52} L${x} ${ground-12} M${x-14} ${ground-10} L${x+14} ${ground-10}" stroke="#fff" stroke-width="3"/></g>`;
    return o+(fireworks||now.getMonth()===0?gl(tx-94,-6)+gl(tx+88,6):""); };
  if(!compact) svg.push(({kerst:xtree,oudnieuw:olie,koningsdag:()=>trunk+crown("#3f8f4a","#62b35a"),pasen:()=>trunk+crown("#f6b8cf","#ffd6e6"),lente:()=>trunk+crown("#f6b8cf","#ffd6e6"),zomer:()=>trunk+crown("#2f8a3e","#4fae4a"),herfst:()=>trunk+crown("#d9661f","#e8a22a"),halloween:()=>bare("#2a1e18"),winter:()=>bare("#5b3a24")+`<path d="M${tx-46} ${ground-152} L${tx-30} ${ground-128} M${tx+40} ${ground-172} L${tx+26} ${ground-148}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`}[th]||(()=>""))());
  // energie-stromen
  const flow=(d,col,w,rev)=>{ const kw=Math.abs(w)/1000, n=Math.max(2,Math.min(8,Math.round(kw*2.5))), dur=Math.max(1.4,3.4-kw*.5); let o=`<path d="${d}" stroke="${col}" stroke-opacity=".22" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    for(let i=0;i<n;i++) o+=`<circle r="5" fill="${col}" style="filter:drop-shadow(0 0 5px ${col})"><animateMotion dur="${dur}s" begin="${-i*dur/n}s" repeatCount="indefinite" path="${d}" ${rev?'keyPoints="1;0" keyTimes="0;1" calcMode="linear"':''}/></circle>`; return o; };
  if(net!==null){ const mh=compact?150:175, top=ground-mh;
    svg.push(`<path d="M${mastX} ${ground} L${mastX} ${top} M${mastX-22} ${top+12} H${mastX+22} M${mastX-16} ${top+30} H${mastX+16}" stroke="#a9b8cc" stroke-width="4" stroke-linecap="round"/>`);
    if(!compact&&!(opt.avond&&elev<-2)) svg.push(`<path d="M${mastX-80} ${ground} L${mastX-80} ${ground-120} M${mastX-96} ${ground-112} H${mastX-64} M${mastX-80} ${ground-112} Q${mastX-40} ${ground-120} ${mastX} ${top+12}" stroke="#a9b8cc" stroke-opacity=".45" stroke-width="3" fill="none"/>`);
    const gp=`M${mastX} ${top+12} C ${mastX+(hx-mastX)*.5} ${top+12}, ${hx-60} ${ground-60}, ${hx+4} ${ground-50}`;
    if(Math.abs(net)>30) svg.push(flow(gp,net>0?"#ff8a5c":"#7fe08a",net,net<0)); else svg.push(`<path d="${gp}" stroke="#a9b8cc" stroke-opacity=".18" stroke-width="3" fill="none"/>`);
    (compact?chipsC:over).push(chip(mastX,top-56,net>0?"Van het net":Math.abs(net)<=30?"Net":"Naar het net",fmtW(net),net>30?"#ff9a70":net<-30?"#8ae69a":"#cfd8e3","center")); }
  if(batt!==null){ const bp=`M${hx+hw-4} ${ground-50} C ${hx+hw+(batX-hx-hw)*.4} ${ground-50}, ${batX-(batX-hx-hw)*.4} ${ground-40}, ${batX} ${ground-40}`;
    if(Math.abs(batt)>30) svg.push(flow(bp,"#5ad1ff",batt,batt<0));
    const lvl=Math.max(0,Math.min(100,soc||0)), inner=batH-14;
    svg.push(`<rect x="${batX}" y="${ground-batH}" width="${batW}" height="${batH}" rx="10" fill="rgba(255,255,255,.06)" stroke="#cfe6ff" stroke-width="3.5"/><rect x="${batX+batW/2-10}" y="${ground-batH-10}" width="20" height="10" rx="3" fill="#cfe6ff"/><rect x="${batX+7}" y="${ground-7-inner*lvl/100}" width="${batW-14}" height="${inner*lvl/100}" rx="5" fill="${lvl<15?"#ff8a5c":"#5ad1ff"}" opacity=".85"/>`);
    (compact?chipsC:over).push(chip(batX+batW/2,ground-batH-58,"Batterij"+(soc!==null?" "+Math.round(soc)+"%":""),Math.abs(batt)<=30?"rust":(batt>0?"+":"−")+fmtW(batt),"#6fd8ff","center")); }
  // huis
  const roofSnow = th==="kerst"||th==="winter";
  svg.push(`<rect x="${chimX}" y="${chimY}" width="${chimW}" height="${compact?62:58}" fill="rgba(255,255,255,.72)"/>`);
  if(stove) for(let i=0;i<4;i++) svg.push(`<circle cx="${chimX+chimW/2}" cy="${chimY-12}" r="14" fill="rgba(220,228,240,.5)" opacity="0">${rep("cy",`${chimY-12};${chimY-150}`,6,-i*2)}${rep("cx",`${chimX+chimW/2};${chimX+chimW/2-(compact?34:-40)}`,6,-i*2)}${rep("r","9;30",6,-i*2)}${rep("opacity","0;.95;.7;0",6,-i*2)}</circle>`);
  if(roofSnow||th==="oudnieuw") svg.push(`<rect x="${chimX-3}" y="${chimY-6}" width="${chimW+6}" height="11" rx="5" fill="#f4f8ff"/>`);
  if(rooms.length) svg.push(`<path d="M${L[0]+22} ${L[1]-4} L${A[0]} ${A[1]+4} L${R[0]-22} ${R[1]-4}Z" fill="#1c2742"/>`);
  svg.push(`<path d="M${L[0]} ${L[1]} L${A[0]} ${A[1]} L${R[0]} ${R[1]}" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`);
  if(roofSnow) svg.push(`<path d="M${L[0]} ${L[1]-7} L${A[0]} ${A[1]-8} L${R[0]} ${R[1]-7}" fill="none" stroke="#f4f8ff" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity=".92"/>`);
  if(solar!==null){ const sunOn=solar>30; for(let i=0;i<4;i++){ const a=on(L,A,.2+i*.17), b=on(L,A,.33+i*.17); svg.push(`<path d="M${a[0]} ${a[1]-3} L${b[0]} ${b[1]-3} L${b[0]+6} ${b[1]+(rooms.length?12:20)} L${a[0]+6} ${a[1]+(rooms.length?12:20)}Z" fill="${sunOn?"#2f6fd8":"#1d2d4c"}" stroke="#a9c8ff" stroke-width="1.4" stroke-linejoin="round"/>`); }
    // uit het onderste paneel, onder de dakrand door en buiten langs de muur naar de meterkast
    if(sunOn){ const p=on(L,A,.22), wx=hx-15; svg.push(flow(`M${p[0]+6} ${p[1]+(rooms.length?10:16)} Q ${wx} ${wallY+2}, ${wx} ${wallY+34} L ${wx} ${ground-96} Q ${wx} ${ground-66}, ${hx-2} ${ground-62}`,"#ffd35c",solar,false));
      (compact?chipsC:over).push(chip(hx-40,roofY+20,"Zon",fmtW(solar),"#ffd35c","center")); } }
  const facade=rooms.length>0;
  const glow = night ? ["#ffd98a",".75","#ffb84d",".45"] : ["#ffdc96",".8","#ffb84d",".5"];
  svg.push(`<defs><linearGradient id="${uid}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${glow[0]}" stop-opacity="${home.length?glow[1]:.08}"/><stop offset="1" stop-color="${glow[2]}" stop-opacity="${home.length?glow[3]:.04}"/></linearGradient></defs>`);
  // gevel met een raam per kamer; brandt er licht, dan gloeit het raam (in de kleur van de lamp)
  const bwT=wallY+(dnR.length?compact?142:112:24), bwB=ground-(compact?64:50), dW=compact?88:84, bwX=hx+22, bwW=hw-44-dW-(compact?26:28);
  if(facade){
    svg.push(`<rect x="${hx}" y="${wallY}" width="${hw}" height="${ground-wallY}" rx="14" fill="#25314f" stroke="rgba(255,255,255,.8)" stroke-width="6"/>`);
    const win=(q,x,y,w,h)=>{ const c=q.col?`rgb(${q.col.join(",")})`:"#ffc964", o=.5+q.b*.5, fs=Math.max(compact?19:15,10.5*k)*Math.min(1,7.6/q.name.length);
      svg.push((q.on?`<rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}" opacity="${o*.6}" style="filter:blur(${10+q.b*10}px)"/>`:"")+`<rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" rx="5" fill="${q.on?c:"#111a30"}" fill-opacity="${q.on?o:1}" stroke="${q.on?"#fff6df":"#7c8bab"}" stroke-width="3.5"/><path d="M${x} ${y+2}V${y+h-2}M${x-w/2+2} ${y+h*.42}H${x+w/2-2}" stroke="${q.on?"#fff6df":"#7c8bab"}" stroke-width="2.5" opacity=".85"/>`);
      over.push(`<div style="position:absolute;left:${x}px;top:${y+h+3}px;transform:translateX(-50%);font-size:${fs}px;font-weight:650;line-height:1.15;white-space:nowrap;color:${q.on?"#ffe2a6":"#93a2c0"}">${esc(q.name)}</div>`); };
    upR.forEach((q,i)=>win(q,cx+(i-(upR.length-1)/2)*(compact?90:88)+4,wallY-(compact?69:67),58,36));
    dnR.forEach((q,i)=>win(q,hx+hw*(i+.5)/dnR.length,wallY+22,compact?78:74,compact?72:54));
    // groot raam met wie er thuis is
    svg.push(`<rect x="${bwX}" y="${bwT}" width="${bwW}" height="${bwB-bwT}" rx="8" fill="#10192e"/><rect x="${bwX}" y="${bwT}" width="${bwW}" height="${bwB-bwT}" rx="8" fill="url(#${uid}w)" fill-opacity="${dnR.some(q=>q.on)||!night?1:.22}" stroke="rgba(255,255,255,.75)" stroke-width="4"/><rect x="${bwX-8}" y="${bwB+1}" width="${bwW+16}" height="9" rx="4" fill="${roofSnow?"#f4f8ff":"#c3cde0"}"/><rect x="${hx+3}" y="${ground-13}" width="${hw-6}" height="11" fill="#1b2540"/>`);
    // voordeur: lampje ernaast is groen als hij op slot is, oranje als hij open is
    const dx=hx+hw-22-dW, dH=compact?206:172, dy=ground-dH, lk=st(E.lock), lc=lk==="locked"?"#7fe0a8":lk==="unlocked"?"#ff9a4d":"#8a96b0", hall=dnR.some(q=>q.on)||!night;
    svg.push(`<rect x="${dx}" y="${dy}" width="${dW}" height="${dH-2}" rx="6" fill="#dfe6f1"/><rect x="${dx+7}" y="${dy+7}" width="${dW-14}" height="${dH-9}" rx="3" fill="#2c5a4c"/><rect x="${dx+18}" y="${dy+18}" width="${dW-36}" height="${dH*.22}" rx="3" fill="${hall?"#ffcf75":"#15203a"}"/><path d="M${dx+dW/2} ${dy+18}v${dH*.22}" stroke="#2c5a4c" stroke-width="3"/><rect x="${dx+18}" y="${dy+dH*.62}" width="${dW-36}" height="${dH*.26}" rx="3" fill="none" stroke="#21463b" stroke-width="3"/><rect x="${dx+dW-22}" y="${dy+dH*.5}" width="6" height="22" rx="3" fill="#dfe6f1"/><circle cx="${dx+dW-19}" cy="${dy+dH*.5-9}" r="5" fill="${lc}" style="filter:drop-shadow(0 0 5px ${lc})"/><rect x="${dx-8}" y="${ground-7}" width="${dW+16}" height="9" rx="3" fill="#aeb9cd"/>`);
    if(th==="kerst"){ const wx=dx+dW/2-3, wy=dy+dH*.48; svg.push(`<circle cx="${wx}" cy="${wy}" r="12" fill="none" stroke="#58b077" stroke-width="8"/>${[20,110,200,290].map(a=>`<circle cx="${wx+12*Math.cos(a/57.3)}" cy="${wy+12*Math.sin(a/57.3)}" r="2.6" fill="#ffd35c"/>`).join("")}<path d="M${wx} ${wy+12}l-9 -5v11zM${wx} ${wy+12}l9 -5v11z" fill="#e8434b"/>`); }
  } else svg.push(`<rect x="${hx}" y="${wallY}" width="${hw}" height="${ground-wallY}" rx="16" fill="url(#${uid}w)" stroke="rgba(255,255,255,.8)" stroke-width="6"/>`);
  // buitenunit van de airco: de ventilator draait als hij aan is
  if(ok(st(E.airco))){ const ux=hx+hw+10, uy=wallY+(compact?96:70), c=airco?(st(E.airco)==="cool"?"#6fd8ff":"#ffb070"):"#6d7c9a";
    svg.push(`<rect x="${ux}" y="${uy}" width="74" height="54" rx="7" fill="#dfe6f1"/><circle cx="${ux+29}" cy="${uy+27}" r="21" fill="#1c2742"/><g>${[0,120,240].map(a=>`<path d="M${ux+29} ${uy+27}q10 -5 8 -18q-13 1 -8 18z" fill="${c}" transform="rotate(${a} ${ux+29} ${uy+27})"/>`).join("")}${airco?`<animateTransform attributeName="transform" type="rotate" from="0 ${ux+29} ${uy+27}" to="360 ${ux+29} ${uy+27}" dur="1.4s" repeatCount="indefinite"/>`:""}</g><path d="M${ux+57} ${uy+14}h10M${ux+57} ${uy+22}h10M${ux+57} ${uy+30}h10" stroke="#9aa8c0" stroke-width="2.5"/>`+(airco?[0,1,2].map(i=>`<path d="M${ux+84} ${uy+13+i*14}q7 -6 14 0t14 0" stroke="${c}" stroke-width="3.5" fill="none" stroke-linecap="round">${rep("opacity","0;1;0",1.8,-i*.6)}</path>`).join(""):"")); }
  // dakversiering
  if(th==="kerst"||th==="oudnieuw"){ const cols=["#ff5a5a","#ffd35c","#5ad1ff","#7fe08a","#ff8ad8"]; for(let i=1;i<22;i++){ const t=i/22, p=t<.5?on(L,A,t*2):on(A,R,(t-.5)*2); if(solar!==null&&t<.44) continue; svg.push(`<circle cx="${p[0]}" cy="${p[1]+13}" r="5" fill="${cols[i%5]}" style="filter:drop-shadow(0 0 5px ${cols[i%5]})">${rep("opacity","1;.3;1",1.6,-(i*.37)%1.6)}</circle>`); } }
  if(th==="koningsdag"){ const cols=["#ff7a00","#ae1c28","#ffffff","#21468b"], pts=[L]; for(let i=1;i<=8;i++) pts.push(on(L,A,i/8)); for(let i=1;i<=8;i++) pts.push(on(A,R,i/8));
    for(let i=0;i<pts.length-1;i++){ const p=pts[i], q=pts[i+1], m=[(p[0]+q[0])/2,(p[1]+q[1])/2]; svg.push(`<path d="M${p[0]} ${p[1]+8} L${q[0]} ${q[1]+8} L${m[0]} ${m[1]+40}Z" fill="${cols[i%4]}"/>`); }
    const fx=chimX+chimW/2, fy=chimY-70; svg.push(`<path d="M${fx} ${chimY} L${fx} ${fy}" stroke="#ddd" stroke-width="3"/><rect x="${fx}" y="${fy}" width="54" height="12" fill="#ae1c28"/><rect x="${fx}" y="${fy+12}" width="54" height="12" fill="#fff"/><rect x="${fx}" y="${fy+24}" width="54" height="12" fill="#21468b"/><rect x="${fx+54}" y="${fy}" width="22" height="9" fill="#ff7a00"/>`); }
  // voor het huis (hoeken)
  const tulip=(x,i)=>{ const c=["#ff4d5e","#ffd35c","#ff8ad8","#ff9a3c"][i%4], h=34+(i%3)*8; return `<path d="M${x} ${ground} Q${x+4} ${ground-h/2} ${x} ${ground-h}" stroke="#4caf50" stroke-width="3" fill="none"/><path d="M${x-9} ${ground-h-2} L${x-8} ${ground-h-16} L${x-3} ${ground-h-10} L${x} ${ground-h-18} L${x+3} ${ground-h-10} L${x+8} ${ground-h-16} L${x+9} ${ground-h-2} Q${x} ${ground-h+8} ${x-9} ${ground-h-2}Z" fill="${c}"/>`; };
  const sunflower=(x,i)=>{ const h=i%2?58:76, r=17; return `<path d="M${x} ${ground} L${x} ${ground-h}" stroke="#4caf50" stroke-width="4"/><ellipse cx="${x+10}" cy="${ground-h*.45}" rx="10" ry="4" fill="#4caf50" transform="rotate(-30 ${x+10} ${ground-h*.45})"/><circle cx="${x}" cy="${ground-h}" r="${r}" fill="none" stroke="#ffcf33" stroke-width="${r*.9}" stroke-dasharray="${r*.42} ${r*.18}"/><circle cx="${x}" cy="${ground-h}" r="${r*.55}" fill="#6b3d1f"/>`; };
  const pumpkin=(x,i)=>{ const r=i?18:22, y=ground-r*.8, eye=night?"#ffd35c":"#5a2a00"; return `<ellipse cx="${x-r*.45}" cy="${y}" rx="${r*.6}" ry="${r*.8}" fill="#e8781e"/><ellipse cx="${x+r*.45}" cy="${y}" rx="${r*.6}" ry="${r*.8}" fill="#e8781e"/><ellipse cx="${x}" cy="${y}" rx="${r*.6}" ry="${r*.82}" fill="#f28a2a"/><rect x="${x-3}" y="${y-r*1.05}" width="6" height="${r*.3}" fill="#3d7a2a"/>`+(th==="halloween"?`<path d="M${x-r*.5} ${y-r*.1} l${r*.18} ${-r*.28} l${r*.18} ${r*.28}Z M${x+r*.14} ${y-r*.1} l${r*.18} ${-r*.28} l${r*.18} ${r*.28}Z M${x-r*.45} ${y+r*.25} Q${x} ${y+r*.6} ${x+r*.45} ${y+r*.25}Z" fill="${eye}" ${night?`style="filter:drop-shadow(0 0 6px #ffb33c)"`:""}/>`:""); };
  const egg=(x,i)=>{ const c=["#ffb3c7","#b3e0ff","#fff0a0","#c7f0b3"][i%4], r=11, y=ground-r*1.25; return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.3}" fill="${c}"/><path d="M${x-r} ${y} l${r*.4} ${-r*.3} l${r*.4} ${r*.3} l${r*.4} ${-r*.3} l${r*.4} ${r*.3} l${r*.4} ${-r*.3}" stroke="#fff" stroke-width="2" fill="none"/>`; };
  const present=(x,i)=>{ const w=i?22:28, c=i?"#3b8ee8":"#e8434b"; return `<rect x="${x-w/2}" y="${ground-w}" width="${w}" height="${w}" rx="3" fill="${c}"/><rect x="${x-2}" y="${ground-w}" width="4" height="${w}" fill="#ffd35c"/>`; };
  const at_=(fn,xs)=>xs.forEach((f,i)=>svg.push(fn(hx+(facade&&f>hw/2?f-(compact?142:140):f),i)));
  ({koningsdag:()=>at_(tulip,[18,34,hw-34,hw-18]),lente:()=>at_(tulip,[16,30,44,58,hw-58,hw-44,hw-30,hw-16]),pasen:()=>{at_(tulip,[16,hw-16]);at_(egg,[36,56,hw-56,hw-36]);},zomer:()=>at_(sunflower,[24,50,hw-50,hw-24]),herfst:()=>at_(pumpkin,[40,hw-40]),halloween:()=>at_(pumpkin,[40,hw-40]),kerst:()=>{ if(compact) at_(present,[34,hw-34]); }}[th]||(()=>{}))();
  // mensen
  const avImg = p => { const u=p.pic?((typeof hass!=="undefined"&&hass&&hass.hassUrl)?hass.hassUrl(p.pic):p.pic):""; return u?`<img src="${esc(u)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%" onerror="this.previousElementSibling.style.display='';this.remove()">`:""; };
  const bubble=(p,x,y,size,dim)=>`<div style="position:absolute;left:${x-size/2}px;top:${y-size/2}px;width:${size}px;height:${size}px;border-radius:50%;background:linear-gradient(135deg,${p.col[0]},${p.col[1]});border:${Math.max(2,size*.045)}px solid rgba(255,255,255,.92);box-shadow:0 6px 18px rgba(0,0,0,.35);display:grid;place-items:center;font-size:${size*.42}px;font-weight:700;color:#fff;overflow:hidden;${dim?"filter:grayscale(.3);opacity:.92":""}"><span style="position:absolute;${p.pic?"display:none":""}">${esc(p.ini)}</span>${avImg(p)}</div>`;
  const name=(txt,x,y,size,col,mw)=>`<div style="position:absolute;left:${x}px;top:${y}px;transform:translateX(-50%);font-size:${size}px;font-weight:650;white-space:nowrap;${mw?`max-width:${mw}px;overflow:hidden;text-overflow:ellipsis;text-align:center;`:""}color:${col||"#fff"};text-shadow:0 1px 3px rgba(0,0,0,.95),0 0 10px rgba(0,0,0,.6)">${txt}</div>`;
  const energyChip = load!==null;
  const wallBottom = facade ? bwB : energyChip ? ground-(compact?92:78) : ground-14, wallTop = facade ? bwT : wallY;
  const per=facade&&compact&&home.length>3?Math.min(4,Math.ceil(home.length/2)):Math.min(4,Math.max(1,home.length)), rows=Math.ceil(home.length/per)||1, rowH=(wallBottom-wallTop)/rows;
  const pX=facade?bwX:hx, pW=facade?bwW:hw;
  const av0=Math.min(compact?Math.max(96,40*k):Math.max(facade?84:74,38*k), rowH*.62, facade?pW*.88/per-10:pW/(per+.7));
  home.forEach((p,i)=>{ const r=Math.floor(i/per), c=i%per, cnt=Math.min(per,home.length-r*per), x=facade?pX+pW*(.06+.88*(c+.5)/cnt):pX+pW*(c+1)/(cnt+1), y=wallTop+rowH*(r+(facade?rows>1?.38:.43:.4));
    const sp=facade?pW*.88/cnt:pW/(cnt+1); over.push(bubble(p,x,y,av0,false)+name(esc(p.name),x,y+av0/2+(rows>1?1:4),Math.min(facade&&rows>1?fName*.78:fName,facade?sp/(.6*Math.max(4,...home.map(q=>q.name.length))):sp/5.2),null,sp*.96)); });
  if(!home.length) over.push(`<div style="position:absolute;left:${pX+pW/2}px;top:${(wallTop+wallBottom)/2}px;transform:translate(-50%,-50%);font-size:${fName*1.2}px;color:rgba(255,255,255,.55);font-weight:600">niemand thuis</div>`);
  if(away.length){ const avA=av0*.8;
    if(compact){ const avC=Math.max(64,30*k), p=away[0], x=VW-avC/2-18, y=56; over.push(bubble(p,x,y,avC,true)+`<div style="position:absolute;right:${avC+30}px;top:${y-fName*1.05}px;text-align:right;white-space:nowrap;text-shadow:0 1px 3px rgba(0,0,0,.9)"><div style="font-size:${fName}px;font-weight:650">${esc(p.name)}${away.length>1?` <span style="color:#9fb0c8">+${away.length-1}</span>`:""}</div><div style="font-size:${fName*.85}px;color:#ffc65c;font-weight:600">${esc(p.zone)}${p.lc?" · "+since(p.lc):""}</div></div>`); }
    else { const x0=batX+batW+60, x1=VW-50, wA=x1-x0; svg.push(`<path d="M${batX+batW+20} ${ground} C ${x0+wA*.3} ${ground}, ${x0+wA*.5} ${ground-20}, ${x1+20} ${ground-30}" stroke="rgba(255,255,255,.28)" stroke-width="3" stroke-dasharray="6 9" fill="none"/>`);
      away.forEach((p,i)=>{ const n=away.length, x=n===1?x0+wA*.6:x0+wA*(i+.5)/n, y=ground-avA*.95-(i%2)*avA*.3; over.push(bubble(p,x,y,avA,true)+name(esc(p.name),x,y+avA/2+3,fName)+name(esc(p.zone)+(p.lc?" · sinds "+since(p.lc):""),x,y+avA/2+3+fName*1.2,fName*.85,"#ffc65c")); }); } }
  if(bins.length){ const fs=Math.max(compact?19:15,10.5*k), bx0=compact?100:hx-206;
    bins.slice(0,2).forEach((q,i)=>{ const x=bx0-i*(compact?46:66), g=ground+(compact?26:20), hB=compact?98:104, w=compact?62:66; svg.push(`<path d="M${x-w/2+3} ${g-hB+14}h${w-6}l-6 ${hB-20}h${-(w-18)}z" fill="#3b4558"/><path d="M${x-w/2+14} ${g-hB+26}l3 ${hB-44}M${x+w/2-14} ${g-hB+26}l-3 ${hB-44}" stroke="#2b3344" stroke-width="4"/><path d="M${x-w/2-3} ${g-hB+16}v-8q0-8 9-9l${w-18}-4q14 0 15 12v9z" fill="${q.col}"/><circle cx="${x-w/2+13}" cy="${g-6}" r="8" fill="#141b2a" stroke="#8a94a6" stroke-width="3"/>`); });
    const x=bx0-(bins.length>1?(compact?23:33):0); over.push(`<div style="position:absolute;left:${x}px;top:${ground+(compact?-84:-96)}px;transform:translate(-50%,-100%);background:${bins[0].col};color:#fff;font-size:${fs}px;font-weight:750;padding:${fs*.3}px ${fs*.65}px;border-radius:${fs*.6}px;line-height:1.15;text-align:center;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,.35)"><span style="font-size:.82em;font-weight:600">Morgen</span><br>${esc(bins.map(b=>b.name).join(" + "))}</div>`); }
  const fV=fLab*(compact?1:1.35);
  if(energyChip&&facade) over.push(`<div style="position:absolute;left:${cx}px;top:${ground+(compact?39:36)}px;transform:translate(-50%,-50%);display:flex;align-items:baseline;gap:${fV*.7}px;background:#17213a;border-radius:999px;padding:${fV*.28}px ${fV*1.3}px;white-space:nowrap;color:#fff;font-size:${fV*1.2}px;font-weight:600"><span style="color:#b4c1da">Verbruik</span><b style="font-size:${fV*1.55}px;font-weight:750">${fmtW(load)}</b>${mix?`<span style="color:#b4c1da">${esc(mix)}</span>`:""}</div>`);
  else if(energyChip) over.push(`<div style="position:absolute;left:${cx}px;top:${ground-(compact?48:38)}px;transform:translate(-50%,-50%);background:rgba(255,248,235,.86);border:1px solid rgba(255,255,255,.5);border-radius:16px;padding:${fLab*.6}px ${fLab*1.2}px;text-align:center;white-space:nowrap;color:#3a2408"><div style="font-size:${fLab}px;letter-spacing:.18em;color:#7a5420;font-weight:700">VERBRUIK NU</div><b style="font-size:${fVal}px;font-weight:800">${fmtW(load)}</b>${mix?` <span style="font-size:${fLab*1.15}px;color:#7a5420;font-weight:600">· ${esc(mix)}</span>`:""}</div>`);
  if(compact){ chipsC.forEach((c,i)=>over.push(c.replace(/left:[\d.]+px;top:[\d.]+px;/,`left:${chipsC.length===2?(i?VW-128:128):VW*(2*i+1)/(2*chipsC.length)}px;top:${away.length?160:120}px;`)));
    over.push(`<div style="position:absolute;left:24px;top:${away.length?56:40}px;transform:translateY(-50%);max-width:${away.length?VW*.5:VW-48}px;font-size:${fVal*.9}px;font-weight:800;color:${(KW&&KW.level)?KW.col[0]:(ACC[th]||"#fff")};line-height:1.15;text-shadow:0 1px 4px rgba(0,0,0,.6)">${esc(((KW&&KW.level)?KW.line:themeLine(th)).replace(/^./,c=>c.toUpperCase()))}</div>`); }
  function chip(x,y,lab,val,col,anchor){ const tr=anchor==="left"?"translate(0,-50%)":anchor==="right"?"translate(-100%,-50%)":"translate(-50%,-50%)";
    return `<div style="position:absolute;left:${x}px;top:${y}px;transform:${tr};background:rgba(12,20,40,.62);border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:${fLab*.6}px ${fLab*1.2}px;text-align:center;white-space:nowrap;color:${col}"><div style="font-size:${fLab}px;letter-spacing:.18em;color:#9fb0c8;font-weight:700;text-transform:uppercase">${esc(lab)}</div><b style="font-size:${fVal}px;font-weight:800">${esc(val)}</b></div>`; }
  let warnBox="", warnEdge="";
  if(KW&&KW.level){ const [c,ink]=KW.col, fT=compact?20:Math.max(26,19*k), fX=compact?14:Math.max(16,12.5*k), fK=compact?11:Math.max(13,10*k), ic=compact?38:Math.max(54,40*k);
    const tri=`<svg width="${ic}" height="${ic*.89}" viewBox="0 0 54 48" style="flex:none"><path d="M27 3 L51 45 H3Z" fill="${ink}" opacity=".18"/><path d="M27 3 L51 45 H3Z" fill="none" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><rect x="24.5" y="16" width="5" height="16" rx="2.5" fill="${ink}"/><circle cx="27" cy="38" r="3" fill="${ink}"/></svg>`;
    const pos=compact?`position:relative;margin:10px 10px 0;`:`position:absolute;right:30px;top:${opt.edge===false?120:24}px;width:${Math.max(470,330*k)}px;`;
    warnBox=`<div style="${pos}z-index:3;border-radius:20px;background:${c};color:${ink};padding:${fX}px ${fX*1.25}px;display:flex;gap:${fX}px;align-items:flex-start;box-shadow:0 10px 30px rgba(0,0,0,.35)">${tri}<div style="min-width:0">
      <div style="font-size:${fK}px;font-weight:800;letter-spacing:.2em;opacity:.8">KNMI · CODE ${KW.name.toUpperCase()}</div>
      <div style="font-size:${fT}px;font-weight:850;line-height:1.1;margin-top:2px">${esc(KW.title)}</div>
      ${KW.text?`<div style="font-size:${fX}px;font-weight:600;margin-top:6px;opacity:.9;line-height:1.3;">${esc(KW.text)}</div>`:""}
      ${KW.until?`<div style="font-size:${fK}px;font-weight:800;margin-top:8px;opacity:.75;letter-spacing:.06em;text-transform:uppercase">${esc(KW.until)}</div>`:""}</div></div>`;
    if(opt.edge!==false) warnEdge=`<div style="position:absolute;inset:0;border:${KW.level>1?4:3}px solid ${c};border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 ${KW.level>1?50:30}px ${c}66">${KW.level>1?`<div style="position:absolute;inset:0;box-shadow:inset 0 0 40px ${c};animation:knmiPulse 2s ease-in-out infinite"></div>`:""}</div><style>@keyframes knmiPulse{0%,100%{opacity:0}50%{opacity:.7}}</style>`; }
  else if(KW&&!compact) over.push(`<div style="position:absolute;right:40px;top:40px;padding:${fLab*.55}px ${fLab*1.2}px;border-radius:999px;background:rgba(30,60,40,.7);border:1px solid rgba(120,220,150,.5);color:#8ae69a;font-size:${fLab*1.2}px;font-weight:700;letter-spacing:.08em;white-space:nowrap">● KNMI CODE GROEN</div>`);
  const html=`<div style="position:relative;width:${W}px">${compact?warnBox:""}<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden"><div style="position:absolute;left:${ox}px;top:${H-VH*s}px;width:${VW}px;height:${VH}px;transform:scale(${s});transform-origin:0 0">
    ${compact?"":warnBox}<div style="position:absolute;left:0;top:${warnH}px;width:${VW}px;height:${VH0}px"><svg class="pres-svg" width="${VW}" height="${VH0}" viewBox="0 0 ${VW} ${VH0}" style="position:absolute;left:0;top:0;overflow:visible">${svg.join("")}</svg>${over.join("")}</div></div></div>${warnEdge}</div>`;
  return {html, home:home.length, total:ppl.length, theme:th, line:(KW&&KW.level)?KW.line:themeLine(th), acc:(KW&&KW.level)?KW.col[0]:(ACC[th]||"var(--green)"), warn:KW};
}
const presenceTitle = pr => !pr ? "" : pr.home===pr.total ? "Iedereen thuis" : pr.home===0 ? "Niemand thuis" : pr.home+" van "+pr.total+" thuis";

/* ===================== scenes ===================== */

const SCENES = [
 { id:"welkom", accent:"var(--green)", render(){
    const lock=st(E.lock), alarm=st(E.alarm), doors=num(E.doorsOpen)||0, lights=num(E.lightsOn);
    const issues=[];
    if(lock==="unlocked"||lock==="open") issues.push("voordeur niet op slot");
    if(doors>0) issues.push(doors===1?"1 deur open":doors+" deuren open");
    if(st(E.pelletStatus)==="ALARM") issues.push("pelletkachel in storing");
    if(st(E.knmiWarn)==="on") issues.push("KNMI-waarschuwing");
    const home=E.persons.filter(p=>st(p)==="home").map(p=>(at(p,"friendly_name")||p.split(".")[1]).replace(/^./,c=>c.toUpperCase()));
    const alarmTxt={armed_home:"Thuis-modus",armed_away:"Afwezig",armed_night:"Nacht",disarmed:"Uit",triggered:"ALARM"}[alarm]||alarm||"–";
    const soc=num(E.soc), price=num(E.priceNow);
    const pst=st(E.pelletStatus);
    const wE=st(E.weather)&&ok(st(E.weather))?E.weather:E.weatherAlt, wc=st(wE), wt=at(wE,"temperature")??num(E.tempOut);
    const today=(forecast||[])[0];
    const nextW=st(E.wasteNext)||"", wm=/(\d{1,2}-\d{1,2}-\d{4}):?\s*(.*)/.exec(nextW), wDate=wm?parseNLDate(wm[1]):null;
    const fut=(prices||[]).filter(d=>d.t+36e5>Date.now()), lo=fut.length?fut.reduce((a,b)=>b.p<a.p?b:a):null;
    const row=(icon,label,val)=>`<div style="display:flex;align-items:center;gap:18px;padding:13px 0;border-top:1px solid var(--line)"><div style="width:56px;display:grid;place-items:center">${icon}</div><div style="width:150px;font-size:13px;letter-spacing:.18em;color:var(--faint);font-weight:700;text-transform:uppercase">${label}</div><div style="font-size:24px;font-weight:600;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${val}</div></div>`;
    const ago=t=>{ const m=Math.max(0,Math.round((Date.now()-t)/6e4)); return m<1?"zojuist":m<60?m+" min":Math.floor(m/60)+" uur"; };
    const items=(news||[]).slice(0,CONFIG.newsCount==null?6:CONFIG.newsCount);
    const binIcon=`<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#ffc65c" stroke-width="2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>`;
    const boltIcon=`<svg width="34" height="34" viewBox="0 0 24 24" fill="#7fe0a8"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>`;
    return `<div style="position:absolute;left:0;top:0;width:${items.length?"880px":"100%"}">
      <div class="kicker">${esc(CONFIG.houseName.toLowerCase().replace(/^./,c=>c.toUpperCase()))} · overzicht</div>
      <div class="h">${greet()},<br><em>${home.length?esc(home.join(" & ")):"iedereen"}.</em></div>
      <div class="sub" style="font-size:28px;font-weight:600;color:${issues.length?"var(--amber)":doorsUnknown().length?"#ffd21f":"var(--green)"}">${issues.length?"Let op: "+esc(issues.join(", "))+".":esc(calmLine())}</div>
      <div style="margin-top:26px;max-width:860px">
        ${row(wIcon(wc,48),"Weer",`${nl(wt,0)}° · ${esc(COND[wc]||wc||"–")}${today?` <span style="color:var(--dim);font-weight:500">· vandaag ${nl(today.temperature,0)}°/${nl(today.templow,0)}°${today.precipitation_probability!=null?" · "+today.precipitation_probability+"% regen":""}</span>`:""}`)}
        ${wm?row(binIcon,"Afval",`${esc(wm[2])} <span style="color:var(--dim);font-weight:500">· ${dayWord(wDate)}</span>`):""}
        ${lo?row(boltIcon,"Goedkoopst",`${pad(new Date(lo.t).getHours())}:00 <span style="color:var(--dim);font-weight:500">· ${eur(lo.p,3)}/kWh${lo.t>Date.now()+12*36e5?"":""}</span>`):""}
      </div>
    </div>
    ${items.length?`<div class="tile" style="position:absolute;right:0;top:0;width:860px;bottom:150px;padding:22px 26px;overflow:hidden">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:6px"><span style="background:#e3001b;color:#fff;font-weight:900;font-size:17px;letter-spacing:.04em;padding:3px 9px;border-radius:5px">NOS</span><span class="l">Laatste nieuws</span></div>
      ${items.map((n,i)=>`<div style="display:flex;gap:18px;align-items:baseline;padding:${i?14:10}px 0;${i?"border-top:1px solid var(--line)":""}">
        <div style="width:74px;flex:none;font-size:16px;color:var(--faint);font-weight:600;text-align:right">${ago(n.t)}</div>
        <div style="font-size:${i?23:29}px;font-weight:${i?600:700};line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(n.title)}</div></div>`).join("")}
      <div style="position:absolute;right:24px;bottom:16px;font-size:13px;color:var(--faint)">Bron: NOS</div>
    </div>`:""}
      <div class="grid" style="grid-template-columns:repeat(6,1fr);position:absolute;left:0;right:0;bottom:0">
        ${tile("Voordeur", lock==="locked"?"Op slot":lock==="unlocked"?"Open":ok(lock)?esc(lock):"–", ok(st(E.lockBatt))?"Batterij slot "+num(E.lockBatt)+"%":"", lock==="locked"?"ok":"warn")}
        ${tile("Beveiliging", esc(alarmTxt), "Eufy", alarm==="triggered"?"bad":"ok")}
        ${tile("Deuren", doors?doors+" open":"Dicht", "Contactsensoren", doors?"warn":"ok")}
        ${tile("Verlichting", lights!==null?lights+" aan":"–", "lampen in huis")}
        ${tile("Thuisbatterij", soc!==null?soc+"%":"–", soc!==null?nl(soc/100*CONFIG.batteryKwh,1)+" kWh opgeslagen":"", soc!==null&&soc<15?"warn":"cool")}
        ${tile("Stroom nu", price!==null?eur(price):"–", ok(pst)?"Kachel: "+esc(pst.toLowerCase()):"per kWh all-in")}
      </div>`;
 }},
 { id:"thuis", accent:"var(--green)", skip:()=>!personIds().length, render(){
    const pr=presence(1792,780,{edge:false});
    return `<div class="kicker">Thuis${pr?" · "+esc(THEME_NAME[pr.theme]||""):""}</div>
      <div class="h">${pr?esc(presenceTitle(pr)):"Wie is er thuis?"}${pr?`, <em style="color:${pr.acc}">${esc(pr.line)}</em>`:""}</div>
      <div style="position:absolute;left:0;right:0;bottom:0">${pr?pr.html:""}</div>`;
 }},
 { id:"comfort", accent:"var(--green)", render(){
    const tin=num(E.tempIn)??at(E.pellet,"current_temperature"), tout=num(E.tempOut), target=num(E.target);
    const pState=st(E.pellet), pStat=st(E.pelletStatus), aState=st(E.airco);
    const pelletOn = pState && pState!=="off" && pStat && /WORK|START|IGNI|STAB/i.test(pStat);
    const aircoOn = aState && aState!=="off" && ok(aState);
    const source = pelletOn&&aircoOn?"Kachel + airco":pelletOn?"Pelletkachel":aircoOn?"Airco":"Uit";
    const pp=num(E.heatPellet), pa=num(E.heatAirco), adv=st(E.heatAdvice), cop=num(E.cop);
    const radsOn=E.radiators.filter(r=>ok(st(r))&&st(r)!=="off").length;
    const advNL = adv==="Air Conditioning"?"Airco":adv&&/pellet/i.test(adv)?"Pelletkachel":adv;
    const max=Math.max(pp||0,pa||0,0.01);
    const diff = tin!==null&&target!==null ? tin-target : null;
    return `<div class="kicker">Binnenklimaat · woonkamer</div>
      <div class="h">Comfort, <em>in context.</em></div>
      <div class="sub">Binnen ${nl(tin,1)}°, buiten ${nl(tout,1)}°. ${diff===null?"":Math.abs(diff)<0.4?"Precies op temperatuur.":diff<0?"Nog "+nl(-diff,1)+"° tot de gewenste temperatuur.":nl(diff,1)+"° boven de gewenste temperatuur."}</div>
      <div style="display:flex;align-items:flex-end;gap:60px;margin-top:26px">
        <div><div class="l" style="font-size:13px;letter-spacing:.2em;color:var(--faint);font-weight:700">BINNEN</div><div class="big">${nl(tin,1)}<sup>°</sup></div></div>
        <div style="padding-bottom:22px"><div class="l" style="font-size:13px;letter-spacing:.2em;color:var(--faint);font-weight:700">BUITEN</div><div style="font-size:84px;font-weight:300;color:var(--dim)">${nl(tout,1)}°</div></div>
        <div class="grid" style="grid-template-columns:repeat(3,250px);margin-left:auto;padding-bottom:10px">
          ${tile("Gewenst", nl(target,1)+"°", "input_number")}
          ${tile("Verwarming", source, pelletOn&&ok(num(E.pelletPower))?"Kachelstand "+num(E.pelletPower):ok(pStat)?"Kachel: "+esc(pStat):"", source==="Uit"?"":"warn")}
          ${tile("Advies nu", esc(advNL||"–"), cop!==null?"COP airco ≈ "+nl(cop,1):"", "ok")}
          ${tile("Radiatoren", radsOn+" / "+E.radiators.length, "CV-zones actief")}
          ${tile("Luchtvocht.", ok(st(E.humidity))?num(E.humidity)+"%":"–", "buiten (KNMI)")}
          ${tile("Gevoel buiten", nl(num(E.feels),1)+"°", "OpenWeatherMap")}
        </div>
      </div>
      <div class="bar">
        <div><div class="l">Warmteprijs nu</div><div style="font-size:15px;color:var(--dim);margin-top:4px">per kWh warmte</div></div>
        <div style="flex:1;display:grid;gap:10px">
          ${[["Airco",pa,"var(--blue)"],["Pelletkachel",pp,"var(--amber)"]].map(([n,v,c])=>`<div style="display:flex;align-items:center;gap:14px"><div style="width:150px;font-size:17px;font-weight:600">${n}</div><div style="flex:1;height:12px;border-radius:6px;background:rgba(255,255,255,.08)"><div style="height:100%;border-radius:6px;width:${v?Math.max(4,v/max*100):0}%;background:${c}"></div></div><div style="width:110px;text-align:right;font-size:20px;font-weight:700">${v!==null?eur(v,3):"–"}</div></div>`).join("")}
        </div>
        <div class="pill" style="background:rgba(127,224,168,.16);color:var(--green)">${pp&&pa?(pa<pp?"Airco "+Math.round((1-pa/pp)*100)+"% goedkoper":"Kachel "+Math.round((1-pp/pa)*100)+"% goedkoper"):"–"}</div>
      </div>`;
 }},
 { id:"weer", accent:"var(--blue)", render(){
    const w=st(E.weather)&&ok(st(E.weather))?E.weather:E.weatherAlt;
    const cond=st(w), t=at(w,"temperature")??num(E.tempOut);
    const days=(forecast||[]).slice(0,7);
    const ws=num(E.wind), wd=num(E.windDir);
    return `<div class="kicker">Het weer · thuis</div>
      <div style="display:flex;gap:56px;align-items:flex-start">
        <div style="min-width:640px">
          <div style="display:flex;align-items:center;gap:26px">
            <div class="big">${nl(t,0)}<sup>°</sup></div>
            <div>${wIcon(cond,128)}</div>
          </div>
          <div style="font-size:34px;font-weight:600;margin-top:6px">${esc(COND[cond]||cond||"–")}</div>
          <div class="sub" style="font-size:20px;max-width:640px">${ok(st(E.knmiText))?esc(st(E.knmiText)):""}</div>
        </div>
        <div class="grid" style="grid-template-columns:repeat(3,1fr);flex:1">
          ${tile("Gevoel", nl(num(E.feels),1)+"°", "schijnbare temp.")}
          ${tile("Wind", ws!==null?bft(ws)+"<small>Bft</small>":"–", ws!==null?windDir(wd)+" · "+nl(ws*3.6,0)+" km/u":"")}
          ${tile("Vocht", ok(st(E.humidity))?num(E.humidity)+"<small>%</small>":"–", ok(st(E.pressure))?num(E.pressure)+" hPa":"")}
          ${tile("Regen 2 uur", ok(st(E.rain2h))?nl(num(E.rain2h),1)+"<small>mm</small>":"–", "Buienradar")}
          ${tile("Regenkans", ok(st(E.rainChance))?num(E.rainChance)+"<small>%</small>":"–", "vandaag")}
          ${tile("KNMI-code", ok(st(E.knmiCode))?esc(st(E.knmiCode)):"–", st(E.knmiWarn)==="on"?"waarschuwing actief":"geen waarschuwing", /oranje|rood/.test(st(E.knmiCode)||"")?"bad":/geel/.test(st(E.knmiCode)||"")?"warn":"ok")}
        </div>
      </div>
      <div class="grid" style="grid-template-columns:repeat(${Math.max(days.length,1)},1fr);position:absolute;left:0;right:0;bottom:0">
        ${days.length?days.map((d,i)=>{const dt=new Date(d.datetime);return `<div class="tile" style="text-align:center;padding:16px 10px">
          <div class="l">${i===0?"Vandaag":DAYS[dt.getDay()].slice(0,2)}</div>
          <div style="margin:6px 0">${wIcon(d.condition,54)}</div>
          <div style="font-size:26px;font-weight:700">${nl(d.temperature,0)}°<span style="color:var(--faint);font-weight:500"> / ${nl(d.templow,0)}°</span></div>
          <div class="n" style="color:var(--blue)">${d.precipitation_probability!=null?d.precipitation_probability+"% · ":""}${d.precipitation!=null?nl(d.precipitation,1)+" mm":""}</div></div>`}).join(""):`<div class="tile"><div class="n">Verwachting wordt geladen…</div></div>`}
      </div>`;
 }},
 { id:"radar", accent:"var(--blue)", skip:()=>!ok(at(E.radar,"entity_picture")) && !demo, render(){
    const pic=at(E.radar,"entity_picture");
    const src = pic ? ((hass&&hass.hassUrl?hass.hassUrl(pic):pic) + (pic.includes("?")?"&":"?") + "t=" + Math.floor(Date.now()/60000)) : "";
    return `<div class="kicker">Neerslag · actueel</div>
      <div class="h" style="font-size:52px">Buien<em>radar.</em></div>
      <div style="position:absolute;left:0;top:96px;bottom:0;width:1080px;border-radius:20px;overflow:hidden;border:1px solid var(--line);background:#0e1d2c">
        ${src?`<img src="${src}" style="width:100%;height:100%;object-fit:cover">`:`<div style="display:grid;place-items:center;height:100%;color:var(--faint);font-size:22px">Radarbeeld van camera.buienradar verschijnt hier</div>`}
      </div>
      <div class="grid" style="position:absolute;left:1112px;right:0;top:96px;grid-template-columns:1fr">
        ${tile("Komende 2 uur", ok(st(E.rain2h))?nl(num(E.rain2h),1)+"<small>mm</small>":"–", num(E.rain2h)>0?"neem een jas mee":"droog verwacht", num(E.rain2h)>0?"cool":"ok")}
        ${tile("Vandaag gevallen", ok(st(E.rainToday))?nl(num(E.rainToday),0)+"<small>%</small>":"–", "KNMI neerslagkans vandaag")}
        ${tile("Wind", num(E.wind)!==null?windDir(num(E.windDir))+" "+bft(num(E.wind))+"<small>Bft</small>":"–", "")}
        ${tile("Stookwijzer", ok(st(E.stook))?({code_yellow:"Geel",code_orange:"Oranje",code_red:"Rood"}[st(E.stook)]||esc(st(E.stook))):"–", "advies houtstook", st(E.stook)==="code_red"?"bad":st(E.stook)==="code_orange"||st(E.stook)==="code_yellow"?"warn":"ok")}
      </div>`;
 }},
 { id:"batterij", accent:"var(--green)", render(){
    const soc=num(E.soc), bin=pw(E.battIn)||0, bout=pw(E.battOut)||0;
    const mode=st(E.battMode), status=st(E.battStatus);
    const dir = bin>5?"Laden":bout>5?"Ontladen":"Stand-by";
    const r=150, C=2*Math.PI*r, frac=Math.max(0,Math.min(1,(soc||0)/100));
    const col = soc===null?"#888":soc<15?"var(--red)":soc<35?"var(--amber)":"var(--green)";
    const modeNL={smart_mode:"Slimme modus",third_party_control:"Externe sturing",self_consumption:"Zelfverbruik",tou_mode:"Tijdtarief",custom_mode:"Aangepast",dynamic_pricing:"Dynamische prijs"}[mode]||mode||"–";
    const t=dir==="Laden"?st(E.battFull):dir==="Ontladen"?st(E.battEmpty):null;
    return `<div class="kicker">Energie-opslag · Anker Solix</div>
      <div class="h">De <em>thuisbatterij.</em></div>
      <div style="display:flex;align-items:center;gap:70px;margin-top:20px">
        <svg width="380" height="380" viewBox="0 0 380 380">
          <circle cx="190" cy="190" r="${r}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="26"/>
          <circle cx="190" cy="190" r="${r}" fill="none" stroke="${col}" stroke-width="26" stroke-linecap="round" stroke-dasharray="${C*frac} ${C}" transform="rotate(-90 190 190)" style="filter:drop-shadow(0 0 18px ${col})"/>
          <text x="190" y="200" text-anchor="middle" font-size="96" font-weight="700" fill="#fff">${soc??"–"}<tspan font-size="44" fill="rgba(255,255,255,.6)">%</tspan></text>
          <text x="190" y="250" text-anchor="middle" font-size="20" letter-spacing="4" fill="rgba(255,255,255,.55)">${dir.toUpperCase()}</text>
        </svg>
        <div class="grid" style="grid-template-columns:repeat(3,1fr);flex:1">
          ${tile(dir==="Ontladen"?"Ontlaadvermogen":"Laadvermogen", watt(dir==="Ontladen"?bout:bin), dir==="Stand-by"?esc(status||""):(ok(t)?esc(t):""), dir==="Laden"?"ok":dir==="Ontladen"?"warn":"")}
          ${tile("Opgeslagen", soc!==null?nl(soc/100*CONFIG.batteryKwh,1)+"<small>kWh</small>":"–", "van "+nl(CONFIG.batteryKwh,1)+" kWh")}
          ${tile("Modus", esc(modeNL), "bedrijfsmodus")}
          ${tile("Opbrengst vandaag", eur(battVal("day")), "batterijwaarde", "ok")}
          ${tile("Deze maand", eur(battVal("month")), "", "ok")}
          ${tile("Totaal", eur(num(E.battValTotal),0), "sinds start meting", "ok")}
        </div>
      </div>`;
 }},
 { id:"stroom", accent:"var(--amber)", render(){
    const load=pw(E.load), imp=pw(E.gridImport), exp=pw(E.gridExport), sol=pw(E.solarNow);
    const bin=pw(E.battIn)||0, bout=pw(E.battOut)||0;
    const net = imp!==null&&exp!==null ? (imp>exp?imp:-exp) : null;
    const p=num(E.priceNow), f=num(E.priceFeed), g=num(E.gasPrice), co2=num(E.co2), fos=num(E.fossil);
    const cheap = prices ? prices.reduce((a,b)=>b.p<a.p&&b.t>=Date.now()-36e5?b:a,{p:1e9}) : null;
    const flow = [
      ["Zon", sol, "var(--sun)"], ["Batterij", bout>5?bout:bin>5?-bin:0, "var(--green)"], ["Net", net, "var(--blue)"],
    ];
    return `<div class="kicker">Energie · live</div>
      <div class="h">Stroom &amp; <em>kosten.</em></div>
      <div style="display:grid;grid-template-columns:1.05fr 1fr;gap:28px;margin-top:28px">
        <div class="grid" style="grid-template-columns:repeat(2,1fr)">
          ${tile("Huisverbruik", watt(load), "werkelijk verbruik nu", "warn")}
          ${tile("Zon nu", sol!==null?watt(sol):"0<small>W</small>", "SolarEdge zolder", "")}
          ${tile(net!==null&&net<0?"Teruglevering":"Van het net", net!==null?watt(Math.abs(net)):"–", "P1 slimme meter", net!==null&&net<0?"ok":"cool")}
          ${tile("Batterij", bout>5?watt(bout):bin>5?watt(bin):"0<small>W</small>", bout>5?"levert aan huis":bin>5?"wordt geladen":"stand-by", bout>5?"warn":bin>5?"ok":"")}
          ${tile("Vandaag stroom", ok(st(E.powerToday))?nl(num(E.powerToday),1)+"<small>kWh</small>":"–", ok(st(E.feedToday))?"terug: "+nl(num(E.feedToday),1)+" kWh":"")}
          ${tile("Gas &amp; water", ok(st(E.gasToday))?nl(num(E.gasToday),1)+"<small>m³</small>":"–", ok(st(E.waterToday))?nl(num(E.waterToday),0)+" liter water":"")}
        </div>
        <div class="grid" style="grid-template-columns:repeat(2,1fr);align-content:start">
          <div class="tile" style="grid-column:span 2;border-color:rgba(255,198,92,.35)"><div class="l">Stroomprijs nu · NextEnergy</div>
            <div class="v" style="font-size:64px">${eur(p,3)}<small>/kWh</small></div>
            <div class="n">${cheap&&cheap.p<1e9?"Goedkoopste uur nog: "+hhmm(new Date(cheap.t))+" · "+eur(cheap.p,3):"incl. opslag &amp; belasting"}</div></div>
          ${tile("Teruglevering", eur(f,3), "zonnebonus 06–22u", "ok")}
          ${tile("Gas", eur(g,3), "per m³ all-in")}
          ${tile("CO₂ net", co2!==null?Math.round(co2)+"<small>g/kWh</small>":"–", fos!==null?Math.round(fos)+"% fossiel":"", co2!==null&&co2<200?"ok":co2!==null&&co2>400?"bad":"warn")}
          ${tile("Zelfverbruik", ok(st(E.selfUse))?nl(num(E.selfUse),0)+"<small>%</small>":"–", "van zonnestroom vandaag", "ok")}
        </div>
      </div>`;
 }},
 { id:"prijzen", accent:"var(--amber)", skip:()=>!prices||!prices.length, render(){
    const W=1792,H=430,pl=60,pb=40,pt=20;
    const data=prices, n=data.length, maxP=Math.max(...data.map(d=>d.p))*1.08, minP=Math.min(0,...data.map(d=>d.p));
    const bw=(W-pl)/n, now=Date.now();
    const y=v=>pt+(H-pt-pb)*(1-(v-minP)/(maxP-minP));
    const sorted=[...data].map(d=>d.p).sort((a,b)=>a-b), q25=sorted[Math.floor(n*.25)], q75=sorted[Math.floor(n*.75)];
    const cur=data.find(d=>now>=d.t&&now<d.t+36e5);
    const fut=data.filter(d=>d.t+36e5>now), lo=fut.reduce((a,b)=>b.p<a.p?b:a,fut[0]||data[0]), hi=fut.reduce((a,b)=>b.p>a.p?b:a,fut[0]||data[0]);
    const ticks=[]; for(let v=Math.ceil(minP*10)/10; v<=maxP; v+=0.1) ticks.push(v);
    const bars=data.map((d,i)=>{const x=pl+i*bw+3, h=y(minP)-y(d.p), c=d.p<=q25?"#7fe0a8":d.p>=q75?"#ff8a6b":"#ffc65c";
      const isCur=cur&&d.t===cur.t, past=d.t+36e5<now;
      const hr=new Date(d.t).getHours();
      return `<rect x="${x}" y="${y(d.p)}" width="${bw-6}" height="${Math.max(2,h)}" rx="4" fill="${c}" opacity="${past?.3:isCur?1:.85}" ${isCur?'stroke="#fff" stroke-width="3"':""}/>`+
        (hr%3===0?`<text x="${x+(bw-6)/2}" y="${H-12}" text-anchor="middle" font-size="16" fill="rgba(255,255,255,.55)">${hr===0&&i>0?"morgen":pad(hr)+":00"}</text>`:"");}).join("");
    return `<div class="kicker">Dynamisch tarief · all-in ≈</div>
      <div class="h">Prijzen <em>${data.length>26?"vandaag &amp; morgen":"vandaag"}.</em></div>
      <div class="grid" style="grid-template-columns:repeat(4,1fr);margin-top:22px">
        ${tile("Nu", cur?eur(cur.p,3):"–", "per kWh", cur&&cur.p<=q25?"ok":cur&&cur.p>=q75?"bad":"warn")}
        ${tile("Goedkoopst", lo?eur(lo.p,3):"–", lo?DAYS[new Date(lo.t).getDay()]+" "+pad(new Date(lo.t).getHours())+":00":"", "ok")}
        ${tile("Duurst", hi?eur(hi.p,3):"–", hi?DAYS[new Date(hi.t).getDay()]+" "+pad(new Date(hi.t).getHours())+":00":"", "bad")}
        ${tile("Gemiddeld", eur(data.reduce((a,b)=>a+b.p,0)/n,3), n+" uur in beeld")}
      </div>
      <div class="tile" style="position:absolute;left:0;right:0;bottom:0;padding:16px 0 8px">
        <svg width="100%" height="${H}" viewBox="0 0 ${W} ${H}">
          ${ticks.map(v=>`<line x1="${pl}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(255,255,255,.08)"/><text x="${pl-10}" y="${y(v)+5}" text-anchor="end" font-size="15" fill="rgba(255,255,255,.45)">${nl(v,2)}</text>`).join("")}
          ${bars}
        </svg>
      </div>`;
 }},
 { id:"zonverbruik", accent:"var(--sun)", skip:()=>!hourly, render(){
    const W=1792,H=440,pl=60,pb=40,pt=20, d=hourly, n=24, bw=(W-pl)/n;
    const maxV=Math.max(0.5,...d.map(h=>Math.max(h.load,h.solar)))*1.12, y=v=>pt+(H-pt-pb)*(1-v/maxV);
    const totLoad=d.reduce((a,h)=>a+h.load,0), totSol=d.reduce((a,h)=>a+h.solar,0), totSun=d.reduce((a,h)=>a+h.fromSun,0), totExp=d.reduce((a,h)=>a+h.exp,0);
    const bars=d.map((h,i)=>{const x=pl+i*bw+4,w=bw-8; let yy=y(0), out="";
      [["fromGrid","#7cc4ff"],["fromBatt","#7fe0a8"],["fromSun","#ffd35c"]].forEach(([k,c])=>{ if(h[k]>0){const hh=y(0)-y(h[k]); yy-=hh; out+=`<rect x="${x}" y="${yy}" width="${w}" height="${hh}" fill="${c}" rx="3"/>`;}});
      return out+(i%3===0?`<text x="${x+w/2}" y="${H-12}" text-anchor="middle" font-size="16" fill="rgba(255,255,255,.55)">${pad(i)}:00</text>`:"");}).join("");
    const lastIdx=d.reduce((a,h,i)=>h.load>0||h.solar>0?i:a,0);
    const line=d.slice(0,lastIdx+1).map((h,i)=>`${i?"L":"M"}${pl+i*bw+bw/2},${y(h.solar)}`).join(" ");
    const ticks=[]; const step=maxV>4?1:maxV>2?0.5:0.25; for(let v=0;v<=maxV;v+=step) ticks.push(v);
    const lg=(c,t)=>`<span class="pill" style="background:rgba(255,255,255,.08)"><i class="dot" style="background:${c}"></i>${t}</span>`;
    return `<div class="kicker">Vandaag · per uur</div>
      <div class="h">Zon &amp; <em>verbruik.</em></div>
      <div class="grid" style="grid-template-columns:repeat(4,1fr);margin-top:22px">
        ${tile("Huisverbruik", nl(totLoad,1)+"<small>kWh</small>", "vandaag tot nu")}
        ${tile("Zonne-opwek", nl(totSol,1)+"<small>kWh</small>", "verwacht: "+nl(sum(E.fcToday),1)+" kWh", "warn")}
        ${tile("Direct van de zon", totLoad?Math.round(totSun/totLoad*100)+"<small>%</small>":"–", nl(totSun,1)+" kWh zelf gebruikt", "ok")}
        ${tile("Teruggeleverd", nl(totExp,1)+"<small>kWh</small>", "aan het net", "cool")}
      </div>
      <div class="tile" style="position:absolute;left:0;right:0;bottom:0;padding:14px 0 6px">
        <div style="position:absolute;right:22px;top:14px;display:flex;gap:10px">${lg("#7cc4ff","Net")}${lg("#7fe0a8","Batterij")}${lg("#ffd35c","Zon")}${lg("#fff","Opwek")}</div>
        <svg width="100%" height="${H}" viewBox="0 0 ${W} ${H}">
          ${ticks.map(v=>`<line x1="${pl}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(255,255,255,.08)"/><text x="${pl-10}" y="${y(v)+5}" text-anchor="end" font-size="15" fill="rgba(255,255,255,.45)">${nl(v,v%1?2:0)}</text>`).join("")}
          ${bars}
          ${totSol>0.05?`<path d="${line}" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" opacity=".9"/>`:""}
        </svg>
      </div>`;
 }},
 { id:"zon", accent:"var(--sun)", render(){
    const rise=new Date(st(E.sunRise)||at(E.sun,"next_rising")), set=new Date(st(E.sunSet)||at(E.sun,"next_setting"));
    const now=new Date(); const elev=num(E.sunElev)??at(E.sun,"elevation");
    // vandaag: als next_rising morgen is, is de zon vandaag al op geweest → schuif 1 dag terug voor de boog
    const r0=new Date(rise), s0=new Date(set);
    if(r0>now && s0>r0) { /* nacht vóór zonsopkomst of na ondergang */ }
    let rT=new Date(r0), sT=new Date(s0);
    if(sT<rT) rT=new Date(rT-864e5);        // zon is op: opkomst was vandaag
    const dayLen=(sT-rT)/6e4;
    const up = now>=rT && now<=sT;
    const frac = up ? (now-rT)/(sT-rT) : (now<rT?0:1);
    const W=820,H=360,cx=W/2,cy=320,R=300;
    const ang=Math.PI*(1-frac), sx=cx+R*Math.cos(ang), sy=cy-R*Math.sin(ang);
    const nextLabel = up ? "Zonsondergang over "+fmtDur((sT-now)/6e4) : "Zonsopkomst over "+fmtDur((rise-now)/6e4);
    const fc1=sum(E.fcToday), fc2=sum(E.fcTomorrow);
    return `<div class="kicker">Zon · ${DAYS[now.getDay()]} ${now.getDate()} ${MONTHS[now.getMonth()]}</div>
      <div class="h">${up?"De zon staat <em>op.</em>":"De zon is <em>onder.</em>"}</div>
      <div class="sub">${nextLabel}. Daglengte ${Math.floor(dayLen/60)} uur ${Math.round(dayLen%60)} min.</div>
      <div style="display:flex;gap:50px;align-items:flex-end;position:absolute;left:0;right:0;bottom:0">
        <div class="tile" style="padding:16px 22px 8px">
          <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
            <line x1="20" x2="${W-20}" y1="${cy}" y2="${cy}" stroke="rgba(255,255,255,.25)" stroke-width="2"/>
            <path d="M${cx-R},${cy} A${R},${R} 0 0 1 ${cx+R},${cy}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="3" stroke-dasharray="6 10"/>
            ${up?`<path d="M${cx-R},${cy} A${R},${R} 0 0 1 ${sx},${sy}" fill="none" stroke="#ffd35c" stroke-width="5"/>`:""}
            <circle cx="${up?sx:(frac?cx+R:cx-R)}" cy="${up?sy:cy}" r="20" fill="${up?"#ffd35c":"#56606e"}" style="filter:drop-shadow(0 0 ${up?24:0}px #ffd35c)"/>
            <text x="${cx-R}" y="${cy+30}" text-anchor="middle" font-size="18" fill="rgba(255,255,255,.7)">${hhmm(rT)}</text>
            <text x="${cx+R}" y="${cy+30}" text-anchor="middle" font-size="18" fill="rgba(255,255,255,.7)">${hhmm(sT)}</text>
          </svg>
        </div>
        <div class="grid" style="grid-template-columns:repeat(2,1fr);flex:1">
          ${tile("Zonsopkomst", hhmm(rise), dayWord(new Date(new Date(rise).setHours(0,0,0,0))), "warn")}
          ${tile("Zonsondergang", hhmm(set), dayWord(new Date(new Date(set).setHours(0,0,0,0))))}
          ${tile("Zonnestand", elev!==null?nl(elev,0)+"°":"–", "hoogte boven horizon")}
          ${tile("Opwek vandaag", fc1!==null?nl(fc1,1)+"<small>kWh</small>":"–", "Forecast.Solar")}
          ${tile("Verwachting morgen", fc2!==null?nl(fc2,1)+"<small>kWh</small>":"–", fc1&&fc2?(fc2>fc1?"zonniger dan vandaag":"minder dan vandaag"):"", "ok")}
          ${tile("Stookwijzer", ok(st(E.stook))?({code_yellow:"Geel",code_orange:"Oranje",code_red:"Rood"}[st(E.stook)]||esc(st(E.stook))):"–", "luchtkwaliteit")}
        </div>
      </div>`;
 }},
 { id:"huis", accent:"var(--violet)", render(){
    const nextW=st(E.wasteNext)||"", m=/(\d{1,2}-\d{1,2}-\d{4}):?\s*(.*)/.exec(nextW);
    const wDate=m?parseNLDate(m[1]):null, wType=m?m[2]:"";
    const tom=st(E.wasteTomorrow);
    const vac=st(E.vacuum), vLast=st(E.vacuumLast);
    const lastClean= ok(vLast)?new Date(vLast):null;
    const daysAgo= lastClean?Math.floor((Date.now()-lastClean)/864e5):null;
    const vacNL={docked:"In het dock",cleaning:"Aan het zuigen",returning:"Terug naar dock",idle:"Wacht",paused:"Gepauzeerd",error:"Fout"}[vac]||vac;
    const bins=Object.entries(E.waste).map(([k,id])=>({k,d:parseNLDate(st(id))})).filter(b=>b.d).sort((a,b)=>a.d-b.d);
    const binCol={GFT:"#7fe0a8",PMD:"#ffc65c",Papier:"#7cc4ff"};
    return `<div class="kicker">Huishouden</div>
      <div class="h">Het <em>huis.</em></div>
      <div class="sub">${ok(tom)&&tom!=="Geen"?"Morgen wordt <b style='color:#fff'>"+esc(tom)+"</b> opgehaald — zet de container buiten.":wType?"Volgende ophaling: "+esc(wType)+" ("+dayWord(wDate)+").":""}</div>
      <div style="display:grid;grid-template-columns:1fr 1.2fr;gap:28px;position:absolute;left:0;right:0;bottom:0">
        <div class="tile"><div class="l">Afvalkalender · HVC</div>
          ${bins.map(b=>`<div style="display:flex;align-items:center;gap:18px;margin-top:18px">
            <div style="width:54px;height:54px;border-radius:14px;background:${binCol[b.k]||"#999"};display:grid;place-items:center"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#14202c" stroke-width="2.2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg></div>
            <div style="flex:1"><div style="font-size:28px;font-weight:700">${b.k}</div><div class="n" style="font-size:16px;color:var(--dim)">${b.d.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"})}</div></div>
            <div class="pill" style="font-size:20px">${dayWord(b.d)}</div></div>`).join("")||`<div class="n">–</div>`}
        </div>
        <div class="grid" style="grid-template-columns:repeat(2,1fr)">
          ${tile("Robotstofzuiger", esc(vacNL||"–"), daysAgo!==null?"laatst "+(daysAgo===0?"vandaag":daysAgo===1?"gisteren":daysAgo+" dagen geleden")+(ok(st(E.vacuumBatt))?" · "+num(E.vacuumBatt)+"%":""):"", vac==="error"?"bad":vac==="cleaning"?"ok":"")}
          ${tile("Water vandaag", ok(st(E.waterToday))?nl(num(E.waterToday),0)+"<small>L</small>":"–", "HomeWizard watermeter", "cool")}
          ${tile("Gas vandaag", ok(st(E.gasToday))?nl(num(E.gasToday),2)+"<small>m³</small>":"–", "slimme meter")}
          ${tile("Stroom vandaag", ok(st(E.powerToday))?nl(num(E.powerToday),1)+"<small>kWh</small>":"–", "van het net")}
          ${tile("Vakantiemodus", st(E.vacation)==="on"?"Aan":"Uit", "", st(E.vacation)==="on"?"warn":"")}
          ${tile("Slot voordeur", ok(st(E.lockBatt))?num(E.lockBatt)+"<small>%</small>":"–", "batterij Loqed", num(E.lockBatt)!==null&&num(E.lockBatt)<25?"bad":"ok")}
        </div>
      </div>`;
 }},
];
function fmtDur(min){ if(!isFinite(min)) return "–"; min=Math.max(0,Math.round(min)); const h=Math.floor(min/60), m=min%60; return h?h+" u "+m+" min":m+" min"; }

/* ===================== scene engine ===================== */
let idx=0, paused=false, timer=null, startedAt=0, els=[], lastWarnKey=null, lastWarnChk=0;
function buildScenes(){
  const box=$("#scenes"); box.innerHTML="";
  els=SCENES.map(s=>{const d=document.createElement("div"); d.className="scene"; d.style.setProperty("--accent",s.accent); box.appendChild(d); return d;});
  $("#dots").innerHTML=SCENES.map(()=>"<i></i>").join("");
}
const active = () => { const known=O.scenesKnown||[]; const l=SCENES.map((s,i)=>i).filter(i=>(!CONFIG.scenes||!CONFIG.scenes.length||CONFIG.scenes.includes(SCENES[i].id)||(known.length&&!known.includes(SCENES[i].id))) && (!SCENES[i].skip||!SCENES[i].skip())); return l.length?l:[0]; };
function show(i){
  const list=active(); if(!list.includes(i)) i=list.find(x=>x>i) ?? list[0];
  idx=i;
  els.forEach((e,k)=>{ if(k===i){ try{ e.innerHTML=SCENES[k].render(); syncAnim(e); }catch(err){ console.error(err); e.innerHTML=`<div class="h">${SCENES[k].id}</div><div class="sub">${esc(err.message)}</div>`; } e.classList.add("on"); } else e.classList.remove("on"); });
  [...$("#dots").children].forEach((d,k)=>{ d.classList.toggle("on",k===i); d.style.display=list.includes(k)?"":"none"; });
  startedAt=Date.now();
}
function step(dir=1){ const list=active(); const p=list.indexOf(idx); show(list[(p+dir+list.length)%list.length]); }
function refreshCurrent(){ const e=els[idx]; if(e) try{ e.innerHTML=SCENES[idx].render(); syncAnim(e); }catch(err){ console.error(err); } }
function loop(){
  const dur=CONFIG.sceneSeconds*1000, el=(Date.now()-startedAt);
  $("#progress").style.width = paused?"0":Math.min(100,el/dur*100)+"%";
  if(!paused && el>=dur) step(1);
  if(Date.now()-lastWarnChk>5000){ lastWarnChk=Date.now(); try{ const w=knmiWarnInfo();
    if(w&&w.level>=2){ if(w.key!==lastWarnKey){ lastWarnKey=w.key; const t=SCENES.findIndex(x=>x.id==="thuis"); if(t>=0&&active().includes(t)&&idx!==t) show(t); } } else lastWarnKey=null; }catch(e){} }
  raf(loop);
}
const onKey = (e=>{
  if(e.key==="ArrowRight"||e.key==="MediaTrackNext"){ step(1); }
  else if(e.key==="ArrowLeft"||e.key==="MediaTrackPrevious"){ step(-1); }
  else if(e.key==="Enter"||e.key===" "||e.key==="MediaPlayPause"){ paused=!paused; $("#paused").style.display=paused?"block":"none"; startedAt=Date.now(); }
});
const onClick = (e=>{ const r=root.host.getBoundingClientRect(); step(e.clientX>r.left+r.width/2?1:-1); });

/* ===================== clock, scale, burn-in shift ===================== */
function fit(){ const host=root.host; const w=host.clientWidth||1920; const fixed=getComputedStyle(host).position==="fixed"; let h; if(fixed){ host.style.removeProperty("height"); h=host.clientHeight||innerHeight; } else { const top=host.getBoundingClientRect().top; const avail=Math.max(200,innerHeight-Math.max(0,top)); h=Math.min(w*9/16,avail); host.style.height=h+"px"; } const s=Math.min(w/1920,h/1080); $("#stage").style.transform=`translate(-50%,-50%) scale(${s})`; }
function tickClock(){ const d=new Date(); $("#time").textContent=hhmm(d); $("#date").textContent=DAYS[d.getDay()]+" "+d.getDate()+" "+MONTHS[d.getMonth()]; }
every(tickClock,1000);
every(()=>{ const x=Math.round(Math.random()*8-4), y=Math.round(Math.random()*6-3); $("#ui").style.transform=`translate(${x}px,${y}px)`; },60000);

/* ===================== background: Hollandse polder, kleurt mee met de zon ===================== */
const sky=$("#sky"), cx=sky.getContext("2d");
function mix(a,b,t){ return a.map((v,i)=>Math.round(v+(b[i]-v)*t)); }
function rgb(a){ return `rgb(${a[0]},${a[1]},${a[2]})`; }
function seeded(n){ let s=n; return ()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; }
// ---- maan: echte stand (hoogte, richting) en fase, uitgerekend voor de plek van Home Assistant ----
function skyTime(){ try{ const q=new URLSearchParams(location.search).get("maan"); if(q){ const d=new Date(q); if(!isNaN(d)) return d; } }catch(e){} return new Date(); }
function moonNow(date, lat, lon){
  const R=Math.PI/180, d=date/864e5+2440587.5-2451545, ob=23.4393*R, sin=Math.sin, cos=Math.cos;
  const eq=(l,b)=>({ra:Math.atan2(sin(l)*cos(ob)-Math.tan(b)*sin(ob),cos(l)),dec:Math.asin(sin(b)*cos(ob)+cos(b)*sin(ob)*sin(l))});
  const Ms=(357.5291+.98560028*d)*R, Ls=Ms+(1.9148*sin(Ms)+.02*sin(2*Ms)+102.9372+180)*R, sun=eq(Ls,0);
  const L=(218.316+13.176396*d)*R, M=(134.963+13.064993*d)*R, F=(93.272+13.22935*d)*R, D=L-Ls;
  const l=L+(6.289*sin(M)+1.274*sin(2*D-M)+.658*sin(2*D)+.214*sin(2*M)-.186*sin(Ms)-.114*sin(2*F))*R, b=(5.128*sin(F)+.281*sin(M+F)+.278*sin(M-F)+.173*sin(2*D-F))*R, m=eq(l,b);
  const ph=lat*R, H=(280.16+360.9856235*d+lon)*R-m.ra, pos=(h,dec)=>({alt:Math.asin(sin(ph)*sin(dec)+cos(ph)*cos(dec)*cos(h)),az:Math.PI+Math.atan2(sin(h),cos(h)*sin(ph)-Math.tan(dec)*cos(ph))});
  const P=pos(H,m.dec), inc=Math.acos(Math.max(-1,Math.min(1,sin(sun.dec)*sin(m.dec)+cos(sun.dec)*cos(m.dec)*cos(sun.ra-m.ra))));
  const limb=Math.atan2(cos(sun.dec)*sin(sun.ra-m.ra),sin(sun.dec)*cos(m.dec)-cos(sun.dec)*sin(m.dec)*cos(sun.ra-m.ra)), par=Math.atan2(sin(H),Math.tan(ph)*cos(m.dec)-sin(m.dec)*cos(H));
  return {alt:P.alt/R-.95*cos(P.alt), az:((P.az/R)%360+360)%360, lit:(1-cos(inc))/2, limb:limb-par};   // limb: richting van de lichte kant, vanaf boven linksom
}
function drawMoon(x,y,rad,lit,limb,a){
  cx.save(); cx.globalAlpha=a; cx.translate(x,y);
  const gl=rad*(3+5*lit), rg=cx.createRadialGradient(0,0,rad*.9,0,0,gl); rg.addColorStop(0,`rgba(214,226,255,${.1+.34*lit})`); rg.addColorStop(.35,`rgba(190,208,250,${.04+.12*lit})`); rg.addColorStop(1,"rgba(180,200,250,0)");
  cx.fillStyle=rg; cx.beginPath(); cx.arc(0,0,gl,0,7); cx.fill();
  cx.fillStyle="#26324e"; cx.beginPath(); cx.arc(0,0,rad,0,7); cx.fill();                                  // donkere kant, net zichtbaar
  cx.save(); cx.rotate(-limb-Math.PI/2);                                                                     // lichte kant naar rechts, dan draaien
  cx.beginPath(); cx.arc(0,0,rad,-Math.PI/2,Math.PI/2); const k=1-2*lit; cx.ellipse(0,0,Math.abs(k)*rad,rad,0,Math.PI/2,-Math.PI/2,k>0); cx.closePath(); cx.clip();
  cx.rotate(limb+Math.PI/2);
  const f=cx.createRadialGradient(-rad*.25,-rad*.3,rad*.1,0,0,rad*1.05); f.addColorStop(0,"#fffdf4"); f.addColorStop(.75,"#ece9dc"); f.addColorStop(1,"#cfd0cf"); cx.fillStyle=f; cx.fillRect(-rad,-rad,rad*2,rad*2);
  cx.fillStyle="rgba(150,156,170,.34)"; [[-.35,-.3,.3,.24],[-.02,-.42,.2,.16],[.3,-.22,.24,.2],[.42,.06,.17,.2],[-.45,.1,.26,.34],[-.12,.3,.22,.15],[.62,-.3,.1,.13]].forEach(([u,v,p,q])=>{ cx.beginPath(); cx.ellipse(u*rad,v*rad,p*rad,q*rad,.3,0,7); cx.fill(); });
  cx.fillStyle="rgba(255,255,255,.5)"; [[.08,.68,.07],[-.3,.02,.045],[.2,.3,.035]].forEach(([u,v,p])=>{ cx.beginPath(); cx.arc(u*rad,v*rad,p*rad,0,7); cx.fill(); });
  cx.restore(); cx.restore();
}
// lantaarns langs de dijk, boerderijen met licht achter de ramen en een dorp in de verte
function drawLamps(hz,a,snow){
  const warm=(o)=>`rgba(255,196,112,${o*a})`, r=seeded(11);
  for(let i=0;i<64;i++){ const x=r()*1920, far=(x>200&&x<620)||(x>1180&&x<1500)||x>1700; if(!far&&r()>.35) continue; cx.fillStyle=warm(.35+r()*.5); cx.fillRect(x,hz-3-r()*9,2.2,2.2); }
  [[420,1],[1480,-1],[690,1]].forEach(([x,d],i)=>{ const k=i===2?.7:1, y=hz+9; cx.save(); cx.translate(x,y); cx.scale(d*k,k); cx.globalAlpha=1; cx.fillStyle="#0c131d"; cx.fillRect(-34,-24,68,24); cx.beginPath(); cx.moveTo(-40,-22); cx.lineTo(-24,-50); cx.lineTo(26,-50); cx.lineTo(40,-22); cx.fill(); cx.fillRect(12,-60,7,14);
    cx.shadowColor=warm(1); cx.shadowBlur=14; cx.fillStyle=warm(.95); [[-25,-17],[-11,-17],[17,-17]].forEach(([u,v])=>cx.fillRect(u,v,8,9)); cx.restore(); });
  const base=hz+44; cx.strokeStyle=`rgba(8,13,20,.55)`; cx.lineWidth=9; cx.beginPath(); cx.moveTo(0,base+2); cx.lineTo(1920,base+2); cx.stroke();
  [70,300,545,775,1160,1375,1600,1830].forEach(x=>{ const h=104, d=1, lx=x+d*25, ly=base-h+7;
    cx.globalCompositeOperation="lighter";
    for(let q=0;q<7;q++){ const w=16+q*8, cone=cx.createLinearGradient(0,ly,0,base+4); cone.addColorStop(0,warm(.055)); cone.addColorStop(.75,warm(.014)); cone.addColorStop(1,warm(0)); cx.fillStyle=cone; cx.beginPath(); cx.moveTo(lx-3-q,ly); cx.lineTo(lx+3+q,ly); cx.lineTo(lx+w,base+4); cx.lineTo(lx-w,base+4); cx.fill(); }
    cx.save(); cx.translate(lx,base+5); cx.scale(1,.17); const pool=cx.createRadialGradient(0,0,4,0,0,96); pool.addColorStop(0,warm(snow?.75:.5)); pool.addColorStop(1,warm(0)); cx.fillStyle=pool; cx.beginPath(); cx.arc(0,0,96,0,7); cx.fill(); cx.restore();
    const ref=cx.createLinearGradient(0,base+34,0,base+128); ref.addColorStop(0,warm(.34)); ref.addColorStop(1,warm(0)); cx.fillStyle=ref; for(let j=0;j<11;j++){ const w=17-j*1.1+(j%2)*6; cx.fillRect(lx-w/2+(j%3-1)*2.5,base+34+j*8,w,3); }
    cx.globalCompositeOperation="source-over";
    cx.strokeStyle="#0a1018"; cx.lineCap="round"; cx.lineWidth=4; cx.beginPath(); cx.moveTo(x,base+4); cx.lineTo(x,base-h+14); cx.quadraticCurveTo(x,base-h,x+d*13,base-h); cx.lineTo(lx,base-h+1); cx.stroke(); cx.lineWidth=7; cx.beginPath(); cx.moveTo(x,base+4); cx.lineTo(x,base-12); cx.stroke();
    cx.fillStyle="#0a1018"; cx.beginPath(); cx.moveTo(lx-10,ly-1); cx.lineTo(lx-5,ly-8); cx.lineTo(lx+5,ly-8); cx.lineTo(lx+10,ly-1); cx.fill();
    const halo=cx.createRadialGradient(lx,ly,1,lx,ly,40); halo.addColorStop(0,`rgba(255,222,160,${.8*a})`); halo.addColorStop(.25,warm(.3)); halo.addColorStop(1,warm(0)); cx.globalCompositeOperation="lighter"; cx.fillStyle=halo; cx.beginPath(); cx.arc(lx,ly,40,0,7); cx.fill(); cx.globalCompositeOperation="source-over";
    cx.fillStyle=`rgba(255,244,214,${a})`; cx.beginPath(); cx.ellipse(lx,ly+1,7,3.4,0,0,7); cx.fill(); });
  cx.globalAlpha=1; cx.lineCap="butt";
}
const ease = t => { t=Math.max(0,Math.min(1,t)); return t*t*(3-2*t); };
const hzMoon = alt => 745-Math.pow(Math.max(0,Math.min(1,(alt+1)/62)),.8)*640;
function drawSky(){
  const elev = num(E.sunElev) ?? at(E.sun,"elevation") ?? (()=>{const h=new Date().getHours()+new Date().getMinutes()/60; return 40*Math.sin((h-6)/12*Math.PI);})();
  // paletten: nacht, schemer, dag
  const night=[[12,22,44],[34,50,86],[16,24,32]], dusk=[[40,52,98],[230,140,96],[40,34,40]], day=[[70,130,200],[176,210,236],[60,80,60]];
  let top,hor,land;
  if(elev<-8){ [top,hor,land]=night; }
  else if(elev<4){ const t=(elev+8)/12; top=mix(night[0],dusk[0],t); hor=mix(night[1],dusk[1],t); land=mix(night[2],dusk[2],t); }
  else if(elev<16){ const t=(elev-4)/12; top=mix(dusk[0],day[0],t); hor=mix(dusk[1],day[1],t); land=mix(dusk[2],day[2],t); }
  else { [top,hor,land]=day; }
  const FX=fxState=fxMode();
  const grim = FX.storm?.55 : FX.rain>1?.45 : (FX.rain||FX.fog)?.35 : FX.snow>1?.3 : 0;   // somber weer: grijzere lucht
  if(grim){ const grey=[108,116,128]; top=mix(top,mix(grey,top,.5),grim); hor=mix(hor,grey,grim); }
  if(FX.snow>1) land=mix(land,[220,228,240],.78);                                               // sneeuwdek
  const g=cx.createLinearGradient(0,0,0,760); g.addColorStop(0,rgb(top)); g.addColorStop(1,rgb(hor));
  cx.fillStyle=g; cx.fillRect(0,0,1920,1080);
  // sterren 's nachts (niet bij regen/mist)
  if(elev<-4 && !grim){ const r=seeded(7); cx.fillStyle="#fff"; for(let i=0;i<220;i++){ cx.globalAlpha=r()*.7*Math.min(1,(-4-elev)/6); cx.beginPath(); cx.arc(r()*1920,r()*620,r()*1.6+.2,0,7); cx.fill(); } cx.globalAlpha=1; }
  // zon of maan
  const az = num(E.sunAzimuth) ?? 180;
  const sx = 960 + (az-180)/90*800, sy = 720 - elev*14;
  if(elev>-6 && grim<.4){ const rg=cx.createRadialGradient(sx,sy,0,sx,sy,260); rg.addColorStop(0,"rgba(255,230,170,.9)"); rg.addColorStop(.15,"rgba(255,210,140,.45)"); rg.addColorStop(1,"rgba(255,200,120,0)"); cx.fillStyle=rg; cx.fillRect(0,0,1920,1080); }
  // maan: alleen als hij echt boven de horizon staat, met de echte fase
  const cov=num(E.cloudCover) ?? 40, cfg=(typeof hass!=="undefined"&&hass&&hass.config)||{};
  const mo=moonNow(skyTime(),cfg.latitude??52.1,cfg.longitude??5.3), box=sky.getBoundingClientRect(), vis=box.height?Math.min(1920,1080*box.width/box.height):1920;
  const moonA=mo.alt>-1&&elev<2?Math.min(1,(2-elev)/8)*(grim?0:cov>90?.55:cov>70?.8:1):0, mR=vis<900?30:42;
  // oost = links, west = rechts; het midden blijft vrij voor het huis
  const mt=Math.max(-1,Math.min(1,(mo.az-180)/110)), mX=vis<1900?960+mt*(vis/2-mR*2.2):mt<0?560+mt*430:1215+mt*580, mY=Math.max(hzMoon(mo.alt),90+225*Math.max(ease((1300-mX)/170),ease((mX-1450)/130)));   // niet achter de titel of de klok
  if(moonA>0){ if(elev<-4&&mo.lit>.3){ const v=cx.createRadialGradient(mX,mY,0,mX,mY,900); v.addColorStop(0,`rgba(150,178,240,${.20*mo.lit*moonA})`); v.addColorStop(1,"rgba(150,178,240,0)"); cx.fillStyle=v; cx.fillRect(0,0,1920,1080); } if(typeof TABS==="undefined") drawMoon(mX,mY,mR,mo.lit,mo.limb,moonA); }
  // polder: verre bomenrij, molen, sloten
  const hz=760, r=seeded(42);
  cx.fillStyle=rgb(mix(land,hor,.45));
  cx.beginPath(); cx.moveTo(0,hz);
  for(let x=0;x<=1920;x+=14){ const tree = (x>200&&x<620)||(x>1180&&x<1500)||(x>1700); cx.lineTo(x, hz - (tree? 18+r()*26 : 3+r()*4)); }
  cx.lineTo(1920,hz+10); cx.lineTo(0,hz+10); cx.fill();
  // molen (generiek silhouet)
  const mx=1010, my=hz-4; cx.fillStyle=rgb(mix(land,[0,0,0],.35));
  cx.beginPath(); cx.moveTo(mx-26,my); cx.lineTo(mx-14,my-120); cx.lineTo(mx+14,my-120); cx.lineTo(mx+26,my); cx.fill();
  cx.beginPath(); cx.moveTo(mx-18,my-120); cx.lineTo(mx,my-142); cx.lineTo(mx+18,my-120); cx.fill();
  // kerst: kerstboom naast de molen (lichtjes twinkelen in de fx-laag)
  if(FX.xmas){ const tx=1230, ty=hz+2; cx.fillStyle=rgb(mix(land,[0,0,0],.45));
    for(let k=0;k<4;k++){ const w=70-k*14, y0=ty-k*34; cx.beginPath(); cx.moveTo(tx-w,y0); cx.lineTo(tx,y0-62); cx.lineTo(tx+w,y0); cx.fill(); }
    cx.fillRect(tx-7,ty-2,14,10); }
  // koningsdag: vlaggetjeslijn
  if(FX.kd){ const cols=["#e8202a","#ffffff","#1e4ba8","#ff7b00"]; cx.strokeStyle="rgba(255,255,255,.6)"; cx.lineWidth=2; cx.beginPath();
    for(let x=0;x<=1920;x+=8){ const yy=70+Math.sin(x/1920*Math.PI*3)**2*40; x?cx.lineTo(x,yy):cx.moveTo(x,yy); } cx.stroke();
    for(let i=0,x=20;x<1920;x+=46,i++){ const yy=70+Math.sin(x/1920*Math.PI*3)**2*40; cx.fillStyle=cols[i%4]; cx.beginPath(); cx.moveTo(x-14,yy); cx.lineTo(x+14,yy); cx.lineTo(x,yy+34); cx.fill(); } }
  // wieken: los SVG-element dat met CSS draait, snelheid volgens de wind
  const rot=$("#rotor"); if(rot){ rot.setAttribute("fill",cx.fillStyle); rot.setAttribute("stroke",cx.fillStyle);
    // kerstmolen: lichtjes langs de wieken
    const wantXl=FX.xmas?1:0; if((rot.dataset.xl||"0")!==String(wantXl)){ rot.dataset.xl=wantXl; rot.querySelectorAll(".xl").forEach(n=>n.remove());
      if(wantXl){ const ns="http://www.w3.org/2000/svg"; for(let k=0;k<4;k++) for(let j=1;j<=7;j++){ const c=document.createElementNS(ns,"circle");
        const a=k*Math.PI/2, rr=j*15; c.setAttribute("cx",String(Math.sin(a)*rr+Math.cos(a)*16)); c.setAttribute("cy",String(-Math.cos(a)*rr+Math.sin(a)*16)); c.setAttribute("r","3.2");
        c.setAttribute("class","xl"); c.style.fill=["#ffd35c","#ff6b5e","#7fe0a8","#7cc4ff"][(k+j)%4]; c.style.stroke="none"; c.style.animationDelay=(-(j*0.37+k*0.21))+"s"; c.style.filter="drop-shadow(0 0 4px currentColor)"; rot.appendChild(c);} } }
    const wms=num(E.wind); const per = wms===null ? 14 : Math.max(3, Math.min(40, 36/Math.max(wms,0.9)));
    const cur=parseFloat(rot.style.animationDuration)||0; if(Math.abs(cur-per)/per>0.15) rot.style.animationDuration=per.toFixed(1)+"s"; }
  // land met sloten
  const lg=cx.createLinearGradient(0,hz,0,1080); lg.addColorStop(0,rgb(land)); lg.addColorStop(1,rgb(mix(land,[0,0,0],.5)));
  cx.fillStyle=lg; cx.fillRect(0,hz+8,1920,1080-hz);
  cx.strokeStyle=`rgba(${hor.join(",")},.35)`; cx.lineWidth=2;
  for(let i=1;i<9;i++){ const yy=hz+8+i*i*4.2; cx.globalAlpha=.6-i*.05; cx.beginPath(); cx.moveTo(0,yy); cx.lineTo(1920,yy); cx.stroke(); }
  for(let i=-12;i<=12;i++){ cx.globalAlpha=.25; cx.beginPath(); cx.moveTo(960+i*30,hz+8); cx.lineTo(960+i*330,1080); cx.stroke(); }
  cx.globalAlpha=1;
  // maanlicht op het water
  if(moonA>0&&mo.lit>.25&&elev<-4){ cx.globalCompositeOperation="lighter"; for(let j=0;j<16;j++){ const w=(26+j*7)*(.7+((j*37)%10)/18); cx.fillStyle=`rgba(205,220,255,${.22*mo.lit*moonA*(1-j/17)})`; cx.fillRect(mX-w/2+((j*53)%17-8),hz+22+j*15,w,3.4); } cx.globalCompositeOperation="source-over"; }
  if(elev<-2) drawLamps(hz,Math.min(1,(-2-elev)/4),FX.snow>1);
  // wolken dichtheid volgens bewolking
  const cover = num(E.cloudCover) ?? 40;
  const cl=$("#clouds"); const want=Math.round(2+cover/12);
  if(cl.children.length!==want){ cl.innerHTML=""; const rr=seeded(3);
    for(let i=0;i<want;i++){ const c=document.createElement("div"); c.className="cloud"; const w=260+rr()*420;
      Object.assign(c.style,{width:w+"px",height:w*.28+"px",top:(40+rr()*420)+"px",animationDuration:(220+rr()*240)+"s",animationDelay:(-rr()*400)+"s"}); cl.appendChild(c);} }
  const cloudA = (elev<-6 ? .10 : elev<4 ? .28 : .5) + grim*.25; const cc = grim ? "150,158,170" : "255,255,255";
  [...cl.children].forEach(c=>{ c.style.background=`rgba(${cc},${Math.min(.75,cloudA)})`; c.style.animationPlayState="running"; });
  if(!fxStarted){ fxStarted=true; raf(fxLoop); }
}

/* ===================== weer- en feestdag-effecten (eigen canvas, halve resolutie) ===================== */
let fxState={rain:0,snow:0,fog:0,storm:false,xmas:false,nye:false,kd:false}, fxStarted=false, fxParts=[], fxRockets=[], fxSparks=[], fxFlash=0, fxNextFlash=0, fxNextRocket=0, fxLast=0, fxClear=false;
function fxMode(){
  const s={rain:0,snow:0,fog:0,storm:false,xmas:false,nye:false,kd:false};
  const w=ok(st(E.weather))?E.weather:E.weatherAlt, c=String(st(w)||"");
  if(/pouring|hail/.test(c)) s.rain=2; else if(/rainy/.test(c)) s.rain=1;
  if(c==="snowy") s.snow=2; if(c==="snowy-rainy"){ s.snow=1; s.rain=1; }
  if(c==="fog") s.fog=1;
  if(/lightning/.test(c)){ s.storm=true; s.rain=Math.max(s.rain,c==="lightning-rainy"?2:0); }
  const now=new Date(), m=now.getMonth()+1, d=now.getDate(), h=now.getHours();
  if(m===12&&d>=20&&d<=26) s.xmas=true;
  if((m===12&&d===31&&h>=17)||(m===1&&d===1&&h<3)) s.nye=true;
  if(m===4&&d===27) s.kd=true;
  // testen/voorvertonen: ?fx=rain,pouring,snow,fog,storm,kerst,oudnieuw,koningsdag
  let q=""; try{ q=new URLSearchParams(location.search).get("fx")||""; }catch(e){}
  q.split(",").forEach(k=>{ if(k==="rain")s.rain=1; if(k==="pouring")s.rain=2; if(k==="snow")s.snow=2; if(k==="fog")s.fog=1; if(k==="storm"){s.storm=true;s.rain=2;} if(k==="kerst")s.xmas=true; if(k==="oudnieuw")s.nye=true; if(k==="koningsdag")s.kd=true; });
  if(s.xmas && !s.rain && !s.snow) s.snow=0.5;   // een beetje kerstsneeuw
  return s;
}
function fxLoop(t){
  raf(fxLoop);
  if(t-fxLast<33) return; const dt=Math.min(.1,(t-fxLast)/1000); fxLast=t;   // ±30 fps
  const c=$("#fx"); if(!c) return; const g=c.getContext("2d"), W=960, H=540, S=fxState;
  const active = S.rain||S.snow||S.fog||S.storm||S.xmas||S.nye;
  if(!active){ if(!fxClear){ g.clearRect(0,0,W,H); fxClear=true; } return; } fxClear=false;
  g.clearRect(0,0,W,H);
  const wind = Math.min(6, num(E.wind)||2);
  // mist: zachte banken die langzaam schuiven
  if(S.fog){ for(let i=0;i<6;i++){ const y=200+i*48, x=((t/90)*(i%2?1:-1)+i*300)%(W*2)-W/2;
      const gr=g.createLinearGradient(0,y-40,0,y+40); gr.addColorStop(0,"rgba(220,225,232,0)"); gr.addColorStop(.5,"rgba(220,225,232,.22)"); gr.addColorStop(1,"rgba(220,225,232,0)");
      g.fillStyle=gr; g.fillRect(x-W,y-40,W*3,80); } }
  // regen en sneeuw
  const wantRain=Math.round((S.rain||0)*110), wantSnow=Math.round((S.snow||0)*70);
  let nr=0, ns=0; for(const p of fxParts){ if(p.k==="r") nr++; else ns++; }
  while(nr<wantRain){ fxParts.push({k:"r",x:Math.random()*W*1.2-W*.1,y:Math.random()*H,v:420+Math.random()*220}); nr++; }
  while(ns<wantSnow){ fxParts.push({k:"s",x:Math.random()*W,y:Math.random()*H,v:18+Math.random()*28,r:.8+Math.random()*1.8,ph:Math.random()*6}); ns++; }
  if(nr>wantRain||ns>wantSnow) fxParts=fxParts.filter(p=>p.k==="r"?(nr-->wantRain?false:true):(ns-->wantSnow?false:true));
  g.lineWidth=1.1; g.strokeStyle="rgba(190,208,232,.42)"; g.beginPath();
  for(const p of fxParts){ if(p.k!=="r") continue; p.y+=p.v*dt; p.x+=wind*12*dt; if(p.y>H){ p.y=-12; p.x=Math.random()*W*1.2-W*.1; } g.moveTo(p.x,p.y); g.lineTo(p.x-wind*.9,p.y-11); }
  g.stroke();
  g.fillStyle="rgba(255,255,255,.85)";
  for(const p of fxParts){ if(p.k!=="s") continue; p.y+=p.v*dt; p.ph+=dt; p.x+=Math.sin(p.ph)*10*dt+wind*4*dt; if(p.y>H){ p.y=-4; p.x=Math.random()*W; } if(p.x>W) p.x-=W; g.beginPath(); g.arc(p.x,p.y,p.r,0,7); g.fill(); }
  // onweer: af en toe een flits
  if(S.storm){ if(t>fxNextFlash){ fxFlash=1; fxNextFlash=t+5000+Math.random()*9000; } if(fxFlash>0){ g.fillStyle=`rgba(235,240,255,${fxFlash*.55})`; g.fillRect(0,0,W,H); fxFlash-=dt*(fxFlash>.6?2.5:5); } }
  // kerst: lichtjes in de boom en een ster
  if(S.xmas){ const tx=615, ty=381, cols=["#ffd35c","#ff6b5e","#7fe0a8","#7cc4ff"];
    for(let i=0;i<26;i++){ const lvl=i%4, row=Math.floor(i/4); const y=ty-8-row*11-(lvl*2); const half=Math.max(4,33-(ty-y)*.3); const x=tx+((i*37)%(half*2))-half;
      const a=.45+.55*Math.abs(Math.sin(t/600+i*1.7)); g.globalAlpha=a; g.fillStyle=cols[i%4]; g.shadowColor=cols[i%4]; g.shadowBlur=6; g.beginPath(); g.arc(x,y,1.7,0,7); g.fill(); }
    g.globalAlpha=.8+.2*Math.sin(t/400); g.fillStyle="#ffe58a"; g.shadowColor="#ffe58a"; g.shadowBlur=12; g.beginPath();
    for(let k=0;k<10;k++){ const r=k%2?2.6:6.2, a=k*Math.PI/5-Math.PI/2; g.lineTo(tx+Math.cos(a)*r, ty-124+Math.sin(a)*r); } g.fill(); g.shadowBlur=0; g.globalAlpha=1; }
  // oud & nieuw: vuurwerk (rond middernacht veel meer)
  if(S.nye){ const now=new Date(), mm=now.getHours()*60+now.getMinutes(), mins=Math.min(mm,1440-mm);
    const rate = mins<20 ? 260 : mins<90 ? 700 : 1600;
    if(t>fxNextRocket){ fxRockets.push({x:80+Math.random()*800,y:H*.7,vx:(Math.random()-.5)*50,vy:-(330+Math.random()*110),fuse:.8+Math.random()*.5,col:`hsl(${Math.floor(Math.random()*360)},95%,65%)`}); fxNextRocket=t+rate*(.5+Math.random()); }
    for(const r of fxRockets){ r.x+=r.vx*dt; r.y+=r.vy*dt; r.vy+=60*dt; r.fuse-=dt; g.fillStyle="rgba(255,230,180,.9)"; g.fillRect(r.x,r.y,1.6,4);
      if(r.fuse<=0){ const n=70+Math.floor(Math.random()*40); for(let i=0;i<n;i++){ const a=i/n*Math.PI*2+Math.random()*.1, sp=70+Math.random()*90; fxSparks.push({x:r.x,y:r.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1.1+Math.random()*.6,col:r.col}); } } }
    fxRockets=fxRockets.filter(r=>r.fuse>0);
    g.globalCompositeOperation="lighter";
    g.lineWidth=2.2; g.lineCap="round";
    for(const p of fxSparks){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=45*dt; p.vx*=.985; p.vy*=.985; p.life-=dt; g.globalAlpha=Math.max(0,Math.min(1,p.life));
      g.strokeStyle=p.col; g.shadowColor=p.col; g.shadowBlur=8; g.beginPath(); g.moveTo(p.x-p.vx*.06,p.y-p.vy*.06); g.lineTo(p.x,p.y); g.stroke(); }
    g.shadowBlur=0;
    g.globalAlpha=1; g.globalCompositeOperation="source-over"; fxSparks=fxSparks.filter(p=>p.life>0); }
}
every(drawSky,60000);

/* ===================== ticker ===================== */
let tickX=0, tickW=0;
function buildTicker(){
  const items=[];
  { const n=new Date(), m=n.getMonth()+1, d=n.getDate();
    if(m===12&&d>=24&&d<=26) items.push(["KERST","Fijne kerstdagen!"]);
    else if(m===12&&d>=20&&d<24) items.push(["KERST","Nog "+(24-d)+(24-d===1?" nacht":" nachten")+" tot kerstavond"]);
    if(m===12&&d===31){ const ny=new Date(n.getFullYear()+1,0,1), mins=Math.max(0,Math.round((ny-n)/6e4)); items.push(["OUD & NIEUW", mins<60?"Nog "+mins+" minuten tot "+ny.getFullYear()+"!":"Nog "+Math.floor(mins/60)+" uur en "+(mins%60)+" min tot "+ny.getFullYear()]); }
    if(m===1&&d===1) items.push(["NIEUWJAAR","Gelukkig nieuwjaar!"]);
    if(m===4&&d===27) items.push(["KONINGSDAG","Fijne Koningsdag!"]); }
  const p=num(E.priceNow); if(p!==null) items.push(["STROOM", eur(p,3)+"/kWh nu" + (prices?(()=>{const f=prices.filter(d=>d.t+36e5>Date.now()); const lo=f.reduce((a,b)=>b.p<a.p?b:a,f[0]); return lo?" · goedkoopst om "+pad(new Date(lo.t).getHours())+":00 ("+eur(lo.p,3)+")":"";})():"")]);
  const soc=num(E.soc); if(soc!==null) items.push(["BATTERIJ", soc+"% · vandaag "+eur(battVal("day"))+" opgeleverd"]);
  (news||[]).slice(0,5).forEach(n=>items.push(["NOS", n.title, n.link]));
  if(ok(st(E.knmiText))) items.push(["KNMI", (ok(st(E.knmiCode))?"code "+st(E.knmiCode)+" — ":"")+st(E.knmiText)]);
  const tom=st(E.wasteTomorrow); if(ok(tom)&&tom!=="Geen") items.push(["AFVAL","morgen "+tom+" — container buiten zetten"]); else if(ok(st(E.wasteNext))) items.push(["AFVAL",st(E.wasteNext)]);
  const tin=num(E.tempIn); if(tin!==null) items.push(["BINNEN", nl(tin,1)+"° · buiten "+nl(num(E.tempOut),1)+"°"]);
  const adv=st(E.heatAdvice); if(ok(adv)) items.push(["WARMTE","advies: "+(adv==="Air Conditioning"?"airco":adv)]);
  const co2=num(E.co2); if(co2!==null) items.push(["NET", Math.round(co2)+" g CO₂/kWh · "+Math.round(num(E.fossil)||0)+"% fossiel"]);
  const fc=sum(E.fcTomorrow); if(fc!==null) items.push(["ZON MORGEN", nl(fc,1)+" kWh verwacht"]);
  if(ok(st(E.stook))&&st(E.stook)!=="code_green") items.push(["STOOKWIJZER", {code_yellow:"geel",code_orange:"oranje — liever niet stoken",code_red:"rood — niet stoken"}[st(E.stook)]||st(E.stook)]);
  if(st(E.lock)==="unlocked") items.push(["VOORDEUR","niet op slot"]);
  const html=items.map(([k,v,l])=>`<span${l?` data-act="article" data-link="${esc(l)}"`:""}><b>${esc(k)}</b>${esc(v)}</span><span class="sep">◆</span>`).join("");
  const t=$("#tick"); t.innerHTML=html+html; tickW=t.scrollWidth/2;
}
let lastT=performance.now();
function tickAnim(now){ const dt=(now-lastT)/1000; lastT=now; if(tickW){ tickX-=dt*90; if(-tickX>=tickW) tickX+=tickW; $("#tick").style.transform=`translate3d(${tickX}px,0,0)`; } raf(tickAnim); }


/* ===================== demo-data (voorbeeld als er geen token is) ===================== */
function loadDemo(){
  demo=true;
  const now=new Date(), iso=d=>d.toISOString();
  const set=(id,s,a={})=>S[id]={s:String(s),a};
  set(E.lock,"locked"); set(E.lockBatt,66); set(E.alarm,"armed_home"); set(E.doorsOpen,0); set(E.lightsOn,14);
  E.persons=["person.demo_a","person.demo_b","person.demo_c"]; S["person.demo_c"]={s:"Werk",a:{friendly_name:"Kim"},lc:new Date(Date.now()-3*36e5).toISOString()}; set("person.demo_a","home",{friendly_name:"Sam"}); set("person.demo_b","home",{friendly_name:"Robin"});
  set(E.tempIn,21.5); set(E.tempOut,8.3); set(E.target,22); set(E.pellet,"heat",{current_temperature:21.5}); set(E.pelletStatus,"WORK"); set(E.pelletPower,3);
  set(E.airco,"off"); E.radiators.forEach((r,i)=>set(r,i<2?"heat":"off"));
  set(E.heatAdvice,"Air Conditioning"); set(E.heatPellet,0.1003); set(E.heatAirco,0.0681); set(E.cop,4.59);
  set(E.weather,"partlycloudy",{temperature:8.3}); set(E.knmiText,"Vanavond enkele buien, later droog en opklaringen. Morgen wisselend bewolkt, 7 tot 9 graden."); set(E.knmiCode,"groen"); set(E.knmiWarn,"off");
  set(E.humidity,87); set(E.wind,3.2); set(E.windDir,123); set(E.feels,6.9); set(E.pressure,987); set(E.rainChance,100); set(E.rainToday,50); set(E.rain2h,0.4);
  set(E.soc,66); set(E.battIn,0); set(E.battOut,420); set(E.battMode,"smart_mode"); set(E.battStatus,"discharging"); set(E.battEmpty,"3 u 40 min");
  set(E.battValDay,0.86); set(E.battValMonth,78.87); set(E.battValTotal,103.23);
  set(E.load,1689); set(E.gridImport,1269); set(E.gridExport,0); set(E.solarNow,0);
  set(E.priceNow,0.3129); set(E.priceBase,0.1489); set(E.priceFeed,0.2703); set(E.gasPrice,1.6879); set(E.co2,313); set(E.fossil,45.9);
  set(E.powerToday,16.5); set(E.gasToday,1.32); set(E.waterToday,420); set(E.feedToday,0.05); set(E.selfUse,82);
  set(E.fcToday[0],0.475); set(E.fcToday[1],0.629); set(E.fcTomorrow[0],0.476); set(E.fcTomorrow[1],0.66);
  const t0=new Date(now); t0.setHours(8,46,0,0); const t1=new Date(now); t1.setHours(16,25,0,0);
  set(E.sunRise,iso(new Date(t0.getTime()+(now>t0?864e5:0)))); set(E.sunSet,iso(new Date(t1.getTime()+(now>t1?864e5:0))));
  const h=now.getHours()+now.getMinutes()/60, el=h>8.7&&h<16.4? 14*Math.sin((h-8.7)/7.7*Math.PI) : -10-Math.min(Math.abs(h-8.7),Math.abs(h-16.4))*5;
  set(E.sunElev,new URLSearchParams(location.search).get("elev")??el.toFixed(1)); set(E.sunAzimuth,130+(h-8)*12); set(E.cloudCover,45);
  const dd=n=>{const d=new Date(now.getTime()+n*864e5); return d.getDate()+"-"+(d.getMonth()+1)+"-"+d.getFullYear();};
  set(E.wasteNext,dd(2)+": PMD"); set(E.wasteTomorrow,"Geen"); set(E.waste.GFT,dd(9)); set(E.waste.PMD,dd(2)); set(E.waste.Papier,dd(11));
  set(E.vacuum,"docked"); set(E.vacuumLast,iso(new Date(now-10*864e5))); set(E.vacuumBatt,88); set(E.stook,"code_yellow");
  const conds=["partlycloudy","rainy","cloudy","sunny","partlycloudy","rainy","cloudy"];
  news=[1,2,3,4,5,6].map(i=>({title:"Voorbeeldkop "+i+" — hier komen de laatste NOS-koppen te staan",t:Date.now()-i*17*6e4}));
  forecast=conds.map((c,i)=>({datetime:iso(new Date(now.getTime()+i*864e5)),condition:c,temperature:[9,8,7,6,8,10,9][i],templow:[4,5,3,1,2,6,5][i],precipitation_probability:[30,80,40,5,20,70,40][i],precipitation:[0.4,3.2,0.6,0,0.2,4.1,0.8][i]}));
  const base=new Date(now); base.setHours(0,0,0,0);
  const curve=[.10,.095,.09,.088,.09,.10,.13,.17,.19,.16,.13,.11,.10,.105,.12,.15,.19,.22,.21,.18,.15,.13,.12,.11];
  prices=[]; for(let d=0;d<2;d++) curve.forEach((v,i)=>prices.push({t:base.getTime()+(d*24+i)*36e5,p:v*(d?1.05:1)+0.164}));
  hourly=Array.from({length:24},(_,i)=>{ if(i>now.getHours()) return {load:0,solar:0,exp:0,fromGrid:0,fromBatt:0,fromSun:0};
    const solar=i>=9&&i<=15?Math.sin((i-8.5)/7*Math.PI)*0.25:0, load=[.35,.3,.28,.27,.28,.3,.45,.7,.6,.45,.4,.42,.5,.45,.4,.5,.8,1.1,1.0,.9,.7,.6,.5,.4][i];
    const fromSun=Math.min(load,solar), fromBatt=i>=17&&i<=21?Math.min(load-fromSun,.35):0, exp=Math.max(0,solar-load);
    return {load,solar,exp,fromSun,fromBatt,fromGrid:load-fromSun-fromBatt}; });
}


/* ===================== data uit Home Assistant ===================== */
const call = (domain, service, data, target) => hass.callWS({type:"call_service",domain,service,service_data:data,target,return_response:true}).then(r=>r&&r.response!==undefined?r.response:r);
async function refreshData(){
  if(demo||!hass) return;
  try{ const r=await hass.callWS({type:"thuis_tv/news"}); news=(r&&r.items)||[]; }catch(e){ news=[]; }
  for(const w of [E.weather,E.weatherAlt].filter(Boolean)){
    try{ const r=await call("weather","get_forecasts",{type:"daily"},{entity_id:w}); const f=r&&r[w]; if(f&&f.forecast&&f.forecast.length){ forecast=f.forecast; break; } }catch(e){ console.warn("thuis-tv forecast",w,e); }
  }
  if(CONFIG.nordpoolEntry){ try{
    const surcharge = (num(E.priceNow)!==null && num(E.priceBase)!==null) ? num(E.priceNow)-num(E.priceBase) : CONFIG.fallbackSurcharge;
    const out=[];
    for(const add of [0,1]){
      const d=new Date(Date.now()+add*864e5), ds=d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
      try{ const r=await call("nordpool","get_prices_for_date",{config_entry:CONFIG.nordpoolEntry,date:ds,areas:CONFIG.nordpoolArea,currency:"EUR"});
        const arr=(r&&r[CONFIG.nordpoolArea])||[]; const byHour={};
        arr.forEach(x=>{ const t=new Date(x.start); t.setMinutes(0,0,0); (byHour[t.getTime()] = byHour[t.getTime()]||[]).push(x.price); });
        Object.entries(byHour).forEach(([t,v])=>out.push({t:+t,p:v.reduce((a,b)=>a+b,0)/v.length/1000+surcharge}));
      }catch(e){ if(add===0) throw e; }
    }
    out.sort((a,b)=>a.t-b.t); if(out.length) prices=out;
  }catch(e){ console.warn("thuis-tv prijzen",e); } }
  try{ if(E.battValTotal){ const r=await hass.callWS(battReq()); setBattBase(r[E.battValTotal]); } }catch(e){ battBase=null; }
  try{
    const ids=Object.values(CONFIG.stats).flat();
    if(ids.length){
      const start=new Date(); start.setHours(0,0,0,0);
      const r=await hass.callWS({type:"recorder/statistics_during_period",start_time:start.toISOString(),end_time:new Date().toISOString(),statistic_ids:ids,period:"hour",types:["change"],units:{energy:"kWh"}});
      const per=(group,h)=>CONFIG.stats[group].reduce((a,id)=>{ const row=(r[id]||[]).find(x=>new Date(x.start).getHours()===h); return a+(row&&row.change>0?row.change:0); },0);
      hourly=Array.from({length:24},(_,h)=>{ const imp=per("imp",h),exp=per("exp",h),solar=per("solar",h),bIn=per("bIn",h),bOut=per("bOut",h);
        const load=Math.max(0,imp-exp+solar+bOut-bIn); const fromGrid=Math.min(load,imp), fromBatt=Math.min(load-fromGrid,bOut);
        return {load,solar,exp,fromGrid,fromBatt,fromSun:Math.max(0,load-fromGrid-fromBatt)}; });
      if(!hourly.some(h=>h.load>0)) hourly=null;
    }
  }catch(e){ console.warn("thuis-tv statistiek",e); }
  buildTicker();
}

/* ===================== Bediening: tabbladen met bediening ===================== */
// Draait binnen thuisBedieningEngine(); helpers (st, at, num, esc, tile, wIcon, ...) en
// achtergrond/klok/lichtkrant komen uit de gedeelde TV-code.

const ICONS = {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
  light:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
  climate:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0z"/></svg>',
  energy:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  unlock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>',
  up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 15l6-6 6 6"/></svg>',
  down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>',
  stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
  note:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  speaker:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  dock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h16M12 4v10M8 10l4 4 4-4"/></svg>',
  power:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 3v9"/><path d="M6.3 7.3a8 8 0 1 0 11.4 0"/></svg>',
};
const TABS = [
  {id:"overzicht", name:"Overzicht", icon:"home"},
  {id:"licht", name:"Licht", icon:"light"},
  {id:"klimaat", name:"Klimaat", icon:"climate"},
  {id:"energie", name:"Energie", icon:"energy"},
  {id:"media", name:"Media", icon:"note"},
  {id:"beveiliging", name:"Beveiliging", icon:"shield"},
];
let tab = "overzicht";
let mobile = false;               // telefoon staand: één kolom, tabs onderin
const G = (desk, mob) => mobile ? mob : desk;
try { tab = localStorage.getItem("thuisBedieningTab") || "overzicht"; } catch(e) {}
if (!TABS.some(t=>t.id===tab)) tab = "overzicht";

const SCENE_LIST = String(O.lightScenes||"").split(/\n/).map(l=>/^\s*((?:scene|script)\.\w+)\s*(?::\s*(.+))?$/.exec(l)).filter(Boolean).map(m=>({id:m[1], name:(m[2]||"").trim()}));
const ALIAS = Object.fromEntries(SCENE_LIST.filter(s=>s.name).map(s=>[s.id,s.name]));
const fname = id => { if(ALIAS[id]) return ALIAS[id]; const f=at(id,"friendly_name"); return f ? String(f) : (id||"").split(".")[1].replace(/_/g," "); };
const short = (name, area) => { if(!area) return name; const r=new RegExp("^"+area.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\s*","i"); const s=name.replace(r,""); return s.length>1?s.charAt(0).toUpperCase()+s.slice(1):name; };
const lightName = (id, area) => { let n=fname(id).trim(); if(!id.startsWith("light.")&&area){ const words=area.toLowerCase().split(/\s+/); let parts=n.split(/\s+/); while(parts.length>1&&words.includes(parts[0].toLowerCase())) parts.shift(); while(parts.length>1&&words.includes(parts[parts.length-1].toLowerCase())) parts.pop(); n=parts.join(" ").replace(/^./,c=>c.toUpperCase()); } if(/lightener/i.test(n)) return "Algemeen"; if(/(^|\s)(all|alles)$/i.test(n)) return "Alle lampen"; return short(n.replace(/\s+licht$/i,""), area); };
const isOn = id => ["on","open","heat","cool","heat_cool","auto","dry","fan_only","playing","unlocked","cleaning"].includes(st(id));
const allStates = () => demo ? Object.keys(S) : Object.keys((hass&&hass.states)||{});

/* ---------- registers: ruimtes, entities ---------- */
function areaOf(id){
  if(demo) return (S[id]&&S[id].area)||"";
  const e=hass.entities&&hass.entities[id]; if(!e) return "";
  let a=e.area_id; if(!a&&e.device_id&&hass.devices&&hass.devices[e.device_id]) a=hass.devices[e.device_id].area_id;
  return a&&hass.areas&&hass.areas[a] ? hass.areas[a].name : "";
}
function hidden(id){
  if(demo) return false;
  const e=hass.entities&&hass.entities[id];
  return !!(e&&(e.hidden||e.entity_category));
}
function lightsByArea(){
  const excl=new Set(O.lightExclude||[]);
  const auto={};
  for(const id of allStates()){
    if(!id.startsWith("light.")||hidden(id)||excl.has(id)) continue;
    const group = at(id,"is_hue_group") || Array.isArray(at(id,"entity_id"));
    const area = areaOf(id) || "Overig";
    const r = auto[area] = auto[area] || {area, lights:[], groups:[], scenes:[]};
    (group ? r.groups : r.lights).push(id);
  }
  const scenesOf = areas => allStates().filter(id=>id.startsWith("scene.")&&!hidden(id)&&areas.includes(areaOf(id)));
  // Eigen indeling (optie light_layout): "Naam: light.a, light.b" per regel
  const curated=[], used=new Set(), claimed=new Set();
  String(O.lightLayout||"").split(/\n/).forEach(line=>{
    const m=/^\s*([^:]+?)\s*:\s*(.+)$/.exec(line); if(!m) return;
    const ids=m[2].split(/[\s,]+/).filter(x=>/^(light|switch|input_boolean|fan)\.\w+$/.test(x));
    if(!ids.length) return;
    const name=m[1], areas=new Set();
    ids.forEach(id=>{ used.add(id); const a=areaOf(id); if(a) areas.add(a); });
    Object.keys(auto).forEach(a=>{ const al=a.toLowerCase(), nl_=name.toLowerCase(); if(al===nl_||nl_.startsWith(al+" ")) areas.add(a); });
    areas.forEach(a=>claimed.add(a));
    curated.push({area:name, lights:ids, groups:[], scenes:scenesOf([...areas]), curated:true});
  });
  const rest=Object.values(auto).filter(r=>!claimed.has(r.area)).map(r=>({...r, lights:r.lights.filter(id=>!used.has(id)), groups:r.groups.filter(id=>!used.has(id)), scenes:scenesOf([r.area])}));
  const visible=r=>r.lights.some(id=>ok(st(id)));   // alleen ruimtes met minstens één bereikbare lamp
  const autoRooms=rest.filter(visible).sort((a,b)=>(b.lights.filter(isOn).length-a.lights.filter(isOn).length)||(a.area==="Overig")-(b.area==="Overig")||a.area.localeCompare(b.area));
  const cur=curated.filter(r=>r.lights.some(id=>st(id)!==undefined));
  return (O.lightAutoRest || !cur.length) ? [...cur, ...autoRooms] : cur;   // zonder eigen indeling altijd automatisch
}

/* ---------- acties ---------- */
function toast(msg, err){ const t=$("#toast"); if(!t) return; t.textContent=msg; t.className="on"+(err?" err":""); clearTimeout(toast._t); toast._t=setTimeout(()=>t.className="",2600); }
async function svc(domain, service, data={}, target){
  if(demo){ toast(domain+"."+service+" (demo)"); return; }
  try { await hass.callService(domain, service, data, target); }
  catch(e){ toast("Mislukt: "+(e&&e.message||domain+"."+service), true); }
}
function toggle(id){
  const d=id.split(".")[0];
  if(d==="lock") return svc("lock", st(id)==="locked"?"unlock":"lock", {}, {entity_id:id});
  if(d==="scene"||d==="script") return svc(d, "turn_on", {}, {entity_id:id});
  if(d==="button"||d==="input_button") return svc(d, "press", {}, {entity_id:id});
  if(d==="cover") return svc("cover","toggle",{}, {entity_id:id});
  return svc("homeassistant", "toggle", {}, {entity_id:id});
}
// +/− met vertraging: meerdere tikken worden één aanroep
const pending = {};
function stepValue(id, delta, apply){
  const cur = pending[id] ? pending[id].v : apply.get();
  if(cur===null||cur===undefined) return;
  let v = Math.round((cur+delta)*10)/10;
  if(apply.min!=null) v=Math.max(apply.min,v); if(apply.max!=null) v=Math.min(apply.max,v);
  clearTimeout(pending[id]&&pending[id].t);
  pending[id] = {v, t:setTimeout(()=>{ apply.set(v); setTimeout(()=>{ delete pending[id]; render(); },1500); },700)};
  render();
}
const shown = (id, fallback) => pending[id] ? pending[id].v : fallback;
const confirmState = {};
function confirmTap(key, fn){
  if(confirmState[key] && Date.now()-confirmState[key] < 3500){ delete confirmState[key]; fn(); }
  else { confirmState[key]=Date.now(); toast("Tik nogmaals om te bevestigen"); setTimeout(render,3600); }
  render();
}

// Radiatoren (HomeKit/Tado) geven geen gewenste temperatuur door zolang ze uit staan.
// Dan onthoudt dit scherm de keuze; de schakelaar zet de radiator aan op die temperatuur.
const wishes={};
const noTarget = id => { const t=at(id,"temperature"); return t===null||t===undefined; };
function wish(id){
  if(wishes[id]===undefined){ let v=NaN; try{ v=parseFloat(localStorage.getItem("thuisWens:"+id)); }catch(e){} wishes[id]=v>=5&&v<=30?v:20; }
  return wishes[id];
}
function setWish(id,v){ wishes[id]=v; try{ localStorage.setItem("thuisWens:"+id,String(v)); }catch(e){} }
const heatOn = id => svc("climate","set_temperature",{temperature:wish(id),hvac_mode:"heat"},{entity_id:id});

const ACTIONS = {
  toggle: el => toggle(el.dataset.id),
  heaton: el => heatOn(el.dataset.id),
  call: el => { const [d,s]=el.dataset.svc.split("."); svc(d,s, el.dataset.data?JSON.parse(el.dataset.data):{}, el.dataset.id?{entity_id:el.dataset.id}:undefined); },
  tab: el => setTab(el.dataset.tab),
  step: el => {
    const id=el.dataset.id, delta=parseFloat(el.dataset.delta), d=id.split(".")[0];
    if(d==="climate"){
      const stepSize = at(id,"target_temp_step") || 0.5;
      const none = noTarget(id);
      stepValue(id, delta*stepSize, {get:()=>none?wish(id):at(id,"temperature"), min:at(id,"min_temp"), max:none?Math.min(25,at(id,"max_temp")||25):at(id,"max_temp"),
        set:v=>{ setWish(id,v); if(none&&st(id)==="off") return; svc("climate","set_temperature",{temperature:v},{entity_id:id}); }});
    } else {
      const stp = at(id,"step") || 1;
      stepValue(id, delta*stp, {get:()=>num(id), min:at(id,"min"), max:at(id,"max"), set:v=>svc(d==="number"?"number":"input_number","set_value",{value:v},{entity_id:id})});
    }
  },
  select: el => svc(el.dataset.id.split(".")[0], "select_option", {option:el.dataset.opt}, {entity_id:el.dataset.id}),
  hvac: el => svc("climate","set_hvac_mode",{hvac_mode:el.dataset.mode},{entity_id:el.dataset.id}),
  lock: el => { const id=el.dataset.id; if(st(id)==="locked") confirmTap("lock:"+id, ()=>svc("lock","unlock",{},{entity_id:id})); else svc("lock","lock",{},{entity_id:id}); },
  alloff: el => confirmTap("alloff", ()=>svc("light","turn_off",{},{entity_id:"all"})),
  cam: el => openCam(el.dataset.id),
  closecam: () => closeCam(),
  noop: () => {},
  stock: () => openStock(),
  article: el => openArticle(el.dataset.link),
  stocksave: () => saveStock(),
  goodnight: () => openGoodnight("start"),
  mref: el => { monthRef=el.dataset.ref; render(); },
  pbar: el => { const t=+el.dataset.t; priceSel=priceSel===t?null:t; render(); },
  mday: el => { const d=+el.dataset.d; monthDay=monthDay===d?null:d; render(); },
  month: el => { const k=el.dataset.k; monthDay=null; if(tab!=="energie") setTab("energie"); monthSel=k; [k,mShift(k,-1),mYear(k)].forEach(loadMonth); lastPage=""; const c=$("#content"); if(c) c.scrollTop=0; render(true); },
  monthclose: () => { monthSel=null; lastPage=""; const c=$("#content"); if(c) c.scrollTop=0; render(true); },
  remind: el => setReminder(el.dataset.name, +el.dataset.at, el.dataset.change==="1"),
  gnarm: () => openGoodnight("arm"),
  gnundo: () => { closeCam(); hass.callWS({type:"thuis_tv/goodnight",action:"undo"}).then(()=>toast("Lampen gaan weer aan"),()=>toast("Lampen aanzetten is mislukt",true)); },
  radio: el => { const x=mediaStations()[+el.dataset.i]; if(!x) return; if(x.uri) playMedia(x.uri,"radio",x.name); else { toast(media&&media.ready?x.name+" niet gevonden; zet een link in de instellingen":media?"Music Assistant is niet bereikbaar":"Zenders worden nog opgezocht…", !!media); if(media) loadMedia(); } },
  recent: el => { const x=media&&media.recent[+el.dataset.i]; if(x) playMedia(x.uri,x.type,x.name); },
  source: el => { const id=el.dataset.id, v=el.dataset.src; srcHold[id]={v,t:Date.now()}; svc("media_player","select_source",{source:v},{entity_id:id}); setTimeout(()=>{ if(alive) render(); },8200); render(); },
  player: el => { playerSel=el.dataset.id; lastPage=""; render(); },
  playpause: el => svc("media_player", st(el.dataset.id)==="playing"?(isLiveRadio(el.dataset.id)?"media_stop":"media_pause"):"media_play", {}, {entity_id:el.dataset.id}),
};

/* ---------- licht dimmen door te slepen ---------- */
let drag=null;
function onPointerDown(e){
  const lt=e.target.closest("[data-dim],[data-vol]");
  if(!lt) return;
  drag={el:lt, id:lt.dataset.dim||lt.dataset.vol, vol:!!lt.dataset.vol, x:e.clientX, y:e.clientY, moved:false, rect:lt.getBoundingClientRect(), pid:e.pointerId};
}
function onPointerMove(e){
  if(!drag||e.pointerId!==drag.pid) return;
  const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
  if(!drag.moved && Math.abs(dx)>12 && Math.abs(dx)>Math.abs(dy)){ drag.moved=true; try{drag.el.setPointerCapture(drag.pid);}catch(_){} }
  if(drag.moved){ e.preventDefault(); const pct=Math.max(drag.vol?0:1,Math.min(100,Math.round((e.clientX-drag.rect.left)/drag.rect.width*100)));
    drag.pct=pct; const f=drag.el.querySelector(".fill"); if(f) f.style.width=pct+"%"; const p=drag.el.querySelector(".pc"); if(p) p.textContent=pct+"%"; }
}
function onPointerUp(e){
  if(!drag) return; const d=drag; drag=null;
  if(d.vol){ const pct=d.moved?d.pct:Math.abs(e.clientY-d.y)<16?Math.max(0,Math.min(100,Math.round((e.clientX-d.rect.left)/d.rect.width*100))):null; if(pct!=null) setVolume(d.id,pct); return; }
  if(d.moved){ if(d.pct) svc("light","turn_on",{brightness_pct:d.pct},{entity_id:d.id}); }
  else if(Math.abs(e.clientY-d.y)<12) toggle(d.id);
}
function onClickB(e){
  if(e.target.closest("[data-dim],[data-vol]")) return; // afgehandeld via pointer
  const el=e.target.closest("[data-act]"); if(!el) return;
  const fn=ACTIONS[el.dataset.act]; if(fn) fn(el);
}

/* ---------- camera-overlay ---------- */
let camTimer=null, camId=null;
// stilstaand beeld: ververst hooguit elke 10 s (zelfde link tussendoor = geen geknipper)
const camUrl = (id,fresh) => { const p=at(id,"entity_picture"); return p ? (hass&&hass.hassUrl?hass.hassUrl(p):p)+(p.includes("?")?"&":"?")+"t="+(fresh?Date.now():Math.floor(Date.now()/1e4)) : ""; };
// live beeld: MJPEG via Home Assistant (werkt overal, ook op iPhone)
const camLive = id => { const tk=at(id,"access_token"); const u="/api/camera_proxy_stream/"+id+(tk?"?token="+tk:""); return hass&&hass.hassUrl?hass.hassUrl(u):u; };
function openCam(id){ camId=id; const o=$("#overlay"); o.classList.add("on"); clearInterval(camTimer);
  o.innerHTML=`<div class="camwrap"><img class="still" alt="" src="${esc(camUrl(id,true))}"><div class="livebadge">● LIVE</div><div class="camstat">live beeld laden…</div></div><button class="btn close" data-act="closecam">Sluiten</button>`;
  const wrap=o.querySelector(".camwrap"), stat=o.querySelector(".camstat"), still=o.querySelector(".still");
  const alive=()=>camId===id&&wrap.isConnected;
  const shown=()=>{ wrap.classList.add("on"); stat.remove(); };
  const snapshots=()=>{ if(!alive()) return; stat.textContent="geen live beeld · foto elke 2 s"; camTimer=setInterval(()=>{ if(alive()) still.src=camUrl(id,true); },2000); };
  // 2) MJPEG via Home Assistant
  const mjpeg=()=>{ if(!alive()) return; const live=new Image(); live.alt=""; live.className="live"; wrap.appendChild(live); live.src=camLive(id);
    const t0=Date.now(), chk=setInterval(()=>{ if(!alive()){ clearInterval(chk); return; }
      if(live.naturalWidth>0){ clearInterval(chk); shown(); } else if(Date.now()-t0>10000){ clearInterval(chk); live.remove(); snapshots(); } },250); };
  // 1) echte videostream (HLS) waar de browser dat zelf kan (iPhone, iPad, Safari)
  const v=document.createElement("video"), feat=at(id,"supported_features")||0;
  if((feat&2) && v.canPlayType("application/vnd.apple.mpegurl") && hass && hass.callWS){
    hass.callWS({type:"camera/stream",entity_id:id}).then(r=>{ if(!alive()) return;
      v.className="live"; v.muted=true; v.autoplay=true; v.playsInline=true; v.setAttribute("playsinline",""); v.setAttribute("muted","");
      wrap.appendChild(v); v.src=hass.hassUrl?hass.hassUrl(r.url):r.url;
      let done=false; const ok=()=>{ if(!done&&alive()){ done=true; shown(); } };
      v.addEventListener("playing",ok); v.addEventListener("loadeddata",ok); v.play&&v.play().catch(()=>{});
      setTimeout(()=>{ if(!done&&alive()){ done=true; v.remove(); mjpeg(); } },12000);
    }).catch(()=>mjpeg());
  } else mjpeg();
}
function closeCam(){ camId=null; artReq++; gnRun++; clearInterval(camTimer); const o=$("#overlay"); o.querySelectorAll("video").forEach(v=>{ try{ v.pause(); v.removeAttribute("src"); v.load(); }catch(e){} }); o.querySelectorAll("img.live").forEach(i=>i.src=""); o.innerHTML=""; o.classList.remove("on"); }   // leegmaken = stream stoppen

/* ---------- welterusten ---------- */
const MOON='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a.6.6 0 0 0-.8-.7 9.6 9.6 0 1 0 12.6 12.6.6.6 0 0 0-.7-.8z"/></svg>';
function goodnightButton(){
  const h=nowH().getHours(), from=+(O.goodnightFrom||21);
  if(O.goodnight===false||!(h>=from||h<5)) return "";
  const what=["alles uit",st(E.lock)!==undefined?"op slot":"",st(E.alarm)!==undefined?"alarm aan":""].filter(Boolean);
  const txt=what.length>1?what.slice(0,-1).join(", ")+" en "+what[what.length-1]:what[0];
  return `<button class="goodnight" data-act="goodnight"><span class="moon">${MOON}</span><span class="tx"><b>Welterusten</b><small>${txt[0].toUpperCase()+txt.slice(1)}</small></span></button>`;
}
let gnRun=0;
async function openGoodnight(action){
  if(demo){ toast("Welterusten (demo)"); return; }
  const o=$("#overlay"), run=++gnRun, mark={ok:"✓",bad:"!",warn:"?",wait:"…",info:"–",busy:""};
  const live=()=>alive&&run===gnRun;
  const show=r=>{
    const s=r.steps, open=s.filter(x=>x.key.startsWith("door:")).map(x=>x.title), unk=s.filter(x=>x.key.startsWith("unknown:")), bad=s.filter(x=>x.state==="bad");
    const [title,sub]=r.phase==="busy"?["Welterusten","Even geduld, ik loop alles na."]:r.phase==="ok"?["Alles dicht, slaap lekker","Dit scherm sluit vanzelf."]
      :r.phase==="partial"?["Slaap lekker",open.length?open.join(", ")+", het alarm staat wel aan.":unk.length?"Kijk zelf nog even naar: "+unk.map(x=>x.title.replace(/ onbekend$/,"")).join(", ")+".":"Bijna alles is gelukt."]
      :["Bijna klaar",open.length?(open.length===1?open[0].replace(/ open$/,"")+" staat nog open.":open.length+" deuren of ramen staan nog open."):bad.length?bad[0].title+".":""];
    const btns=[r.waiting?`<button class="btn" data-act="gnarm">Toch alarm aan</button>`:r.phase==="attention"?`<button class="btn" data-act="goodnight">Opnieuw proberen</button>`:r.can_undo&&r.phase!=="busy"?`<button class="btn" data-act="gnundo">Lampen weer aan</button>`:"",`<button class="btn" data-act="closecam">Sluiten</button>`];
    const html=`<div class="artback" data-act="closecam"></div><div class="article gn" role="dialog" aria-label="Welterusten"><div class="artbody"><span class="moon">${MOON}</span>
      <h2${r.phase==="attention"?` style="color:var(--amber)"`:""}>${esc(title)}</h2><p class="lead" aria-live="polite">${esc(sub)}</p>
      <div class="steps">${s.map(x=>`<div class="step ${x.state}"><i>${mark[x.state]||""}</i><span><b>${esc(x.title)}</b>${x.sub?`<small>${esc(x.sub)}</small>`:""}</span></div>`).join("")}</div><div class="gnbtns">${btns.join("")}</div></div></div>`;
    if(show.last!==html){ const b=o.querySelector(".artbody"), y=b?b.scrollTop:0; o.innerHTML=show.last=html; o.querySelector(".artbody").scrollTop=y; }
  };
  o.classList.add("on"); if(action==="start") show({phase:"busy",steps:[]});
  let fails=0, act=action, okAt=0;
  while(live()){
    try{
      const r=await hass.callWS({type:"thuis_tv/goodnight",action:act}); if(!live()) return; act="status"; fails=0; show(r);
      if(r.phase==="ok"){ okAt=okAt||Date.now(); if(Date.now()-okAt>7000){ closeCam(); return; } } else okAt=0;
    }catch(e){ if(!live()) return; if(act!=="status"||++fails>5){ closeCam(); toast(act==="start"?"Welterusten is niet gestart. Probeer het opnieuw.":"Geen verbinding met Home Assistant",true); return; } }
    await new Promise(z=>setTimeout(z,1000));
  }
}

/* ---------- nieuwsartikel lezen ---------- */
let artReq=0;
async function openArticle(link){
  const n=(news||[]).find(x=>x.link===link); if(!n) return; const o=$("#overlay"), rq=++artReq;
  const safe=/^https?:\/\//.test(link)?link:"", site=safe?new URL(safe).hostname.replace(/^www\./,""):"";
  const d=n.t?new Date(n.t):null, when=d?DAYS[d.getDay()]+" "+d.getDate()+" "+MONTHS[d.getMonth()]+", "+hhmm(d):"";
  const show=(a,msg)=>{ o.innerHTML=`<div class="artback" data-act="closecam"></div><div class="article" role="dialog" aria-label="Nieuwsartikel">
    <div class="arthead"><span>${esc([site,when].filter(Boolean).join(" · "))}</span><button class="btn round" data-act="closecam" aria-label="Sluiten">✕</button></div>
    <div class="artbody">${a&&/^https:/.test(a.image||"")?`<img src="${esc(a.image)}" alt="" referrerpolicy="no-referrer">`:""}<h2>${esc(n.title)}</h2>
    ${a&&a.body.length?a.body.map(([k,t])=>k==="h"?`<h4>${esc(t)}</h4>`:`<p${k==="li"?` class="li"`:""}>${esc(t)}</p>`).join(""):`<p style="color:var(--dim)">${msg}</p>`}
    ${safe?`<a class="btn" href="${esc(safe)}" target="_blank" rel="noopener noreferrer">Open op ${esc(site)}</a>`:""}</div></div>`;
    const im=o.querySelector(".artbody img"); if(im) im.addEventListener("error",()=>im.remove()); };
  o.classList.add("on"); show(null,"Artikel laden…");
  let a=null; try{ const r=await hass.callWS({type:"thuis_tv/article",link}); a=r&&r.article; }catch(e){}
  if(rq===artReq&&o.querySelector(".article")) show(a,"De tekst van dit artikel is hier niet beschikbaar."+(safe?" Je kunt het wel op de site lezen.":""));
}

/* ---------- pagina's ---------- */
const card = (title, body, extra="", style="") => `<div class="card" style="${style}"><h3>${title}<span class="spacer"></span>${extra}</h3>${body}</div>`;
const sw = (id, on) => `<button class="switch ${on?"on":""}" data-act="toggle" data-id="${esc(id)}" aria-label="schakel"></button>`;
const toggleRows = ids => ids.filter(id=>st(id)!==undefined).map(id=>`<div class="toggle-row"><div class="t">${esc(fname(id))}</div>${["script","scene","button"].includes(id.split(".")[0])?`<button class="btn small" data-act="toggle" data-id="${esc(id)}">Start</button>`:sw(id,isOn(id))}</div>`).join("") || `<div class="empty">Geen schakelaars ingesteld</div>`;
const ago=t=>{ const m=Math.max(0,Math.round((Date.now()-t)/6e4)); return m<1?"nu":m<60?m+" min":Math.floor(m/60)+" uur"; };

/* ---- Aandacht: wat in huis aandacht verdient, met de oplossing of de juiste pagina erbij ---- */
// pelletvoorraad (zakken) en geschatte dagen, uit de verwarmingsintegratie
function pelletStock(){
  const id=E.pelletStock; if(!id||st(id)===undefined||st(id)==="unavailable") return null;
  const bags=num(id); if(bags===null) return {id,bags:null,low:false,text:"nog niet ingevuld"};
  const d=at(id,"estimated_days_left"), days=d==null?null:+d, minB=+(at(id,"low_threshold")??3), minD=+(O.pelletDaysLow??3);
  const b=nl(bags,1).replace(/,0$/,""), n=days===null?0:Math.round(days);
  return {id,bags,days,low:bags<=minB||(minD>0&&days!==null&&days<=minD),text:`${b} ${b==="1"?"zak":"zakken"}${days===null?"":` · ± ${n} ${n===1?"dag":"dagen"}`}`};
}
function openStock(){
  const p=pelletStock(); if(!p) return; const o=$("#overlay"); o.classList.add("on");
  o.innerHTML=`<div class="card" data-act="noop" style="width:min(420px,100%);background:#142033"><h3>Pelletvoorraad</h3><div style="font-size:16px;color:var(--dim);margin-bottom:14px">Hoeveel zakken heb je nu? Daarna telt het vanzelf af.</div>
    <input id="stockIn" type="text" inputmode="decimal" autocomplete="off" aria-label="Aantal zakken" value="${p.bags===null?"":nl(p.bags,1).replace(/,0$/,"")}" style="all:unset;box-sizing:border-box;width:100%;padding:16px 18px;border-radius:16px;background:rgba(255,255,255,.1);font-size:30px;font-weight:650;user-select:text;-webkit-user-select:text">
    <div class="row" style="margin-top:16px;gap:12px"><button class="btn" style="flex:1" data-act="closecam">Annuleren</button><button class="btn on" style="flex:1" data-act="stocksave">Opslaan</button></div></div>`;
  const i=$("#stockIn"); i.focus(); i.select(); ["keydown","keyup","keypress"].forEach(t=>i.addEventListener(t,e=>{ e.stopPropagation(); if(t==="keydown"&&e.key==="Enter") saveStock(); }));
}
async function saveStock(){
  const i=$("#stockIn"), p=pelletStock(); if(!i||!p) return; const t=i.value.trim().replace(",","."), v=+t;
  if(!t||!(v>=0&&v<=1000)){ toast("Vul een aantal zakken in, bijvoorbeeld 40", true); return; }
  closeCam(); toast("Voorraad: "+nl(v,1).replace(/,0$/,"")+(v===1?" zak":" zakken")); await svc("number","set_value",{value:Math.round(v*2)/2},{entity_id:p.id});
}
function attentionItems(){
  const out=[], add=(lvl,icon,text,sub,fix)=>out.push({lvl,icon,text,sub,fix});
  const alarm=st(E.alarm), lock=st(E.lock);
  if(alarm==="triggered") add(3,"🚨","Alarm gaat af","",{label:"Naar beveiliging",act:"tab",tab:"beveiliging"});
  const w=(typeof knmiWarnInfo==="function")?knmiWarnInfo():null;
  if(w&&w.level){ const o=out.length; add(w.level,"⚠️","KNMI code "+w.name+": "+w.title,w.until||"",null); out[o].knmi=true; }
  if(st(E.pelletStatus)==="ALARM") add(3,"🔥","Pelletkachel in storing","De airco neemt het over",{label:"Naar klimaat",act:"tab",tab:"klimaat"});
  const pel=pelletStock();
  if(pel&&pel.low) add(pel.bags<=0?2:1,"🪵",pel.bags<=0?"Pellets op volgens de telling":"Pellets bijna op",pel.text,{label:"Bijwerken",act:"stock"});
  if(lock==="unlocked") add(2,"🔓","Voordeur niet op slot","",{label:confirmState["lock:"+E.lock]?"Nogmaals":"Op slot doen",act:"lock",id:E.lock});
  const doors=doorIds().filter(id=>st(id)==="on");
  const nDoors=doors.length||num(E.doorsOpen)||0;
  if(nDoors) add(1,"🚪",nDoors===1?(doors[0]?fname(doors[0])+" open":"1 deur open"):nDoors+" deuren en ramen open",doors.length>1?doors.slice(0,3).map(fname).join(", ")+(doors.length>3?"…":""):"",{label:"Bekijken",act:"tab",tab:"beveiliging"});
  const dead=doorsUnknown();
  if(dead.length) add(1,"🚪",dead.length===1?doorName(dead[0])+": sensor niet bereikbaar":dead.length+" deursensoren niet bereikbaar",dead.length===1?"Open of dicht is onbekend. Batterij leeg?":dead.slice(0,3).map(doorName).join(", ")+(dead.length>3?"…":""),{label:"Bekijken",act:"tab",tab:"beveiliging"});
  const pids=(typeof personIds==="function")?personIds():(E.persons||[]), nobody=pids.length>0&&!pids.some(p=>st(p)==="home");
  const lightsOn=allStates().filter(id=>id.startsWith("light.")&&!hidden(id)&&st(id)==="on"&&!at(id,"is_hue_group")&&!Array.isArray(at(id,"entity_id")));
  if(nobody&&lightsOn.length) add(2,"💡",lightsOn.length===1?"1 lamp aan, niemand thuis":lightsOn.length+" lampen aan, niemand thuis","",{label:"Alles uit",act:"call",svc:"light.turn_off",data:{entity_id:lightsOn}});
  const heatingOn=[E.pellet,E.airco,...(O.heaters||[])].filter(id=>id&&st(id)!==undefined&&ok(st(id))&&st(id)!=="off"&&(id!==E.airco||["heat","heat_cool","auto"].includes(st(id))));
  if(nobody&&heatingOn.length) add(2,"🌡️",heatingOn.length===1?fname(heatingOn[0])+" staat aan, niemand thuis":"Verwarming staat aan, niemand thuis",heatingOn.length>1?heatingOn.map(fname).join(", "):"",{label:heatingOn.length===1?"Uitzetten":"Alles uit",act:"call",svc:"climate.turn_off",data:{entity_id:heatingOn}});
  if(st(E.airco)==="heat"&&st(E.pellet)==="heat") add(1,"♨️","Airco én pelletkachel verwarmen","Dubbel stoken kost extra",{label:"Naar klimaat",act:"tab",tab:"klimaat"});
  if(E.soc&&st(E.soc)!==undefined&&!ok(st(E.soc))) add(1,"🔋","Thuisbatterij niet bereikbaar","",{label:"Naar energie",act:"tab",tab:"energie"});
  const cams=[...new Set([...(O.cameras||[]),...(O.rtspCameraIds||[])])].filter(id=>st(id)!==undefined&&!ok(st(id)));
  if(cams.length) add(1,"📷",cams.length===1?fname(cams[0])+" niet bereikbaar":cams.length+" camera's niet bereikbaar","",{label:"Bekijken",act:"tab",tab:"beveiliging"});
  return out.sort((a,b)=>b.lvl-a.lvl);
}
function attentionCard(){
  const items=attentionItems().filter(i=>!i.knmi);   // KNMI staat al groot bij het huisje
  if(!items.length) return `<div id="aandacht" class="card" style="margin-top:18px;display:flex;align-items:center;gap:14px;padding-top:16px;padding-bottom:16px"><span style="width:34px;height:34px;border-radius:50%;background:rgba(127,224,168,.18);color:var(--green);display:grid;place-items:center;font-weight:900">✓</span><div style="font-size:17px;font-weight:600;color:var(--green)">Niets dat aandacht nodig heeft</div></div>`;
  const col=l=>["","#ffd21f","#ff8a1e","#ff3b3b"][l];
  const btn=f=>!f?"":f.act==="stock"?`<button class="btn small" data-act="stock">${esc(f.label)}</button>`:f.act==="tab"?`<button class="btn small" data-act="tab" data-tab="${f.tab}">${esc(f.label)} ›</button>`:f.act==="lock"?`<button class="btn small" data-act="lock" data-id="${esc(f.id)}">${esc(f.label)}</button>`:`<button class="btn small" data-act="call" data-svc="${f.svc}" data-data='${esc(JSON.stringify(f.data||{}))}'>${esc(f.label)}</button>`;
  return `<div id="aandacht">`+card(`Aandacht <span style="color:${col(items[0].lvl)};letter-spacing:.06em">${items.length}</span>`, `<div style="display:grid;gap:10px">${items.map(i=>`<div class="row" style="gap:12px;padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.05);border-left:4px solid ${col(i.lvl)};flex-wrap:wrap">
    <div style="font-size:22px;line-height:1">${i.icon}</div><div style="flex:1 1 160px;min-width:0"><div style="font-size:17px;font-weight:650">${esc(i.text)}</div>${i.sub?`<div style="font-size:13px;color:var(--faint);margin-top:2px">${esc(i.sub)}</div>`:""}</div>${btn(i.fix)}</div>`).join("")}</div>`,"","margin-top:18px")+`</div>`;
}

/* ---------- overzicht dat meedenkt met de tijd ---------- */
function dayPhase(){
  if(O.dayLayout===false) return "dag"; const h=nowH().getHours();
  return h>=+(O.eveningFrom||17)||h<6?"avond":h<10?"ochtend":"dag";
}
const listRow=(icon,t,sub)=>`<div class="lrow"><span class="ic">${icon}</span><span class="tx"><b>${esc(t)}</b>${sub?`<small>${esc(sub)}</small>`:""}</span></div>`;
function todayCard(){
  const rows=[], same=(a,b)=>a.toDateString()===b.toDateString(), now=nowH(), days=forecast||[], i=Math.max(0,days.findIndex(d=>same(new Date(d.datetime),now))), d=days[i], n=days[i+1];
  const wE=ok(st(E.weather))?E.weather:E.weatherAlt, t=at(wE,"temperature")??num(E.tempOut);
  if(d){ const c=d.condition, wet=/rain|pour/.test(c), pp=d.precipitation_probability;
    const sub=t!=null&&t<=0?"Het vriest: misschien ruiten krabben":wet?"Neem een jas mee"+(pp?`, ${Math.round(pp)}% kans op regen`:""):pp>=40?`${Math.round(pp)}% kans op regen`:n&&COND[n.condition]?`Morgen ${COND[n.condition].toLowerCase()}, ${nl(n.temperature,0)}°`:"";
    rows.push(listRow(wIcon(c,34),`${COND[c]||"Vandaag"}, ${nl(d.temperature,0)}°`,sub)); }
  const bin=when=>{ const k=Object.entries(E.waste||{}).filter(([,id])=>{ const x=parseNLDate(st(id)); return x&&same(x,when); }).map(x=>x[0]); if(k.length) return k.join(" en ");
    const m=/(\d{1,2}-\d{1,2}-\d{4}):?\s*(.*)/.exec(st(E.wasteNext)||""), x=m&&parseNLDate(m[1]); return x&&same(x,when)?m[2]:""; };
  const tm=new Date(now); tm.setDate(tm.getDate()+1); const a=bin(now), b=bin(tm);
  if(a) rows.push(listRow("♻️",a+" wordt opgehaald","Staat de kliko al buiten?")); else if(b) rows.push(listRow("♻️","Morgen "+b,"Kliko vanavond buiten zetten"));
  const f=(prices||[]).filter(x=>x.t+36e5>Date.now()&&same(new Date(x.t),new Date()));
  if(f.length>1){ const lo=f.reduce((x,y)=>y.p<x.p?y:x); rows.push(listRow("⚡",lo.t<=Date.now()?"Stroom is nu het goedkoopst":`Stroom goedkoopst om ${pad(new Date(lo.t).getHours())}:00`,eur(lo.p,2)+" per kWh")); }
  return rows.length?`<div class="card list" style="margin-top:18px"><h3>Vandaag</h3>${rows.join("")}</div>`:"";
}
function eveningLight(on){
  const sc=SCENE_LIST.filter(s=>st(s.id)!==undefined); if(!sc.length&&!on) return "";
  return `<div class="card" style="margin-top:18px"><h3>Licht<span class="spacer"></span><span style="color:${on?"var(--amber)":"var(--dim)"};letter-spacing:.02em">${on?on+" aan":"alles uit"}</span></h3>
    ${sc.length?`<div style="display:grid;grid-template-columns:repeat(${Math.min(3,sc.length)},minmax(0,1fr));gap:10px">${sc.map(s=>`<button class="btn" style="padding:0 6px" data-act="toggle" data-id="${esc(s.id)}"><span class="cut">${esc(fname(s.id))}</span></button>`).join("")}</div>`:""}
    ${on?`<button class="btn ${confirmState.alloff?"bad":""}" style="width:100%;margin-top:${sc.length?10:0}px" data-act="alloff">${confirmState.alloff?"Nogmaals: alles uit":"Alles uit"}</button>`:""}</div>`;
}
// radiozenders; speelt er iets anders dan een zender, dan blijft de gewone speler er ook staan
function eveningMusic(){
  const id=playerNow(), list=mediaStations(); if(!id||!list.length||st(id)==="unavailable") return miniPlayer();
  const cur=stationOn(id), playing=st(id)==="playing";
  if(starting&&((playing&&cur>=0&&list[cur].name===starting.name)||Date.now()-starting.t>12000)) starting=null;
  const sel=starting?list.findIndex(x=>x.name===starting.name):playing?cur:-1, other=mediaPlayers().find(p=>st(p)==="playing"), song=playing&&cur>=0&&!starting?nowInfo(id):null;
  return (other&&(other!==id||cur<0)&&!starting?miniPlayer():"")+`<div class="card" style="margin-top:18px"><h3>Muziek op ${esc(speakerName(id)==="Soundbar"?"de soundbar":speakerName(id))}</h3><div class="chips" style="flex-wrap:wrap;gap:10px">${list.map((x,i)=>`<button class="chip st ${i===sel?"on":""}" data-act="radio" data-i="${i}">${esc(x.name)}</button>`).join("")}${playing&&cur>=0?`<button class="chip st stop" data-act="playpause" data-id="${esc(id)}">Stop</button>`:""}</div>${song&&song.l1?`<div class="cut" style="font-size:15px;color:var(--dim);margin-top:12px">${esc([song.l1,song.l2].filter(Boolean).join(", "))}</div>`:""}</div>`;
}

function pageOverzicht(){
  const lock=st(E.lock), alarm=st(E.alarm);
  const doors=Math.max(num(E.doorsOpen)||0,doorIds().filter(id=>st(id)==="on").length);
  const att=attentionItems(), issues=att.filter(i=>!i.knmi&&i.lvl>=2).map(i=>i.text.toLowerCase());
  const home=E.persons.filter(p=>st(p)==="home").map(fname);
  const wE=ok(st(E.weather))?E.weather:E.weatherAlt, wc=st(wE), wt=at(wE,"temperature")??num(E.tempOut);
  const lightsOn=allStates().filter(id=>id.startsWith("light.")&&!hidden(id)&&st(id)==="on"&&!at(id,"is_hue_group")&&!Array.isArray(at(id,"entity_id"))).length;
  const phase=dayPhase(), eve=phase==="avond", morn=phase==="ochtend";
  // 's avonds staan de scènes al in de kaart Licht
  const lightCard=eve?eveningLight(lightsOn):"", quick=(O.quickActions||[]).filter(id=>st(id)!==undefined&&!(lightCard&&SCENE_LIST.some(s=>s.id===id)));
  const items=(news||[]).slice(0,morn?3:5);
  const soc=num(E.soc), tin=num(E.tempIn), price=num(E.priceNow);
  const B={
    weather:()=>`<div class="card" style="margin-top:22px;display:flex;align-items:center;gap:${G(22,10)}px">
        <div style="flex:none;display:flex">${wIcon(wc,G(74,62))}</div><div style="flex:none;font-size:${G(52,46)}px;font-weight:300">${nl(wt,0)}°</div>
        <div style="display:flex;gap:${G(10,8)}px;margin-left:auto">${(forecast||[]).slice(0,mobile?3:4).map((d,i)=>`<div style="text-align:center;padding:4px ${G(10,0)}px;white-space:nowrap"><div class="l" style="font-size:12px;letter-spacing:.16em;color:var(--faint);font-weight:700">${i?DAYS[new Date(d.datetime).getDay()].slice(0,2).toUpperCase():"VAND"}</div>${wIcon(d.condition,40)}<div style="font-size:${G(17,15)}px;font-weight:650">${nl(d.temperature,0)}°<span style="color:var(--faint)">/${nl(d.templow,0)}°</span></div></div>`).join("")}</div>
      </div>`,
    house:()=>`${(()=>{ if(O.showPresence===false) return ""; const pr=presence(mobile?370:700, mobile?403:392, {avond:true}); return pr?`<div class="card" style="margin-top:18px"><h3>Wie is er thuis<span class="spacer"></span><span style="color:var(--green);letter-spacing:.06em">${esc(presenceTitle(pr))}${mobile?"":" · "+esc(pr.line)}</span></h3>${pr.html}</div>`:""; })()}`,
    quick:()=>`${quick.length?`<div class="card" style="margin-top:18px"><h3>Snelle acties</h3><div class="chips" style="flex-wrap:wrap">${quick.map(id=>`<button class="chip" data-act="toggle" data-id="${esc(id)}" style="${isOn(id)?"background:rgba(127,224,168,.22);color:var(--green)":""}">${esc(fname(id))}</button>`).join("")}</div></div>`:""}`,
    tiles:()=>`<div class="grid" style="grid-template-columns:${G("repeat(6,1fr)","repeat(2,1fr)")};margin-top:18px">
    <div class="tile tap" data-act="lock" data-id="${esc(E.lock)}"><div class="l">Voordeur</div><div class="v ${lock==="locked"?"ok":"warn"}">${lock==="locked"?"Op slot":lock==="unlocked"?"Open":"–"}</div><div class="n">${confirmState["lock:"+E.lock]?"Tik nogmaals":"Tik om te wisselen"}</div></div>
    <div class="tile tap" data-act="tab" data-tab="beveiliging"><div class="l">Beveiliging</div><div class="v ok">${({armed_home:"Thuis",armed_away:"Afwezig",armed_night:"Nacht",disarmed:"Uit",triggered:"ALARM"})[alarm]||"–"}</div><div class="n">${doors?doors+" deur(en) open":doorsUnknown().length?doorsUnknown().length+" deur onbekend":"Deuren dicht"}</div></div>
    <div class="tile tap" data-act="tab" data-tab="licht"><div class="l">Licht</div><div class="v">${lightsOn}<small>aan</small></div><div class="n">Naar verlichting</div></div>
    <div class="tile tap" data-act="tab" data-tab="klimaat"><div class="l">Binnen</div><div class="v">${nl(tin,1)}°</div><div class="n">Buiten ${nl(num(E.tempOut),1)}°</div></div>
    <div class="tile tap" data-act="tab" data-tab="energie"><div class="l">Batterij</div><div class="v cool">${soc!==null?soc+"%":"–"}</div><div class="n">${eur(battVal("day"))} vandaag</div></div>
    <div class="tile tap" data-act="tab" data-tab="energie"><div class="l">Stroom nu</div><div class="v">${eur(price,2)}</div><div class="n">${watt(pw(E.load)).replace(/<small>(.*?)<\/small>/," $1")} verbruik</div></div>
  </div>`,
    news:()=>`${items.length?`<div style="margin-top:18px">${card(`<span style="background:#e3001b;color:#fff;font-weight:900;letter-spacing:.04em;padding:3px 9px;border-radius:5px">NOS</span> Laatste nieuws`, items.map(n=>`<${n.link?`button data-act="article" data-link="${esc(n.link)}"`:"div"} class="news-item"><span class="ago">${ago(n.t)}</span><span class="tt">${esc(n.title)}</span></${n.link?"button":"div"}>`).join("")+`<div style="text-align:right;font-size:12px;color:var(--faint);margin-top:6px">Bron: NOS</div>`)}</div>`:""}`,
    today:todayCard, light:()=>lightCard, music:eveningMusic, mini:miniPlayer, att:attentionCard };
  // volgorde: [links, rechts, daaronder]; op de telefoon alles onder elkaar
  const plan=mobile?{ochtend:["weather today mini news house att quick","","tiles"],avond:["light music house att weather quick","","tiles news"],dag:["weather mini house att quick","","tiles news"]}[phase]
    :{ochtend:["weather mini house","today news att quick","tiles"],avond:["house weather","light music att quick","tiles news"],dag:["weather mini house","att quick","tiles news"]}[phase];
  const put=l=>l.split(" ").filter(Boolean).map(k=>B[k]()).join("");
  return `<div class="cols ov" style="grid-template-columns:${G("1.15fr 1fr","minmax(0,1fr)")}">
    <div>
      <div class="kicker">${DAYS[new Date().getDay()]} · ${esc(COND[wc]||"")}</div>
      <div class="h" style="font-size:${G("58px","38px")}">${greet()}${home.length?`, <em>${esc(home.join(" & "))}</em>`:""}.</div>
      <div class="sub" style="font-size:24px;font-weight:600;color:${issues.length?"var(--amber)":doorsUnknown().length?"#ffd21f":"var(--green)"}">${issues.length?"Let op: "+esc(issues[0])+(issues.length>1?" en nog "+(issues.length-1)+(issues.length===2?" punt":" punten"):"")+".":esc(calmLine())}</div>
      ${goodnightButton()}
      ${monthTeaser()}
      ${put(plan[0])}
    </div>${mobile?"":`<div class="rcol">${put(plan[1])}</div>`}
  </div>
  ${put(plan[2])}`;
}

function pageLicht(){
  const rooms=lightsByArea();
  const totalOn=rooms.reduce((a,r)=>a+r.lights.filter(isOn).length,0);
  const head=`<div class="row" style="margin-bottom:18px"><div class="h" style="font-size:${G("44px","34px")}">Licht <em>${totalOn} aan</em></div><span style="flex:1"></span>
    <button class="btn ${confirmState.alloff?"bad":""}" data-act="alloff">${ICONS.power}${confirmState.alloff?"Nogmaals: alles uit":"Alles uit"}</button></div>`;
  const sceneBar = SCENE_LIST.filter(s=>st(s.id)!==undefined).length ? `<div class="card" style="margin-bottom:18px"><h3>Scènes</h3><div class="chips" style="flex-wrap:wrap">${SCENE_LIST.filter(s=>st(s.id)!==undefined).map(s=>`<button class="chip" style="font-size:18px;padding:14px 24px" data-act="toggle" data-id="${esc(s.id)}">${esc(fname(s.id))}</button>`).join("")}</div></div>` : "";
  if(!rooms.length) return head+sceneBar+`<div class="card"><div class="empty">Geen lampen gevonden</div></div>`;
  return head+sceneBar+`<div class="cols" style="grid-template-columns:repeat(auto-fill,minmax(min(470px,100%),1fr));align-items:start">`+rooms.map(r=>{
    const on=r.lights.filter(isOn).length;
    const master=r.groups[0];
    const masterOn = master ? isOn(master) : on>0;
    const masterBtn = master ? sw(master, masterOn) : `<button class="switch ${masterOn?"on":""}" data-act="call" data-svc="homeassistant.${masterOn?"turn_off":"turn_on"}" data-data='${esc(JSON.stringify({entity_id:r.lights}))}'></button>`;
    const na=r.lights.filter(id=>!ok(st(id)));
    const lights=r.lights.filter(id=>ok(st(id))).map(id=>{
      if(!id.startsWith("light.")){ const s=st(id); return `<div class="light ${s==="on"?"on":"off"}" data-act="toggle" data-id="${esc(id)}"><div class="fill" style="width:${s==="on"?100:0}%"></div><div class="ic"></div>
        <div class="nm">${esc(lightName(id,r.area))}</div><div class="pc">${s==="on"?"Aan":"Uit"}</div></div>`; }
      const s=st(id), b=at(id,"brightness"), pct=s==="on"?(b!=null?Math.max(1,Math.round(b/2.55)):100):0;
      return `<div class="light ${s==="on"?"on":s==="off"?"off":"na"}" data-dim="${esc(id)}"><div class="fill" style="width:${pct}%"></div><div class="ic"></div>
        <div class="nm">${esc(lightName(id,r.area))}</div><div class="pc">${s==="on"?pct+"%":s==="off"?"Uit":"Niet bereikbaar"}</div></div>`;
    }).join("");
    const scenes=(SCENE_LIST.length?[]:r.scenes).slice(0,12).map(id=>`<button class="chip" data-act="toggle" data-id="${esc(id)}">${esc(short(fname(id),r.area))}</button>`).join("");
    return `<div class="card"><h3>${esc(r.area)} <span style="color:${on?"var(--sun)":"var(--faint)"};letter-spacing:.06em">${on?on+" aan":"uit"}</span><span class="spacer"></span>${masterBtn}</h3>
      ${lights?`<div class="grid" style="grid-template-columns:repeat(2,1fr);gap:10px">${lights}</div>`:""}
      ${scenes?`<div class="chips" style="margin-top:14px">${scenes}</div>`:""}
      ${na.length?`<div style="font-size:13px;color:var(--faint);margin-top:10px">${na.length} ${na.length===1?"lamp":"lampen"} niet bereikbaar</div>`:""}</div>`;
  }).join("")+`</div><div style="text-align:center;color:var(--faint);font-size:14px;margin-top:14px">Tik = aan/uit · veeg links/rechts over een lamp = dimmen</div>`;
}

function climateCard(id, title){
  if(st(id)===undefined) return "";
  const modes=at(id,"hvac_modes")||[], cur=st(id), tgt=shown(id, at(id,"temperature")), now=at(id,"current_temperature");
  const MODE={off:"Uit",heat:"Verwarmen",cool:"Koelen",auto:"Auto",dry:"Drogen",fan_only:"Ventilator",heat_cool:"Auto"};
  return card(esc(title||fname(id)), `
    <div class="row" style="justify-content:space-between;margin-bottom:16px">
      <div><div style="font-size:14px;color:var(--faint);letter-spacing:.16em;font-weight:700">NU</div><div style="font-size:40px;font-weight:300">${nl(now,1)}°</div></div>
      ${tgt!=null?`<div class="stepper"><button class="btn round" data-act="step" data-id="${esc(id)}" data-delta="-1">−</button><div class="val">${nl(tgt,1)}<small>°</small></div><button class="btn round" data-act="step" data-id="${esc(id)}" data-delta="1">+</button></div>`:""}
    </div>
    <div class="seg">${modes.map(m=>`<button class="btn ${cur===m?"on":""}" data-act="hvac" data-id="${esc(id)}" data-mode="${esc(m)}">${MODE[m]||m}</button>`).join("")}</div>`, `<span style="color:${cur==="off"?"var(--faint)":"var(--amber)"};letter-spacing:.06em">${MODE[cur]||esc(cur||"–")}</span>`);
}

function heatTile(id){const on=st(id)!=="off", gone=!ok(st(id)), none=noTarget(id), t=gone?null:shown(id,none?wish(id):at(id,"temperature")); if(on&&!none&&!gone&&wish(id)!==at(id,"temperature")) setWish(id,at(id,"temperature"));
    return `<div style="background:rgba(255,255,255,.06);border-radius:16px;padding:14px 16px">
      <div class="row" style="gap:10px"><div style="flex:1;min-width:0;font-size:18px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(fname(id).replace(/^(radiator|verwarming|kachel)\s*/i,"").replace(/^./,c=>c.toUpperCase()))}</div><div style="font-size:14px;color:var(--dim)">nu ${nl(at(id,"current_temperature"),1)}°</div>${gone?"":!on&&none?sw(id,on).replace('data-act="toggle"','data-act="heaton"'):sw(id,on)}</div>
      ${t!=null?`<div class="row" style="gap:14px;margin-top:10px;justify-content:center">
      <button class="btn round" style="width:54px;min-height:54px;font-size:26px" data-act="step" data-id="${esc(id)}" data-delta="-1">−</button>
      <div style="font-size:32px;font-weight:500;width:92px;text-align:center;color:${on?"#fff":"var(--faint)"}">${nl(t,1)}°</div>
      <button class="btn round" style="width:54px;min-height:54px;font-size:26px" data-act="step" data-id="${esc(id)}" data-delta="1">+</button></div>${!on&&none?`<div style="font-size:13px;color:var(--faint);margin-top:6px;text-align:center">Uit. Gaat aan op deze temperatuur</div>`:""}`
      :`<div style="font-size:15px;color:var(--faint);margin-top:8px">Niet bereikbaar</div>`}</div>`;}

function pageKlimaat(){
  const tin=num(E.tempIn), tout=num(E.tempOut);
  const target=E.target, tv=shown(target, num(target));
  const pp=num(E.heatPellet), pa=num(E.heatAirco), adv=st(E.heatAdvice), max=Math.max(pp||0,pa||0,.01);
  const pStat=st(E.pelletStatus), pw=E.pelletPower, pwv=shown(pw, num(pw));
  const rads=E.radiators.filter(r=>st(r)!==undefined);
  const heaters=(O.heaters||[]).filter(r=>st(r)!==undefined);
  const scripts=(O.climateScripts||[]).filter(id=>st(id)!==undefined);
  return `<div class="cols" style="grid-template-columns:${G((O.climateToggles||[]).filter(id=>st(id)!==undefined).length?"1fr 1fr 1fr":"1fr 1fr","1fr")};align-items:start">
    ${card("Woonkamer", `
      <div class="row" style="align-items:flex-end;gap:30px"><div><div style="font-size:${G("96px","80px")};font-weight:300;line-height:1">${nl(tin,1)}°</div><div style="color:var(--dim);font-size:17px;margin-top:6px">buiten ${nl(tout,1)}°</div></div></div>
      ${st(target)!==undefined?`<div style="margin-top:22px"><div style="font-size:14px;color:var(--faint);letter-spacing:.16em;font-weight:700;margin-bottom:8px">GEWENST</div>
      <div class="stepper"><button class="btn round" data-act="step" data-id="${esc(target)}" data-delta="-1">−</button><div class="val">${nl(tv,1)}<small>°</small></div><button class="btn round" data-act="step" data-id="${esc(target)}" data-delta="1">+</button></div></div>`:""}
      <div style="margin-top:22px;display:grid;gap:10px">${[["Airco",pa,"var(--blue)"],["Pellet",pp,"var(--amber)"]].map(([n,v,c])=>`<div class="row" style="gap:12px"><div style="width:70px;font-size:15px;font-weight:600">${n}</div><div style="flex:1;height:10px;border-radius:5px;background:rgba(255,255,255,.08)"><div style="height:100%;border-radius:5px;width:${v?Math.max(4,v/max*100):0}%;background:${c}"></div></div><div style="width:76px;text-align:right;font-weight:700">${v!=null?eur(v,3):"–"}</div></div>`).join("")}
      <div class="row" style="margin-top:6px;gap:12px;flex-wrap:wrap;${isOn(E.heatOverride)?"opacity:.45":""}"><div style="font-size:15px;color:var(--green)">Advies: ${esc(adv==="Air Conditioning"?"airco":adv||"–")}${isOn(E.heatOverride)?" (genegeerd)":""}</div>
      ${pp&&pa?`<span class="pill" style="background:rgba(127,224,168,.16);color:var(--green);margin-left:auto">${pa<pp?"Airco "+Math.round((1-pa/pp)*100)+"% goedkoper":"Kachel "+Math.round((1-pp/pa)*100)+"% goedkoper"}</span>`:""}</div>
      ${st(E.heatOverride)!==undefined?`<div class="toggle-row" style="margin-top:14px"><div class="t">Zelf kiezen<div style="font-size:13px;color:var(--faint);font-weight:500;margin-top:2px">${isOn(E.heatOverride)?"schema en advies worden genegeerd":"volgt schema en advies"}</div></div>${sw(E.heatOverride,isOn(E.heatOverride))}</div>`:""}</div>`)}
    <div style="display:grid;gap:18px">
      ${st(E.pellet)!==undefined?card("Pelletkachel", `
        <div class="row" style="justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:12px"><div style="flex:1 1 140px;min-width:0"><div style="font-size:14px;color:var(--faint);letter-spacing:.16em;font-weight:700">STATUS</div><div style="font-size:${G("30px","26px")};font-weight:650;line-height:1.15;overflow-wrap:anywhere;color:${pStat==="ALARM"?"var(--red)":/WORK/i.test(pStat||"")?"var(--amber)":"#fff"}">${esc(pStat?String(pStat).replace(/_/g," ").toLowerCase().replace(/^./,c=>c.toUpperCase()):"–")}</div></div>
        ${O.pelletShowPower&&st(pw)!==undefined?`<div class="stepper" style="gap:12px"><button class="btn round" data-act="step" data-id="${esc(pw)}" data-delta="-1">−</button><div class="val" style="min-width:90px;font-size:44px">${nl(pwv,0)}<small> stand</small></div><button class="btn round" data-act="step" data-id="${esc(pw)}" data-delta="1">+</button></div>`:""}</div>
        ${at(E.pellet,"temperature")!=null?`<div class="row" style="justify-content:space-between;margin-bottom:16px;gap:12px"><div><div style="font-size:14px;color:var(--faint);letter-spacing:.16em;font-weight:700">NU</div><div style="font-size:${G("44px","40px")};font-weight:300;line-height:1.1">${at(E.pellet,"current_temperature")!=null?nl(at(E.pellet,"current_temperature"),1)+"°":"–"}</div></div>
        <div><div style="font-size:14px;color:var(--faint);letter-spacing:.16em;font-weight:700;text-align:center;margin-bottom:6px">GEWENST</div><div class="stepper" style="gap:12px"><button class="btn round" data-act="step" data-id="${esc(E.pellet)}" data-delta="-1">−</button><div class="val" style="min-width:90px;font-size:44px">${nl(shown(E.pellet,at(E.pellet,"temperature")),1)}<small>°</small></div><button class="btn round" data-act="step" data-id="${esc(E.pellet)}" data-delta="1">+</button></div></div></div>`:""}
        <div class="seg">${(at(E.pellet,"hvac_modes")||["off","heat"]).map(m=>`<button class="btn ${st(E.pellet)===m?"on":""}" data-act="hvac" data-id="${esc(E.pellet)}" data-mode="${m}">${m==="off"?"Uit":m==="heat"?"Aan":m}</button>`).join("")}</div>${(()=>{ const p=pelletStock(); return p?`<div class="toggle-row" style="margin-top:14px;padding-bottom:0"><div class="t">Voorraad<div class="s" style="${p.low?"color:var(--amber)":""}">${esc(p.text)}</div></div><button class="btn small" data-act="stock">${p.bags===null?"Invullen":"Bijwerken"}</button></div>`:""; })()}`):""}
      ${climateCard(E.airco,"Airco")}
    </div>
    ${(O.climateToggles||[]).filter(id=>st(id)!==undefined).length?`<div style="display:grid;gap:18px">${card("Schakelaars", toggleRows(O.climateToggles||[]))}</div>`:""}
  </div>
  ${heaters.length?`<div class="card" style="margin-top:18px"><h3>Elektrische kachels</h3><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(340px,100%),1fr));gap:12px">${heaters.map(heatTile).join("")}</div></div>`:""}
  ${rads.length?`<div class="card" style="margin-top:18px"><h3>Radiatoren<span class="spacer"></span>${scripts.map(id=>`<button class="btn small" style="text-transform:none;letter-spacing:0;font-size:15px" data-act="toggle" data-id="${esc(id)}">${ICONS.play}${esc(fname(id).replace(/^(cv\s*)?(radiatoren\s*)?/i,"").replace(/^./,c=>c.toUpperCase())||fname(id))}</button>`).join("")}</h3><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(340px,100%),1fr));gap:12px">${rads.map(heatTile).join("")}</div></div>`:""}`;
}

let priceSel=null;   // aangetikt uur (tijdstip)
function priceBox(){
  const i=(prices||[]).findIndex(d=>d.t===priceSel); if(i<0) return `<div class="mday"><span class="hint">Tik op een uur voor de prijs</span></div>`;
  const d=prices[i], a=new Date(d.t), n=new Date(), same=a.toDateString()===n.toDateString(), day=prices.filter(x=>new Date(x.t).toDateString()===a.toDateString()), avg=day.reduce((x,y)=>x+y.p,0)/day.length;
  const cur=prices.find(x=>x.t<=Date.now()&&x.t+36e5>Date.now()), isNow=cur&&cur.t===d.t, df=cur&&!isNow?d.p-cur.p:0;
  const btn=(j,t,l)=>{ const x=prices[j]; return `<button class="btn round" data-act="pbar" data-t="${x?x.t:""}" aria-label="${l}" ${x?"":"disabled"}>${t}</button>`; };
  const vs=isNow?"Dit is het huidige uur":cur?Math.abs(df)<.0005?"Evenveel als nu":`${eur(Math.abs(df),3)} ${df<0?"goedkoper":"duurder"} dan nu`:"";
  return `<div class="mday" aria-live="polite">${btn(i-1,"‹","Vorig uur")}<span class="tx"><b>${same?"":"Morgen "}${pad(a.getHours())}:00 tot ${pad((a.getHours()+1)%24)}:00: ${eur(d.p,3)}</b><small>${esc(vs)}<br>Gemiddeld ${same?"vandaag":"morgen"}: ${eur(avg,3)}</small></span>${btn(i+1,"›","Volgend uur")}</div>`;
}
function priceChart(h, W=1000){
  if(!prices||!prices.length) return `<div class="empty">Prijzen worden geladen…</div>`;
  const fs=W<600?11:13, H=h,pl=W<600?30:44,pb=28,pt=10, n=prices.length, maxP=Math.max(...prices.map(d=>d.p))*1.08, minP=Math.min(0,...prices.map(d=>d.p));
  const bw=(W-pl)/n, now=Date.now(), y=v=>pt+(H-pt-pb)*(1-(v-minP)/(maxP-minP));
  const sorted=prices.map(d=>d.p).sort((a,b)=>a-b), q25=sorted[Math.floor(n*.25)], q75=sorted[Math.floor(n*.75)];
  const sel=prices.some(d=>d.t===priceSel)?priceSel:null;
  return `<svg width="100%" viewBox="0 0 ${W} ${H}" class="mchart" role="img" aria-label="Stroomprijs per uur">${[0.1,0.2,0.3,0.4].filter(v=>v<maxP).map(v=>`<line x1="${pl}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(255,255,255,.08)"/><text x="${pl-6}" y="${y(v)+4}" text-anchor="end" font-size="${fs}" fill="rgba(255,255,255,.45)">${nl(v,1)}</text>`).join("")}
    ${prices.map((d,i)=>{const x=pl+i*bw+1.5,c=d.p<=q25?"#7fe0a8":d.p>=q75?"#ff8a6b":"#ffc65c",cur=now>=d.t&&now<d.t+36e5,hr=new Date(d.t).getHours();
      return `<rect x="${x}" y="${y(d.p)}" width="${bw-3}" height="${Math.max(2,y(minP)-y(d.p))}" rx="2.5" fill="${c}" opacity="${sel!==null?(sel===d.t?1:.3):d.t+36e5<now?.3:cur?1:.85}" ${(sel===null?cur:sel===d.t)?'stroke="#fff" stroke-width="2"':""}/>`+(hr%6===0?`<text x="${x+bw/2}" y="${H-8}" text-anchor="middle" font-size="${fs}" fill="rgba(255,255,255,.5)">${hr===0&&i?"morgen":pad(hr)+"u"}</text>`:"")+`<rect x="${pl+i*bw}" y="0" width="${bw}" height="${H}" fill="transparent" data-act="pbar" data-t="${d.t}"/>`;}).join("")}</svg>${priceBox()}`;
}

/* ---------- maandoverzicht ---------- */
let monthSel=null, monthDay=null, monthBusy={}; const monthData={};
const mKey=(y,m)=>y+"-"+pad(m+1), mShift=(k,d)=>{ const [y,m]=k.split("-").map(Number), x=new Date(y,m-1+d,1); return mKey(x.getFullYear(),x.getMonth()); };
const thisMonth=()=>{ const n=new Date(); return mKey(n.getFullYear(),n.getMonth()); };
const mName=k=>MONTHS[+k.split("-")[1]-1], cap1=s=>s[0].toUpperCase()+s.slice(1);
const eur0=v=>(v<0?"-":"")+"€\u00a0"+nl(Math.abs(v),0);
async function loadMonth(k){
  const have=monthData[k]; if(demo||!hass||monthBusy[k]||(have&&(have.final||Date.now()-have.at<15*6e4))) return; monthBusy[k]=true;
  const [y,m]=k.split("-").map(Number), start=new Date(y,m-1,1), end=new Date(y,m,1), nd=new Date(y,m,0).getDate();
  const sets={power:O.costPower,feed:O.costFeed,gas:O.costGas,water:O.costWater,imp:CONFIG.stats.imp,exp:CONFIG.stats.exp,solar:CONFIG.stats.solar,bOut:CONFIG.stats.bOut,m3:O.statsGas,wm3:O.statsWater,batt:[E.battValTotal],airco:[E.aircoMonth]};
  const ids=[...new Set(Object.values(sets).flat().filter(Boolean))];
  try{
    const [r,p,al]=await Promise.all([hass.callWS({type:"recorder/statistics_during_period",start_time:start.toISOString(),end_time:new Date(Math.min(end,Date.now())).toISOString(),statistic_ids:ids,period:"day",types:["change","state"],units:{energy:"kWh",volume:"m³"}}),
      hass.callWS({type:"thuis_tv/pellets"}).catch(()=>null), hass.callWS({type:"thuis_tv/airco"}).catch(()=>null)]);
    const perDay=name=>{ const out=Array(nd).fill(null); (sets[name]||[]).filter(Boolean).forEach(id=>(r[id]||[]).forEach(x=>{ const d=new Date(x.start); if(d>=start&&d<end&&x.change!=null) out[d.getDate()-1]=(out[d.getDate()-1]||0)+x.change; })); return out; };
    const o={at:Date.now(),nd,final:k<thisMonth()&&Date.now()-end>3*36e5}; Object.keys(sets).forEach(n=>o[n]=perDay(n));
    const last=(r[E.aircoMonth]||[]).filter(x=>x.state!=null&&new Date(x.start)>=start).pop();
    o.tail={}; ["power","feed","gas","water"].forEach(n=>{ o.tail[n]={}; (sets[n]||[]).forEach(id=>{ const x=(r[id]||[]).filter(y=>y.state!=null).pop(); if(x) o.tail[n][id]=x.state; }); });
    o.aircoAt=Array(nd).fill(null); (r[E.aircoMonth]||[]).forEach(x=>{ const d=new Date(x.start); if(x.state!=null&&d>=start&&d<end) o.aircoAt[d.getDate()-1]=x.state; });
    o.airco=k===thisMonth()?num(E.aircoMonth):k===mShift(thisMonth(),-1)&&num(E.aircoPrevMonth)!==null?num(E.aircoPrevMonth):last?last.state:null;
    // wat per periode met de echte prijs is bijgehouden; loopt de maandteller van LG achter, dan telt dit
    o.aLog=Object.entries((al&&al.days)||{}).filter(([d])=>d.startsWith(k)).reduce((s,[,v])=>[s[0]+v[0],s[1]+v[1]],[0,0]); if(o.aLog[0]>(o.airco||0)) o.airco=o.aLog[0];
    const pd=Object.entries((p&&p.days)||{}).filter(([d])=>d.startsWith(k)); o.pellets=pd.length?Object.fromEntries(pd.map(([d,v])=>[+d.slice(8),v])):null;
    const first=Object.keys((p&&p.days)||{}).sort()[0]; o.pelletFrom=first&&first.slice(0,7)===k&&+first.slice(8)>3?+first.slice(8):null;
    monthData[k]=o;
  }catch(e){ console.warn("thuis-tv maand",k,e); if(!have) monthData[k]={at:Date.now()-14*6e4,nd,fail:true}; }
  monthBusy[k]=false; if(alive) render();
}
// telt dagen op (eventueel t/m een dag); null als er niets bekend is
const mSum=(a,upto)=>{ const x=(a||[]).slice(0,upto||31).filter(v=>v!==null); return x.length?x.reduce((p,c)=>p+c,0):null; };
const mDays=o=>o&&!o.fail?Array.from({length:o.nd},(_,i)=>["power","gas","water","feed"].every(n=>!o[n]||o[n][i]===null)?null:(o.power[i]||0)+(o.gas[i]||0)+(o.water[i]||0)-(o.feed[i]||0)):[];
// zijn dag 1 t/m n van een reeks ook echt gemeten? (één gemiste dag mag)
const mHas=(a,n)=>!!a&&n>0&&a.slice(0,n).filter(v=>v!==null).length>=Math.max(1,n-1);
const mYear=k=>mShift(k,-12);
let monthRef=null;   // "jaar", "maand" of null = vorig jaar als dat bewaard is
function monthInfo(k){
  const o=monthData[k]; if(!o||o.fail) return null;
  const now=k===thisMonth(), upto=now?new Date().getDate():o.nd, days=mDays(o), known=days.filter(v=>v!==null).length, total=mSum(days); if(total===null) return null;
  const yq=monthData[mYear(k)], hasYear=!!yq&&!yq.fail&&["power","gas","water","imp","solar","m3"].some(n=>mSum(yq[n])!==null);
  const ref=monthRef||(hasYear?"jaar":"maand"), qk=ref==="jaar"?mYear(k):mShift(k,-1), q0=monthData[qk], q=q0&&!q0.fail?q0:null;
  // een lopende maand vergelijken met dezelfde hele dagen toen; alleen als die dagen toen en nu gemeten zijn
  const need=q?(now?Math.min(upto-1,q.nd):q.nd):0, mine=now?need:o.nd, pd=mDays(q), cmp=!!q&&mHas(pd,need)&&mHas(days,mine)&&known>=upto-1;
  const was=n=>q&&mHas(q[n],need)&&mHas(o[n],mine)?mSum(q[n],need):null, same=n=>mSum(o[n],mine);
  const first=days.findIndex(v=>v!==null), then=ref==="jaar"?`in ${mName(qk)} ${qk.slice(0,4)}`:now?"vorige maand":`in ${mName(qk)}`;
  return {key:k,o,q,qk,ref,hasYear,now,upto,need,mine,days,pd,total,cmp,was,same,diff:cmp?mSum(days,mine)-mSum(pd,need):null,from:first>0?first+1:null,then:then+(now?" rond deze dag":"")};
}
function diffLine(i){
  if(i.diff!==null) return Math.abs(i.diff)<.5?`Evenveel als ${i.then}`:`${eur0(Math.abs(i.diff))} ${i.diff<0?"minder":"meer"} dan ${i.then}`;
  const a=i.same("imp"), b=i.was("imp"); if(a!==null&&b!==null) return `${nl(Math.abs(a-b),0)} kWh ${a<b?"minder":"meer"} stroom van het net dan ${i.then}`;
  return "";
}
const diffColor=i=>{ const d=i.diff!==null?i.diff:i.was("imp")!==null?i.same("imp")-i.was("imp"):0; return Math.abs(d)<.5?"var(--dim)":d<0?"var(--green)":"var(--amber)"; };
function monthTeaser(){   // eerste drie dagen van de maand op het Overzicht
  if(O.monthOverview===false||new Date().getDate()>3) return ""; const k=mShift(thisMonth(),-1), i=monthInfo(k); if(!i) return "";
  return `<button class="goodnight month" data-act="month" data-k="${k}"><span class="moon" style="color:var(--green);font-size:25px;font-weight:700">€</span><span class="tx"><b>${cap1(mName(k))} kostte ${eur0(i.total)}</b><small>${esc([diffLine(i),"Bekijk het overzicht"].filter(Boolean).join(". "))}</small></span></button>`;
}
function monthButton(){
  if(O.monthOverview===false) return ""; const k=thisMonth(), i=monthInfo(k);
  return `<button class="goodnight month" style="margin:0 0 18px" data-act="month" data-k="${k}"><span class="moon" style="color:var(--green);font-size:25px;font-weight:700">€</span><span class="tx"><b>Maandoverzicht</b><small>${i?`${cap1(mName(k))} tot nu toe: ${eur0(i.total)}`:"Kosten, zon, batterij en verwarming"}</small></span></button>`;
}
// kosten van vandaag: statistiek tot het laatste hele uur, plus wat de teller daarna nog opliep
function costToday(n){
  const o=monthData[thisMonth()]; if(!o||o.fail||!o[n]||new Date(o.at).toDateString()!==new Date().toDateString()) return "";
  let v=o[n][new Date().getDate()-1], any=v!==null; v=v||0;
  Object.entries((o.tail||{})[n]||{}).forEach(([id,last])=>{ const x=num(id), d=x===null?0:x-last; if(d>0&&d<25){ v+=d; any=true; } });
  return any?eur(v,2):"";
}
function pageMonth(){
  const k=monthSel, cur=thisMonth(), prev=mShift(k,-1), i=monthInfo(k), o=monthData[k];
  if(!monthData[k]) setTimeout(()=>loadMonth(k),0); [prev,mYear(k)].forEach(x=>{ if(!monthData[x]) setTimeout(()=>loadMonth(x),0); });
  const back=!monthData[prev]||mSum(mDays(monthData[prev]))!==null||mSum(monthData[prev].imp)!==null;
  const nav=`<div class="row mnav"><button class="btn round" data-act="month" data-k="${prev}" aria-label="Vorige maand" ${back?"":"disabled"}>‹</button><span>${cap1(mName(k))} ${k.slice(0,4)}</span><button class="btn round" data-act="month" data-k="${mShift(k,1)}" aria-label="Volgende maand" ${k<cur?"":"disabled"}>›</button><span class="spacer"></span><button class="btn round" data-act="monthclose" aria-label="Sluiten">✕</button></div>`;
  if(!o) return nav+`<div class="card"><div class="empty">Cijfers ophalen…</div></div>`;
  if(!i) return nav+`<div class="card"><div class="empty">${o.fail?"De cijfers konden niet worden opgehaald. Probeer het later opnieuw.":`Geen kosten bewaard voor ${mName(k)}. Kies de kostensensoren bij Instellingen → Energie.`}</div></div>`;
  const {q,was,same}=i, get=n=>mSum(o[n]), dot=c=>`<i class="dot" style="background:${c}"></i>`;
  const row=(c,t,v,s="",good=null,q="")=>`<div class="mrow"><span>${c?dot(c):""}${esc(t)}</span><span><b>${v}</b>${q?`<small style="color:#cdd7e6">${esc(q)}</small>`:""}${s?`<small style="color:${good===null?"var(--dim)":good?"var(--green)":"var(--amber)"}">${esc(s)}</small>`:""}</span></div>`;
  // verschil in bedrag én hoeveelheid; de kleur volgt het bedrag
  const both=(a,b)=>!a[0]?b:!b[0]||(a[0]===b[0])?a:[`${a[0]}, ${b[0]}`,a[1]??b[1]];
  const dif=(a,b,f,lessGood)=>{ if(a===null||b===null) return ["",null]; const d=a-b, t=f(Math.abs(d)); return f(0)===t?["evenveel",null]:[`${t} ${d<0?"minder":"meer"}`,lessGood===undefined?null:(d<0)===lessGood]; };
  const kwh=v=>nl(v,0)+" kWh", m3=v=>nl(v,v<10?1:0)+" m³", bags=v=>{ const t=nl(v,v<10?1:0); return t+(t==="1"||t==="1,0"?" zak":" zakken"); };
  const bar=p=>{ const s=p.reduce((a,x)=>a+Math.max(0,x[1]||0),0); return s>0?`<div class="mbar">${p.filter(x=>x[1]/s>.004).map(x=>`<i style="flex:${(x[1]/s*100).toFixed(1)};background:${x[0]}"></i>`).join("")}</div>`:""; };
  const parts=[["#6cc5ff","Stroom","power","imp",kwh],["#ff9a5c","Gas","gas","m3",m3],["#8f9dff","Water","water","wm3",m3]].filter(x=>get(x[2])!==null), feed=get("feed");
  const qty=(n,f)=>get(n)!==null?f(get(n)):"";
  const cost=card("Waar het heen ging",bar(parts.map(x=>[x[0],get(x[2])]))+parts.map(([c,t,n,qn,f])=>row(c,t,eur0(get(n)),...both(dif(same(n),was(n),eur0,true),dif(same(qn),was(qn),f,true)),qty(qn,f))).join("")
    +(feed>=.5?row("#7fe0a8","Teruglevering",eur0(-feed),...both(dif(same("feed"),was("feed"),eur0,false),dif(same("exp"),was("exp"),kwh,false)),qty("exp",kwh)):""));
  const vals=i.days.map((v,d)=>[v,d]).filter(x=>x[0]!==null&&!(i.now&&x[1]===i.upto-1)), hi=vals.length>2?vals.reduce((a,b)=>b[0]>a[0]?b:a):null, lo=vals.length>2?vals.reduce((a,b)=>b[0]<a[0]?b:a):null, top=Math.max(.01,...i.days.map(v=>v||0)), bw=400/o.nd;
  // tik op een dag: bedrag en waar het uit bestaat
  const sel=monthDay&&i.days[monthDay-1]!==null&&i.days[monthDay-1]!==undefined?monthDay-1:null, step=s=>{ for(let d=(sel??0)+s;d>=0&&d<o.nd;d+=s) if(i.days[d]!==null) return d+1; return null; };
  const dayBtn=(s,t,l)=>{ const d=step(s); return `<button class="btn round" data-act="mday" data-d="${d||""}" aria-label="${l}" ${d?"":"disabled"}>${t}</button>`; };
  const dq=(n,f)=>o[n]&&o[n][sel]!=null?` (${f(o[n][sel])})`:"", k1=v=>nl(v,1)+" kWh", g2=v=>nl(v,2)+" m³", w0=v=>nl(v*1000,0)+" liter";
  const dayParts=sel===null?[]:[["Stroom",o.power[sel],1,dq("imp",k1)],["Gas",o.gas[sel],1,dq("m3",g2)],["Water",o.water[sel],1,dq("wm3",w0)],["Teruglevering",o.feed[sel],-1,dq("exp",k1)]].filter(x=>x[1]!==null&&Math.abs(x[1])>=.005).map(x=>`${x[0]} ${eur(x[1]*x[2],2)}${x[3]}`);
  const dayBox=sel===null?`<div class="mday"><span class="hint">Tik op een dag voor het bedrag</span></div>`:`<div class="mday" aria-live="polite">${dayBtn(-1,"‹","Vorige dag")}<span class="tx"><b>${cap1(DAYS[new Date(+k.slice(0,4),+k.slice(5)-1,sel+1).getDay()])} ${sel+1} ${mName(k)}: ${eur(i.days[sel],2)}</b><small>${dayParts.map(esc).join("<br>")||"Niets verbruikt"}${i.pd[sel]!=null?`<br>${sel+1} ${mName(i.qk)}${i.ref==="jaar"?" "+i.qk.slice(0,4):""}: ${eur(i.pd[sel],2)}`:""}</small></span>${dayBtn(1,"›","Volgende dag")}</div>`;
  const chart=card("Per dag",`<svg viewBox="0 0 400 144" class="mchart" role="img" aria-label="Kosten per dag">${i.days.map((v,d)=>{ if(v===null) return ""; const h=Math.max(2,Math.max(0,v)/top*118); return `<rect x="${(d*bw+1.5).toFixed(1)}" y="${(120-h).toFixed(1)}" width="${(bw-3).toFixed(1)}" height="${h.toFixed(1)}" rx="2.5" fill="${hi&&d===hi[1]?"#ff9a5c":lo&&d===lo[1]?"#7fe0a8":sel===d?"#cfe0ff":"rgba(150,180,235,.5)"}" opacity="${sel===null||sel===d?1:.4}"/><rect x="${(d*bw).toFixed(1)}" y="0" width="${bw.toFixed(1)}" height="144" fill="transparent" data-act="mday" data-d="${d+1}"/>`; }).join("")}${[1,8,15,22,29].filter(d=>d<=o.nd).map(d=>`<text x="${((d-.5)*bw).toFixed(1)}" y="139" font-size="11.5" fill="#93a2c0" text-anchor="middle" pointer-events="none">${d}</text>`).join("")}</svg>${dayBox}${hi?`<div class="mnote">${dot("#ff9a5c")}Duurste dag: ${hi[1]+1} ${mName(k)}, ${eur(hi[0],2)}<br>${dot("#7fe0a8")}Goedkoopste dag: ${lo[1]+1} ${mName(k)}, ${eur(lo[0],2)}</div>`:""}`);
  const imp=get("imp"), sol=get("solar"), exp=get("exp");
  const ownE=get("power")!==null&&imp>1&&sol!==null?Math.max(0,sol-(exp||0))*get("power")/imp:0;   // eigen zonnestroom tegen de gemiddelde inkoopprijs
  const pw_=imp===null&&sol===null?"":card("Jullie stroom",bar([["#6cc5ff",imp],["#ffd35c",Math.max(0,(sol||0)-(exp||0))]])+(imp!==null?row("#6cc5ff","Van het net",kwh(imp),...dif(same("imp"),was("imp"),kwh,true),get("power")!==null?eur0(get("power")):""):"")+(sol!==null?row("#ffd35c","Van het dak",kwh(sol),...dif(same("solar"),was("solar"),kwh,false),ownE>=.5?`scheelde ongeveer ${eur0(ownE)}`:""):"")+(exp>=.5?row("","Waarvan teruggeleverd",kwh(exp),...dif(same("exp"),was("exp"),kwh),feed!==null&&feed>=.5?`leverde ${eur0(feed)} op`:""):""));
  const bv=i.now&&battBase?battVal("month"):get("batt"), bo=get("bOut");
  const bd=dif(same("batt"),was("batt"),eur0,false);
  const bat=bv===null?"":`<div class="card row" style="gap:20px"><svg width="54" height="86" viewBox="0 0 54 86" style="flex:none"><rect x="17" y="0" width="20" height="9" rx="3" fill="#cfe4ff"/><rect x="3" y="8" width="48" height="75" rx="10" fill="none" stroke="#cfe4ff" stroke-width="4"/><rect x="10" y="34" width="34" height="42" rx="5" fill="#7fe0a8"/></svg><div style="flex:1;min-width:0"><div style="font-size:23px;font-weight:750;line-height:1.2">Batterij ${bv<=-.5?`kostte ${eur0(-bv)}`:`leverde ${eur0(Math.max(0,bv))} op`}</div>${bo!==null?`<div style="font-size:16px;color:var(--dim);margin-top:5px;line-height:1.4">${kwh(bo)} opgeslagen en later gebruikt</div>`:""}${bd[0]?`<div style="font-size:14px;margin-top:4px;color:${bd[1]===null?"var(--dim)":bd[1]?"var(--green)":"var(--amber)"}">${esc(bd[0])}</div>`:""}</div></div>`;
  const pel=o.pellets?Object.values(o.pellets).reduce((a,b)=>a+b,0):null, pUp=(x,n)=>Object.entries(x).filter(([d])=>+d<=n).reduce((a,[,v])=>a+v,0), pelQ=q&&q.pellets&&!q.pelletFrom&&o.pellets&&i.need?pUp(q.pellets,i.need):null, gm=get("m3");
  // airco: gemiddelde prijs van deze maand per kWh van het net; pellets: vaste prijs per zak
  const avg=get("power")!==null&&imp>1?get("power")/imp:null, gasC=get("gas"), aRest=o.airco!==null?Math.max(0,o.airco-o.aLog[0]):0, aReal=o.airco>0?o.aLog[0]/o.airco:0, airC=o.airco===null||(aRest>.05&&avg===null)?null:o.aLog[1]+aRest*(avg||0), bagP=O.pelletBagPrice==null?6.5:+O.pelletBagPrice, pelC=pel!==null&&bagP>0?pel*bagP:null;
  const hrow=(t,c,q,d)=>row("",t,c!==null?eur0(c):q,(c!==null?[q,d[0]]:[d[0]]).filter(Boolean).join(", "),d[1]);
  const heat=[o.airco!==null?hrow("Airco",airC,kwh(o.airco),dif(o.airco,q?(i.now?q.aircoAt[i.need-1]??null:q.airco??null):null,kwh)):"",
    pel!==null?hrow("Pelletkachel",pelC,bags(pel),o.pelletFrom?[`geteld vanaf ${o.pelletFrom} ${mName(k)}`,null]:dif(pel===null?null:pUp(o.pellets,i.mine),pelQ,bags)):"",
    gm!==null?hrow("Gas",gasC,m3(gm),dif(same("m3"),was("m3"),m3,true)):""].join("");
  const hc=[airC,pelC,gm!==null?gasC:null].filter(v=>v!==null), hnote=airC!==null?`<div style="font-size:14px;line-height:1.45;color:var(--faint);margin-top:14px">Airco: ${aReal>=.95?"verbruik maal de stroomprijs op dat moment":aReal>0?`${Math.max(1,Math.round(aReal*100))}% is gerekend met de stroomprijs op dat moment, de rest met je gemiddelde (${eur(avg,2)})`:`verbruik maal je gemiddelde stroomprijs (${eur(avg,2)})`}. Dat bedrag zit ook al in Stroom${gasC!==null&&gm!==null?". Gas is al het gas, dus ook warm water of koken":""}.</div>`:"";
  const warm=heat?card("Warm gebleven",heat+hnote,hc.length>1?`<span style="color:#fff;letter-spacing:.02em">samen ${eur0(hc.reduce((a,b)=>a+b,0))}</span>`:""):"";
  const refSeg=`<div class="seg" style="margin-top:16px">${[["jaar","Vorig jaar"],["maand","Vorige maand"]].map(([m,t])=>`<button class="btn ${i.ref===m?"on":""}" style="flex:1" data-act="mref" data-ref="${m}" aria-pressed="${i.ref===m}">${t}</button>`).join("")}</div>`;
  const loading=!monthData[i.qk], line=loading?"Vergelijking ophalen…":diffLine(i)||(i.from?`Gemeten vanaf ${i.from} ${mName(k)}`:i.now&&i.upto===1?"Vergelijken kan vanaf morgen":`Geen volledige cijfers bewaard van ${mName(i.qk)} ${i.qk.slice(0,4)}`);
  const hero=`<div style="padding:4px 2px 0"><div class="h" style="font-size:${G(42,36)}px;line-height:1.1">${cap1(mName(k))} ${i.now?"kost tot nu toe":"kostte"} ${eur0(i.total)}</div><div style="font-size:20px;font-weight:600;margin-top:10px;color:${loading||!diffLine(i)?"var(--dim)":diffColor(i)}">${esc(line)}</div>${refSeg}</div>`;
  const foot=`<div style="font-size:14px;line-height:1.45;color:var(--faint);padding:0 4px">Verbruik maal prijs. Vaste kosten, belastingteruggave en pellets zitten er niet in, dus je rekening wijkt af.</div>`;
  const col=a=>`<div style="display:grid;gap:${G(18,14)}px;min-width:0">${a.join("")}</div>`;
  return nav+(mobile?col([hero,cost,chart,pw_,bat,warm,foot]):`<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;align-items:start">${col([hero,cost,foot])}${col([chart,bat])}${col([pw_,warm])}</div>`);
}

/* ---------- goedkoopste moment voor apparaten ---------- */
const APPLIANCES = String(O.appliances||"").split(/\n/).map(l=>/^\s*([^:#]+?)\s*:\s*(.+)$/.exec(l)).filter(Boolean).map(m=>{
  const f=(r)=>{ const x=r.exec(m[2]); return x?parseFloat(x[1].replace(",",".")):null; }, by=/klaar voor\s*(\d{1,2})(?:[:.](\d{2}))?/i.exec(m[2]);
  return {name:m[1].slice(0,40), h:f(/(\d+(?:[.,]\d+)?)\s*(?:uur|u\b|h\b)/i)||2, kwh:f(/(\d+(?:[.,]\d+)?)\s*kwh/i)||1, delay:/startuitstel/i.test(m[2]), by:by?+by[1]*60+(+by[2]||0):null}; }).slice(0,8);
const applIcon = n => /vaat|afwas/i.test(n)?"🍽️":/droger/i.test(n)?"🌀":/was/i.test(n)?"🧺":/auto|laad/i.test(n)?"🚗":"🔌";
let reminders={};
async function loadReminders(){ if(demo||!hass||!APPLIANCES.length) return; try{ const r=await hass.callWS({type:"thuis_tv/reminders"}); reminders=(r&&r.items)||{}; if(alive) render(); }catch(e){} }
async function setReminder(name,at,change){
  const cur=reminders[name], off=!change&&cur&&cur.at>Date.now(), a=APPLIANCES.find(x=>x.name===name); if(demo){ toast("Herinnering (demo)"); return; }
  try{ const r=await hass.callWS(off?{type:"thuis_tv/reminders",action:"cancel",name}:{type:"thuis_tv/reminders",action:"set",name,at,delay:!!(a&&a.delay)}); reminders=(r&&r.items)||{};
    const n=reminders[name]; toast(off||!n?"Herinnering uitgezet":n.sent||n.send<=Date.now()+5000?`Bericht over de ${name.toLowerCase()} komt er nu aan`:`Bericht ${whenTxt(n.send)} voor de ${name.toLowerCase()}`); render(); }
  catch(e){ toast("Herinnering instellen is mislukt",true); }
}
const whenTxt = t => { const d=new Date(t), n=new Date(), tm=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1); return (d.toDateString()===n.toDateString()?"":d.toDateString()===tm.toDateString()?"morgen ":DAYS[d.getDay()]+" ")+"om "+hhmm(d); };
// kosten van een beurt die op t begint; null als de prijzen niet ver genoeg bekend zijn
function runCost(t,a){
  let sum=0; const end=t+a.h*36e5; for(let x=t;x<end;){ const p=(prices||[]).find(q=>x>=q.t&&x<q.t+36e5); if(!p) return null; const nx=Math.min(end,p.t+36e5); sum+=p.p*(nx-x)/36e5; x=nx; } return sum/a.h*a.kwh;
}
function bestStart(a){
  const step=5*6e4, now=Math.ceil(Date.now()/step)*step, c0=runCost(now,a); if(c0===null) return null;
  const fits=t=>{ if(a.by===null) return true; const d=new Date(t), m=d.getHours()*60+d.getMinutes(); return m>=420&&m+a.h*60<=a.by; };
  const opts=fits(now)?[[now,c0,0]]:[];
  // startuitstel gaat in hele uren vanaf nu (tot 12 uur); anders elk half uur zolang de prijzen bekend zijn
  if(a.delay) for(let k=1;k<=12;k++){ const t=now+k*36e5, c=runCost(t,a); if(c!==null&&fits(t)) opts.push([t,c,k]); }
  else for(let t=Math.ceil(now/18e5)*18e5;t<now+36*36e5;t+=18e5){ const c=runCost(t,a); if(c!==null&&t>now&&fits(t)) opts.push([t,c,0]); }
  if(!opts.length) return null; const lo=Math.min(...opts.map(o=>o[1])), b=opts.find(o=>o[1]<=lo+.01);
  return {t:b[0], cost:b[1], hours:b[2], save:c0-b[1], now:b[0]===now||(opts[0][0]===now&&c0-b[1]<.03)};
}
function applianceCard(){
  if(!APPLIANCES.length||!prices) return "";
  const rows=APPLIANCES.map(a=>{ const m=reminders[a.name], r=m&&m.at>Date.now()?m:null, b=bestStart(a); if(!b&&!r) return "";
    const t=r?r.at:b.t, save=b&&!r&&b.save>=.01?`scheelt ${eur(b.save,2)}`:"", short=x=>whenTxt(x).replace(/^om /,"");
    // staat de herinnering al, maar is er inmiddels een duidelijk goedkoper moment?
    const rc=r&&!r.sent?runCost(r.at,a):null, win=rc!==null&&b?rc-b.cost:0, better=win>=.03&&Math.abs(b.t-r.at)>9e5;
    // startuitstel als je hem nu al klaarzet: hele uren, de goedkoopste van de twee die het dichtst bij zitten
    let dl=0; if(r&&a.delay){ const x=(r.at-Date.now())/36e5, f=Math.floor(x), cost=n=>runCost(Date.now()+n*36e5,a)??Infinity; dl=x<.5?0:f<1?1:x-f<.1?f:cost(f)<=cost(f+1)&&cost(f)<Infinity?f:cost(f+1)<Infinity?f+1:Math.round(x); }
    const now=dl?`Startuitstel nu: ${dl} uur\n`:"";
    const sub=r?(better?`Beter moment: ${b.now?"nu":short(b.t)}${b.hours?`\nStartuitstel ${b.hours} uur, scheelt ${eur(win,2)}`:`, scheelt nog ${eur(win,2)}`}`:now+(r.sent?"Bericht is verstuurd":`Bericht ${whenTxt(r.send)}`)):b.now?"Later aanzetten scheelt bijna niets":a.delay?`Startuitstel ${b.hours} uur${save?", "+save:""}`:save?save[0].toUpperCase()+save.slice(1):a.by!==null?"Eerder kan niet voor "+pad(Math.floor(a.by/60))+":"+pad(a.by%60)+" klaar zijn":"";
    const head=!r&&b.now?`${a.name}: nu`:`${a.name}: ${short(t)}`;
    const on=r||!b.now?`<button class="btn small ${r?"on":""}" style="flex:none;min-width:${G(150,118)}px" data-act="remind" data-name="${esc(a.name)}" data-at="${t}" aria-pressed="${!!r}">${r?"✓ Staat aan":"Herinner me"}</button>`:"";
    const move=better?(b.now?`<div class="lmove">Zet hem nu aan en tik op ✓ Staat aan om de herinnering uit te zetten</div>`:`<button class="btn small lmove" data-act="remind" data-change="1" data-name="${esc(a.name)}" data-at="${b.t}">Wijzig naar ${short(b.t)}</button>`):"";
    return `<div class="lrow ${better?"better":""}"><span class="ic">${applIcon(a.name)}${better?`<i class="excl" role="img" aria-label="Er is een beter moment">!</i>`:""}</span><span class="tx"><b>${esc(head)}</b><small>${esc(sub).replace(/\n/g,"<br>")}</small></span>${mobile?on+move:move+on}</div>`; }).join("");
  if(!rows) return ""; const lim=APPLIANCES.filter(a=>a.by!==null);
  return `<div class="card list" style="margin-bottom:18px"><h3>Goedkoopste moment</h3>${rows}<div style="font-size:14px;line-height:1.45;color:var(--faint);margin-top:14px">Vergeleken met nu aanzetten, geschat.${lim.length?" "+esc(lim.map(a=>`${a.name} moet voor ${pad(Math.floor(a.by/60))}:${pad(a.by%60)} klaar zijn`).join(". "))+".":""}</div></div>`;
}

function pageEnergie(){
  if(monthSel) return pageMonth();
  const load=pw(E.load), sol=pw(E.solarNow)||0, imp=pw(E.gridImport), exp=pw(E.gridExport);
  const net = imp!=null&&exp!=null ? (imp||0)-(exp||0) : null;
  const bin=pw(E.battIn)||0, bout=pw(E.battOut)||0, soc=num(E.soc);
  const mode=E.battMode, opts=at(mode,"options")||[], curMode=st(mode);
  const MODE={smart_mode:"Slim",third_party_control:"Extern",self_consumption:"Zelfverbruik",tou_mode:"Tijdtarief",custom_mode:"Aangepast",dynamic_pricing:"Dyn. prijs"};
  const r=70, C=2*Math.PI*r, col=soc==null?"#888":soc<15?"var(--red)":soc<35?"var(--amber)":"var(--green)";
  const fut=(prices||[]).filter(d=>d.t+36e5>Date.now()), lo=fut.length?fut.reduce((a,b)=>b.p<a.p?b:a):null;
  return `${applianceCard()}${monthButton()}<div class="flow" style="grid-template-columns:${G("repeat(4,1fr)","repeat(2,1fr)")}">
    ${tile("Zon", watt(sol), "opwek nu", "warn")}
    ${tile("Huis", watt(load), "verbruik nu")}
    ${tile(net!=null&&net<0?"Teruglevering":"Van het net", net!=null?watt(Math.abs(net)):"–", eur(num(E.priceNow),3)+"/kWh", net!=null&&net<0?"ok":"cool")}
    ${tile("Batterij", bout>5?watt(bout):bin>5?watt(bin):"0<small>W</small>", bout>5?"ontladen":bin>5?"laden":"stand-by", bout>5?"warn":bin>5?"ok":"")}
  </div>
  <div class="cols" style="grid-template-columns:${G("1fr 1.6fr","1fr")};margin-top:18px;align-items:start">
    ${card("Thuisbatterij", `<div class="row" style="gap:26px">
      <svg width="170" height="170" viewBox="0 0 170 170"><circle cx="85" cy="85" r="${r}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="16"/><circle cx="85" cy="85" r="${r}" fill="none" stroke="${col}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${C*Math.max(0,Math.min(1,(soc||0)/100))} ${C}" transform="rotate(-90 85 85)"/><text x="85" y="96" text-anchor="middle" font-size="40" font-weight="700" fill="#fff">${soc??"–"}%</text></svg>
      <div style="display:grid;gap:6px"><div style="font-size:15px;color:var(--dim)">${soc!=null?nl(soc/100*CONFIG.batteryKwh,1)+" kWh opgeslagen":""}</div><div style="font-size:15px;color:var(--green)">${eur(battVal("day"))} vandaag · ${eur(battVal("month"),0)} deze maand</div></div></div>
      ${opts.length?`<div style="font-size:13px;color:var(--faint);letter-spacing:.16em;font-weight:700;margin:18px 0 8px">MODUS</div><div class="seg">${opts.map(o=>`<button class="btn ${o===curMode?"on":""}" data-act="select" data-id="${esc(mode)}" data-opt="${esc(o)}">${esc(MODE[o]||o)}</button>`).join("")}</div>`:""}
      ${(O.energyToggles||[]).length?`<div style="margin-top:14px">${toggleRows(O.energyToggles)}</div>`:""}`)}
    ${card(`Stroomprijs vandaag${prices&&prices.length>26?" &amp; morgen":""}`, priceChart(mobile?230:300, mobile?400:1000)+`<div class="row" style="margin-top:14px;gap:8px 22px;flex-wrap:wrap;font-size:16px;color:var(--dim)"><span>Nu <b style="color:#fff">${eur(num(E.priceNow),3)}</b></span>${lo?`<span>Goedkoopst <b style="color:var(--green);white-space:nowrap">${pad(new Date(lo.t).getHours())}:00, ${eur(lo.p,3)}</b></span>`:""}<span>Terug <b style="color:#fff">${eur(num(E.priceFeed),3)}</b></span><span>Gas <b style="color:#fff">${eur(num(E.gasPrice),3)}</b></span></div>`)}
  </div>
  <div class="grid" style="grid-template-columns:${G(ok(st(E.waterToday))?"repeat(6,1fr)":"repeat(5,1fr)","repeat(2,1fr)")};margin-top:18px">
    ${tile("Stroom vandaag", ok(st(E.powerToday))?nl(num(E.powerToday),1)+"<small>kWh</small>":"–", costToday("power"))}
    ${tile("Teruggeleverd", ok(st(E.feedToday))?nl(num(E.feedToday),1)+"<small>kWh</small>":"–",costToday("feed"),"ok")}
    ${tile("Gas vandaag", ok(st(E.gasToday))?nl(num(E.gasToday),2)+"<small>m³</small>":"–", costToday("gas"))}
    ${ok(st(E.waterToday))?tile("Water vandaag", (at(E.waterToday,"unit_of_measurement")==="m³"?nl(num(E.waterToday),2)+"<small>m³</small>":nl(num(E.waterToday),0)+"<small>L</small>"), costToday("water")):""}
    ${tile("Zon morgen", sum(E.fcTomorrow)!=null?nl(sum(E.fcTomorrow),1)+"<small>kWh</small>":"–","verwachting","warn")}
    ${tile("CO₂ net", num(E.co2)!=null?Math.round(num(E.co2))+"<small>g</small>":"–", num(E.fossil)!=null?Math.round(num(E.fossil))+"% fossiel":"")}
  </div>`;
}

function pageBeveiliging(){
  const lock=E.lock, ls=st(lock), alarm=E.alarm, as=st(alarm);
  const cams=[...new Set([...(O.cameras&&O.cameras.length?O.cameras:allStates().filter(id=>id.startsWith("camera.")&&id!==E.radar&&!hidden(id)&&ok(st(id)))),...(O.rtspCameraIds||[])])].filter(id=>st(id)!==undefined);
  const covers=(O.covers&&O.covers.length?O.covers:allStates().filter(id=>id.startsWith("cover.")&&!hidden(id))).filter(id=>st(id)!==undefined);
  const doors=doorIds();
  const vac=E.vacuum, vs=st(vac);
  const VAC={docked:"In het dock",cleaning:"Bezig",returning:"Terug naar dock",idle:"Wacht",paused:"Gepauzeerd",error:"Fout"};
  const confirmLock=confirmState["lock:"+lock];
  return `<div class="cols" style="grid-template-columns:${G("1fr 1fr 1.25fr","1fr")};align-items:start">
    <div style="display:grid;gap:18px">
      ${ls!==undefined?card("Voordeur", `<div class="row" style="gap:20px"><div style="width:84px;height:84px;border-radius:24px;display:grid;place-items:center;background:${ls==="locked"?"rgba(127,224,168,.18)":"rgba(255,198,92,.18)"};color:${ls==="locked"?"var(--green)":"var(--amber)"}"><div style="width:44px;height:44px">${ls==="locked"?ICONS.lock:ICONS.unlock}</div></div>
        <div><div style="font-size:34px;font-weight:650">${ls==="locked"?"Op slot":ls==="unlocked"?"Niet op slot":esc(ls)}</div><div style="color:var(--dim);font-size:15px">${ok(st(E.lockBatt))?"batterij "+num(E.lockBatt)+"%":""}</div></div></div>
        <button class="btn ${ls==="locked"?(confirmLock?"bad":""):"on"}" style="width:100%;margin-top:18px" data-act="lock" data-id="${esc(lock)}">${ls==="locked"?(confirmLock?"Nogmaals tikken: openen":"Ontgrendelen"):"Op slot doen"}</button>`):""}
      ${as!==undefined?card("Alarm", `<div class="seg">${[["armed_home","alarm_arm_home","Thuis"],["armed_away","alarm_arm_away","Afwezig"],["armed_night","alarm_arm_night","Nacht"],["disarmed","alarm_disarm","Uit"]].filter(([s])=>s==="disarmed"||s==="armed_home"||s==="armed_away"||(at(alarm,"supported_features")||0)&4).map(([s,svc,n])=>`<button class="btn ${as===s?"on":""}" data-act="call" data-svc="alarm_control_panel.${svc}" data-id="${esc(alarm)}">${n}</button>`).join("")}</div>`, `<span style="color:${as==="triggered"?"var(--red)":"var(--green)"};letter-spacing:.06em">${({armed_home:"thuis",armed_away:"afwezig",armed_night:"nacht",disarmed:"uit",triggered:"ALARM"})[as]||esc(as)}</span>`):""}
      ${card("Deuren & ramen", doors.length?`<div class="chips" style="flex-wrap:wrap">${doors.map(id=>`<span class="chip" style="cursor:default;${st(id)==="on"?"background:rgba(255,198,92,.22);color:var(--amber)":st(id)==="off"?"":"color:var(--faint)"}">${esc(fname(id))} · ${st(id)==="on"?"open":st(id)==="off"?"dicht":"onbekend"}</span>`).join("")}</div>`:`<div class="empty">${num(E.doorsOpen)?num(E.doorsOpen)+" open":"Alles dicht"}</div>`)}
    </div>
    <div style="display:grid;gap:18px">
      ${covers.length?card("Screens & rolluik", covers.map(id=>{const p=at(id,"current_position"); return `<div class="toggle-row"><div class="t">${esc(fname(id))}<div class="s">${p!=null?p+"% open":({open:"open",closed:"dicht",opening:"gaat open",closing:"gaat dicht"})[st(id)]||esc(st(id))}</div></div>
        <button class="btn small" data-act="call" data-svc="cover.open_cover" data-id="${esc(id)}">${ICONS.up}</button><button class="btn small" data-act="call" data-svc="cover.stop_cover" data-id="${esc(id)}">${ICONS.stop}</button><button class="btn small" data-act="call" data-svc="cover.close_cover" data-id="${esc(id)}">${ICONS.down}</button></div>`;}).join("")):""}
      ${vs!==undefined?card("Robotstofzuiger", `<div class="row" style="justify-content:space-between;margin-bottom:14px"><div style="font-size:28px;font-weight:650;color:${vs==="error"?"var(--red)":vs==="cleaning"?"var(--green)":"#fff"}">${esc(VAC[vs]||vs)}</div><div style="color:var(--dim)">${ok(st(E.vacuumBatt))?num(E.vacuumBatt)+"%":""}</div></div>
        <div class="row" style="gap:10px"><button class="btn" style="flex:1" data-act="call" data-svc="vacuum.start" data-id="${esc(vac)}">${ICONS.play}Start</button><button class="btn" style="flex:1" data-act="call" data-svc="vacuum.pause" data-id="${esc(vac)}">${ICONS.pause}Pauze</button><button class="btn" style="flex:1" data-act="call" data-svc="vacuum.return_to_base" data-id="${esc(vac)}">${ICONS.dock}Dock</button></div>`):""}
      ${st(E.vacation)!==undefined?card("Afwezig", toggleRows([E.vacation])):""}
    </div>
    ${card("Camera's", cams.length?`<div class="grid" style="grid-template-columns:1fr 1fr;gap:12px">${cams.slice().sort((a,c)=>(camUrl(c)?1:0)-(camUrl(a)?1:0)).map(id=>{const u=camUrl(id); return `<div class="cam" data-act="cam" data-id="${esc(id)}"><div class="na">${ok(st(id))&&st(id)!=="idle"?"geen beeld":st(id)==="idle"?"geen recent beeld":"niet bereikbaar"}</div>${u?`<img src="${esc(u)}" alt="" loading="lazy" onerror="this.remove()" style="position:relative">`:""}<div class="lbl">${esc(fname(id))}</div></div>`;}).join("")}</div><div style="font-size:13px;color:var(--faint);margin-top:10px">Tik voor groot beeld</div>`:`<div class="empty">Geen camera's</div>`)}
  </div>`;
}

/* ---------- Media: radio en recent, via Music Assistant ---------- */
let media=null, mediaBusy=false, playerSel=null, starting=null;
const volHold={};
const mediaPlayers = () => { const all=(O.mediaPlayers||[]).filter(id=>st(id)!==undefined), up=all.filter(id=>st(id)!=="unavailable"); return up.length?up:all; };
const playerNow = () => { const p=mediaPlayers(); return p.includes(playerSel)?playerSel:(p.find(id=>st(id)==="playing")||p[0]); };
const mediaNames = () => String(O.radioStations||"").split(/\n/).map(x=>x.replace(/\s*:\s*\S+:\/\/\S+\s*$/,"").trim()).filter(x=>x&&x[0]!=="#").slice(0,6);
const mediaStations = () => media&&media.stations.length ? media.stations : mediaNames().map(name=>({name,uri:"",image:""}));
async function loadMedia(){
  if(mediaBusy) return; mediaBusy=true;
  try{ media = demo ? {ready:true,stations:mediaNames().map(name=>({name,uri:"demo",image:""})),recent:[]} : await hass.callWS({type:"thuis_tv/media"}); }
  catch(e){ media=media||{ready:false,stations:[],recent:[]}; }
  mediaBusy=false; if(alive) render();
}
async function playMedia(uri, type, name){
  const id=playerNow(); if(!id){ toast("Geen speaker ingesteld (Instellingen → Media)", true); return; }
  if(st(id)==="unavailable"){ toast(fname(id)+" is niet bereikbaar", true); return; }
  const mine=starting={name,uri,t:Date.now()}; toast(name+" wordt gestart…"); render();
  if(demo) return;
  try{ await hass.callService("music_assistant","play_media",{media_id:uri,media_type:type,enqueue:"replace"},{entity_id:id}); }
  catch(e){ if(starting===mine) starting=null; toast("Afspelen mislukt: "+(e&&e.message||name), true); render(); return; }
  setTimeout(()=>{ if(starting===mine) starting=null; if(alive) render(); },12000);
  setTimeout(()=>{ if(alive) loadMedia(); },25000);
}
function setVolume(id,pct){ volHold[id]={v:pct,t:Date.now()}; svc("media_player","volume_set",{volume_level:pct/100},{entity_id:id}); setTimeout(()=>{ if(alive) render(); },4200); render(); }
const volOf = id => { const h=volHold[id]; if(h&&Date.now()-h.t<4000) return h.v; const v=at(id,"volume_level"); return v==null?null:Math.round(v*100); };
const normName = t => String(t||"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/x{2,}/g,"xx").replace(/[^a-z0-9]+/g," ").trim();
function stationOn(id){
  if(!["playing","paused","buffering"].includes(st(id))) return -1;
  const uri=at(id,"media_content_id"), names=[at(id,"media_album_name"),at(id,"media_title")].filter(Boolean).map(normName);
  const list=mediaStations(); let i=list.findIndex(x=>x.uri&&x.uri===uri);
  if(i<0) i=list.findIndex(x=>[x.name,x.found].filter(Boolean).some(n=>names.includes(normName(n))));
  return i;
}
const isLiveRadio = id => stationOn(id)>=0 || /(^|[:/])radio\//.test(String(at(id,"media_content_id")||""));
const ART_COL=[["#2f7de0","#6cc5ff"],["#d8432f","#ff9a5c"],["#138a72","#5fe0b8"],["#6b3fd0","#b08cff"],["#c8264f","#ff6f8e"],["#a8761a","#ffd35c"]];
const initials = n => { const w=String(n).replace(/\b(npo|radio)\b/ig," ").trim().split(/\s+/).filter(Boolean); const f=w[0]||String(n).trim()||"?"; return (/^\d+$/.test(f)&&/radio/i.test(n)?"R"+f:w.length>1&&f.length>4?w.map(x=>x[0]).join(""):f).slice(0,4).toUpperCase(); };
function art(name, img, i, size){
  const c=ART_COL[((i%6)+6)%6], t=initials(name), src=img&&hass&&hass.hassUrl?hass.hassUrl(img):img;
  return `<div class="art" style="width:${size}px;height:${size}px;border-radius:${Math.round(size*.22)}px;background:linear-gradient(140deg,${c[0]},${c[1]});font-size:${Math.round(size*(t.length>3?.25:.32))}px"><span>${esc(t)}</span>${src?`<img src="${esc(src)}" alt="" onerror="this.remove()">`:""}</div>`;
}
const EQ=`<span class="eq"><i></i><i></i><i></i><i></i></span>`;
function nowInfo(id){
  const i=stationOn(id), s=i>=0?mediaStations()[i]:null, title=at(id,"media_title"), artist=at(id,"media_artist");
  if(s){ const song=title&&normName(title)!==normName(s.name)&&normName(title)!==normName(s.found)?title:""; return {name:s.name, l1:song, l2:song?artist||"":"", img:s.image||at(id,"entity_picture"), i}; }
  return {name:title||at(id,"media_album_name")||"Er speelt iets", l1:artist||"", l2:title?at(id,"media_album_name")||"":"", img:at(id,"entity_picture"), i:3};
}
// de soundbar zelf (volume, bron, aan/uit); hoort bij de eerste speaker
const soundbar = () => { const b=O.soundbar; return b&&st(b)!==undefined&&st(b)!=="unavailable"?b:null; };
const volId = id => id===(O.mediaPlayers||[])[0]&&soundbar()||id;
const srcHold={};
const srcFamily = s => { const x=String(s||"").toUpperCase(); return /ARC/.test(x)?"ARC":/^WIFI/.test(x)?"WIFI":/^(BT|BLUETOOTH)/.test(x)?"BT":x; };
const srcOf = b => { const h=srcHold[b]; return h&&Date.now()-h.t<8000?h.v:at(b,"source"); };
function soundbarSources(b){
  const have=at(b,"source_list")||[], want=String(O.soundbarSources||"").split(/\n/).map(l=>/^\s*([^:]+?)\s*(?::\s*(.*?))?\s*$/.exec(l)).filter(Boolean).map(m=>({id:m[1],name:m[2]||m[1]}));
  const list=want.filter(x=>!have.length||have.includes(x.id)); return list.length?list:have.map(x=>({id:x,name:x}));
}
function soundbarCard(){
  const b=soundbar(); if(!b) return ""; const on=st(b)!=="off", cur=srcOf(b), list=soundbarSources(b);
  const hit=list.find(x=>x.id===cur)||list.find(x=>srcFamily(x.id)===srcFamily(cur));
  return `<div class="card"><div class="row"><h3 style="margin:0;flex:1">Soundbar</h3>${sw(b,on)}</div>${on&&list.length?`<div class="seg" style="margin-top:14px">${list.map(x=>`<button class="btn ${x===hit?"on":""}" style="flex:1" data-act="source" data-id="${esc(b)}" data-src="${esc(x.id)}">${esc(x.name)}</button>`).join("")}</div>${cur&&!hit?`<div class="s" style="font-size:14px;color:var(--faint);margin-top:10px">Bron nu: ${esc(cur)}</div>`:""}`:""}</div>`;
}
const speakerName = id => mediaPlayers().length>1||!/soundbar/i.test(fname(id)) ? fname(id).trim() : "Soundbar";
function miniPlayer(){
  const id=mediaPlayers().find(p=>st(p)==="playing"); if(!id) return "";
  const n=nowInfo(id);
  return `<div class="card tap-card" data-act="tab" data-tab="media" style="margin-top:18px;padding:14px 16px;cursor:pointer"><div class="row" style="gap:14px">${art(n.name,n.img,n.i,52)}<div style="flex:1;min-width:0"><div class="row" style="gap:9px;font-weight:700;font-size:17px"><span class="cut">${esc(n.name)}</span>${EQ}</div><div class="cut" style="font-size:14px;color:var(--dim)">${esc([n.l1,speakerName(id)].filter(Boolean).join(" · "))}</div></div><button class="btn round" style="width:50px;min-height:50px;flex:none" aria-label="Stoppen" data-act="playpause" data-id="${esc(id)}">${isLiveRadio(id)?ICONS.stop:ICONS.pause}</button></div></div>`;
}
const MTYPE={track:"Nummer",album:"Album",playlist:"Afspeellijst",artist:"Artiest",radio:"Radio",podcast:"Podcast",podcast_episode:"Podcast",audiobook:"Luisterboek",folder:"Map"};
function pageMedia(){
  if(!media&&!mediaBusy) setTimeout(loadMedia,0);
  const ps=mediaPlayers(), id=playerNow(), list=mediaStations();
  if(!id) return card("Media", `<div class="empty">Kies eerst een speaker uit Music Assistant bij Instellingen → Media.</div>`);
  const s=st(id), on=["playing","paused","buffering"].includes(s), cur=stationOn(id), vid=volId(id), v=volOf(vid), sb=soundbar(), tv=sb&&vid===sb&&st(sb)!=="off"&&srcFamily(srcOf(sb))==="ARC";
  if(starting&&((s==="playing"&&cur>=0&&list[cur].name===starting.name)||Date.now()-starting.t>12000)) starting=null;
  const n=starting?{name:starting.name,l1:"wordt gestart…",l2:"",img:(list.find(x=>x.name===starting.name)||{}).image,i:Math.max(0,list.findIndex(x=>x.name===starting.name))}:on?nowInfo(id):null;
  const live=isLiveRadio(id);
  const now=card(n?"Nu te horen":"Media", `<div class="row" style="gap:18px">${n?art(n.name,n.img,n.i,G(120,88)):`<div class="art" style="width:${G(120,88)}px;height:${G(120,88)}px;border-radius:22px;background:rgba(255,255,255,.08);color:var(--faint)"><div style="width:38px;height:38px">${ICONS.note}</div></div>`}
      <div style="flex:1;min-width:0"><div style="font-size:${G("30px","24px")};font-weight:750;line-height:1.15;overflow-wrap:anywhere">${n?esc(n.name):tv?"TV-geluid":s==="unavailable"?"Speaker niet bereikbaar":"Er speelt niets"}</div>
      ${n&&n.l1?`<div style="font-size:${G("19px","16px")};color:var(--dim);margin-top:5px;line-height:1.3">${esc(n.l1)}${n.l2?`<br>${esc(n.l2)}`:""}</div>`:!n&&s!=="unavailable"?`<div style="font-size:16px;color:var(--dim);margin-top:5px">Kies een zender</div>`:""}
      <div style="font-size:14px;color:var(--green);margin-top:6px;font-weight:600">${esc(speakerName(id))}</div></div>
      ${on?`<button class="btn round" style="background:#fff;color:#0b1426;flex:none" aria-label="${s==="playing"?"Stoppen":"Afspelen"}" data-act="playpause" data-id="${esc(id)}">${s==="playing"?(live?ICONS.stop:ICONS.pause):ICONS.play}</button>`:""}</div>
    ${v!=null&&(s!=="unavailable"||vid!==id)?`<div class="row" style="gap:16px;margin-top:20px"><div style="width:24px;height:24px;flex:none;color:var(--dim)">${ICONS.speaker}</div><div class="vol" data-vol="${esc(vid)}"><div class="track"><div class="fill" style="width:${v}%"></div></div></div><div style="width:52px;text-align:right;font-weight:700">${v}%</div></div>`:""}`, s==="playing"&&!starting?EQ:"");
  const speakers=ps.length>1?card("Speaker", `<div class="chips" style="flex-wrap:wrap">${ps.map(p=>`<button class="chip" data-act="player" data-id="${esc(p)}" style="${p===id?"background:rgba(127,224,168,.22);color:var(--green)":""}">${esc(fname(p).trim())}${st(p)==="playing"?" ♪":""}</button>`).join("")}</div>`):"";
  const fav=card("Favoriete zenders", `<div class="stations" style="grid-template-columns:repeat(${G(Math.max(4,list.length),3)},minmax(0,1fr))">${list.map((x,i)=>`<button class="station ${starting?(starting.name===x.name?"on":""):i===cur?"on":""} ${media&&!x.uri?"na":""}" data-act="radio" data-i="${i}">${art(x.name,x.image,i,G(72,60))}<span>${esc(x.name)}</span></button>`).join("")}</div>${media&&!media.ready?`<div class="empty" style="margin-top:8px">Music Assistant is niet bereikbaar.</div>`:""}`);
  const rec=O.mediaRecent===false?"":card("Recent afgespeeld", !media?`<div class="empty">Wordt opgehaald…</div>`:media.recent.length?`<div style="display:grid;gap:4px">${media.recent.map((x,i)=>`<button class="recent" data-act="recent" data-i="${i}">${art(x.name,x.image,i+3,50)}<span class="tx"><b class="cut">${esc(x.name)}</b><small class="cut">${esc([MTYPE[x.type]||"",x.sub].filter(Boolean).join(" · "))}</small></span><span class="go">${ICONS.play}</span></button>`).join("")}</div>`:`<div class="empty">Nog niets te laten zien uit Music Assistant.</div>`);
  return `<div class="cols" style="grid-template-columns:${G("1.25fr 1fr","1fr")};align-items:start"><div style="display:grid;gap:${G(18,12)}px">${now}${soundbarCard()}${speakers}${fav}</div>${rec}</div>`;
}

const PAGES = {overzicht:pageOverzicht, licht:pageLicht, klimaat:pageKlimaat, energie:pageEnergie, media:pageMedia, beveiliging:pageBeveiliging};
function renderTabs(){ const tb=$("#tabs"); if(!tb) return; tb.innerHTML = TABS.map(t=>`<button class="${t.id===tab?"on":""}" data-act="tab" data-tab="${t.id}">${ICONS[t.icon]}<span>${mobile&&t.id==="beveiliging"?"Veilig":t.name}</span></button>`).join(""); }
let lastPage = "";
function render(force){
  if(drag && drag.moved) return;               // niet herbouwen tijdens dimmen
  const c=$("#content"); if(!c) return;
  let html; try { html = `<div class="page${force?"":" still"}">`+PAGES[tab]()+`</div>`; } catch(e){ console.error(e); html=`<div class="card">Fout: ${esc(e.message)}</div>`; }
  if(html===lastPage) return; lastPage=html;
  const keep={}; c.querySelectorAll(".cam[data-id] img").forEach(i=>{ if(i.complete&&i.naturalWidth) keep[i.closest(".cam").dataset.id]=i; });
  const top=c.scrollTop; c.innerHTML=html; c.scrollTop=top; syncAnim(c);
  // camerabeelden laten staan; een nieuw beeld pas tonen als het binnen is
  c.querySelectorAll(".cam[data-id]").forEach(el=>{ const old=keep[el.dataset.id], nw=el.querySelector("img"); if(!old) return;
    const src=nw?nw.getAttribute("src"):null; if(nw) nw.replaceWith(old); else el.appendChild(old);
    if(src&&old.getAttribute("src")!==src){ const pre=new Image(); pre.onload=()=>{ old.src=src; }; pre.src=src; } });
  if(!force) { const p=c.firstElementChild; if(p) p.style.animation="none"; }
}
function setTab(t){ tab=t; priceSel=null; monthSel=null; monthDay=null; if(t==="media") loadMedia(); if(t==="energie"){ loadReminders(); if(O.monthOverview!==false) loadMonth(thisMonth()); } try{ localStorage.setItem("thuisBedieningTab",t); }catch(e){} renderTabs(); lastPage=""; const c=$("#content"); if(c) c.scrollTop=0; render(true); }

function fitB(){
  const host=root.host; const w=host.clientWidth||1600; const top=host.getBoundingClientRect().top;
  const fixed=getComputedStyle(host).position==="fixed";
  const avail=Math.max(320, (fixed?host.clientHeight||innerHeight:innerHeight-Math.max(0,top)));
  if(!fixed) host.style.height=avail+"px"; else host.style.removeProperty("height");
  const wrapTop=parseFloat(getComputedStyle($("#wrap")).top)||0; 
  const wasMobile=mobile; mobile = w < 760 && avail > w*1.15;   // smal en staand
  const VW = mobile ? 440 : 1600;
  const s=w/VW, H=Math.max(mobile?640:700, (avail-wrapTop)/s);
  const stg=$("#stage"); stg.classList.toggle("m",mobile);
  // veilige zone bovenin (iPhone-notch/statusbalk) omgerekend naar virtuele pixels
  let probe=$("#sat-probe"); if(!probe){ probe=document.createElement("div"); probe.id="sat-probe"; probe.style.cssText="position:absolute;visibility:hidden;padding-top:env(safe-area-inset-top,0px)"; root.appendChild(probe); }
  const inApp=/Home ?Assistant/i.test(navigator.userAgent)||!!(window.externalApp||(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.getExternalAuth));
  const sat=parseFloat(getComputedStyle(probe).paddingTop)||0;
  stg.classList.toggle("inapp",inApp);
  stg.style.setProperty("--sat", (sat/(w/VW))+"px");
  stg.style.width=VW+"px"; stg.style.height=H+"px"; stg.style.transform=`translate(-50%,-50%) scale(${s})`;
  const mill=$("#mill"); if(mill){ mill.setAttribute("preserveAspectRatio","xMidYMid slice"); mill.setAttribute("width",String(VW)); mill.setAttribute("height",String(Math.round(H))); }
  // tabs: in de topbalk (tablet) of als balk onderin (telefoon)
  const tabs=$("#tabs"), bar=$("#topbar"), clock=$("#clock"), ui=$("#ui");
  if(tabs&&bar&&ui){ if(mobile&&tabs.parentNode!==ui) ui.appendChild(tabs); else if(!mobile&&tabs.parentNode!==bar) bar.insertBefore(tabs, clock); }
  if(wasMobile!==mobile){ lastPage=""; renderTabs(); render(true); }
}
let renderQueuedB=false;
function onHassB(h){
  hass=h; const live=$("#live"); if(live) live.classList.toggle("off", !(h&&h.connected!==false));
  if(renderQueuedB) return; renderQueuedB=true; setTimeout(()=>{ renderQueuedB=false; if(alive) render(); },700);
}
function startB(){
  // tik op de klok: naar de instellingen van Thuis TV
  const clk=root.querySelector("#clock"); if(clk){ clk.style.cursor="pointer"; clk.title="Instellingen"; clk.addEventListener("click",ev=>{ ev.stopPropagation();
    if(demo){ toast("Instellingen (demo)"); return; }
    history.pushState(null,"","/config/integrations/integration/thuis_tv"); window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:false}})); }); }
  const t2=root.querySelector("#brand .t2"); if(t2) t2.innerHTML="<span class=hn>HOME ASSISTANT · </span>v"+THUIS_TV_VERSION;
  const logo=root.querySelector("#brand .logo"); if(logo){ logo.style.cursor="pointer"; logo.title="Menu"; logo.addEventListener("click",ev=>{ ev.stopPropagation(); root.host.dispatchEvent(new CustomEvent("thuis-menu")); }); }
  $("#brandName").textContent=CONFIG.houseName;
  fitB(); tickClock(); renderTabs();
  if(demoMode){ loadDemo(); $("#live").classList.add("off"); }
  drawSky(); render(true); buildTicker(); raf(tickAnim);
  every(()=>{ if(!demo) refreshData().then(()=>render()); },15*60000); every(()=>buildTicker(),5*60000);
  every(()=>{ if(tab==="beveiliging"&&!camId) { lastPage=""; render(); } }, 20000); // camerabeelden verversen
  every(()=>{ if(tab==="media") loadMedia(); if(tab==="energie"){ loadReminders(); if(O.monthOverview!==false) loadMonth(thisMonth()); } }, 60000); loadReminders();
  const early=()=>{ if(O.monthOverview!==false&&new Date().getDate()<=3) [-1,-2,-13].forEach(d=>loadMonth(mShift(thisMonth(),d))); }; early(); every(early,30*60000); if(tab==="energie"&&O.monthOverview!==false) loadMonth(thisMonth()); setTimeout(()=>{ if(alive&&!media) loadMedia(); },2500);
  // vanuit een melding: ?aandacht=1 → Overzicht, naar het blok Aandacht
  const deepLink=()=>{ let q; try{ q=new URLSearchParams(location.search); }catch(e){ return; } if(!q.has("aandacht")) return;
    q.delete("aandacht"); try{ history.replaceState(history.state,"",location.pathname+(q.toString()?"?"+q:"")); }catch(e){}
    if(tab!=="overzicht") setTab("overzicht"); setTimeout(()=>{ const el=$("#aandacht"); if(el){ el.scrollIntoView({behavior:"smooth",block:"start"}); el.classList.add("flash"); setTimeout(()=>el.classList.remove("flash"),2200); } },350); };
  deepLink(); window.addEventListener("location-changed",()=>setTimeout(deepLink,50)); window.addEventListener("popstate",deepLink); every(deepLink,2000);
  refreshData().then(()=>{ if(alive){ render(); drawSky(); } });
  root.addEventListener("click",onClickB); root.addEventListener("pointerdown",onPointerDown);
  root.addEventListener("pointermove",onPointerMove,{passive:false}); root.addEventListener("pointerup",onPointerUp); root.addEventListener("pointercancel",()=>{drag=null;});
}
function stopB(){ alive=false; timers.forEach(clearInterval); clearInterval(camTimer); }
return {start:startB, stop:stopB, onHass:onHassB, fit:fitB};

}

class ThuisBaseCard extends HTMLElement {
  constructor(){ super(); this._config={}; this._ro=null; }
  static getStubConfig(){ return {}; }
  setConfig(c){ this._config=c||{}; if(this._engine) this._restart(); }
  getCardSize(){ return 12; }
  getGridOptions(){ return {columns:"full", rows:8}; }
  set hass(h){ this._hass=h; if(this._engine) this._engine.onHass(h); else if(this.isConnected) this._boot(); }
  get hass(){ return this._hass; }
  connectedCallback(){ if(!this._engine && (this._hass||this._config.demo)) this._boot(); }
  disconnectedCallback(){ this._teardown(); this._hideHeader(false); this._fullscreen(false); document.documentElement.style.removeProperty("--header-height"); }
  // Verbergt de kopregel van HA op dit dashboard (los van Kiosk Mode). ?disable_km toont hem weer.
  // Werkt door langs alle schaduw-DOM-lagen omhoog te lopen en de balk met de menuknop te verbergen.
  _hideHeader(on){
    try{
      if(on && new URLSearchParams(location.search).has("disable_km")) on=false;
      if(!on){ (this._hidden||[]).forEach(([el,prev])=>{ el.style.display=prev; }); this._hidden=[]; (this._hiddenStyles||[]).forEach(s=>s.remove()); this._hiddenStyles=[]; (this._hiddenHosts||[]).forEach(h=>h.style.removeProperty("--header-height")); this._hiddenHosts=[]; return; }
      this._hidden=this._hidden||[]; this._hiddenStyles=this._hiddenStyles||[]; this._hiddenHosts=this._hiddenHosts||[];
      let node=this, found=false;
      for(let i=0;i<30&&node;i++){
        const r=node.getRootNode&&node.getRootNode(); if(!r) break;
        const scope = r;                                 // shadowRoot of document
        const btn = scope.querySelector && (scope.querySelector("ha-menu-button, ha-icon-button[slot=navigationIcon]") || (scope.host && scope.host.localName==="hui-root" ? scope.querySelector(".header .toolbar, .header") : null));
        if(btn){
          const bar = [".header","header","ha-top-app-bar-fixed","ha-top-app-bar","mwc-top-app-bar-fixed","app-header",".toolbar"].map(q=>btn.closest(q)).find(Boolean) || btn.parentElement;
          if(bar && !this._hidden.some(([e])=>e===bar)){ this._hidden.push([bar, bar.style.display]); bar.style.setProperty("display","none","important"); }
          if(!scope.getElementById || !scope.getElementById("thuis-hide-header")){
            const st=document.createElement("style"); st.id="thuis-hide-header";
            st.textContent="#view,hui-view-container,hui-view,.content,[slot=appContent]{padding-top:env(safe-area-inset-top,0px)!important;margin-top:0!important}";
            (scope.head||scope).appendChild(st); this._hiddenStyles.push(st);
          }
          if(scope.host){ scope.host.style.setProperty("--header-height","0px"); this._hiddenHosts.push(scope.host); }
          found=true;
        }
        if(!r.host) break; node=r.host;
      }
      document.documentElement.style.setProperty("--header-height","0px");
      if(!found && !this._hhLogged){ this._hhLogged=true; console.warn("thuis-tv: geen HA-kopregel gevonden om te verbergen"); }
      return found;
    }catch(e){ console.warn("thuis-tv: kopregel verbergen mislukt",e); }
  }
  // Volledig scherm: de kaart ligt vast over de pagina (en dus over de kopregel van HA).
  // Een vast-gedockte zijbalk (iPad/computer) blijft zichtbaar.
  _fullscreen(on){
    this._fs=on;
    if(!on){ if(this._portal){ this._portal.remove(); this._portal=null; } if(this._fsResize){ removeEventListener("resize",this._fsResize); this._fsResize=null; } return; }
    this._fsResize=this._fsResize||(()=>{ this._placeFixed(); this._engine&&this._engine.fit(); });
    addEventListener("resize",this._fsResize);
    this._placeFixed();
  }
  _placeFixed(){
    if(!this._fs) return;
    // linkerrand = breedte van een gedockte zijbalk; die meten we aan de ouder (die blijft in de flow)
    const el=this._portal; if(!el) return;
    // linkerrand = breedte van een vast gedockte zijbalk (iPad/computer); gemeten aan de plaatshouder
    let left=0; if(innerWidth>=870){ left=Math.max(0,Math.round(this.getBoundingClientRect().left)); }
    Object.assign(el.style,{position:"fixed",top:"0px",left:left+"px",right:"0px",bottom:"0px",width:"auto",height:"auto",zIndex:this._menuWatch?"0":"2147483000",display:"block",background:"#0b1622",isolation:"isolate"});
  }
  _teardown(){ clearInterval(this._menuWatch); if(this._engine) this._engine.stop(); this._engine=null; if(this._portal){ this._portal.remove(); this._portal=null; } if(this._ro) this._ro.disconnect(); this._ro=null; }
  _restart(){ this._teardown(); this._boot(); }
  async _boot(){
    if(this._booting) return; this._booting=true;
    let opts={};
    if(this._hass && !this._config.demo){
      try{ const r=await this._hass.callWS({type:"thuis_tv/config"}); opts=(r&&r.options)||{}; }
      catch(e){ console.warn("thuis-tv: integratie-instellingen niet gevonden, standaardwaarden gebruikt",e); }
    }
    opts={...opts, ...(this._config.options||{})};
    const hide = this._config.hide_header!=null ? this._config.hide_header : (opts.hide_header!=null ? opts.hide_header : true);
    const full = !!hide && !new URLSearchParams(location.search).has("disable_km") && !this._config.demo;
    if(!this.shadowRoot) this.attachShadow({mode:"open"});
    let root;
    if(full){
      // Volledig scherm: het dashboard staat in een eigen laag direct in <body>, buiten de opmaak van HA,
      // zodat de kopregel er nooit overheen kan. De kaart zelf blijft als (lege) plaatshouder staan.
      this.shadowRoot.innerHTML="";
      this.style.display="block"; this.style.height="1px";
      this._portal=document.createElement("div"); this._portal.className="thuis-tv-portal";
      document.body.appendChild(this._portal);
      root=this._portal.attachShadow({mode:"open"});
      this._portal.addEventListener("thuis-menu",()=>this._openHaMenu());
    } else {
      this.style.removeProperty("height");
      root=this.shadowRoot;
    }
    root.innerHTML=this._html()+`<style>.thuis-menu{position:absolute;left:16px;top:16px;z-index:50;min-width:280px;max-height:80vh;overflow:auto;background:rgba(14,24,38,.97);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:8px;box-shadow:0 20px 60px rgba(0,0,0,.5);font-family:Inter,Roboto,system-ui,sans-serif}
      .thuis-menu a{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:12px;color:#fff;text-decoration:none;font-size:17px;font-weight:600}
      .thuis-menu a:active,.thuis-menu a:hover{background:rgba(255,255,255,.1)} .thuis-menu a.cur{color:#7fe0a8}
      .thuis-menu .sep{height:1px;background:rgba(255,255,255,.1);margin:6px 8px}</style>`;
    this._root=root;
    this._engine=this._factory()(root, opts, ()=>this._hass, !!this._config.demo);
    this._engine.start();
    this._fullscreen(full);
    if(!full) [0,300,1000,2500,5000].forEach(t=>setTimeout(()=>{ if(this.isConnected){ this._hideHeader(!!hide); this._engine&&this._engine.fit(); } },t));
    [300,1200].forEach(t=>setTimeout(()=>{ if(this.isConnected){ this._placeFixed(); this._engine&&this._engine.fit(); } },t));
    this._ro=new ResizeObserver(()=>{ this._placeFixed(); this._engine&&this._engine.fit(); }); this._ro.observe(this);
    this._booting=false;
  }
  // Het gewone menu (zijbalk) van Home Assistant openen. Het dashboard zakt zolang even onder het menu.
  _haDrawer(){ try{ const main=document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main"); return main?.shadowRoot?.querySelector("ha-drawer")||null; }catch(e){ return null; } }
  _openHaMenu(){
    const drawer=this._haDrawer();
    if(!drawer){ this._toggleMenu(); return; }   // onbekende HA-opbouw: eigen menu als reserve
    // vanaf de kaart zelf (die in de HA-pagina staat), zodat het event bij HA aankomt
    this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:true,composed:true}));
    [60,300,650].forEach(t=>setTimeout(()=>{ this._placeFixed(); this._engine&&this._engine.fit(); },t));   // gedockte zijbalk in/uitgeklapt
    setTimeout(()=>{
      if(!drawer.open||!this._portal) return;      // gedockte zijbalk: niets af te dekken
      this._portal.style.zIndex="0";               // modaal menu (telefoon/iPad staand): dashboard eronder
      clearInterval(this._menuWatch);
      this._menuWatch=setInterval(()=>{ if(!drawer.open||!this._portal){ clearInterval(this._menuWatch); this._menuWatch=null; this._placeFixed(); } },250);
    },120);
  }
  // Eigen menu (reserve als de HA-zijbalk niet te vinden is): dashboards en instellingen
  _toggleMenu(){
    const root=this._root; if(!root) return;
    const old=root.querySelector(".thuis-menu"); if(old){ old.remove(); return; }
    const h=this._hass||{}; const panels=Object.values(h.panels||{});
    const cur=location.pathname.split("/")[1];
    const dash=panels.filter(p=>p.component_name==="lovelace"&&p.url_path&&p.title!==null).sort((a,b)=>String(a.title||a.url_path).localeCompare(String(b.title||b.url_path)));
    const extra=[["energy","Energie"],["map","Kaart"],["logbook","Logboek"],["history","Geschiedenis"],["config","Instellingen"]].filter(([u])=>h.panels?h.panels[u]:u==="config");
    const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
    const link=(url,t)=>`<a href="/${esc(url)}" data-url="${esc(url)}" class="${url===cur?"cur":""}">${esc(t)}</a>`;
    const m=document.createElement("div"); m.className="thuis-menu";
    m.innerHTML=dash.map(p=>link(p.url_path, p.title||p.url_path)).join("")+`<div class="sep"></div>`+extra.map(([u,t])=>link(u,t)).join("");
    m.addEventListener("click",ev=>{ const a=ev.target.closest("a"); if(!a) return; ev.preventDefault(); ev.stopPropagation(); m.remove();
      history.pushState(null,"","/"+a.dataset.url); window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:false}})); });
    root.querySelector("#wrap").appendChild(m);
    setTimeout(()=>{ const close=ev=>{ if(!m.contains(ev.composedPath()[0])){ m.remove(); root.removeEventListener("click",close,true); } }; root.addEventListener("click",close,true); },0);
  }
}
class ThuisTvCard extends ThuisBaseCard {
  _html(){ return `<style>${THUIS_TV_CSS}</style>${THUIS_TV_MARKUP}`; }
  _factory(){ return thuisTvEngine; }
}
class ThuisBedieningCard extends ThuisBaseCard {
  getGridOptions(){ return {columns:"full", rows:10}; }
  _html(){ return `<style>${THUIS_TV_CSS}${THUIS_BEDIENING_CSS}</style>${THUIS_BEDIENING_MARKUP}`; }
  _factory(){ return thuisBedieningEngine; }
}
window.customCards = window.customCards || [];
if(!customElements.get("thuis-tv-card")) {
  customElements.define("thuis-tv-card", ThuisTvCard);
  window.customCards.push({type:"thuis-tv-card", name:"Thuis TV", description:"Ambient TV-dashboard met scènes voor klimaat, energie, weer en huis.", preview:false});
  console.info("%c THUIS TV %c v"+THUIS_TV_VERSION+" ","background:#1f6fd1;color:#fff;font-weight:700","background:#222;color:#fff");
}
if(!customElements.get("thuis-bediening-card")) {
  customElements.define("thuis-bediening-card", ThuisBedieningCard);
  window.customCards.push({type:"thuis-bediening-card", name:"Thuis Bediening", description:"Bedieningsdashboard in Thuis TV-stijl: licht, klimaat, energie en beveiliging.", preview:false});
}
