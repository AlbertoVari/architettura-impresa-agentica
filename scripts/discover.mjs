import {readFileSync} from "node:fs";
import {createDraft} from "../src/discovery.mjs";
import {loadDemo} from "../src/load.mjs";
const input=process.argv[2]?JSON.parse(readFileSync(process.argv[2],"utf8")):loadDemo().pkg;
console.log(JSON.stringify(createDraft(input),null,2));
