/**
 * Self-check for noteAt() — the positional-note API.
 *
 * Pure maths, no audio, no DOM: `node test-noteAt.mjs`.
 * Exits non-zero the moment the index → pitch mapping stops behaving.
 */

import assert from "node:assert/strict";
import { Weightless } from "./src/Weightless.js";

const sounds = new Weightless();
const scale = sounds.scale;
const len = scale.length;

// ── wrap mode: one step per item, keeps going round ──────────────────────
assert.equal(sounds.noteAt(0), scale[0], "index 0 is the root");
assert.equal(sounds.noteAt(3), scale[3], "index walks the scale");
assert.equal(sounds.noteAt(len), scale[0], "past the top it wraps home");
assert.equal(sounds.noteAt(len + 2), scale[2], "and keeps wrapping");

// ── spread mode: any run length sweeps the whole scale, ends included ────
for (const total of [2, 3, 7, 30]) {
  assert.equal(sounds.noteAt(0, { total }), scale[0], `run of ${total} starts low`);
  assert.equal(
    sounds.noteAt(total - 1, { total }),
    scale[len - 1],
    `run of ${total} ends high`,
  );
}

// Spread must never descend — the pitch climbs with the colour or the
// whole gradient-association idea is a lie.
const total = 30;
let previous = -Infinity;
for (let i = 0; i < total; i++) {
  const note = sounds.noteAt(i, { total });
  assert.ok(note >= previous, `run of ${total} must not descend at index ${i}`);
  previous = note;
}

// ── offset shifts the run without breaking the mapping ───────────────────
assert.equal(sounds.noteAt(0, { offset: 2 }), scale[2], "offset shifts the root");
assert.equal(sounds.noteAt(0, { offset: -1 }), scale[len - 1], "negative offset wraps");

// ── junk in, silence out (never a NaN frequency into the audio graph) ────
assert.equal(sounds.noteAt(NaN), null, "NaN index is refused");
assert.equal(sounds.noteAt(undefined), null, "missing index is refused");
assert.equal(sounds.noteAt(0, { total: 1 }), scale[0], "a run of one is the root");

// A single-item run must not divide by zero.
assert.ok(Number.isFinite(sounds.noteAt(0, { total: 1 })), "run of one stays finite");

console.log(`✓ noteAt: wrap, spread, offset and guards all hold (${len}-note scale)`);
