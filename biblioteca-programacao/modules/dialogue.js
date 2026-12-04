// Dialogue state is independent of renderer. One session per NPC.
export function createDialogue(lines){
 if(!Array.isArray(lines)||!lines.length)throw Error("Diálogo vazio");
 let index=0,completed=false;const records=new Map();
 const current=()=>lines[index];
 const state=()=>({index,total:lines.length,line:current(),completed,record:records.get(index)||null});
 function advance(){if(index<lines.length-1)index++;else completed=true;return state()}
 return {state,back(){completed=false;index=Math.max(0,index-1);return state()},next(){if(current().options&&!records.has(index))return state();return advance()},skip(){if(current().options&&!records.has(index))records.set(index,{status:"pending"});return advance()},answer(choice){const l=current();if(!l.options||!Number.isInteger(choice)||choice<0||choice>=l.options.length)return state();const prior=records.get(index);if(!prior||prior.status==="pending")records.set(index,{status:"answered",choice,correct:choice===l.correct});return state()},resume(){completed=false;return state()},reviewPending(){const i=[...records].find(([_,r])=>r.status==="pending");if(i){index=i[0];completed=false}return state()},report(){return [...records].map(([i,r])=>({id:lines[i].id||String(i),...r}))}};
}
