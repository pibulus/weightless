# 🪶 Weightless

![Weightless — high-fidelity procedural audio, 0kb assets, 100% soul](og-image.jpg)

The gold standard for procedural audio feedback in web interfaces. **0kb assets. 100% Soul.**

Weightless is a pure Web Audio synthesis engine designed for modern web apps that demand high-fidelity, organic audio feedback without the overhead of loading sound files.

## ✨ Features

- **Procedural Power**: Everything is synthesized in real-time. No `.mp3`, `.wav`, or `.ogg` files.
- **Organic Jitter**: Every sound is slightly randomized (pitch, time, pan) to prevent "ear fatigue."
- **Lush Layering**: Supports complex voices with partials (overtones) and ADSR envelopes.
- **Harmonic Soul**: Includes a built-in "Sparkle Scale" (Harmonic Pentatonic) to keep sounds musical.
- **Magic API**: Uses JavaScript Proxies so you can call `sounds.anyCueName()` directly.
- **Warmth**: Built-in Lowpass filters and Master Dynamics Compression for that analog feel.

## 🚀 Quick Start

```javascript
import { Weightless } from '@softstack/weightless'; // or drop in ./src/Weightless.js

// Create the engine (or grab the ready-made singleton: `import { weightless }`)
const sounds = new Weightless();

// Basic UI feedback
sounds.select();
sounds.success();
sounds.error();

// Custom cues (defined in config or called dynamically)
sounds.anyMethodName(); // Plays 'select' if undefined, or the matching cue if defined

// Per-call overrides
sounds.play('select', { frequency: 880, gain: 0.01, delay: 0.1, force: true });
```

SSR-safe: importing and calling in Node/SvelteKit/Fresh server code is a silent no-op. The `AudioContext` spins up lazily on the first user-gesture-driven call, so autoplay policies are happy.

## 🔔 Built-in Cues

| Cue | Character | Use for |
|---|---|---|
| `select` | Soft tap | Clicks, taps, selections |
| `success` | Rising three-note bloom | Saves, completions, wins |
| `error` | Low harmonic warning | Failures, invalid input |
| `hover` | Whisper-quiet sparkle | Mouseover feedback |
| `toggleOn` | Rising pair | Switches on, expanding |
| `toggleOff` | Falling knock | Switches off, collapsing |
| `notify` | Gentle two-note ding | Notifications, mentions |

## 🎻 Advanced Usage

You can define your own "Voices" (timbre) and "Cues" (gestures) to give your app its own unique personality.

```javascript
const mySounds = new Weightless({
  voices: {
    ghostly: { type: 'sine', attack: 0.1, lowpass: 800, q: 0.7, bendCents: -40 }
  },
  cues: {
    portal: { 
      variants: [[{ frequency: 440, duration: 0.5, voice: 'ghostly' }]] 
    }
  }
});

mySounds.portal();
```

### Anatomy of a Voice (timbre)

| Field | Example | What it does |
|---|---|---|
| `type` | `'sine'` | Oscillator waveform: sine, triangle, square, sawtooth |
| `attack` | `0.006` | Envelope rise time in seconds |
| `lowpass` | `2800` | Lowpass filter cutoff in Hz (omit for unfiltered) |
| `q` | `0.7` | Filter resonance |
| `bendCents` | `-60` | Pitch bend over the note's duration (negative = droop) |
| `partials` | `[{ ratio: 2.01, gain: 0.2, type: 'sine' }]` | Overtone layers: frequency ratio + relative gain |

### Anatomy of a Cue (gesture)

| Field | Example | What it does |
|---|---|---|
| `cooldownMs` | `45` | Minimum ms between plays (bypass with `{ force: true }`) |
| `detuneCents` | `7` | Random pitch variation per play |
| `variants` | `[[note, note], [note]]` | Note sequences — one is picked at random per play |

Each note: `{ frequency, duration, gain, voice, offset }` — `offset` staggers notes within a variant (seconds).

## 🎛 Options

Every knob is tweakable at construction (or live, on the instance):

| Option | Default | What it does |
|---|---|---|
| `volume` | `0.8` | Master volume, 0–1. Also live via `setVolume(v)` |
| `enabled` | `true` | Kill switch. Also live via `setEnabled(bool)` |
| `randomness` | `1.0` | Humanization amount. `0` = perfectly clean, `1` = full organic jitter |
| `masterLevel` | `0.65` | Headroom ceiling on the master bus |
| `panWidth` | `0.15` | Stereo spread of the random pan, 0–1 |
| `humanizeMs` | `5` | Max timing slop per note, in ms |
| `compressor` | `true` | Master bus dynamics compression (the "glue") |
| `scale` | G maj pentatonic | Frequencies used by `phrase()` / `getSparkleNote()` / `noteAt()` |
| `voices` | built-ins | Timbres — merged over the defaults |
| `cues` | built-ins | Gestures — merged over the defaults |
| `sharedState` | `true` | Respect + persist the shared `softstack:sound` localStorage preference |

## 🎹 Melodies

```javascript
// Coherent arpeggio: one random root, scale degrees relative to it
sounds.phrase([0, 2, 4, 7], 0.12);

// Or sequence explicit frequencies with any cue's character
sounds.sequence([440, 554.37, 659.25], 0.15, 'select');
```

## 🌈 Gradient sound — pitch that follows position

A list of cards tinted along a colour gradient wants a pitch that climbs the
same way. `noteAt()` gives you the note for a **position** instead of a random
one, so the same index drives both:

```javascript
// Card i is tinted colours[i] — so voice it with note i.
// Hover the third card, hear the third note.
<li style="background: {colours[i % colours.length]}"
    on:mouseenter={() => sounds.playAt('hover', i, { total: items.length })}>
```

Two behaviours, picked by whether you know the run length:

| Call | Behaviour |
|---|---|
| `noteAt(i)` | one scale step per item, wrapping past the top |
| `noteAt(i, { total: n })` | spread `n` items across the whole scale, so a 3-item run and a 30-item run both sweep the same range |
| `noteAt(i, { offset: 2 })` | shift the whole run up or down the scale |
| `playAt(cue, i, opts)` | `noteAt` + `play` in one call |

The contract is deliberately dumb: **same index, same total, on both the colour
and the sound.** Nothing is shared but the number, so any palette works and the
association can never drift out of sync.

Run `node test-noteAt.mjs` to check the mapping still holds.

Runtime controls: `setVolume(0–1)`, `setEnabled(bool)` (suspends the context), and `panic()` (tears the context down entirely — it rebuilds on the next play).

## 🕹 The Demo

Open `demo.html` for the full experience:

- **Three sound themes** — Cloud Bloom, Prism Spark, Void Knock — each with its own scale and voice character, not just colors.
- **🎹 Secret piano** — the home row (`a s d f g h j k l ;`) plays the active theme's scale.
- **The mascot** — a little winged fella who tracks your cursor and blinks naturally, running a vanilla port of the SoftStack mascot eye system (eye tracking + ambient blinks, house constants and all). Click him — he sings.

## 👨‍👩‍👧 The SoftStack Sound Family

Weightless is the **spirit**: pure synthesis, 0kb, infinite variation — for abstract UI feedback.

Need the **flesh**? Real-world textures can't be synthesized. For mechanical keyboard sounds on your inputs, grab the sibling library [🍊 juicy-sounds](https://github.com/pibulus/juicy-sounds) — real Cherry MX recordings, `attach('input')`, done.

They stack beautifully in one app (juicy for keystrokes, weightless for everything else) and share one mute/volume preference via the `softstack:sound` localStorage key — the user silences one, both go quiet.

## 📋 License

MIT © [pibulus](https://github.com/pibulus)
