---
name: codex-deck-studio
description: Build polished HTML presentation decks from briefs, articles, notes, markdown, reports, or raw ideas. Use when the user asks Codex to make PPT, slides, presentation decks, keynote-style HTML decks, visual talk decks, template-based decks, deck previews, or presentation cover images. The skill combines a strategy-first deck workflow, style routing, HTML slide templates, visual QA, and final browser-ready output.
---

# Codex Deck Studio

Use this skill to turn a user's source material into a finished browser-ready HTML deck. The core product is not "fill a template"; it is a deck studio workflow:

1. Clarify the occasion, audience, and taste.
2. Convert the material into a clear narrative spine.
3. Route the deck into one visual system.
4. Build a complete HTML deck.
5. Preview and verify it before delivery.

## Default Workflow

### 1. Intake

If the user only gives a topic, ask for the minimum missing details:

- Occasion: internal report, investor pitch, workshop, product launch, keynote, class, public talk, etc.
- Audience: executives, customers, operators, students, engineers, creators, etc.
- Desired feeling: sharp, calm, editorial, premium, playful, technical, cinematic, literary, etc.
- Length: default to 8-12 slides if unspecified.
- Source material: article, markdown, notes, data, screenshots, or a short brief.

If the user asks for autonomous execution, make reasonable assumptions and proceed.

### 2. Deck Mode

Pick one deck mode before picking templates. Use `references/deck-modes.md` for details.

- `boardroom`: concise decision deck, restrained visual system, high clarity.
- `studio`: design-led narrative deck, strong rhythm and editorial composition.
- `research`: evidence synthesis, data cards, structured comparisons.
- `launch`: product or feature launch, bold sections, demos, benefits.
- `workshop`: teaching or training deck, progressive reveal and exercises.
- `manifesto`: opinionated keynote, memorable statements, high contrast.

### 3. Style Routing

Use `scripts/list-templates.mjs` to inspect available template families.

```bash
node <SKILL_ROOT>/scripts/list-templates.mjs
```

For routing rules, read `references/style-routing.md`.

The short version:

- Use `guizang/editorial-ink` for narrative talks, personal essays, reflective keynotes, and image-rich opinion decks.
- Use `guizang/swiss-system` for product analysis, methods, operating models, metrics, and fact-heavy decks.
- Use `beautiful/*` when the user wants a very specific mood, such as pixel, zine, poster, monochrome, soft editorial, corporate blue, retro desktop, or playful pastel.

Never mix slide layouts from multiple visual systems in one final deck. You may show alternative title-slide previews from different systems, then build the full deck in one selected system.

### 4. Build

Create output in the user's workspace, normally:

```text
<project>/ppt/index.html
<project>/ppt/images/
```

For Guizang systems, copy the relevant seed template:

- `assets/guizang/assets/template.html`
- `assets/guizang/assets/template-swiss.html`

For Beautiful systems, copy the chosen folder from:

- `assets/beautiful-html-templates/templates/<slug>/`

Then replace demo content with the user's actual content. Preserve the selected system's fonts, palette, spacing, decorative vocabulary, runtime, and navigation behavior.

### 5. Differentiate The Output

When building public-facing demos or GitHub examples, do not reuse upstream demo topics, exact titles, screenshots, or narrative beats. Create a new example theme, new copy, and new information architecture.

Preferred showcase pattern for this skill:

- Topic: "Agent Operating Review" or another original operational story.
- Structure: brief -> signal map -> decision frame -> workflow -> risks -> closing.
- Visual identity: "deck studio" language, not "Guizang PPT" or "beautiful templates" language.

### 6. Verify

Run basic checks:

```bash
node <SKILL_ROOT>/scripts/validate-html-deck.mjs <path-to-index.html>
```

For Swiss decks, also run:

```bash
node <SKILL_ROOT>/assets/guizang/scripts/validate-swiss-deck.mjs <path-to-index.html>
```

Open the final file in a browser or use browser automation when available. Check that:

- slides render at 16:9 or the selected template's intended aspect;
- navigation works;
- no `[必填]`, placeholder names, or demo copy remains;
- images resolve;
- text does not overlap navigation or crop badly;
- the final deck uses one visual system consistently.

## Output Contract

Return the absolute path to the final `index.html`, the selected visual system, and any caveats. Keep the explanation short; the deck is the deliverable.

