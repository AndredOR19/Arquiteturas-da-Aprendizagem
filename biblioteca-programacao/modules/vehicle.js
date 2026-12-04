// Lightweight kinematic vehicle model, conservative circular collision envelope.
export function clearPosition(x,z,r,obstacles,bounds=38){
 return Math.abs(x)<=bounds-r&&Math.abs(z)<=bounds-r&&!obstacles.some(b=>{const dx=x-Math.max(b.x-b.w/2,Math.min(x,b.x+b.w/2)),dz=z-Math.max(b.z-b.d/2,Math.min(z,b.z+b.d/2));return dx*dx+dz*dz<r*r});
}
export function stepVehicle(v,a,dt,obstacles,bounds=38){
 dt=Math.min(.05,Math.max(0,dt));const throttle=Math.max(-1,Math.min(1,a.z||0)),steer=Math.max(-1,Math.min(1,a.x||0));
 v.speed=Math.max(-4,Math.min(12,(v.speed||0)+throttle*9*dt));
 if(!throttle)v.speed*=Math.exp(-3*dt);
 if(Math.abs(v.speed)<.04)v.speed=0;
 v.heading=(v.heading||0)+steer*1.8*dt*Math.min(1,Math.abs(v.speed)/2)*Math.sign(v.speed);
 const x=v.x+Math.sin(v.heading)*v.speed*dt,z=v.z+Math.cos(v.heading)*v.speed*dt;
 if(clearPosition(x,z,2.1,obstacles,bounds)){v.x=x;v.z=z}else v.speed=0;
 return v;
}
export function nearbyVehicle(vehicles,p,r=3){return vehicles.filter(v=>Math.hypot(v.x-p.x,v.z-p.z)<=r).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0]||null}
export function exitPosition(v,obstacles,bounds=38){for(const sign of [1,-1]){const x=v.x+Math.cos(v.heading)*2.7*sign,z=v.z-Math.sin(v.heading)*2.7*sign;if(clearPosition(x,z,.48,obstacles,bounds))return {x,z}}return null}
export function nearbyPortal(portals,p,r=2.6){return portals.find(g=>Math.hypot(g.x-p.x,g.z-p.z)<=r)||null}
