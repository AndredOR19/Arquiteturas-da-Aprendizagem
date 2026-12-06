export function createAssessment(items){
 if(!items.length||new Set(items.map(i=>i.id)).size!==items.length)throw Error("Invalid question bank");
 const records=new Map();
 return {answer(id,choice){const q=items.find(i=>i.id===id);if(!q||!Number.isInteger(choice)||choice<0||choice>=q.options.length)return false;if(records.get(id)?.status==="answered")return false;records.set(id,{status:"answered",choice,correct:choice===q.correct});return true},skip(id){if(!items.some(i=>i.id===id)||records.has(id))return false;records.set(id,{status:"pending"});return true},record:id=>records.get(id)||null,report(){const rows=items.map(q=>({id:q.id,...(records.get(q.id)||{status:"unseen"})}));const answered=rows.filter(r=>r.status==="answered").length,correct=rows.filter(r=>r.correct===true).length;return {total:items.length,answered,correct,pending:items.length-answered,grade:answered===items.length?Math.round(correct/items.length*100)/10:null,rows}}};
}
