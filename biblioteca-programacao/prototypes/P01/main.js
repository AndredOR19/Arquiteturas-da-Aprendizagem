
import {createCooperativeDemo} from "./cooperative-demo.js";
import {createInput} from "../../modules/input.js";
import {stepNPC,nearestNPC} from "../../modules/npc.js";
import {createDialogueUI} from "./dialogue-ui.js";
import {stepVehicle,nearbyVehicle,exitPosition,nearbyPortal} from "../../modules/vehicle.js";
import {createQuests,evidence} from "../../modules/quests.js";
import {createLearningUI} from "./learning-ui.js";
import {speak} from "../../modules/accessibility.js";
import {stepPlayer} from "../../engines/movement.js";
const canvas=document.querySelector("#world"),status=document.querySelector("#status"),error=document.querySelector("#error");
let gameInput=null;
const learning=createLearningUI({clear(){gameInput?.clear()}});
document.querySelector("#hear-mission").onclick=()=>{if(!speak(document.querySelector("#mission").textContent||"Abra Estudar para aprender sem jogar."))document.querySelector("#status").textContent="Áudio indisponível"};
try{
 const B=await import("https://esm.sh/@babylonjs/core@7.54.3?bundle");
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
 const p={x:0,y:0,z:0,vy:0,heading:0,jumpHeld:false};const input=createInput();gameInput=input;let tick=0,elapsed=0,interactHeld=false;
 const dialogue=createDialogueUI(input);
 const npcs=[
 {id:"lia",name:"Lia — estudante",x:0,z:5,route:[{x:0,z:12},{x:0,z:5}],color:"#A74782",lines:[{text:"Bem-vindo à nossa cidade!"},{text:"As ruas ligam diferentes lugares. Explore e converse com os moradores."}]},
 {id:"rui",name:"Rui — morador",x:24,z:0,route:[{x:24,z:8},{x:24,z:-8}],color:"#D88B30",lines:[{text:"Eu caminho por estas ruas todos os dias."},{id:"q-ruas",text:"Para que servem as ruas?",options:["Ligar lugares","Impedir toda circulação"],correct:0},{text:"Continue explorando a cidade."}]},
 {id:"ana",name:"Ana — professora",x:-24,z:0,route:[{x:-24,z:8},{x:-24,z:-8}],color:"#457B65",lines:[{text:"Olá! Observe os edifícios e os caminhos."},{text:"Depois vamos usar o que você encontrou em uma missão."}]}
 ];
 for(const n of npcs){const group=new B.TransformNode(n.id,scene);box("body",0,1.05,0,.7,.8,.4,n.color,group);box("head",0,1.72,0,.52,.52,.52,"#DDA779",group);box("leg",-.18,.38,0,.26,.7,.3,"#26374E",group);box("leg",.18,.38,0,.26,.7,.3,"#26374E",group);n.mesh=group;group.position.set(n.x,0,n.z)}
 
 const vehicles=[{x:2,z:0,heading:0,speed:0,color:"#CB4F42"},{x:-24,z:18,heading:0,speed:0,color:"#3E83B9"}];
 for(const v of vehicles){const g=new B.TransformNode("car",scene);box("chassis",0,.65,0,1.8,.7,3.5,v.color,g);box("cabin",0,1.22,-.2,1.5,.65,1.7,"#A5D9E8",g);for(const x of [-.94,.94])for(const z of [-1.1,1.1])box("wheel",x,.35,z,.32,.65,.65,"#26313A",g);g.position.set(v.x,0,v.z);v.mesh=g}
 const portals=[{x:12,z:25,name:"Escola",destination:"school"}];
 box("school-marker",12,.13,25,2,.12,2,"#F2CF46");
 const cityMeshes=scene.meshes.slice();const roomMeshes=[];const roomObstacles=[];
 function roomBox(name,x,y,z,w,h,d,c,solid=false){const m=box(name,x,y,z,w,h,d,c);roomMeshes.push(m);m.setEnabled(false);if(solid)roomObstacles.push({x,z,w,d});return m}
 roomBox("floor",0,-.25,0,20,.5,20,"#C9B99F");
 for(const x of [-10,10])roomBox("wall",x,1.5,0,.4,3,20,"#B7CAD4",true);
 roomBox("wall",0,1.5,10,20,3,.4,"#B7CAD4",true);
 roomBox("wall",0,1.5,-10,20,3,.4,"#B7CAD4",true);
 roomBox("board",0,1.8,9.7,7,1.8,.15,"#375B4C");
 for(const x of [-4,4])for(const z of [0,4])roomBox("desk",x,.55,z,2,1.1,1.2,"#98714A",true);
 roomBox("exit",0,.08,-8,2,.12,2,"#F2CF46");
 const parkMeshes=[],parkObstacles=[];
 function parkBox(name,x,y,z,w,h,d,c,solid=false){const m=box(name,x,y,z,w,h,d,c);parkMeshes.push(m);m.setEnabled(false);if(solid)parkObstacles.push({x,z,w,d});return m}
 parkBox("park-ground",0,-.25,0,40,.5,40,"#639B58");
 parkBox("park-path",0,.015,0,3,.03,40,"#D9C7A0");
 for(const x of [-7,7])for(const z of [-12,-4,4,12]){parkBox("trunk",x,1,z,.6,2,.6,"#79553A",true);parkBox("crown",x,3,z,3,3,3,"#36784A")}
 parkBox("park-exit",0,.1,-15,2,.15,2,"#F2CF46");
 roomBox("park-portal",0,.1,8,2,.15,2,"#78D7AE");
 const playerMeshes=new Set(root.getChildMeshes());let driving=null,zone="city";
 let storage=null;try{storage=window.localStorage}catch{}
 const quests=createQuests(storage),markers=new Map();
 for(const e of evidence){const m=box("evidence-"+e.id,e.x,.65,e.z,.75,1.3,.75,"#40D9F2");markers.set(e.id,m)}
 const mission=document.querySelector("#mission");
 function refreshMission(){const q=quests.state();const tasks=["Colete o mapa e a placa nas ruas (azul).","Entre na escola e colete a planta.","Use o portal verde e encontre o mapa do parque.","Missão concluída! Explore ou retorne à cidade."];mission.textContent="Fase "+Math.min(q.stage,3)+" / 3 • "+tasks[q.stage-1]+" • Inventário: "+q.ids.length+"/4"+(q.ids.length?" — "+evidence.filter(e=>q.ids.includes(e.id)).map(e=>e.label).join(", "):"");for(const e of evidence)markers.get(e.id).setEnabled(e.zone===zone&&!q.ids.includes(e.id))}
 
 function switchZone(next){if(!quests.enter(next))return false;zone=next;for(const m of cityMeshes)if(!playerMeshes.has(m))m.setEnabled(next==="city");for(const m of roomMeshes)m.setEnabled(next==="school");for(const m of parkMeshes)m.setEnabled(next==="park");Object.assign(p,next==="school"?{x:0,z:-5,y:0,vy:0}:next==="park"?{x:0,z:-12,y:0,vy:0}:{x:12,z:22,y:0,vy:0});camera.position.set(p.x,6.5,p.z-9);input.clear();refreshMission();return true}
 if(quests.state().checkpoint!=="city")switchZone(quests.state().checkpoint);else refreshMission()
 const coop=createCooperativeDemo({B,scene,box});
 engine.runRenderLoop(()=>{const dt=Math.min(engine.getDeltaTime()/1000,.05),a=input.axis();const action=input.pressed("interact"),near=zone==="city"&&!driving?nearestNPC(npcs,p):null;const car=zone==="city"&&!driving?nearbyVehicle(vehicles,p):null;const portal=!driving?nearbyPortal(zone==="city"?portals:zone==="school"?[{x:0,z:-8,name:"Rua",destination:"city"},{x:0,z:8,name:"Parque",destination:"park"}]:[{x:0,z:-15,name:"Escola",destination:"school"}],p):null;const item=!driving?quests.nearest(zone,p):null;
 if(!dialogue.active&&!learning.active&&!coop.paused&&!coop.teacherOpen&&action&&!interactHeld){
 if(driving){const pos=exitPosition(driving,[...obstacles,...vehicles.filter(v=>v!==driving).map(v=>({x:v.x,z:v.z,w:4.2,d:4.2}))]);if(pos){driving.speed=0;Object.assign(p,pos,{y:0,vy:0});driving=null;root.setEnabled(true)}}
 else if(item){quests.collect(item.id,zone);refreshMission()}
 else if(portal)switchZone(portal.destination);
 else if(car){driving=car;root.setEnabled(false);Object.assign(p,{x:car.x,z:car.z,y:0,vy:0})}
 else if(near)dialogue.open(near);
 }
 interactHeld=action;
 if(!dialogue.active&&!learning.active&&!coop.paused&&!coop.teacherOpen){
 if(driving){stepVehicle(driving,a,dt,[...obstacles,...vehicles.filter(v=>v!==driving).map(v=>({x:v.x,z:v.z,w:4.2,d:4.2}))]);driving.mesh.position.set(driving.x,0,driving.z);driving.mesh.rotation.y=driving.heading;Object.assign(p,{x:driving.x,z:driving.z,y:0,heading:driving.heading})}
 else stepPlayer(p,{...a,run:input.pressed("run"),jump:input.pressed("jump")},dt,zone==="city"?obstacles:zone==="school"?roomObstacles:parkObstacles,zone==="city"?38:zone==="school"?9.4:19);
 if(zone==="city")for(const n of npcs){stepNPC(n,dt);n.mesh.position.set(n.x,0,n.z);n.mesh.rotation.y=n.heading||0}
 }
 
 root.position.set(p.x,p.y,p.z);root.rotation.y=p.heading;tick+=dt*12;const walk=!dialogue.active&&!learning.active&&!coop.paused&&!coop.teacherOpen&&(a.x||a.z)?Math.sin(tick)*.45:0;legs[0].rotation.x=walk;legs[1].rotation.x=-walk;
 const target=new B.Vector3(p.x,p.y+1.1,p.z),desired=new B.Vector3(p.x,p.y+(zone==="school"?8:6.5),p.z-(zone==="school"?5:9));camera.position=B.Vector3.Lerp(camera.position,desired,1-Math.exp(-8*dt));camera.setTarget(target);coop.tick(dt,zone);scene.render();
 elapsed+=dt;if(elapsed>.4){status.textContent=Math.round(engine.getFps())+" FPS • "+((dialogue.active||learning.active)?"Aprendendo":driving?"Dirigindo • Enter: sair":item?"Enter / Ação: coletar "+item.label:portal?(quests.allowed(portal.destination)?"Enter / Ação: "+portal.name:"Portal bloqueado: conclua a missão"):car?"Enter / Ação: dirigir":near?"Enter / Ação: "+near.name:zone==="school"?"Explore a sala":zone==="park"?"Explore o parque":"Explore as ruas");elapsed=0}});
 window.addEventListener("resize",()=>engine.resize());window.addEventListener("pagehide",()=>{coop.dispose();input.dispose();engine.dispose()},{once:true});
}catch(e){error.style.display="block";error.style.pointerEvents="none";error.style.inset="35% 10% auto";error.textContent="Não foi possível iniciar o mundo 3D. Verifique WebGL e a conexão. "+e.message;status.textContent="Falha ao iniciar"}
