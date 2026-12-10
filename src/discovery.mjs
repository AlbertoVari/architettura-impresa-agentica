export function createDraft(input) {
 const names=["strategic","capability","process","domain","semantic","decision","organizational","application","governance","learning"];
 if(input?.environment!=="synthetic")throw Error("Public reference toolkit accepts synthetic inputs only");
 if(typeof input.id!=="string"||!/^[a-z][a-z0-9-]+$/.test(input.id)||typeof input.owner!=="string"||!input.owner.trim())throw Error("Missing identity/owner");
 if(!Array.isArray(input.sources)||!input.sources.length||input.sources.some(s=>s.classification!=="public"))throw Error("Only synthetic public sources");
 const dimensions={};const gaps=[];
 for(const n of names){const entries=input.dimensions?.[n]||[];if(!Array.isArray(entries))throw Error("Invalid dimension "+n);dimensions[n]=entries.map(e=>({...e,status:"draft"}));if(!entries.length)gaps.push(n);}
 return {draft:{id:input.id,version:input.version||"0.1.0",status:"draft",environment:"synthetic",owner:input.owner,sources:JSON.parse(JSON.stringify(input.sources)),dimensions,review:{cadence:input.review?.cadence||"Review required",approvalRequired:true}},gaps,readyForValidation:!gaps.length};
}
