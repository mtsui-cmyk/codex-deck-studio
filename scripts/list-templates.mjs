#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const indexPath = path.join(root, "assets", "beautiful-html-templates", "index.json");

const systems = [
  {
    slug: "guizang/editorial-ink",
    name: "Editorial Ink",
    best_for: "Narrative talks, creator essays, reflective keynotes, image-rich opinion decks",
  },
  {
    slug: "guizang/swiss-system",
    name: "Swiss System",
    best_for: "Product strategy, analysis, methods, operating models, metrics-heavy decks",
  },
];

let beautiful = [];
if (fs.existsSync(indexPath)) {
  const index = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  beautiful = (index.templates || []).map((template) => ({
    slug: `beautiful/${template.slug}`,
    name: template.name,
    best_for: template.best_for,
    mood: template.mood,
    tone: template.tone,
    density: template.density,
    formality: template.formality,
  }));
}

console.log(JSON.stringify([...systems, ...beautiful], null, 2));

