export function createInput(root=document){
 const keys=new Set(), touches=new Map();
 const map={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"jump",Enter:"interact",ShiftLeft:"run"};
 const down=e=>{if(map[e.code]&&!e.target.closest?.("input,textarea,button")){e.preventDefault();keys.add(e.code)}};
 const up=e=>{keys.delete(e.code)};
 const clear=()=>{keys.clear();touches.clear()};
 window.addEventListener("keydown",down);window.addEventListener("keyup",up);window.addEventListener("blur",clear);
 const clean=[];
 for(const b of root.querySelectorAll("[data-action]")){
 const start=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);touches.set(e.pointerId,b.dataset.action)};
 const end=e=>touches.delete(e.pointerId);
 b.addEventListener("pointerdown",start);for(const t of ["pointerup","pointercancel","lostpointercapture"])b.addEventListener(t,end);
 clean.push(()=>{b.removeEventListener("pointerdown",start);for(const t of ["pointerup","pointercancel","lostpointercapture"])b.removeEventListener(t,end)});
 }
 const pressed=a=>[...keys].some(k=>map[k]===a)||[...touches.values()].includes(a);
 return {pressed,axis:()=>({x:Number(pressed("right"))-Number(pressed("left")),z:Number(pressed("up"))-Number(pressed("down"))}),clear,dispose(){clear();window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);window.removeEventListener("blur",clear);clean.forEach(f=>f())}};
}
