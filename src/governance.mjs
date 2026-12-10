export function createReviewLedger(report,proposer){
 if(report?.mode!=="read-only"||typeof proposer!=="string"||!proposer.trim())throw Error("Invalid proposal");
 const queue=report.orders.map(o=>({id:o.id,proposal:o.proposal,status:"pending",proposer,contextRef:report.contextRef}));
 const events=[];let stopped=false;
 return {
  list:()=>JSON.parse(JSON.stringify(queue)),
  audit:()=>JSON.parse(JSON.stringify(events)),
  stop(actor){if(actor!=="demo-supervisor")throw Error("Denied");stopped=true;events.push({type:"stop",actor});},
  review(id,decision,reviewer){
   if(stopped||reviewer!=="demo-supervisor"||reviewer===proposer||!["approved","rejected"].includes(decision))throw Error("Review denied");
   const q=queue.find(x=>x.id===id);if(!q||q.status!=="pending")throw Error("Proposal unavailable");
   q.status=decision;events.push({type:"review",id,decision,reviewer,contextRef:q.contextRef});return {...q,execution:"not implemented"};
  },
  execute(){throw Error("ERP writes disabled in reference implementation");}
 };
}

export function feedbackDraft(pkg,entryId,comment,author){
 if(pkg.environment!=="synthetic"||typeof comment!=="string"||!comment.trim()||comment.length>2000||typeof author!=="string"||!author.trim())throw Error("Invalid feedback");
 if(!Object.values(pkg.dimensions).flat().some(e=>e.id===entryId))throw Error("Unknown entry");
 return {contextRef:pkg.id+"@"+pkg.version,entryId,comment,author,status:"pending-review",changesApplied:false};
}
