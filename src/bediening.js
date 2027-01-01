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
