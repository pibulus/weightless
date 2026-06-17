# 🪶 Weightless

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
import { Weightless } from './src/Weightless.js';

// Create the engine
const sounds = new Weightless();

// Basic UI feedback
sounds.select();
sounds.success();
sounds.error();

// Custom cues (defined in config or called dynamically)
sounds.anyMethodName(); // Plays 'select' if undefined, or the matching cue if defined
```

## 🎻 Advanced Usage

You can define your own "Voices" (timbre) and "Cues" (gestures) to give your app its own unique personality.

```javascript
const mySounds = new Weightless({
  voices: {
    ghostly: { type: 'sine', attack: 0.1, lowpass: 800 }
  },
  cues: {
    portal: { 
      variants: [[{ frequency: 440, duration: 0.5, voice: 'ghostly' }]] 
    }
  }
});

mySounds.portal();
```

## 📋 License

MIT © [pibulus](https://github.com/pibulus)
