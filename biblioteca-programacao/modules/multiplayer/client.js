// Authenticated request adapter, not an active network deployment.
export function createClient({endpoint,getToken,fetcher=fetch}){
 const url=new URL(endpoint);if(url.protocol!=="https:"&&!(url.protocol==="http:"&&["localhost","127.0.0.1"].includes(url.hostname)))throw Error("HTTPS required");
 let revision=-1,room=null;
 async function request(action,payload){const token=await getToken();if(!token)throw Error("Authentication required");const res=await fetcher(url.href,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({action,...payload}),cache:"no-store"});if(!res.ok)throw Error("Request failed: "+res.status);const data=await res.json();if(data.snapshot){const s=data.snapshot;if(s.id!==room){room=s.id;revision=-1}if(s.revision<revision)return {...data,snapshot:null,stale:true};revision=s.revision}return data}
 return {create:(id,capacity)=>request("create",{id,capacity}),invite:(id,student)=>request("invite",{id,student}),join:code=>request("join",{code}),snapshot:id=>request("snapshot",{id}),command:(id,command)=>request("command",{id,command})};
}
