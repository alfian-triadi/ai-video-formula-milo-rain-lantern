// Best AI Video Formula for Animation — Lock Character, Sound & Quality
// Entry for make.fun competition u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804
// Writes one formula text (1-1000 chars, UTF-8) to /output/entry.txt.
// Run: node main.ts  (Node 22; the grader runs Node 22.23.4)
// Deterministic: the same text is written on every run.
//
// The formula is assembled from named sections below so each part of the
// method (template, tools, character lock, sound lock, scenes, carry-over)
// can be read and tweaked independently. The assembled text is identical
// to the single-list version: same lines, same order, same "\n" joins.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Section 1 — the headline and the reusable prompt template.
const HEAD = [
  "FORMULA: LOCK CHARACTER, SOUND, QUALITY",
  'TEMPLATE: "[STYLE]|[SHEET]|[ACTION]|[SETTING]|[LIGHT]|[CAMERA]|[MOTION]|seed 424242,9:16,24fps"',
  "FLOW: 1) Sheet+ref. 2) Voice per character. 3) Scene prompts. 4) Best take. 5) Edit+mix+export.",
];

// Section 2 — which tools, and what stays locked per tool.
const TOOLS = [
  "TOOLS: Midjourney (stills,--cref ref.png); Runway/Kling (video,seed 424242); ElevenLabs (voices); CapCut (edit).",
  "CHARACTER: Milo=small orange tabby,big green eyes,blue knitted scarf. Same text+seed 424242+ref.png in EVERY scene.",
  'SOUND: Milo="Warm Meow", one ElevenLabs voice ID; SFX soft rain; piano 70BPM, same motif.',
  "QUALITY: 9:16,24fps,Pixar-style 3D,soft warm light,slow push-in,smooth motion,no drift.",
];

// Section 3 — the three demo scenes (rain -> glow -> shared light).
const SCENES = [
  "S1: Milo walks alone in gentle rain, lantern unlit. Rain SFX, low piano.",
  "S2: Lantern glows warm gold, rain turns to sparkles. Piano rises, sparkle SFX.",
  "S3: Milo shares light with friends under one big umbrella. One voice per friend, warm piano.",
];

// Section 4 — the carry-over rule that keeps every scene consistent.
const CARRY_OVER = [
  "CARRY-OVER: Reuse seed 424242,ref.png,voice IDs,style line each scene; check vs S1; drift=re-roll same seed.",
];

const FORMULA = [...HEAD, ...TOOLS, ...SCENES, ...CARRY_OVER].join("\n");

// The sealed gate: /output/entry.txt must be UTF-8 text of 1-1000 chars, not only whitespace.
if (FORMULA.length < 1 || FORMULA.length > 1000 || FORMULA.trim().length === 0) {
  throw new Error(`formula is ${FORMULA.length} chars; gate needs 1-1000`);
}

function outputPath(): string {
  const preferred = "/output/entry.txt";
  try {
    mkdirSync("/output", { recursive: true });
    return preferred;
  } catch {
    // Local run without a writable /output: write beside the repo instead.
    const local = join(process.cwd(), "output", "entry.txt");
    mkdirSync(dirname(local), { recursive: true });
    return local;
  }
}

const out = outputPath();
writeFileSync(out, FORMULA, "utf8");
console.log(`wrote ${FORMULA.length} chars to ${out}`);
