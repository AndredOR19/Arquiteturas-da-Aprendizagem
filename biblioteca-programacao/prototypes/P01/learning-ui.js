import {createAssessment} from "../../modules/assessment.js";
import {paths,speak,stopSpeech,presentation} from "../../modules/accessibility.js";
import {lesson} from "./lesson-data.js";
export function createLearningUI(input){
 const modal=document.querySelector("#learning"),body=modal.querySelector(".learning-body"),mode=document.querySelector("#path"),a=createAssessment(lesson.questions);let stage="study",i=0;
 const el=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;body.append(n);return n};
 const btn=(text,fn)=>{const b=el("button",text);b.type="button";b.onclick=fn;return b};
 function voice(text){if(!speak(text))el("p","Áudio indisponível neste dispositivo.")}
 function render(){stopSpeech();body.replaceChildren();const path=mode.value;
 if(stage==="study"){const q=lesson.study[i],t=path==="regular"?q.text:q.simple;el("h3","Estudo "+(i+1)+"/"+lesson.study.length);if(path!=="regular")el("h2",q.icon);el("p",t);btn("Ouvir",()=>voice(t));btn("Voltar",()=>{i=Math.max(0,i-1);render()}).disabled=i===0;btn("Avançar",()=>{if(i<lesson.study.length-1)i++;else{stage="quiz";i=0}render()});}
 else if(stage==="quiz"){const q=lesson.questions[i],p=presentation(q,path),r=a.record(q.id);el("h3","Pergunta "+(i+1)+"/"+lesson.questions.length);el("p",p.text);btn("Ouvir",()=>voice([p.text,...p.options].join(". ")));p.options.forEach((o,j)=>{const b=btn((p.icons[j]?p.icons[j]+" ":"")+o,()=>{a.answer(q.id,j);render()});b.disabled=r?.status==="answered";b.setAttribute("aria-pressed",String(r?.choice===j))});if(r?.status==="pending")el("p","Pergunta pendente.");btn("Voltar",()=>{i=Math.max(0,i-1);render()}).disabled=i===0;const next=()=>{if(i<lesson.questions.length-1)i++;else stage="report";render()};btn("Pular pergunta",()=>{a.skip(q.id);next()});btn("Avançar",next).disabled=!r;}
 else {const r=a.report();el("h3","Relatório de aprendizagem");el("p","Percurso: "+paths[path]);el("p","Acertos na primeira resposta: "+r.correct+"/"+r.total+" • Pendências: "+r.pending);el("p",r.grade===null?"Nota ainda não finalizada":"Nota: "+r.grade.toFixed(1));if(r.pending)btn("Rever pendências",()=>{i=r.rows.findIndex(x=>x.status!=="answered");stage="quiz";render()});btn("Baixar relatório",()=>{const blob=new Blob([JSON.stringify({lesson:lesson.id,path,...r},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob),link=document.createElement("a");link.href=url;link.download="P01-relatorio.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});}
 if(path==="inclusive"){const t=body.querySelector("p");if(t&&stage==="study")speak(t.textContent)}
 }
 function open(){input?.clear();if(!modal.open)modal.showModal();render()}
 modal.querySelector("[data-close-learning]").onclick=()=>modal.close();modal.addEventListener("close",()=>{stopSpeech();input?.clear()});
 document.querySelector("#study").onclick=open;document.querySelector("#no-read").onclick=()=>{mode.value="inclusive";open()};mode.onchange=()=>{if(modal.open)render()};
 return {get active(){return modal.open},open,report:()=>a.report()};
}
