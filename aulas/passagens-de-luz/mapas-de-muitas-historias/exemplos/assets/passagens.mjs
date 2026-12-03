// Motor físico opcional. Eventos de movimento nunca atribuem nota curricular.
export class Passagens {
 constructor(saved={},emit=()=>{}){this.state={broken:[],lever:false,...saved};this.emit=emit;this.shots=[];this.clock=0;this.cooldown=0;this.invulnerable=0;this.hits={};this.assisted=!!this.state.assisted;this.aim=true;}
 targets(){return [{id:'barreira',x:525,y:340,w:45,h:125,hp:3},{id:'alavanca',x:1775,y:365,w:35,h:55,hp:1}].filter(t=>t.id==='alavanca'?!this.state.lever:!this.state.broken.includes(t.id));}
 solids(){return this.targets().filter(t=>t.id==='barreira');}
 platform(){return {x:1740+(this.calm?0:Math.sin(this.clock*.65)*65),y:this.state.lever?365:410,w:150,h:18};}
 ball(){return {x:1130+Math.sin(this.clock*.8)*225,y:447,r:18};}
 fire(player){if(this.cooldown>0||this.shots.length>=8)return false;this.cooldown=.35;const dir=player.face||1,x=player.x+dir*20,y=player.y+30;let vx=dir*560,vy=0;
  if(this.aim){const target=this.targets().filter(t=>(t.x-x)*dir>0&&Math.abs(t.x-x)<750).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];if(target){const dx=target.x+target.w/2-x,dy=target.y+target.h/2-y,len=Math.hypot(dx,dy);vx=dx/len*560;vy=dy/len*560;}}
  this.shots.push({x,y,vx,vy,life:1.6});this.emit('light_launched');return true;
 }
 assist(){this.state.broken=['barreira'];this.state.lever=true;this.assisted=true;this.state.assisted=true;this.shots=[];this.emit('passage_assisted');}
 step(dt,player,calm=false){this.calm=calm;this.clock+=dt;this.cooldown=Math.max(0,this.cooldown-dt);this.invulnerable=Math.max(0,this.invulnerable-dt);const targets=this.targets();
  for(const s of this.shots){const ox=s.x,oy=s.y;s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt;
   for(const t of targets){if((t.id==='alavanca'&&this.state.lever)||this.state.broken.includes(t.id))continue;
    // Segment against expanded rectangle: fast shots cannot skip narrow targets.
    let lo=0,hi=1;for(const [a,b,min,max]of [[ox,s.x,t.x-6,t.x+t.w+6],[oy,s.y,t.y-6,t.y+t.h+6]]){const d=b-a;if(Math.abs(d)<1e-9){if(a<min||a>max){lo=2;break}}else{const q=(min-a)/d,r=(max-a)/d;lo=Math.max(lo,Math.min(q,r));hi=Math.min(hi,Math.max(q,r));}}
    if(lo<=hi&&lo<=1&&hi>=0){s.life=0;this.hits[t.id]=(this.hits[t.id]||0)+1;if(this.hits[t.id]>=t.hp){if(t.id==='alavanca')this.state.lever=true;else this.state.broken.push(t.id);this.emit(t.id==='alavanca'?'lever_activated':'barrier_broken',{target:t.id});}else this.emit('barrier_hit',{remaining:t.hp-this.hits[t.id]});break;}
   }
  }this.shots=this.shots.filter(s=>s.life>0);
  if(!calm&&!this.assisted&&this.invulnerable===0){const b=this.ball(),cx=Math.max(player.x-15,Math.min(b.x,player.x+15)),cy=Math.max(player.y,Math.min(b.y,player.y+65));if(Math.hypot(b.x-cx,b.y-cy)<b.r){this.invulnerable=1.5;this.emit('rolling_ball_contact');return true;}}return false;
 }
}
