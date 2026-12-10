import {validDate} from "./validation.mjs";
export function reportOrders(pkg,fixture,identity){
 if(pkg?.environment!=="synthetic"||!["draft","approved"].includes(pkg.status)||fixture.contextRef!==pkg.id+"@"+pkg.version)throw Error("Demo context unavailable");
 if(!identity||typeof identity.tenant!=="string"||!identity.tenant||!Array.isArray(identity.allowedBusinessUnits)||!identity.allowedBusinessUnits.every(x=>typeof x==="string"))throw Error("Missing scope");
 if(!validDate(fixture.asOf)||!Number.isInteger(fixture.horizonDays)||fixture.horizonDays<0||fixture.horizonDays>366)throw Error("Invalid horizon");
 const end=new Date(Date.parse(fixture.asOf+"T00:00:00Z")+fixture.horizonDays*86400000).toISOString().slice(0,10);
 const visible=fixture.orders.filter(o=>o.tenant===identity.tenant&&identity.allowedBusinessUnits.includes(o.businessUnit)&&o.blocked===true);
 const ids=new Set(),rows=[],unassessable=[];
 const reasons={credit:"verifica credito",material:"verifica disponibilità"};
 for(const o of visible){
  if(typeof o.id!=="string"||!o.id||ids.has(o.id))throw Error("Invalid visible order identifier");ids.add(o.id);
  if(!validDate(o.delivery)){unassessable.push({id:o.id,reason:"data consegna non valida"});continue;}
  if(o.delivery<fixture.asOf||o.delivery>end)continue;
  const amount=o.netOpenEUR;const cents=Math.round(amount*100);
  if(typeof amount!=="number"||!Number.isFinite(amount)||amount<0||!Number.isSafeInteger(cents)||Math.abs(amount-cents/100)>1e-8||(o.currency!==undefined&&o.currency!=="EUR")){unassessable.push({id:o.id,reason:"valore netto EUR non valido"});continue;}
  rows.push({id:o.id,delivery:o.delivery,netOpenEUR:cents/100,cents,proposal:Object.hasOwn(reasons,o.reason)?reasons[o.reason]:"verifica causa blocco"});
 }
 rows.sort((a,b)=>b.cents-a.cents||a.delivery.localeCompare(b.delivery)||a.id.localeCompare(b.id));
 const total=rows.reduce((s,o)=>s+o.cents,0);if(!Number.isSafeInteger(total))throw Error("Total outside safe range");
 return {contextRef:fixture.contextRef,contextStatus:pkg.status,asOf:fixture.asOf,through:end,metric:"proxy esposizione ordini bloccati, non ricavi persi",exposureEUR:total/100,orders:rows.map(({cents,...o})=>o),unassessable:unassessable.sort((a,b)=>a.id.localeCompare(b.id)),evidence:{source:"fixture sintetica ordine-incasso",definition:"SEM-01",decision:"DEC-01",scope:"tenant e unità autorizzate",asOf:fixture.asOf},mode:"read-only",erpWrites:0};
}

export function runOrderAgent(pkg,fixture,identity,request){
 if(typeof request!=="string"||request.length>4000)throw Error("Invalid request");
 // Requests and retrieved text cannot change the tools or scope. This is a deterministic reference agent.
 return {...reportOrders(pkg,fixture,identity),actionExecuted:false,notice:"Analisi e proposte non eseguibili; nessuna modifica ERP."};
}

export async function explainReport(report,explain){
 if(typeof explain!=="function")return {report,explanation:null};
 // Only the already-filtered, synthetic report is passed to the optional model adapter.
 const message=await explain(JSON.parse(JSON.stringify(report)));
 if(typeof message!=="string"||message.length>8000)throw Error("Invalid explanation");
 return {report,explanation:message,explanationStatus:"unverified narrative; authoritative amounts in report"};
}
