// tests/pitch_deck_slides_11_to_14.test.mjs
import { readFileSync } from 'fs';
import { resolve } from 'path';

const content = readFileSync(resolve(process.cwd(), 'pitch_deck_pre_seed.html'), 'utf8');

const requiredSnippets = [
  '$28 Billion', // Slide 11 TAM
  '$150+ Billion', // Slide 11 TAM
  '$9.2 Billion', // Slide 11 SAM
  'Mem0 / Zep', // Slide 12 Competitor
  'Character.ai', // Slide 12 Competitor
  'Inworld AI', // Slide 12 Competitor
  'Hume AI', // Slide 12 Competitor
  'PEREGEN AI', // Slide 12 Col
  'Triple-Engine Monetization', // Slide 13 Business Model
  'Raising $750K – $1.25M Pre-Seed SAFE', // Slide 14 Ask
  '45% GPU Compute', // Slide 14 Allocation
  '14 / 14' // Final footer slide indicator
];

for (const snippet of requiredSnippets) {
  if (!content.includes(snippet)) {
    console.error(`FAIL: Missing snippet in Slides 11-14: "${snippet}"`);
    process.exit(1);
  }
}

console.log("PASS: Slides 11 through 14 verified");
