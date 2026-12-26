# First Fiddle

Learn the fiddle with big, colourful tabs. Pick a song, press Play, follow the bubbles.

**Open it: https://boots5130.github.io/first-fiddle/**

## Put it on your phone

1. Open the link above on the phone.
2. **iPhone (Safari):** tap Share, then Add to Home Screen. **Android (Chrome):** tap the menu, then Install app or Add to Home screen.
3. It opens like any other app, and the built-in songs work without internet.

On a laptop, use the same link. You can also download this repository and double-click `index.html`.

## Reading the tabs

- The **colour** is the string: G purple, D blue, A orange, E yellow.
- The **number** is the finger: 1 pointer, 2 middle, 3 ring, 4 little finger. 0 means no fingers.
- A **long bubble** is a long note.
- **2L** means a low 2: put finger 2 right next to finger 1.

## What it does

- **Songs:** 36 built in, from Hot Cross Buns to Home on the Range. Searching also looks through the 23,000+ tunes at [The Session](https://thesession.org).
- **Add any song:** open a MIDI file of a pop or country song, or sing the tune, and it turns into tabs.
- **Play:** shows one note at a time on a picture of the fiddle neck, at Slow, Medium or Fast. Repeat line loops the hard part.
- **Hear me:** listens through the microphone and waits for you to play the right note.
- **Learn:** eight tiny lessons. **Tune:** a tuner. **Make:** tap out your own song, or paste ABC notation.

Microphone sound is worked out on your device and never sent anywhere. Songs you make are saved only on the device you made them on.

## How it is built

Plain HTML, CSS and JavaScript, with no build step or dependencies.

| File | What it does |
| --- | --- |
| `js/music.js` | Turns ABC notation into fiddle tabs |
| `js/songs.js` | The built-in songs |
| `js/capture.js`, `js/add.js` | Turns MIDI files and singing into tabs |
| `js/audio.js` | Fiddle sound and microphone note detection |
| `js/app.js`, `js/art.js` | Screens and pictures |
| `sw.js` | Makes it work offline |
| `tests/test.mjs` | Run with `node tests/test.mjs` |
| `tests/capture.mjs` | Run with `node tests/capture.mjs` |

The built-in tunes are traditional or out of copyright. Tunes from The Session are fetched by your device when you open them, are credited on the page, and stay under [that site's licence](https://github.com/adactio/TheSession-data/blob/main/LICENSE.md). None are stored in this repository.
