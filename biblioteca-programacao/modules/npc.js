export function stepNPC(n,dt){
 if(!n.route?.length)return n;
 const t=n.route[n.target||0],dx=t.x-n.x,dz=t.z-n.z,d=Math.hypot(dx,dz),s=(n.speed||1.5)*Math.min(.05,Math.max(0,dt));
 if(d<=s){n.x=t.x;n.z=t.z;n.target=((n.target||0)+1)%n.route.length}
 else {n.x+=dx/d*s;n.z+=dz/d*s;n.heading=Math.atan2(dx,dz)}
 return n;
}
export function nearestNPC(npcs,p,r=3){let best=null,dist=r;for(const n of npcs){const d=Math.hypot(n.x-p.x,n.z-p.z);if(d<=dist){best=n;dist=d}}return best}
