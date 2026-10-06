// tests/pitch_deck_full_audit.test.mjs
import { readFileSync } from 'fs';
import { resolve } from 'path';

const content = readFileSync(resolve(process.cwd(), 'pitch_deck_pre_seed.html'), 'utf8');

// 1. Verify slide count is exactly 14
const slideMatches = content.match(/class="slide"/g);
if (!slideMatches || slideMatches.length !== 14) {
  console.error(`FAIL: Expected 14 slides, found ${slideMatches ? slideMatches.length : 0}`);
  process.exit(1);
}

// 2. Strict negative checks (banned terms)
const bannedTerms = ['NVIDIA Inception Partner', 'Inception Partner', 'AIPlaymate.io', 'aiplaymate'];
for (const term of bannedTerms) {
  if (content.toLowerCase().includes(term.toLowerCase())) {
    console.error(`FAIL: Found banned term: "${term}"`);
    process.exit(1);
  }
}

// 3. Strict positive checks
const requiredTerms = [
  'Eric Perez',
  'AIPlayWorld.io',
  'Eldercare',
  'Customer Service',
  'Mem0 / Zep',
  'Character.ai',
  'Inworld AI',
  'Hume AI',
  'Raising $750K – $1.25M'
];

for (const term of requiredTerms) {
  if (!content.includes(term)) {
    console.error(`FAIL: Missing required term: "${term}"`);
    process.exit(1);
  }
}

console.log("PASS: Full audit passed with 14 slides and 0 policy violations");
