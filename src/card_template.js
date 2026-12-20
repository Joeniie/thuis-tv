/*! Thuis TV kaarten v@@VERSION@@ — https://github.com/Joeniie/thuis-tv
 *  GEGENEREERD door tools/build.py uit src/ — niet met de hand bewerken. */
const THUIS_TV_VERSION = "@@VERSION@@";
const THUIS_TV_DEFAULTS = @@DEFAULTS@@;
const THUIS_TV_CSS = @@CSS@@;
const THUIS_TV_MARKUP = @@MARKUP@@;
const THUIS_BEDIENING_CSS = @@BCSS@@;
const THUIS_BEDIENING_MARKUP = @@BMARKUP@@;

function thuisTvEngine(root, opts, getHass, demoMode) {
@@PREAMBLE@@
@@SHARED@@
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
@@PREAMBLE@@
@@SHARED@@
@@BEDIENING@@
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
  disconnectedCallback(){ this._teardown(); this._hideHeader(false); }
  // Verbergt de kopregel van HA op dit dashboard (los van Kiosk Mode). ?disable_km toont hem weer.
  _hideHeader(on){
    try{
      if(on && new URLSearchParams(location.search).has("disable_km")) on=false;
      let n=this, hr=null;
      for(let i=0;i<25&&n;i++){ const r=n.getRootNode&&n.getRootNode(); if(!r||!r.host) break; n=r.host; if(n.localName==="hui-root"){ hr=n; break; } }
      if(!hr) hr=this._huiRoot; if(!hr||!hr.shadowRoot) return; this._huiRoot=hr;
      let st=hr.shadowRoot.getElementById("thuis-hide-header");
      if(!on){ if(st) st.remove(); hr.style.removeProperty("--header-height"); return; }
      if(!st){ st=document.createElement("style"); st.id="thuis-hide-header"; hr.shadowRoot.appendChild(st); }
      st.textContent=".header,.toolbar,app-header,app-toolbar,ha-app-layout>[slot=header]{display:none!important}"+
        "#view,hui-view-container,hui-view{padding-top:env(safe-area-inset-top,0px)!important;margin-top:0!important;min-height:100vh!important}";
      hr.style.setProperty("--header-height","0px");
    }catch(e){ console.warn("thuis-tv: kopregel verbergen mislukt",e); }
  }
  _teardown(){ if(this._engine) this._engine.stop(); this._engine=null; if(this._ro) this._ro.disconnect(); this._ro=null; }
  _restart(){ this._teardown(); this._boot(); }
  async _boot(){
    if(this._booting) return; this._booting=true;
    let opts={};
    if(this._hass && !this._config.demo){
      try{ const r=await this._hass.callWS({type:"thuis_tv/config"}); opts=(r&&r.options)||{}; }
      catch(e){ console.warn("thuis-tv: integratie-instellingen niet gevonden, standaardwaarden gebruikt",e); }
    }
    opts={...opts, ...(this._config.options||{})};
    if(!this.shadowRoot) this.attachShadow({mode:"open"});
    this.shadowRoot.innerHTML=this._html();
    this._engine=this._factory()(this.shadowRoot, opts, ()=>this._hass, !!this._config.demo);
    this._engine.start();
    const hide = this._config.hide_header!=null ? this._config.hide_header : (opts.hide_header!=null ? opts.hide_header : true);
    this._hideHeader(!!hide); setTimeout(()=>{ this._hideHeader(!!hide); this._engine&&this._engine.fit(); },400);
    this._ro=new ResizeObserver(()=>this._engine&&this._engine.fit()); this._ro.observe(this);
    this._booting=false;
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
