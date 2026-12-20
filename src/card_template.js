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
    if(!on){ ["position","top","left","right","bottom","z-index","width","height"].forEach(p=>this.style.removeProperty(p)); if(this._fsResize){ removeEventListener("resize",this._fsResize); this._fsResize=null; } return; }
    this._fsResize=this._fsResize||(()=>{ this._placeFixed(); this._engine&&this._engine.fit(); });
    addEventListener("resize",this._fsResize);
    this._placeFixed();
  }
  _placeFixed(){
    if(!this._fs) return;
    // linkerrand = breedte van een gedockte zijbalk; die meten we aan de ouder (die blijft in de flow)
    let left=0; const par=this.parentElement||(this.getRootNode()&&this.getRootNode().host);
    if(par&&innerWidth>=870){ left=Math.max(0,Math.round(par.getBoundingClientRect().left)); }
    Object.assign(this.style,{position:"fixed",top:"0px",left:left+"px",right:"0px",bottom:"0px",width:"auto",height:"auto",zIndex:"5"});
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
    // HA tekent de kopregel soms later: een paar keer opnieuw proberen
    this._fullscreen(!!hide && !new URLSearchParams(location.search).has("disable_km"));
    [0,300,1000,2500,5000].forEach(t=>setTimeout(()=>{ if(this.isConnected){ this._hideHeader(!!hide); this._placeFixed(); this._engine&&this._engine.fit(); } },t));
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
