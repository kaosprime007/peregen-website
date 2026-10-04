// tests/pitch_deck_slides_6_to_10.test.mjs
import { readFileSync } from 'fs';
import { resolve } from 'path';

const content = readFileSync(resolve(process.cwd(), 'pitch_deck_pre_seed.html'), 'utf8');

const requiredSnippets = [
  'Eric Perez', // Slide 6 Founder Bio
  'Founder & Lead Architect', // Slide 6
  'Asynchronous Sleep-Cycle Memory Consolidation', // Slide 7 Technology
  'Sub-10ms GNN Clustering', // Slide 7
  'Validated in Live Production: AIPlayWorld.io', // Slide 8 Proving Ground
  'Human-Like Personas Across Digital & Physical Substrates', // Slide 9 Expansion
  'Empathetic Eldercare & Social Companions', // Slide 10 Verticals
  'High-Touch Customer Service & Concierge' // Slide 10 Verticals
];

const forbiddenSnippets = [
  'NVIDIA Inception Partner',
  'AIPlaymate.io'
];

for (const snippet of requiredSnippets) {
  if (!content.includes(snippet)) {
    console.error(`FAIL: Missing snippet in Slides 6-10: "${snippet}"`);
    process.exit(1);
  }
}

for (const snippet of forbiddenSnippets) {
  if (content.includes(snippet)) {
    console.error(`FAIL: Forbidden snippet present: "${snippet}"`);
    process.exit(1);
  }
}

console.log("PASS: Slides 6 through 10 verified");
