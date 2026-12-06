import {createRoom} from "./room.js";
// Transport-neutral gateway. verify(token) MUST return a server-verified identity.
// No client-provided roles, room membership or timestamps are trusted.
export function createGateway({verify,clock=()=>Date.now(),world,ttl=3600000}){
 if(typeof verify!=="function"||typeof world?.validate!=="function")throw Error("Trusted adapters required");
 const rooms=new Map(), invitations=new Map(), revoked=new Set();
 const deny=reason=>({ok:false,reason});
 const key=(room,actor)=>JSON.stringify([room,actor]);
 async function identity(token){try{const u=await verify(token);return typeof u?.id==="string"&&u.id?u:null}catch{return null}}
 function get(id){const r=rooms.get(id);if(!r||r.expires<=clock())return null;return r}
 return {
 async create(token,id,capacity=4){const u=await identity(token);if(!u?.teacher||rooms.has(id))return deny("forbidden");let room;try{room=createRoom({id,teacher:u.id,capacity})}catch{return deny("invalid-room")}room.join(u.id);rooms.set(id,{room,teacher:u.id,expires:clock()+ttl});return {ok:true,snapshot:room.snapshot()}},
 async invite(token,id,student,code){const u=await identity(token),r=get(id);if(!r||u?.id!==r.teacher||typeof student!=="string"||typeof code!=="string"||code.length<32||invitations.has(code)||r.room.snapshot().status!=="open")return deny("forbidden");invitations.set(code,{id,student,expires:Math.min(clock()+300000,r.expires)});return {ok:true}},
 async join(token,code){const u=await identity(token),i=invitations.get(code);if(!u||!i||u.id!==i.student||i.expires<=clock())return deny("invalid-invite");const r=get(i.id);if(!r)return deny("expired");const result=r.room.join(u.id);if(result.ok){invitations.delete(code);revoked.delete(key(i.id,u.id));return {...result,snapshot:r.room.snapshot()}}return result},
 async snapshot(token,id){const u=await identity(token),r=get(id);if(!r||!u||revoked.has(key(id,u.id))||!r.room.snapshot().players.some(p=>p.id===u.id))return deny("forbidden");return {ok:true,snapshot:r.room.snapshot()}},
 async command(token,id,c){const u=await identity(token),r=get(id);if(!r||!u||revoked.has(key(id,u.id)))return deny("forbidden");const snap=r.room.snapshot();if(!snap.players.some(p=>p.id===u.id))return deny("forbidden");if(!c||typeof c!=="object")return deny("invalid");if(["move","collect"].includes(c.type)&&world.validate(snap,u.id,c)!==true)return deny("world-rule");const result=r.room.command(u.id,c,clock());if(result.ok&&c.type==="remove"){revoked.add(key(id,c.player));for(const [k,i] of invitations)if(i.id===id&&i.student===c.player)invitations.delete(k)}return result.ok?{...result,snapshot:r.room.snapshot()}:result}
 };
}
