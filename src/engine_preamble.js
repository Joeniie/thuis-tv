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
