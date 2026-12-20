// Tiny check for the demo. Run with: npm run test:demo
import assert from "node:assert/strict";
import { scytaleDemo } from "./quickDemo.js";

assert.equal(scytaleDemo("HELLO", 2).output, "HLEOLX");
assert.equal(scytaleDemo("HELLOWORLD", 3).output, "HOLEWDLOXLRX");

// trace for the 4th letter (L) of HELLO with 2 rows: row 2, column 1, output position 2
const step = scytaleDemo("HELLO", 2).steps[3];
assert.equal(step.row, 2);
assert.equal(step.column, 1);
assert.equal(step.outputIndex + 1, 2);

console.log("quickDemo: all checks passed");
