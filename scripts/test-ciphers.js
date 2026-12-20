// Checks every ready cipher in src/ciphers against its own "tests" list.
// Run with:  npm run test:ciphers
import { readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const folder = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "ciphers");
const files = readdirSync(folder).filter((f) => f.endsWith(".js") && f !== "index.js" && !f.startsWith("_"));

let failed = 0;

function checkSteps(name, scene, steps) {
  const problems = [];
  steps.forEach((s, i) => {
    if (typeof s.text !== "string" || s.text === "") problems.push(`step ${i + 1} has no text`);
    if (scene === "grid") {
      if (s.phase !== "write" && s.phase !== "read") problems.push(`step ${i + 1}: phase must be "write" or "read"`);
      if (!Number.isInteger(s.row) || !Number.isInteger(s.col)) problems.push(`step ${i + 1}: row and col must be whole numbers`);
    }
    if (scene === "mapping" && (s.from === undefined || s.to === undefined)) {
      problems.push(`step ${i + 1}: needs from and to`);
    }
  });
  return problems;
}

for (const file of files) {
  const name = file.replace(".js", "");
  const logic = (await import(pathToFileURL(join(folder, file)).href)).default;

  if (!logic.ready) {
    console.log(`- ${name}: not ready yet, skipped`);
    continue;
  }
  if (!logic.tests || logic.tests.length === 0) {
    console.log(`! ${name}: ready, but it has no tests`);
    continue;
  }

  for (const t of logic.tests) {
    const run = t.mode === "encrypt" ? logic.encrypt : logic.decrypt;
    const problem = logic.validateKey ? logic.validateKey(t.key, t.text, t.mode) : null;
    if (problem) {
      failed++;
      console.log(`x ${name} ${t.mode} "${t.text}": validateKey says "${problem}"`);
      continue;
    }
    const result = run(t.text, t.key);
    const stepProblems = checkSteps(name, logic.scene, result.steps);
    if (result.output === t.expected && stepProblems.length === 0) {
      console.log(`ok ${name} ${t.mode} "${t.text}" -> ${result.output}`);
    } else {
      failed++;
      console.log(`x ${name} ${t.mode} "${t.text}": expected ${t.expected}, got ${result.output}`);
      stepProblems.slice(0, 3).forEach((p) => console.log(`    ${p}`));
    }
  }
}

if (failed > 0) {
  console.log(`\n${failed} check(s) failed`);
  process.exit(1);
}
console.log("\nAll checks passed");
