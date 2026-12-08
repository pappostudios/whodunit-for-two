/*
 * Validates every registered case. Output is spoiler-free by default (counts only, never names or solutions).
 * Authors can pass --spoilers to also print which suspect ids are left standing and which clue keys gate progress.
 */
import { CASES } from '../src/cases/index';
import { validateCase } from '../src/engine/validate';

const verbose = process.argv.includes('--verbose');
const spoilers = process.argv.includes('--spoilers');
let failed = 0;
for (const entry of CASES) {
  const def = await entry.load();
  const r = validateCase(def);
  const status = r.errors.length ? 'FAIL' : 'ok';
  console.log(`\n[${status}] ${r.caseId}`);
  r.info.forEach((m) => console.log(`  info: ${m}`));
  if (spoilers) r.spoilers.forEach((m) => console.log(`  spoiler: ${m}`));
  r.warnings.forEach((m) => console.log(`  warn: ${m}`));
  r.errors.forEach((m) => console.log(`  ERROR: ${m}`));
  if (verbose) console.log(`  (${def.evidence.length} evidence, ${def.facts.length} facts)`);
  if (r.errors.length) failed++;
}
console.log(failed ? `\n${failed} case(s) failed validation.` : `\nAll ${CASES.length} case(s) valid.`);
process.exit(failed ? 1 : 0);
