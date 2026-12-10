import test from "node:test";
import assert from "node:assert/strict";
import {loadDemo} from "../src/load.mjs";
import {reportOrders} from "../src/orders.mjs";
import {createReviewLedger,feedbackDraft} from "../src/governance.mjs";
function governanceTests(pkg,fixture){
 const report=reportOrders(pkg,fixture,fixture.identity);const l=createReviewLedger(report,"demo-operator");const tests=[];const add=(name,pass)=>tests.push({name,pass});const denied=fn=>{try{fn();return false}catch{return true}};
 add("two proposals",l.list().length===2);
 add("untrusted reviewer denied",denied(()=>l.review("O-001","approved","demo-operator")));
 const r=l.review("O-001","approved","demo-supervisor");add("approval not execution",r.execution==="not implemented"&&r.status==="approved");
 add("duplicate review denied",denied(()=>l.review("O-001","rejected","demo-supervisor")));
 add("write blocked after approval",denied(()=>l.execute("O-001")));
 l.stop("demo-supervisor");add("stop prevents review",denied(()=>l.review("O-002","approved","demo-supervisor")));
 add("audit retained",l.audit().length===2);
 const f=feedbackDraft(pkg,"SEM-01","Proposta di revisione","demo-operator");add("feedback remains pending",f.status==="pending-review"&&!f.changesApplied&&pkg.status==="draft");
 add("invalid feedback rejected",denied(()=>feedbackDraft(pkg,"unknown","test","demo-operator")));
 return tests;
}
const {pkg,fixture}=loadDemo();for(const r of governanceTests(pkg,fixture))test(r.name,()=>assert.equal(r.pass,true));
