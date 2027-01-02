<div align="center">

<img src="https://raw.githubusercontent.com/nullspinach/nullspinach/main/assets/ghost-route.gif" width="680" alt="Buddy walking through the isometric relay yard in Ghost Route">

# NullSpinach · Ghost Route

**Browser CTF with five isometric mazes, ten original cases, and a built-in decoding workbench**  
*A distress call arrives at a dead relay. Work out which agent mistook a request for authorization.*

[![Play Live](https://img.shields.io/badge/Play-Live%20in%20Browser-B53A29.svg?style=flat-square)](https://nullspinach.github.io/nullspinach/)
[![Cases](https://img.shields.io/badge/Missions-5%20Mazes%20%7C%2010%20Cases-1F2F3E.svg?style=flat-square)](#controls)
[![Privacy](https://img.shields.io/badge/Client--Side-Web%20Crypto%20%7C%200%20Backend-446234.svg?style=flat-square)](#controls)
[![Tests](https://img.shields.io/badge/Tests-Node%2020%2B-1A1916.svg?style=flat-square)](#local-development)

**[Play the Maze](https://nullspinach.github.io/nullspinach/)** · **[Original Four-Door Lab](https://nullspinach.github.io/nullspinach/classic.html)** · **[Profile](https://github.com/nullspinach)**

</div>

---

A distress call arrives at a dead relay. Guide **Buddy** across five sectors, inspect the evidence at two terminals per sector and recover all ten flags. Follow the blue stars for an optional story and a piece of music from **[Side A](https://github.com/nullspinach/Side-A)**.

## Controls

Tap a tile to walk. Selecting an objective finds a route and opens its case. Arrow keys or `WASD` move along the two diagonal axes. `E` interacts, `H` opens the field manual and `Esc` closes a panel or cancels a route. The two hints per case are free. The workbench can chain **Hex, Base64, XOR, ROT13 and Reverse**. Submit a plain answer or wrap it in `NSP{...}`.

Progress lives in local storage on this browser. Reset from the case log. Audio starts off. All evidence is fictional and stays on the device. The client checks SHA-256 digests for casual practice — there is no competitive score server or protection from inspecting the source.

## Local development

Serve the `gh-pages` branch with `python -m http.server 8000 --bind 127.0.0.1` and open `http://localhost:8000/`. The browser needs a secure context for Web Crypto, so use HTTPS or `localhost`. Run `node --test tests.mjs` with Node 20+ for map, save, decoder and progression checks.

| Module | Role |
| --- | --- |
| `src/model.mjs` | Seeded generation, breadth-first routing, progression and answer normalization |
| `src/render.mjs` | Cached isometric terrain, moving light, weather and Buddy animation |
| `src/cases.mjs` | Ten fictional investigations, optional hints and debriefs |
| `src/game.mjs` | Controls, case log, audio, memory trail, save and recovery |

The original Nullspinach sprite and Neon Run excerpt are from Side A. See [the MIT notice](SIDE-A-LICENSE.txt). Space Grotesk, IBM Plex Mono and Barlow Condensed are hosted locally with their licenses under [fonts](fonts/).

---

## NullSpinach Suite

| Project | What it is | Stack |
| --- | --- | --- |
| **[SpinchyBoot · `零起`](https://github.com/nullspinach/SpinchyBoot)** | Multi-ROM microSD shrine bootloader — drop-in `.bin`, isolated `NVS`, SHA-256 verify, 3-tier recovery | ESP32-S3 · C99 · AGPL-3.0 |
| **[NullKey · `零鍵`](https://github.com/nullspinach/NullKey)** | Offline hardware password manager & TOTP 2FA authenticator with Web Bluetooth sync portal | ESP32-S3 · BLE · AGPL-3.0 |
| **[Side A](https://github.com/nullspinach/Side-A)** | Offline MP3 + WAV music player with animated MJPEG covers, 400 Buddy moves & 100 palettes | ESP32-S3 · C · MIT |
| **[Ghost Route](https://nullspinach.github.io/nullspinach/)** | Browser CTF with 5 isometric mazes, 10 original cases & built-in decoding workbench | JS · Web Crypto · Browser |

<div align="center">
  <sub>Built by <b>NullSpinach</b> · small leaf. big exploits.</sub>
</div>
