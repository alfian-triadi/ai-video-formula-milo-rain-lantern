// Best AI Video Formula for Animation — Lock Character, Sound & Quality
// Entry for make.fun competition u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804
// Writes one formula text (1-1000 chars, UTF-8) to /output/entry.txt.
// Run: node main.ts  (Node 22; the grader runs Node 22.23.4)
// Deterministic: the same text is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const FORMULA = [
  "FORMULA: LOCK CHARACTER, SOUND, QUALITY",
  'TEMPLATE: "[STYLE]|[SHEET]|[ACTION]|[SETTING]|[LIGHT]|[CAMERA]|[MOTION]|seed 424242,9:16,24fps"',
  "FLOW: 1) Sheet+ref. 2) Voice per character. 3) Scene prompts. 4) Best take. 5) Edit+mix+export.",
  "TOOLS: Midjourney (stills,--cref ref.png); Runway/Kling (video,seed 424242); ElevenLabs (voices); CapCut (edit).",
  "CHARACTER: Milo=small orange tabby,big green eyes,blue knitted scarf. Same text+seed 424242+ref.png in EVERY scene.",
  'SOUND: Milo="Warm Meow", one ElevenLabs voice ID; SFX soft rain; piano 70BPM, same motif.',
  "QUALITY: 9:16,24fps,Pixar-style 3D,soft warm light,slow push-in,smooth motion,no drift.",
  "S1: Milo walks alone in gentle rain, lantern unlit. Rain SFX, low piano.",
  "S2: Lantern glows warm gold, rain turns to sparkles. Piano rises, sparkle SFX.",
  "S3: Milo shares light with friends under one big umbrella. One voice per friend, warm piano.",
  "CARRY-OVER: Reuse seed 424242,ref.png,voice IDs,style line each scene; check vs S1; drift=re-roll same seed.",
].join("\n");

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
