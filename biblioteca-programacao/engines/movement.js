// Pure simulation: rectangular obstacles, circular player footprint, bounded world.
export function stepPlayer(p,input,dt,obstacles,bounds=38){
 dt=Math.min(Math.max(dt,0),0.05);
 const len=Math.hypot(input.x,input.z)||1,speed=input.run?8:4.8,r=0.48;
 const valid=(x,z)=>Math.abs(x)<=bounds&&Math.abs(z)<=bounds&&!obstacles.some(b=>{const dx=x-Math.max(b.x-b.w/2,Math.min(x,b.x+b.w/2)),dz=z-Math.max(b.z-b.d/2,Math.min(z,b.z+b.d/2));return dx*dx+dz*dz<r*r});
 const dx=input.x/len*speed*dt,dz=input.z/len*speed*dt;
 if(valid(p.x+dx,p.z))p.x+=dx;
 if(valid(p.x,p.z+dz))p.z+=dz;
 if(input.jump&&!p.jumpHeld&&p.y===0)p.vy=5.5;
 p.jumpHeld=Boolean(input.jump);
 if(p.y>0||p.vy>0){p.vy-=15*dt;p.y=Math.max(0,p.y+p.vy*dt);if(p.y===0)p.vy=0}
 if(input.x||input.z)p.heading=Math.atan2(input.x,input.z);
 return p;
}
