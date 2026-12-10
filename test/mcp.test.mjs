import test from "node:test";
import assert from "node:assert/strict";
import {contextView,mcpHandler} from "../src/mcp.mjs";
import {loadDemo} from "../src/load.mjs";
function mcpTests(pkg){
 const h=mcpHandler(pkg);const call=(method,params)=>h({jsonrpc:"2.0",id:1,method,params});const results=[];
 results.push({name:"initialize required",pass:!!call("tools/list").error});
 results.push({name:"initialization",pass:call("initialize").result.protocolVersion==="2025-03-26"});
 results.push({name:"resource list",pass:call("resources/list").result.resources.length===1});
 results.push({name:"context read",pass:JSON.parse(call("tools/call",{name:"get_context",arguments:{dimension:"semantic"}}).result.content[0].text).dimensions.semantic.length===1});
 results.push({name:"no write tool",pass:!!call("tools/call",{name:"unblock_order"}).error});
 const x=JSON.parse(JSON.stringify(pkg));x.sources[0].classification="restricted";results.push({name:"restricted context withheld",pass:contextView(x,"strategic").dimensions.strategic.length===0});
 results.push({name:"notification no response",pass:h({jsonrpc:"2.0",method:"notifications/initialized"})===null});return results;
}
for(const r of mcpTests(loadDemo().pkg))test(r.name,()=>assert.equal(r.pass,true));
