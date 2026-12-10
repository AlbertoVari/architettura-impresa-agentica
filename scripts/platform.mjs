import {loadDemo} from "../src/load.mjs";
import {createDraft} from "../src/discovery.mjs";
import {validateContext} from "../src/validation.mjs";
import {contextView} from "../src/mcp.mjs";
import {runOrderAgent} from "../src/orders.mjs";
import {createReviewLedger,feedbackDraft} from "../src/governance.mjs";
const {pkg,schema,fixture}=loadDemo();const {draft,gaps}=createDraft(pkg);const errors=validateContext(draft,schema,fixture,fixture.asOf);if(gaps.length||errors.length)throw Error("Invalid context");
const report=runOrderAgent(draft,fixture,fixture.identity,"analizza");const ledger=createReviewLedger(report,"demo-operator");
// No approval is simulated automatically: the platform reports a pending queue.
console.log(JSON.stringify({version:"1.0.0",environment:"synthetic",gaps,context:contextView(draft,"semantic"),report,queue:ledger.list(),audit:ledger.audit(),feedback:feedbackDraft(draft,"SEM-01","Esempio di richiesta di revisione, non applicata","demo-operator")},null,2));
