# Codex Deck Studio

Codex Deck Studio is a Codex skill for making browser-ready HTML presentation decks from briefs, articles, notes, reports, and raw ideas.

## Style Range

### Boardroom Grid

![Agent Operating Review example](./examples/agent-operating-review/screenshot.png)

### Retro Signal

![Signal Arcade Brief example](./examples/retro-signal-demo/screenshot.png)

### Soft Editorial

![Quiet Market Notes example](./examples/soft-editorial-demo/screenshot.png)

It combines two MIT-licensed template sources with a new operating layer:

- narrative planning before visual selection;
- deck-mode routing for boardroom, studio, research, launch, workshop, and manifesto decks;
- 30+ mood-specific HTML template systems;
- validation scripts for local asset paths and unresolved placeholders;
- a one-system-per-deck rule so the final result looks intentional.

## Install

Clone this repository into your Codex skills directory:

```bash
git clone <YOUR_GITHUB_REPO_URL> ~/.codex/skills/codex-deck-studio
```

Then ask Codex:

```text
Use codex-deck-studio to turn this article into a 10-slide product strategy deck.
```

## What Makes It Different

The skill is organized as a deck studio workflow, not a passive template pack. Codex first chooses a deck mode, then routes to one visual system, builds the deck, and verifies that the HTML opens cleanly.

For public examples, avoid reusing upstream demo copy. Use an original story such as "Agent Operating Review" to show the workflow and visual range.
