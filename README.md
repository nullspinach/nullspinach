# Ghost Route

[Play the maze](https://nullspinach.github.io/nullspinach/) · [Original four-door lab](https://nullspinach.github.io/nullspinach/classic.html) · [Profile](https://github.com/nullspinach)

A distress call arrives at a dead relay. Guide Buddy across five sectors, inspect the evidence at two terminals per sector and recover all ten flags. Follow the blue stars for an optional story and a piece of music from [Side A](https://github.com/nullspinach/Side-A).

## Controls

Tap a tile to walk. Selecting an objective finds a route and opens its case. Arrow keys or WASD move along the two diagonal axes. E interacts, H opens the field manual and Esc closes a panel or cancels a route. The two hints per case are free. The workbench can chain Hex, Base64, XOR, ROT13 and Reverse. Submit a plain answer or wrap it in `NSP{...}`.

Progress lives in local storage on this browser. Reset from the case log. Audio starts off. All evidence is fictional and stays on the device. The client checks SHA-256 digests for casual practice. There is no competitive score server or protection from inspecting the source.

## Local development

Serve the gh-pages branch with `python -m http.server 8000 --bind 127.0.0.1` and open `http://localhost:8000/`. The browser needs a secure context for Web Crypto, so use HTTPS or localhost. Run `node --test tests.mjs` with Node 20+ for map, save, decoder and progression checks.

| Module | Role |
| --- | --- |
| src/model.mjs | Seeded generation, breadth-first routing, progression and answer normalization |
| src/render.mjs | Cached isometric terrain, moving light, weather and Buddy animation |
| src/cases.mjs | Ten fictional investigations, optional hints and debriefs |
| src/game.mjs | Controls, case log, audio, memory trail, save and recovery |

The original Nullspinach sprite and Neon Run excerpt are from Side A. See [the MIT notice](SIDE-A-LICENSE.txt). Space Grotesk, IBM Plex Mono and Barlow Condensed are hosted locally with their licenses under [fonts](fonts/).
