import {loadDemo} from "../src/load.mjs";
import {validateContext} from "../src/validation.mjs";
const {pkg,schema,fixture}=loadDemo();const errors=validateContext(pkg,schema,fixture,fixture.asOf);console.log(JSON.stringify({valid:!errors.length,errors},null,2));if(errors.length)process.exitCode=1;
