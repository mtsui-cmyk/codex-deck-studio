#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const target = process.argv[2];
if (!target) {
  console.error("Usage: node scripts/validate-html-deck.mjs <deck.html>");
  process.exit(2);
}

const deckPath = path.resolve(target);
const html = fs.readFileSync(deckPath, "utf8");
const errors = [];
const warnings = [];

const slideMatches = html.match(/<(section|div)\b[^>]*(class=["'][^"']*(slide|deck-slide|page)[^"']*["'])/gi) || [];
if (slideMatches.length < 3) warnings.push(`Only found ${slideMatches.length} likely slides.`);

const forbidden = [
  "[必填]",
  "Lorem ipsum",
  "Image Placeholder",
  "TODO",
  "PLACEHOLDER",
];

for (const token of forbidden) {
  if (html.includes(token)) errors.push(`Found unresolved placeholder: ${token}`);
}

const srcMatches = [...html.matchAll(/\bsrc=["']([^"']+)["']/gi)].map((match) => match[1]);
for (const src of srcMatches) {
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:") || src.startsWith("#")) continue;
  const assetPath = path.resolve(path.dirname(deckPath), src);
  if (!fs.existsSync(assetPath)) errors.push(`Missing local asset: ${src}`);
}

if (!/<title>[^<]+<\/title>/i.test(html)) warnings.push("Missing document title.");
if (!/(keydown|ArrowRight|deck-stage|swiper|scroll-snap)/i.test(html)) warnings.push("No obvious navigation runtime found.");

const result = {
  file: deckPath,
  likely_slide_count: slideMatches.length,
  errors,
  warnings,
};

console.log(JSON.stringify(result, null, 2));
process.exit(errors.length ? 1 : 0);

