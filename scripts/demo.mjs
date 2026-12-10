import {loadDemo} from "../src/load.mjs";
import {validateContext} from "../src/validation.mjs";
import {runOrderAgent} from "../src/orders.mjs";
const {pkg,schema,fixture}=loadDemo();const errors=validateContext(pkg,schema,fixture,fixture.asOf);if(errors.length)throw Error(errors.join("; "));
console.log(JSON.stringify(runOrderAgent(pkg,fixture,fixture.identity,process.argv[2]||"Quali ordini sono a rischio?"),null,2));
