/*
 * Case translation helper. Spoiler-free output (paths and counts only).
 *
 *   npx tsx scripts/i18n.ts extract <lang>   writes the English source for every case to qa/i18n/<case-id>/<chunk>.en.json
 *   npx tsx scripts/i18n.ts check [lang]     checks every translation for coverage, stray keys and placeholders
 *
 * Translations live in src/cases/<folder>/<lang>/{meta,story,places,evidence,suspects,answers}.json.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { CASES, loadCaseIn } from '../src/cases/index';
import { checkTranslation, extractStrings } from '../src/i18n/caseText';
import { validateCase } from '../src/engine/validate';

/** Which translation file a path belongs to. */
export function chunkOf(path: string): 'suspects' | 'evidence' | 'places' | 'story' {
  const head = path.split(/[.[]/)[0];
  if (head === 'suspects') return 'suspects';
  if (head === 'evidence' || head === 'facts') return 'evidence';
  if (head === 'locations' || head === 'combos' || head === 'puzzles' || head === 'contradictions') return 'places';
  return 'story';
}

const [cmd = 'check', langArg] = process.argv.slice(2);

if (cmd === 'extract') {
  for (const entry of CASES) {
    if (!entry.translations) continue;
    const def = await entry.load();
    const all = extractStrings(def);
    const dir = `qa/i18n/${def.id}`;
    mkdirSync(dir, { recursive: true });
    const chunks: Record<string, Record<string, string>> = {};
    for (const [p, s] of Object.entries(all)) (chunks[chunkOf(p)] ??= {})[p] = s;
    for (const [name, data] of Object.entries(chunks)) writeFileSync(`${dir}/${name}.en.json`, JSON.stringify(data, null, 2) + '\n');
    writeFileSync(`${dir}/meta.en.json`, JSON.stringify({ title: def.title, tagline: def.tagline, blurb: def.blurb }, null, 2) + '\n');
    console.log(`${def.id}: ${Object.keys(all).length} strings -> ${dir}`);
  }
} else if (cmd === 'check') {
  let failed = 0;
  for (const entry of CASES) {
    for (const [lang, tr] of Object.entries(entry.translations ?? {})) {
      if (langArg && lang !== langArg) continue;
      const def = await entry.load();
      const r = checkTranslation(def, await tr.load());
      const total = Object.keys(extractStrings(def)).length;
      const done = total - r.missing.length;
      const translated = await loadCaseIn(entry, lang);
      const v = validateCase(translated);
      const metaMissing = (['title', 'tagline', 'blurb'] as const).filter((k) => !tr.meta[k] || tr.meta[k] === entry.meta[k]);
      const problems = r.missing.length + r.extra.length + r.placeholderMismatch.length + r.badAnswers.length + v.errors.length + metaMissing.length;
      if (problems) failed++;
      console.log(`\n[${problems ? 'FAIL' : 'ok'}] ${def.id} (${lang}): ${done}/${total} strings translated`);
      const show = (label: string, list: string[]) => {
        if (!list.length) return;
        console.log(`  ${label} (${list.length}):`);
        list.slice(0, 15).forEach((x) => console.log(`    ${x}`));
        if (list.length > 15) console.log(`    … and ${list.length - 15} more`);
      };
      show('missing', r.missing);
      show('unknown paths (typo or stale)', r.extra);
      show('placeholder mismatch ({p1}, {lead}…)', r.placeholderMismatch);
      show('answers for unknown puzzle ids', r.badAnswers);
      show('identical to English (check)', r.untranslated);
      show('meta.json not translated', metaMissing);
      show('validator errors on translated case', v.errors);
    }
  }
  console.log(failed ? `\n${failed} translation(s) incomplete.` : '\nAll translations complete.');
  process.exit(failed ? 1 : 0);
} else {
  console.error('usage: tsx scripts/i18n.ts extract|check [lang]');
  process.exit(2);
}
