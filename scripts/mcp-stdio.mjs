import {createInterface} from "node:readline";
import {loadDemo} from "../src/load.mjs";
import {validateContext} from "../src/validation.mjs";
import {reportOrders} from "../src/orders.mjs";
import {mcpHandler} from "../src/mcp.mjs";
const {pkg,schema,fixture}=loadDemo();if(validateContext(pkg,schema,fixture,fixture.asOf).length)throw Error("Invalid demo context");
const handle=mcpHandler(pkg,()=>reportOrders(pkg,fixture,fixture.identity));
for await(const line of createInterface({input:process.stdin,crlfDelay:Infinity})){try{const result=handle(JSON.parse(line));if(result)process.stdout.write(JSON.stringify(result)+"\n");}catch{process.stdout.write(JSON.stringify({jsonrpc:"2.0",id:null,error:{code:-32700,message:"Parse error"}})+"\n");}}
