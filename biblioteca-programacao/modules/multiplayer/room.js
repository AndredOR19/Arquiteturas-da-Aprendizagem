const signals=new Set(["help","follow","found","thanks"]);
const validId=x=>typeof x==="string"&&/^[a-zA-Z0-9_-]{1,64}$/.test(x);
const zones=new Set(["city","school","park"]);
export function createRoom({id,teacher,capacity=4}){
 if(!validId(id)||!validId(teacher)||!Number.isInteger(capacity)||capacity<2||capacity>40)throw Error("Invalid room");
 let status="open",paused=false,revision=0;const members=new Map(),collected=new Set(),assignments=new Map(),events=[];
 const emit=(type,data)=>{revision++;events.push({revision,type,...data});if(events.length>64)events.shift()};
 const snapshot=()=>({id,status,paused,revision,players:[...members.values()].map(({lastMove,lastSignal,...p})=>({...p})),evidence:[...collected],assignments:[...assignments].map(([e,player])=>({evidence:e,player})),events:events.map(e=>({...e}))});
 const deny=reason=>({ok:false,reason});
 const ok=()=>({ok:true,revision});
 // actor and now MUST originate from an authenticated server transport, not payload.
 function join(actor){if(status!=="open"||!validId(actor))return deny("closed-or-invalid");if(members.has(actor))return ok();if(members.size>=capacity)return deny("full");members.set(actor,{id:actor,role:actor===teacher?"teacher":"student",x:0,z:0,zone:"city",lastMove:null,lastSignal:null});emit("join",{player:actor});return ok()}
 function command(actor,c,now){
 if(!members.has(actor)||status!=="open"||!c||!Number.isFinite(now))return deny("unauthorized");
 const p=members.get(actor),admin=actor===teacher;
 if(c.type==="pause"||c.type==="resume"||c.type==="close"){if(!admin)return deny("teacher-only");if(c.type==="close")status="closed";else paused=c.type==="pause";emit(c.type,{});return ok()}
 if(c.type==="remove"){if(!admin||c.player===teacher||!members.has(c.player))return deny("teacher-only-or-invalid");members.delete(c.player);for(const [e,a] of assignments)if(a===c.player&&!collected.has(e))assignments.delete(e);emit("remove",{player:c.player});return ok()}
 if(c.type==="hint"||c.type==="summon"){if(!admin)return deny("teacher-only");const hints=new Set(["look-map","look-sign","work-together"]),places=new Set(["city-center","school","park"]);if(c.type==="hint"&&!hints.has(c.hint)||c.type==="summon"&&!places.has(c.place))return deny("invalid-guidance");emit(c.type,c.type==="hint"?{hint:c.hint}:{place:c.place});return ok()}
 if(c.type==="assign"){if(!admin||!validId(c.evidence)||!members.has(c.player)||c.player===teacher||collected.has(c.evidence))return deny("invalid-assignment");assignments.set(c.evidence,c.player);emit("assign",{evidence:c.evidence,player:c.player});return ok()}
 if(paused)return deny("paused");
 if(c.type==="move"){if(!Number.isFinite(c.x)||!Number.isFinite(c.z)||Math.abs(c.x)>38||Math.abs(c.z)>38)return deny("invalid-position");const dt=p.lastMove===null?.2:(now-p.lastMove)/1000;if(dt<=0||dt>60||Math.hypot(c.x-p.x,c.z-p.z)>Math.min(dt,1)*12+.1)return deny("movement-limit");p.x=c.x;p.z=c.z;p.lastMove=now;emit("move",{player:actor,x:p.x,z:p.z});return ok()}
 if(c.type==="signal"){if(!signals.has(c.signal)||p.lastSignal!==null&&now-p.lastSignal<1500)return deny("invalid-or-rate-limit");p.lastSignal=now;emit("signal",{player:actor,signal:c.signal});return ok()}
 if(c.type==="collect"){if(assignments.get(c.evidence)!==actor||collected.has(c.evidence))return deny("not-assigned-or-collected"); // server world adapter MUST additionally validate location and objective before calling.
 collected.add(c.evidence);emit("collect",{player:actor,evidence:c.evidence});return ok()}
 return deny("unknown-command")
 }
 return {join,command,snapshot,complete:()=>assignments.size>0&&[...assignments.keys()].every(e=>collected.has(e))};
}
