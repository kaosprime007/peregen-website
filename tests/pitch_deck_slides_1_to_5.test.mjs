// tests/pitch_deck_slides_1_to_5.test.mjs
import { readFileSync } from 'fs';
import { resolve } from 'path';

const content = readFileSync(resolve(process.cwd(), 'pitch_deck_pre_seed.html'), 'utf8');

const requiredSnippets = [
  'PEREGEN <span class="accent">AI</span>', // Slide 1
  'The Cognitive Memory & Living Persona Middleware', // Slide 1
  'Why Conversational AI Suffers 85%+ 30-Day Churn', // Slide 2
  'Day-4 Interaction Fatigue', // Slide 2
  'Brute-Force Context & Naive Vector RAG Fall Short', // Slide 3
  '1M+ Token Prompt Stuffing', // Slide 3
  'Raw Model Intelligence is Commoditized', // Slide 4
  'The Paradigm Shift', // Slide 4
  'Continuous Episodic Memory + Living Human-Like Personas', // Slide 5
  'Deep Episodic Memory Graph' // Slide 5
];

for (const snippet of requiredSnippets) {
  if (!content.includes(snippet)) {
    console.error(`FAIL: Missing snippet in Slides 1-5: "${snippet}"`);
    process.exit(1);
  }
}

console.log("PASS: Slides 1 through 5 verified");
