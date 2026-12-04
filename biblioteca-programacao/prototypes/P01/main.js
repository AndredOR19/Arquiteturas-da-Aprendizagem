import * as B from "https://esm.sh/@babylonjs/core@7.54.3?bundle";
import {createInput} from "../../modules/input.js";
import {stepNPC,nearestNPC} from "../../modules/npc.js";
import {createDialogueUI} from "./dialogue-ui.js";
import {stepPlayer} from "../../engines/movement.js";
const canvas=document.querySelector("#world"),status=document.querySelector("#status"),error=document.querySelector("#error");
try{
 const engine=new B.Engine(canvas,true,{preserveDrawingBuffer:false,stencil:false});
 engine.setHardwareScalingLevel(Math.max(1,Math.min(2,window.devicePixelRatio||1)));
 const scene=new B.Scene(engine);scene.clearColor=new B.Color4(.56,.76,.91,1);
 const camera=new B.FreeCamera("camera",new B.Vector3(0,7,-10),scene);camera.minZ=.2;camera.maxZ=150;scene.activeCamera=camera;
 const light=new B.HemisphericLight("sky",new B.Vector3(.2,1,.3),scene);light.intensity=.95;
 const mats=new Map();
 function material(hex){if(!mats.has(hex)){const m=new B.StandardMaterial(hex,scene);m.diffuseColor=B.Color3.FromHexString(hex);m.specularColor=B.Color3.Black();mats.set(hex,m)}return mats.get(hex)}
 function box(name,x,y,z,w,h,d,color,parent){const m=B.MeshBuilder.CreateBox(name,{width:w,height:h,depth:d},scene);m.position.set(x,y,z);m.material=material(color);if(parent)m.parent=parent;return m}
 box("ground",0,-.25,0,80,.5,80,"#80AA69");
 for(const q of [-24,0,24]){box("road",q,.01,0,6,.04,80,"#424D57");box("road",0,.02,q,80,.04,6,"#424D57")}
 const obstacles=[];
 function building(x,z,w,d,h,color){box("building",x,h/2,z,w,h,d,color);box("roof",x,h+.15,z,w+.3,.3,d+.3,"#394F65");obstacles.push({x,z,w,d});for(let j=0;j<Math.floor(w/2);j++)box("window",x-w/2+1+j*2,h*.66,z-d/2-.02,.9,1,.05,"#A5D9E8");box("door",x,1,z-d/2-.04,1.1,2,.08,"#513C35")}
 for(const x of [-12,12])for(const z of [-12,12]){building(x-4,z-4,6,7,4,"#E7BE89");building(x+4,z+4,6,7,6,"#C1D1D9")}
 building(12,31,15,8,5,"#F0D59B");
 for(const x of [-35,35])for(const z of [-30,-15,0,15,30]){box("trunk",x,1,z,.5,2,.5,"#72503A");const t=B.MeshBuilder.CreateSphere("tree",{diameter:3,segments:6},scene);t.position.set(x,3,z);t.material=material("#3E855B")}
 const root=new B.TransformNode("player",scene);
 box("body",0,1.05,0,.7,.8,.4,"#275DA8",root);box("head",0,1.72,0,.52,.52,.52,"#DDA779",root);
 const legs=[box("legL",-.18,.38,0,.26,.7,.3,"#26374E",root),box("legR",.18,.38,0,.26,.7,.3,"#26374E",root)];
 box("armL",-.48,1.05,0,.22,.7,.25,"#DDA779",root);box("armR",.48,1.05,0,.22,.7,.25,"#DDA779",root);
 box("face",0,1.74,.265,.28,.10,.02,"#493329",root);
 const p={x:0,y:0,z:0,vy:0,heading:0,jumpHeld:false};const input=createInput();let tick=0,elapsed=0,interactHeld=false;
 const dialogue=createDialogueUI(input);
 const npcs=[
 {id:"lia",name:"Lia — estudante",x:0,z:5,route:[{x:0,z:12},{x:0,z:5}],color:"#A74782",lines:[{text:"Bem-vindo à nossa cidade!"},{text:"As ruas ligam diferentes lugares. Explore e converse com os moradores."}]},
 {id:"rui",name:"Rui — morador",x:24,z:0,route:[{x:24,z:8},{x:24,z:-8}],color:"#D88B30",lines:[{text:"Eu caminho por estas ruas todos os dias."},{id:"q-ruas",text:"Para que servem as ruas?",options:["Ligar lugares","Impedir toda circulação"],correct:0},{text:"Continue explorando a cidade."}]},
 {id:"ana",name:"Ana — professora",x:-24,z:0,route:[{x:-24,z:8},{x:-24,z:-8}],color:"#457B65",lines:[{text:"Olá! Observe os edifícios e os caminhos."},{text:"Depois vamos usar o que você encontrou em uma missão."}]}
 ];
 for(const n of npcs){const group=new B.TransformNode(n.id,scene);box("body",0,1.05,0,.7,.8,.4,n.color,group);box("head",0,1.72,0,.52,.52,.52,"#DDA779",group);box("leg",-.18,.38,0,.26,.7,.3,"#26374E",group);box("leg",.18,.38,0,.26,.7,.3,"#26374E",group);n.mesh=group;group.position.set(n.x,0,n.z)}
 
 engine.runRenderLoop(()=>{const dt=Math.min(engine.getDeltaTime()/1000,.05),a=input.axis();const action=input.pressed("interact"),near=nearestNPC(npcs,p);
 if(!dialogue.active&&action&&!interactHeld&&near)dialogue.open(near);
 interactHeld=action;
 if(!dialogue.active){stepPlayer(p,{...a,run:input.pressed("run"),jump:input.pressed("jump")},dt,obstacles);for(const n of npcs){stepNPC(n,dt);n.mesh.position.set(n.x,0,n.z);n.mesh.rotation.y=n.heading||0}}
 
 root.position.set(p.x,p.y,p.z);root.rotation.y=p.heading;tick+=dt*12;const walk=!dialogue.active&&(a.x||a.z)?Math.sin(tick)*.45:0;legs[0].rotation.x=walk;legs[1].rotation.x=-walk;
 const target=new B.Vector3(p.x,p.y+1.1,p.z),desired=new B.Vector3(p.x,p.y+6.5,p.z-9);camera.position=B.Vector3.Lerp(camera.position,desired,1-Math.exp(-8*dt));camera.setTarget(target);scene.render();
 elapsed+=dt;if(elapsed>.4){status.textContent=Math.round(engine.getFps())+" FPS • "+(dialogue.active?"Conversando":near?"Enter / Ação: "+near.name:"Explore as ruas");elapsed=0}});
 window.addEventListener("resize",()=>engine.resize());window.addEventListener("pagehide",()=>{input.dispose();engine.dispose()},{once:true});
}catch(e){error.style.display="block";error.textContent="Não foi possível iniciar o mundo 3D. Verifique WebGL e a conexão. "+e.message;status.textContent="Falha ao iniciar"}
