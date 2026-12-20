#!/usr/bin/env python3
"""Bouwt custom_components/thuis_tv/frontend/thuis-tv.js uit src/.

src/tv.html            – losse TV-pagina (ook bruikbaar zonder integratie); stijl, opmaak en scènes
src/shared_data.js     – data uit HA ophalen (weer, prijzen, statistiek, nieuws)
src/engine_preamble.js – opties → entities/CONFIG
src/bediening.css/js   – het bedieningsdashboard
src/card_template.js   – Lovelace-kaarten
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "custom_components" / "thuis_tv"))
from const import OPTIONS, VERSION  # noqa: E402

src = ROOT / "src"
html = (src / "tv.html").read_text()
css = re.search(r"<style>(.*?)</style>", html, re.S).group(1)
css = css.replace("html,body{width:100%;height:100%;background:#000;overflow:hidden;cursor:none}\n", "")
css = css.replace('body{font-family:Inter,Roboto,"Segoe UI",system-ui,sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased}',
                  ':host{display:block;position:relative;width:100%;overflow:hidden;background:#000;font-family:Inter,Roboto,"Segoe UI",system-ui,sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased;user-select:none}\n#wrap{position:absolute;inset:0;overflow:hidden}')
css = css.replace(":root{", ":host{")
markup = re.search(r'(<div id="stage">.*?</div>\n)\n<script>', html, re.S).group(1)
script = re.search(r"<script>(.*?)</script>", html, re.S).group(1)

def between(a, b):
    return script[script.index(a):script.index(b)]

A = between("/* ===================== helpers", "/* ===================== Home Assistant websocket")
B = between("/* ===================== demo-data", "/* ===================== start")
reps = [
    ('const $ = s => document.querySelector(s);', 'const $ = s => root.querySelector(s);'),
    ('const st = id => S[id] ? S[id].s : undefined;', 'const ent = id => { if(!id) return undefined; if(demo) return S[id]; const o=hass&&hass.states[id]; return o?{s:o.state,a:o.attributes,lc:o.last_changed}:undefined; };\nconst st = id => { const e=ent(id); return e?e.s:undefined; };'),
    ('const at = (id,k) => S[id] && S[id].a ? S[id].a[k] : undefined;', 'const at = (id,k) => { const e=ent(id); return e&&e.a?e.a[k]:undefined; };'),
    ('const E = CONFIG.e;', ''),
    ('CONFIG.base + pic + (pic.includes("?")?"&":"?") + "t=" + Date.now()', '(hass&&hass.hassUrl?hass.hassUrl(pic):pic) + (pic.includes("?")?"&":"?") + "t=" + Math.floor(Date.now()/60000)'),
    ('document.addEventListener("keydown",e=>{', 'const onKey = (e=>{'),
    ('document.addEventListener("click",e=>{ step(e.clientX>innerWidth/2?1:-1); });', 'const onClick = (e=>{ const r=root.host.getBoundingClientRect(); step(e.clientX>r.left+r.width/2?1:-1); });'),
    ('function fit(){ const s=Math.min(innerWidth/1920,innerHeight/1080); $("#stage").style.transform=`translate(-50%,-50%) scale(${s})`; }\naddEventListener("resize",fit);',
     'function fit(){ const host=root.host; const w=host.clientWidth||1920; const fixed=getComputedStyle(host).position==="fixed"; let h; if(fixed){ host.style.removeProperty("height"); h=host.clientHeight||innerHeight; } else { const top=host.getBoundingClientRect().top; const avail=Math.max(200,innerHeight-Math.max(0,top)); h=Math.min(w*9/16,avail); host.style.height=h+"px"; } const s=Math.min(w/1920,h/1080); $("#stage").style.transform=`translate(-50%,-50%) scale(${s})`; }'),
    ('num("sensor.sun_solar_azimuth")', 'num(E.sunAzimuth)'),
    ('num("sensor.openweathermap_cloud_coverage")', 'num(E.cloudCover)'),
    ('set("sensor.sun_solar_azimuth",', 'set(E.sunAzimuth,'),
    ('set("sensor.openweathermap_cloud_coverage",45)', 'set(E.cloudCover,45)'),
    ('const active = () => SCENES.map((s,i)=>i).filter(i=>!SCENES[i].skip||!SCENES[i].skip());',
     'const active = () => { const known=O.scenesKnown||[]; const l=SCENES.map((s,i)=>i).filter(i=>(!CONFIG.scenes||!CONFIG.scenes.length||CONFIG.scenes.includes(SCENES[i].id)||(known.length&&!known.includes(SCENES[i].id))) && (!SCENES[i].skip||!SCENES[i].skip())); return l.length?l:[0]; };'),
    ('demo=true; CONFIG.base="";', 'demo=true;'),
]
for a, b in reps:
    assert (A + B).count(a) >= 1, a[:60]
    A = A.replace(a, b); B = B.replace(a, b)
A = A.replace("setInterval(", "every(").replace("requestAnimationFrame(", "raf(")
B = B.replace("setInterval(", "every(")

# Bediening: eigen topbalk met tabs; sky/molen/wolken/lichtkrant gedeeld
bmarkup = markup
bmarkup = bmarkup.replace('<div id="brand">', '<div id="topbar"><div id="brand">', 1)
bmarkup = re.sub(r'<div id="clock">.*?</div></div>', lambda m: '<div id="tabs"></div>' + m.group(0) + '</div>', bmarkup, count=1, flags=re.S)
bmarkup = re.sub(r'\s*<div id="scenes"></div>\s*<div id="dots"></div>\s*<div id="paused">.*?</div>\s*<div id="progress"></div>', '\n    <div id="content"></div>', bmarkup, flags=re.S)
bmarkup = bmarkup.replace('<div id="msg"></div>', '<div id="overlay" data-act="closecam"></div><div id="toast"></div>')
assert 'id="tabs"' in bmarkup and 'id="content"' in bmarkup and 'id="toast"' in bmarkup, bmarkup

camel = lambda k: re.sub(r"_([a-z0-9])", lambda m: m.group(1).upper(), k)
defaults = {camel(k): d for _, k, _, d in OPTIONS}
out = (src / "card_template.js").read_text()
for key, val in {
    "@@VERSION@@": VERSION,
    "@@DEFAULTS@@": json.dumps(defaults, ensure_ascii=False),
    "@@CSS@@": json.dumps(css),
    "@@MARKUP@@": json.dumps('<div id="wrap">' + markup + "</div>"),
    "@@BCSS@@": json.dumps((src / "bediening.css").read_text()),
    "@@BMARKUP@@": json.dumps('<div id="wrap">' + bmarkup + "</div>"),
    "@@PREAMBLE@@": (src / "engine_preamble.js").read_text(),
    "@@SHARED@@": A + "\n" + B + "\n" + (src / "shared_data.js").read_text(),
    "@@BEDIENING@@": (src / "bediening.js").read_text(),
}.items():
    out = out.replace(key, val)
dest = ROOT / "custom_components" / "thuis_tv" / "frontend" / "thuis-tv.js"
dest.write_text(out)
print(f"{dest.relative_to(ROOT)}: {len(out)} bytes")
