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
