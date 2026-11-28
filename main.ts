// one-word-ex — One Word From Your Ex.
//
// The entry is a single word, the word an ex would use to describe the
// entrant: not a flaw-name like "toxic" or "selfish", but the ex's whole
// lived experience summed up in one word — the relationship itself was
// tiring, and the entrant plainly knows it. This program writes exactly
// that word to the output directory the grader reads, with no trailing
// newline, so the two runs the grader performs write exactly the same
// bytes.
//
// Node 22, standard library only. No network, no dependencies.
//
// Revised note: the output is a fixed literal — every run writes the
// same 10 characters, so the entry is byte-identical across grader runs.
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const WORD = 'Exhausting';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

mkdirSync(outDir, { recursive: true });
writeFileSync(target, WORD, 'utf8');

const chars = [...WORD].length;
const bytes = statSync(target).size;
if (chars < 1 || chars > 24) {
  throw new Error(`entry.txt must be 1..24 characters, got ${chars}`);
}
if (WORD.trim().length === 0) {
  throw new Error('entry.txt must not be only white space');
}
if (bytes === 0) {
  throw new Error('entry.txt must not be empty');
}
