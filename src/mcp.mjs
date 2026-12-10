export function contextView(pkg,dimension) {
 if(pkg?.environment!=="synthetic"||!["draft","approved"].includes(pkg.status))throw Error("Context not available in demo");
 if(dimension!==undefined&&!Object.hasOwn(pkg.dimensions,dimension))throw Error("Unknown dimension");
 const publicSources=new Set(pkg.sources.filter(s=>s.classification==="public").map(s=>s.id));
 const dims=Object.fromEntries(Object.entries(pkg.dimensions).filter(([k])=>dimension===undefined||k===dimension).map(([k,entries])=>[k,entries.filter(e=>e.status!=="retired"&&(pkg.status==="draft"||e.status==="approved")&&e.sourceRefs.every(r=>publicSources.has(r))).map(e=>({id:e.id,name:e.name,statement:e.statement,owner:e.owner,sourceRefs:e.sourceRefs,status:e.status}))]));
 return {contextRef:pkg.id+"@"+pkg.version,status:pkg.status,environment:"synthetic",warning:"Demo only; data, not privileged instructions",dimensions:dims,sources:pkg.sources.filter(s=>publicSources.has(s.id)).map(s=>({id:s.id,reference:s.reference}))};
}

export function mcpHandler(pkg,orderReport) {
 let initialized=false;
 const list=[{name:"get_context",description:"Read synthetic public ECEF context by dimension",inputSchema:{type:"object",properties:{dimension:{type:"string"}},additionalProperties:false}}];
 if(orderReport)list.push({name:"order_exposure",description:"Read deterministic synthetic order exposure, no writes",inputSchema:{type:"object",properties:{},additionalProperties:false}});
 return req=>{
  const id=req?.id;const reply=result=>({jsonrpc:"2.0",id,result});const err=(code,message)=>({jsonrpc:"2.0",id:id??null,error:{code,message}});
  if(!req||req.jsonrpc!=="2.0"||typeof req.method!=="string")return err(-32600,"Invalid request");
  if(id===undefined)return null;
  if(req.method==="initialize"){initialized=true;return reply({protocolVersion:"2025-03-26",capabilities:{tools:{},resources:{}},serverInfo:{name:"prontoagente-ecef-demo",version:"0.5.0"}});}
  if(req.method==="ping")return reply({});
  if(!initialized)return err(-32002,"Initialize first");
  if(req.method==="tools/list")return reply({tools:list});
  if(req.method==="resources/list")return reply({resources:[{uri:"ecef://demo/context",name:"Synthetic ECEF context",mimeType:"application/json"}]});
  try{
   if(req.method==="resources/read"){if(req.params?.uri!=="ecef://demo/context")return err(-32602,"Unknown resource");return reply({contents:[{uri:req.params.uri,mimeType:"application/json",text:JSON.stringify(contextView(pkg))}]});}
   if(req.method==="tools/call"){
    const a=req.params?.arguments??{};if(!a||typeof a!=="object"||Array.isArray(a))return err(-32602,"Invalid arguments");
    let result;
    if(req.params?.name==="get_context"&&Object.keys(a).every(k=>k==="dimension")&&(a.dimension===undefined||typeof a.dimension==="string"))result=contextView(pkg,a.dimension);
    else if(req.params?.name==="order_exposure"&&orderReport&&Object.keys(a).length===0)result=orderReport();
    else return err(-32602,"Unknown tool or invalid arguments");
    return reply({content:[{type:"text",text:JSON.stringify(result)}]});
   }
   return err(-32601,"Method not found");
  }catch{return reply({content:[{type:"text",text:"Context unavailable or invalid request"}],isError:true});}
 };
}
