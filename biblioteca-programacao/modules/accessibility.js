export const paths={regular:"Percurso regular",inclusive:"Percurso inclusivo",relations:"Aprender com relações"};
export function speak(text){if(!globalThis.speechSynthesis||!globalThis.SpeechSynthesisUtterance)return false;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="pt-BR";u.rate=.88;speechSynthesis.speak(u);return true}catch{return false}}
export function stopSpeech(){globalThis.speechSynthesis?.cancel()}
export function presentation(item,path){return {text:path==="regular"?item.text:item.simple||item.text,options:item.options,icons:path==="relations"||path==="inclusive"?item.icons||[]:[]}}
