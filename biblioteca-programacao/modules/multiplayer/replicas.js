// Renderer-neutral replica lifecycle and interpolation.
export function createReplicas({create,update,remove}){
 const actors=new Map();let revision=-1,room=null;
 function clear(){for(const a of actors.values())remove(a.handle);actors.clear();revision=-1;room=null}
 function apply(s,self,zone){if(!s||!Array.isArray(s.players)||!Number.isSafeInteger(s.revision))return false;if(room!==s.id){clear();room=s.id}if(s.revision<revision)return false;revision=s.revision;const seen=new Set();
 for(const p of s.players){if(p.id===self||p.zone!==zone||!Number.isFinite(p.x)||!Number.isFinite(p.z))continue;seen.add(p.id);let a=actors.get(p.id);if(!a){a={handle:create(p),x:p.x,z:p.z,tx:p.x,tz:p.z};actors.set(p.id,a)}a.tx=p.x;a.tz=p.z;}
 for(const [id,a] of actors)if(!seen.has(id)){remove(a.handle);actors.delete(id)}return true}
 return {apply,clear,tick(dt){const f=1-Math.exp(-10*Math.max(0,Math.min(.1,dt)));for(const a of actors.values()){const dx=a.tx-a.x,dz=a.tz-a.z;a.x+=dx*f;a.z+=dz*f;update(a.handle,a.x,a.z,Math.hypot(dx,dz)>.03?Math.atan2(dx,dz):null)}},count:()=>actors.size};
}
