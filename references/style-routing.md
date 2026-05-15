# Style Routing

Pick one visual system. A deck may show preview candidates from multiple systems, but the final deck must be built in one system.

## Guizang Systems

### `studio/editorial-ink`

Source asset: `assets/editorial-systems/assets/template.html`

Use for:

- personal talks, essays, salons, reflective strategy narratives;
- decks where atmosphere and pacing matter;
- image-rich opinion pieces and creator presentations.

Avoid for:

- heavy operating reviews;
- dense metric tables;
- compliance-heavy reporting.

### `studio/swiss-system`

Source asset: `assets/editorial-systems/assets/template-swiss.html`

Use for:

- product strategy, analysis, methods, operating models;
- high-contrast metric and framework decks;
- talks that need discipline, clarity, and grid logic.

Avoid for:

- warm lifestyle storytelling;
- playful classrooms;
- soft brand essays.

## Beautiful Template Library

Source index: `assets/mood-library/index.json`

Use these templates when the requested mood is narrower than the two Guizang systems. Match on `mood`, `tone`, `best_for`, `density`, and `formality`.

Useful routing examples:

- `soft-editorial`: literary, warm, premium, low-density narrative.
- `neo-grid-bold`: confident, design-led, punchy product or founder deck.
- `blue-professional`: conservative corporate or consulting deck.
- `monochrome`: stark editorial, serious, no-color analysis.
- `8-bit-orbit`: game, retro, developer culture, playful tech.
- `retro-windows`: nostalgic software, desktop metaphor, demos.
- `raw-grid`: utilitarian, dense, operational.
- `bold-poster`: high-impact manifesto or campaign.

## Selection Rule

When uncertain, propose three title-slide previews:

1. safest fit;
2. stronger visual personality;
3. wildcard that reframes the brief.

Do not ask the user to judge by template names alone. Build real title-slide previews with the user's topic, subtitle, and date.
