// tests/pitch_deck_structure.test.mjs
import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';

const deckPath = resolve(process.cwd(), 'pitch_deck_pre_seed.html');

if (!existsSync(deckPath)) {
  console.error("FAIL: pitch_deck_pre_seed.html does not exist");
  process.exit(1);
}

const content = readFileSync(deckPath, 'utf8');

const requiredTokens = [
  'size: 16in 9in',
  'Plus Jakarta Sans',
  'JetBrains Mono',
  '#07090E',
  '#06B6D4',
  'class="slide"'
];

for (const token of requiredTokens) {
  if (!content.includes(token)) {
    console.error(`FAIL: Missing design token or structure: "${token}"`);
    process.exit(1);
  }
}

console.log("PASS: Base layout and styling tokens verified");
