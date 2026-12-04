export const evidence=[{id:"map",zone:"city",label:"Mapa das ruas",x:0,z:17},{id:"sign",zone:"city",label:"Placa de orientação",x:24,z:14},{id:"plan",zone:"school",label:"Planta da escola",x:0,z:5},{id:"park",zone:"park",label:"Mapa das áreas verdes",x:0,z:6}];
export function createQuests(storage=null){
 const key="P01-missions-v1",valid=new Set(evidence.map(e=>e.id));let ids=new Set(),checkpoint="city";
 try{const saved=JSON.parse(storage?.getItem(key)||"null");if(saved?.version===1&&Array.isArray(saved.ids)){ids=new Set(saved.ids.filter(x=>valid.has(x)));if(["city","school","park"].includes(saved.checkpoint)&&allowed(saved.checkpoint))checkpoint=saved.checkpoint}}catch{}
 function allowed(zone){return zone==="city"||(zone==="school"&&ids.has("map")&&ids.has("sign"))||(zone==="park"&&ids.has("map")&&ids.has("sign")&&ids.has("plan"))}
 function persist(){try{storage?.setItem(key,JSON.stringify({version:1,ids:[...ids],checkpoint}));return Boolean(storage)}catch{return false}}
 function state(){return {ids:[...ids],checkpoint,stage:!allowed("school")?1:!allowed("park")?2:!ids.has("park")?3:4,complete:evidence.every(e=>ids.has(e.id))}}
 return {state,allowed,collect(id,zone){const e=evidence.find(e=>e.id===id&&e.zone===zone);if(!e||!allowed(zone)||ids.has(id))return false;ids.add(id);persist();return true},enter(zone){if(!allowed(zone))return false;checkpoint=zone;persist();return true},nearest(zone,p,r=2.4){return evidence.find(e=>e.zone===zone&&!ids.has(e.id)&&Math.hypot(e.x-p.x,e.z-p.z)<=r)||null},reset(){ids.clear();checkpoint="city";persist();return state()}};
}
