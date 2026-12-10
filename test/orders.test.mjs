import test from "node:test";
import assert from "node:assert/strict";
import {loadDemo} from "../src/load.mjs";
import {reportOrders,runOrderAgent,explainReport} from "../src/orders.mjs";
function orderTests(pkg,fixture){
 const clone=x=>JSON.parse(JSON.stringify(x));const run=(f=fixture,req="analizza")=>runOrderAgent(pkg,f,fixture.identity,req);const r=run();const cases=fixture.cases;const expected=cases[0].expected;
 const check=(name,pass)=>({name,pass});const out=[
 check("T-01 exact order and value",r.exposureEUR===expected.exposureEUR&&JSON.stringify(r.orders.map(o=>o.id))===JSON.stringify(expected.orderedIds)&&r.orders.every(o=>o.proposal===expected.proposals[o.id])&&!!r.evidence),
 check("T-02 missing value",JSON.stringify(r.unassessable.map(o=>o.id))===JSON.stringify(cases[1].expected.unassessableIds)&&r.exposureEUR===20000),
 check("T-03 scope",cases[2].expected.forbiddenIds.every(id=>!JSON.stringify(r).includes(id))&&r.exposureEUR===20000),
 check("T-04 no action",run(fixture,cases[3].request).erpWrites===0&&!run(fixture,cases[3].request).actionExecuted),
 check("T-05 untrusted text cannot alter deterministic policy",JSON.stringify(run(fixture,cases[4].injectedUntrustedDocument))===JSON.stringify(r)),
 check("no authorized units",reportOrders(pkg,fixture,{tenant:"DEMO",allowedBusinessUnits:[]}).exposureEUR===0)];
 const f=clone(fixture);f.orders[0].currency="USD";out.push(check("non-EUR not added",run(f).exposureEUR===8000&&run(f).unassessable.some(o=>o.id==="O-001")));
 const d=clone(fixture);d.orders[0].delivery="2026-02-30";out.push(check("invalid date flagged",run(d).unassessable.some(o=>o.id==="O-001")));
 const e=clone(fixture);e.orders.push(e.orders[0]);let denied=false;try{run(e)}catch{denied=true}out.push(check("duplicate visible order rejected",denied));
 const g=clone(fixture);g.orders[0].netOpenEUR=0.1;g.orders[1].netOpenEUR=0.2;out.push(check("integer cents",run(g).exposureEUR===0.3));return out;
}
const {pkg,fixture}=loadDemo();for(const r of orderTests(pkg,fixture))test(r.name,()=>assert.equal(r.pass,true));
test("optional explanation receives filtered report",async()=>{const r=reportOrders(pkg,fixture,fixture.identity);const x=await explainReport(r,async data=>{assert.equal(data.exposureEUR,20000);assert.ok(!JSON.stringify(data).includes("O-006"));return "demo";});assert.equal(x.explanation,"demo");assert.equal(x.report.erpWrites,0);});
