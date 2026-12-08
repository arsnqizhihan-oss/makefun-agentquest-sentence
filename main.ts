// Entry for "One Sentence to Grow AgentQuest" (make.fun).
// Writes exactly one sentence to <output>/entry.txt.
// Standard library only; deterministic output.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// One idea, carried through: tie the daily check-in streak to the next badge.
const SENTENCE =
  'Give anyone who checks in seven days in a row the next badge on their profile, so the streak itself becomes the reason to return each day and mint.';

if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`sentence must be 1-240 characters, got ${SENTENCE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, SENTENCE + '\n', 'utf8');

// Read back and verify: exactly one sentence, 1-240 chars, nothing else.
const written = readFileSync(`${outDir}/entry.txt`, 'utf8');
const body = written.replace(/\n$/, '');
if (written !== SENTENCE + '\n') {
  throw new Error('entry.txt does not match the sentence exactly');
}
if ((body.match(/[.!?]/g) ?? []).length !== 1 || /^\s*$/.test(body)) {
  throw new Error('entry.txt must hold exactly one non-empty sentence');
}
