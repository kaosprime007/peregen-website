# Peregen AI Pre-Seed Pitch Deck Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a 14-slide ElevenLabs-inspired pre-seed pitch deck for Peregen AI featuring dual interactive presentation mode and pixel-perfect 16:9 PDF print output.

**Architecture:** Standalone, zero-dependency HTML/CSS/JS presentation document with a 16:9 slide layout system, ElevenLabs-signature dark minimalist aesthetic, interactive keyboard-driven presentation HUD, and `@media print` engine. The document will be placed in root as `pitch_deck_pre_seed.html` and mirrored to `public/pitch_deck_pre_seed.html` for web serving.

**Tech Stack:** HTML5, CSS3 (`Plus Jakarta Sans`, `JetBrains Mono`, CSS Grid/Flexbox, Print CSS), Vanilla JavaScript (Keyboard & Fullscreen API), Node.js for automated DOM & content validation.

**Spec:** [`docs/superpowers/specs/2026-10-03-elevenlabs-style-pitch-deck-design.md`](file:///c:/Users/ericp/peregen-website/docs/superpowers/specs/2026-10-03-elevenlabs-style-pitch-deck-design.md)

## Global Constraints

- **Slide Count:** Exactly 14 slides matching the spec.
- **Early Founder Credibility:** Slide 6 must be the Team & Founder Bio slide for Eric Perez.
- **Competitors in Matrix:** Slide 12 must evaluate actual competitors: Mem0 / Zep, Character.ai, Inworld AI, Hume AI, and Peregen AI.
- **Banned References:** NO mention of NVIDIA Inception Partner (denied); NO mention of AIPlaymate.io.
- **Flagship Consumer Anchor:** AIPlayWorld.io must be featured as the primary consumer proving ground.
- **Expansion Verticals:** Prominently feature empathetic eldercare, high-touch customer service concierge, and service robotics.
- **Aspect Ratio & Print Dimensions:** Exactly 16:9 widescreen presentation ratio (`16in` by `9in` in print CSS) with zero print pagination bleeding.

---

### Task 1: Scaffolding, Base Layout & 16:9 Design System

**Files:**
- Create: `pitch_deck_pre_seed.html`
- Create: `tests/pitch_deck_structure.test.mjs`

**Interfaces:**
- Produces: CSS root design tokens, `.slide` container system, header/footer components, and print rules.

- [ ] **Step 1: Write structure validation test**

```javascript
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node tests/pitch_deck_structure.test.mjs`
Expected: FAIL ("pitch_deck_pre_seed.html does not exist")

- [ ] **Step 3: Implement base layout & CSS styling system**

Create `pitch_deck_pre_seed.html` with:
- HTML5 doctype, UTF-8, viewport.
- Google Fonts: `Plus Jakarta Sans` (300, 400, 500, 600, 700, 800) and `JetBrains Mono` (400, 500, 600).
- CSS Reset, CSS variables (`--bg-primary: #07090E`, `--accent-cyan: #06B6D4`, `--accent-emerald: #10B981`, `--text-primary: #F8FAFC`, etc.).
- `@page { size: 16in 9in; margin: 0; }` and `.slide { width: 16in; height: 9in; page-break-after: always; }`.
- Base slide layout classes: `.slide-header`, `.brand-group`, `.logo-mark`, `.slide-body`, `.eyebrow`, `.slide-title`, `.slide-subtitle`, `.cards-grid-3`, `.cards-grid-2`, `.cards-grid-4`, `.card`, `.card--highlight`, `.card--green`, `.quote-box`, `.slide-footer`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node tests/pitch_deck_structure.test.mjs`
Expected: PASS

- [ ] **Step 5: Commit Task 1**

```bash
git add pitch_deck_pre_seed.html tests/pitch_deck_structure.test.mjs
git commit -m "feat(deck): scaffold 16:9 design system and print styling"
```

---

### Task 2: Build Slides 1 through 5 (Problem, Status Quo, Macro Shift, and Solution)

**Files:**
- Modify: `pitch_deck_pre_seed.html`
- Create: `tests/pitch_deck_slides_1_to_5.test.mjs`

**Interfaces:**
- Consumes: Task 1 layout components.
- Produces: Slides 01 to 05 complete with content, metric badges, and contrast cards.

- [ ] **Step 1: Write test for Slides 1 through 5**

```javascript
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node tests/pitch_deck_slides_1_to_5.test.mjs`
Expected: FAIL

- [ ] **Step 3: Implement Slides 1 to 5**

Add to `pitch_deck_pre_seed.html`:
- **Slide 01 (Cover):** Category definition, high-contrast title, Austin TX pill, pre-seed round tracker, founder contact.
- **Slide 02 (The Amnesia Trap):** 85%+ 30-day churn metric, Day-4 fatigue card, character hallucination card, cold embodied gap card, root cause quote.
- **Slide 03 (Status Quo Breakdown):** \$10+/session context card, naive vector RAG flaws, brittle system prompt drift, comparison callout.
- **Slide 04 (Why Now?):** Commodity LLM prices crashing card, enterprise relational trust need card, hardware ready for soul card, investment thesis.
- **Slide 05 (The Solution):** The 3 core pillars (Deep Episodic Memory Graph, Living Persona Matrix, Substrate Independence), switching cost dynamic callout.

- [ ] **Step 4: Run test to verify it passes**

Run: `node tests/pitch_deck_slides_1_to_5.test.mjs`
Expected: PASS

- [ ] **Step 5: Commit Task 2**

```bash
git add pitch_deck_pre_seed.html tests/pitch_deck_slides_1_to_5.test.mjs
git commit -m "feat(deck): implement slides 1 to 5 narrative and contrast cards"
```

---

### Task 3: Build Slides 6 through 10 (Founder Bio, Tech Pipeline, AIPlayWorld, Expansion Moat & Verticals)

**Files:**
- Modify: `pitch_deck_pre_seed.html`
- Create: `tests/pitch_deck_slides_6_to_10.test.mjs`

**Interfaces:**
- Consumes: Task 2 slide definitions.
- Produces: Slides 06 to 10 including Slide 6 Eric Perez founder bio, Slide 7 GNN pipeline, Slide 8 AIPlayWorld live metrics, Slide 9 expansion moat, Slide 10 eldercare and customer service verticals.

- [ ] **Step 1: Write test for Slides 6 through 10**

```javascript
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node tests/pitch_deck_slides_6_to_10.test.mjs`
Expected: FAIL

- [ ] **Step 3: Implement Slides 6 through 10**

Add to `pitch_deck_pre_seed.html`:
- **Slide 06 (Team & Founder Bio):** Eric Perez profile card, distributed systems background, solo shipping velocity of AIPlayWorld.io, high capital efficiency.
- **Slide 07 (Under the Hood):** 4-stage pipeline (Real-time extraction, Sub-10ms GNN clustering, Sleep-cycle asynchronous consolidation, Hierarchical memory retrieval) with ~80% compute gross margins.
- **Slide 08 (Product Proving Ground):** AIPlayWorld.io feature card, persistent lore, organic adoption, 3x–5x higher retention.
- **Slide 09 (The Expansion Moat):** Unified relational core, cross-device presence (phone to tablet to kiosk to robot), human-like empathy.
- **Slide 10 (High-Value Commercial Verticals):** 4 vertical cards: Empathetic Eldercare, High-Touch Customer Service & Concierge, Interactive Worlds (AIPlayWorld), Service Kiosks & Domestic Robotics.

- [ ] **Step 4: Run test to verify it passes**

Run: `node tests/pitch_deck_slides_6_to_10.test.mjs`
Expected: PASS

- [ ] **Step 5: Commit Task 3**

```bash
git add pitch_deck_pre_seed.html tests/pitch_deck_slides_6_to_10.test.mjs
git commit -m "feat(deck): implement slide 6 founder bio, architecture, and expansion verticals"
```

---

### Task 4: Build Slides 11 through 14 (TAM, Real Competitors Matrix, Business Model & Pre-Seed Ask)

**Files:**
- Modify: `pitch_deck_pre_seed.html`
- Create: `tests/pitch_deck_slides_11_to_14.test.mjs`

**Interfaces:**
- Consumes: Task 3 slide definitions.
- Produces: Slides 11 to 14, completing all 14 slides and competitive matrix.

- [ ] **Step 1: Write test for Slides 11 through 14**

```javascript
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node tests/pitch_deck_slides_11_to_14.test.mjs`
Expected: FAIL

- [ ] **Step 3: Implement Slides 11 through 14**

Add to `pitch_deck_pre_seed.html`:
- **Slide 11 (Market Size & TAM):** \$28B Conversational/CX AI, \$40B+ Eldercare/Assistive AI, \$150B+ Embodied Robotics, \$9.2B Addressable SAM.
- **Slide 12 (Real Competitive Matrix):** Full comparison table featuring:
  - Columns: Dimension, Mem0 / Zep, Character.ai, Inworld AI, Hume AI, PEREGEN AI.
  - Rows: Continuous Episodic Memory, Living Persona & Emotional Nuance, Substrate Portability, Compute & Latency Efficiency (~80% margin), Eldercare & Enterprise Context.
- **Slide 13 (Business Model & Unit Economics):** Consumer Subscriptions (AIPlayWorld), B2B Persona & Memory Cloud API, Enterprise & Care Runtime Licenses.
- **Slide 14 (The Round & 18-Month Milestones):** Raising \$750K – \$1.25M Pre-Seed SAFE, capital breakdown (45% GPU Compute & GNN Training, 35% Persona SDK & Enterprise API, 20% Growth & Care Pilots), 18-month milestones, closing contact.

- [ ] **Step 4: Run test to verify it passes**

Run: `node tests/pitch_deck_slides_11_to_14.test.mjs`
Expected: PASS

- [ ] **Step 5: Commit Task 4**

```bash
git add pitch_deck_pre_seed.html tests/pitch_deck_slides_11_to_14.test.mjs
git commit -m "feat(deck): implement TAM, real-world competitor matrix, business model, and pre-seed ask"
```

---

### Task 5: Interactive Presentation Engine & Web Mirroring

**Files:**
- Modify: `pitch_deck_pre_seed.html`
- Copy to: `public/pitch_deck_pre_seed.html`
- Create: `tests/pitch_deck_interactive.test.mjs`

**Interfaces:**
- Consumes: Complete 14-slide HTML deck.
- Produces: Presentation controller with keyboard navigation, slide counter HUD, print action, and synchronized file in `public/`.

- [ ] **Step 1: Write interactive & print verification test**

```javascript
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node tests/pitch_deck_interactive.test.mjs`
Expected: FAIL

- [ ] **Step 3: Implement interactive script & mirror to public/**

Add client-side script to `pitch_deck_pre_seed.html`:
- Slide index management (`currentSlide`, `totalSlides = 14`).
- Presentation mode toggle (`showSlide(index)` with active slide visibility, smooth scroll/fade).
- Keyboard handler for `ArrowRight`, `ArrowLeft`, `Space`, `Backspace`, `KeyF` (fullscreen), `KeyP` (print).
- Subtle floating HUD (`.deck-hud`) positioned at bottom:
  - Previous slide button `←`
  - Current slide indicator: `Slide 01 of 14`
  - Next slide button `→`
  - Keyboard hint badge: `[← / → / Space]`
  - Fullscreen button: `[F]`
  - Export PDF button: `[Export PDF]` triggering `window.print()`
- Copy `pitch_deck_pre_seed.html` to `public/pitch_deck_pre_seed.html`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node tests/pitch_deck_interactive.test.mjs`
Expected: PASS

- [ ] **Step 5: Commit Task 5**

```bash
git add pitch_deck_pre_seed.html public/pitch_deck_pre_seed.html tests/pitch_deck_interactive.test.mjs
git commit -m "feat(deck): implement interactive presentation HUD and public mirror"
```

---

### Task 6: Full Deck Content & Constraints Verification

**Files:**
- Create: `tests/pitch_deck_full_audit.test.mjs`

**Interfaces:**
- Verifies all 14 slides, prohibited terms, required terms, typography, styling, and navigation across the entire deliverable.

- [ ] **Step 1: Write comprehensive audit test**

```javascript
// tests/pitch_deck_full_audit.test.mjs
import { readFileSync } from 'fs';
import { resolve } from 'path';

const content = readFileSync(resolve(process.cwd(), 'pitch_deck_pre_seed.html'), 'utf8');

// 1. Verify slide count
const slideMatches = content.match(/class="slide"/g);
if (!slideMatches || slideMatches.length !== 14) {
  console.error(`FAIL: Expected 14 slides, found ${slideMatches ? slideMatches.length : 0}`);
  process.exit(1);
}

// 2. Strict negative checks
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
```

- [ ] **Step 2: Run test to verify it passes**

Run: `node tests/pitch_deck_full_audit.test.mjs`
Expected: PASS

- [ ] **Step 3: Commit Task 6**

```bash
git add tests/pitch_deck_full_audit.test.mjs
git commit -m "test(deck): add full pitch deck automated audit test suite"
```
