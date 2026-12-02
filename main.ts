// The Midnight Toast Recipe Contest
// make.fun bounty: u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
//
// Writes one toast recipe — one slice of bread, three ordinary pantry
// ingredients — to /output/entry.txt. Fully deterministic: no network,
// no clock, no randomness. The program just emits the recipe below.
//
// The recipe: butter, soy sauce and sugar melted into a dark pan sauce,
// white bread fried in it until the edges crisp and the middle stays
// soft. The twist is the combination — salty, sweet, buttery, a bowl of
// noodles that decided to become toast — and the last line deepens the
// premise: four bites is exactly the right length for midnight.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE =
  "Butter-Soy Midnight Toast. One slice of thick white bread. Melt a knob of butter in a pan with a teaspoon of soy sauce and a pinch of sugar until it bubbles dark and smells like a ramen shop at closing time. Lay the bread in and fry both sides until the edges crisp and the middle stays soft. Spoon the pan sauce over the top. Salty, sweet, buttery — a bowl of noodles that decided to become toast, and finished in four bites, which is exactly the right length for midnight.";

// The gate is 1 to 600 characters: fail loudly here rather than
// shipping an invalid entry if the recipe is ever edited.
if (RECIPE.length < 1 || RECIPE.length > 600 || RECIPE.trim().length === 0) {
  throw new Error(`recipe is ${RECIPE.length} characters, outside the 1-600 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");

// Read back and confirm the file holds exactly the recipe: a silent
// partial write must fail loudly here, never ship as the entry.
if (readFileSync("/output/entry.txt", "utf8") !== RECIPE) {
  throw new Error("entry.txt does not match the recipe after writing");
}
