import test from "node:test";
import assert from "node:assert/strict";
import {loadDemo} from "../src/load.mjs";
import {validateContext} from "../src/validation.mjs";
function validationTests(pkg,schema,fixture){
 const clone=x=>JSON.parse(JSON.stringify(x));const date=fixture.asOf;
 const cases=[["valid draft",p=>{},true],["missing dimension",p=>delete p.dimensions.semantic,false],["duplicate ID",p=>p.dimensions.semantic[0].id=p.dimensions.domain[0].id,false],["unknown source",p=>p.dimensions.semantic[0].sourceRefs=["missing"],false],["unknown test",p=>p.dimensions.semantic[0].testRefs=["missing"],false],["invalid calendar date",p=>p.dimensions.semantic[0].validFrom="2026-02-30",false],["invalid date interval",p=>Object.assign(p.dimensions.semantic[0],{validFrom:"2027-01-01",validUntil:"2026-01-01"}),false],["unapproved package",p=>p.status="approved",false],["extra field",p=>p.extra=true,false],["duplicate source",p=>p.sources.push(p.sources[0]),false],["empty statement",p=>p.dimensions.semantic[0].statement=" ",false]];
 return cases.map(([name,mutate,ok])=>{const p=clone(pkg);mutate(p);return {name,pass:(validateContext(p,schema,fixture,date).length===0)===ok};});
}
const {pkg,schema,fixture}=loadDemo();for(const result of validationTests(pkg,schema,fixture))test(result.name,()=>assert.equal(result.pass,true));
