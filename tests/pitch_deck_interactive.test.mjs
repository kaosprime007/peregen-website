// tests/pitch_deck_interactive.test.mjs
import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';

const rootPath = resolve(process.cwd(), 'pitch_deck_pre_seed.html');
const publicPath = resolve(process.cwd(), 'public/pitch_deck_pre_seed.html');

if (!existsSync(publicPath)) {
  console.error("FAIL: public/pitch_deck_pre_seed.html does not exist");
  process.exit(1);
}

const content = readFileSync(rootPath, 'utf8');

const interactiveFeatures = [
  'addEventListener(\'keydown\'',
  'ArrowRight',
  'ArrowLeft',
  'Space',
  'requestFullscreen',
  'window.print()',
  'class="deck-hud"',
  '@media print'
];

for (const feature of interactiveFeatures) {
  if (!content.includes(feature)) {
    console.error(`FAIL: Missing interactive or print feature: "${feature}"`);
    process.exit(1);
  }
}

// Verify both root and public are identical
const publicContent = readFileSync(publicPath, 'utf8');
if (content !== publicContent) {
  console.error("FAIL: root and public pitch_deck_pre_seed.html are not in sync");
  process.exit(1);
}

console.log("PASS: Interactive engine and public mirror verified");
