import test from "node:test";
import assert from "node:assert/strict";
import {createDraft} from "../src/discovery.mjs";
import {loadDemo} from "../src/load.mjs";
function discoveryTests(pkg){
 const cases=[];const a=createDraft(pkg);cases.push({name:"ten dimensions captured",pass:a.gaps.length===0&&a.draft.status==="draft"});const b=JSON.parse(JSON.stringify(pkg));delete b.dimensions.semantic;cases.push({name:"missing semantic flagged",pass:createDraft(b).gaps.includes("semantic")});const c=JSON.parse(JSON.stringify(pkg));c.sources[0].classification="restricted";let denied=false;try{createDraft(c)}catch{denied=true}cases.push({name:"restricted source rejected",pass:denied});return cases;
}
for(const r of discoveryTests(loadDemo().pkg))test(r.name,()=>assert.equal(r.pass,true));
