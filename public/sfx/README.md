# Pool table sound effects

The current web encodes were made from recordings supplied by Alex on
2026-12-31. The uploaded source files are retained outside the public web
root in `working-files/pool-sfx-source/` and are not deployed.

| Shipped file | Uploaded source   | Edit                                                                                                                         |
| ------------ | ----------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `cue.mp3`    | `cue.aiff`        | First 0.25 s only, isolating the first cue hit; 2 ms fade-in and 25 ms fade-out.                                             |
| `clack.wav`  | `ball-strike.wav` | Full 0.084 s recording; 10 ms fade-out. PCM avoids MP3 encoder delay and pre-echo on this short transient.                   |
| `pocket.mp3` | `ball-sunk.mp3`   | Source 0.005–0.97 s (0.965 s output), leaving a 5 ms lead and removing about 75 seconds of trailing silence; 20 ms fade-out. |

Cue and pocket are mono 44.1 kHz MP3s encoded at a 96 kbps target. Clack
is a 16-bit mono 44.1 kHz PCM WAV. All three are peak-normalised to
approximately -3.5 dBFS. Total shipped audio is about 24 KB.

**Provenance note:** these uploads replaced earlier CC0 Freesound preview
derivatives. The current files do not contain licence metadata identifying
them as those Freesound recordings, so their licence/provenance still needs
confirmation; do not treat the earlier CC0 note as applying automatically.
