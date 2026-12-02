# Weightless

Tiny browser sound engine that synthesizes soft UI clicks with zero audio files.

Everything is generated in real time with the Web Audio API, with subtle pitch and timing jitter so repeated clicks stay warm and never feel robotic.

![Weightless procedural Web Audio UI sound engine](og-image.jpg)

## Quick start
Drop in `src/Weightless.js` and trigger built-in cues directly (SSR-safe; spins up `AudioContext` lazily on first user gesture):

```js
import { Weightless } from './src/Weightless.js';

const sounds = new Weightless();

sounds.select();
sounds.success();
sounds.error();
```

## Built-in cues

| Cue | Character | Good for |
|---|---|---|
| `select` | Soft tap | Clicks, taps, selections |
| `success` | Rising three-note bloom | Saves, completions |
| `error` | Low harmonic warning | Failures, invalid input |
| `hover` | Quiet sparkle | Subtle hover feedback |
| `toggleOn` / `toggleOff` | Rising pair / soft knock | Switches and panels |
| `notify` | Gentle two-note chime | Notifications |

## Deep dive
- Custom cue synthesis, ADSR envelopes, harmonic scale config, and mute persistence live in [`docs/API.md`](./docs/API.md).

## License
[MIT](LICENSE). Built by [Pablo](https://madebypablo.app) in Melbourne and Bangkok.
