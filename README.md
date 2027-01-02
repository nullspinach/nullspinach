<a href="https://github.com/nullspinach/nullspinach/blob/main/README.md?plain=1"><img src="./assets/buddy-imprint.svg" width="100%" alt="nullspinach — offensive security researcher, penetration tester and AI red teamer. eJPT v2. Buddy sits beside a fingerprint shaped like a leaf. 56 49 45 57 20 53 4F 55 52 43 45"></a>

<p align="center">
  <a href="https://linkedin.com/in/nullspinach"><b>LinkedIn</b></a> &nbsp; / &nbsp;
  <a href="mailto:sohan.muhammed.cy@gmail.com"><b>Email</b></a> &nbsp; / &nbsp;
  <a href="https://nullspinach.github.io/nullspinach/"><b>Play Ghost Route</b></a> &nbsp; / &nbsp;
  <a href="https://github.com/nullspinach/Side-A"><b>Side A firmware</b></a> &nbsp; / &nbsp;
  <a href="https://nullkey-nullspinach.vercel.app/"><b>NullKey portal</b></a> &nbsp; / &nbsp;
  <a href="https://github.com/nullspinach/SpinchyBoot"><b>SpinchyBoot</b></a>
</p>

<!--
/dev/null  |  00  |  A warm-up before the maze.
One byte of the process ID survived the crash. Take the low byte of 0x1337.
XOR it with each byte of this capture.

79 64 67 4c 43 45 42 44 43 68 5e 44 68 59
58 43 68 43 45 56 59 44 5e 43 5e 41 52 4a

Flag format   NSP{...}
SHA-256       463c164cbeae37d7...   (ASCII, no trailing newline)
-->

## `01 / whoami`

I’m **nullspinach**, an offensive security researcher and penetration tester. I test web applications, APIs and networks. In AI systems, I’m interested in what happens to a user’s permissions when one agent hands work to another.

**[eJPT v2](https://ine.com/security/certifications/ejpt-certification)** · INE Security Junior Penetration Tester

I got started with Linux, networking and CTFs. My favorite part of a test is reducing a long Burp history to two requests that differ by one field. If that field decides who gets access, I want to know exactly where the server made the decision.

The little guy perched on my name is **Buddy**. He started out on a tiny screen. Now he has a job in all four of my public projects.

## `02 / built here`

<table>
<tr>
<td width="50%" valign="top">
<a href="https://nullspinach.github.io/nullspinach/"><img src="./assets/ghost-route.gif" width="100%" alt="Buddy walking through the isometric relay yard in Ghost Route"></a>
<h3><a href="https://nullspinach.github.io/nullspinach/">Ghost Route ↗</a></h3>
<sub>JS · WEB CRYPTO · 5 MAZES · 10 CASES · ZERO BACKEND</sub>
<p>A browser CTF with five mazes and ten original cases. Guide Buddy through the relay yard, reconstruct a packet stream and work out which agent mistook a request for authorization.</p>
<p>I built a decoding workbench into the game so you can solve every case in one tab. Find all five memory fragments to hear a piece of Side A.</p>
<a href="https://nullspinach.github.io/nullspinach/">Play</a> · <a href="https://github.com/nullspinach/nullspinach/tree/gh-pages/src">Source</a> · <a href="https://github.com/nullspinach/nullspinach/blob/gh-pages/tests.mjs">Tests</a>
</td>
<td width="50%" valign="top">
<a href="https://github.com/nullspinach/Side-A"><img src="https://raw.githubusercontent.com/nullspinach/Side-A/main/previews/side-a.gif" width="100%" alt="Side A playing Neon Run with Buddy dancing on the Cardputer-ADV display"></a>
<h3><a href="https://github.com/nullspinach/Side-A">Side A ↗</a></h3>
<sub>ESP32-S3 · C · MIT · 400 MOVES · 100 PALETTES</sub>
<p>Offline music firmware for the Cardputer-ADV, written in C with ESP-IDF. The constraint I kept running into was that the MP3 decoder and animated cover both needed the same microSD card.</p>
<p>The player queues audio ahead and lets a picture wait if the queue runs low. A separate copy of the samples drives Buddy’s footwork and the LED.</p>
<a href="https://github.com/nullspinach/Side-A/releases/tag/v1.6.0">v1.6.0 Release</a> · <a href="https://github.com/nullspinach/Side-A/tree/main/firmware/main">Source</a> · <a href="https://github.com/nullspinach/Side-A/blob/main/docs/development.md">Bench tests</a>
</td>
</tr>
<tr>
<td colspan="2" valign="top">
<a href="https://nullkey-nullspinach.vercel.app/"><img src="https://raw.githubusercontent.com/nullspinach/NullKey/main/previews/nullkey_boot_keyturn.gif" width="49%" alt="NullKey Key-Turn boot animation starring Buddy on the Cardputer-ADV display"></a>
<a href="https://nullkey-nullspinach.vercel.app/"><img src="https://raw.githubusercontent.com/nullspinach/NullKey/main/previews/nullkey_ble_portal_preview.png" width="49%" alt="NullKey Web Bluetooth companion portal in washi paper styling with ensō brush stroke and hanko seal"></a>
<h3><a href="https://github.com/nullspinach/NullKey">NullKey · 零鍵 ↗</a></h3>
<sub>ESP32-S3 · BLE LE SC · AES-256-GCM · AGPL-3.0 · ZERO LOGS</sub>
<p>Offline-first hardware password manager and TOTP 2FA authenticator for the Cardputer-ADV. iPhone USB-C refuses to power the board without tripping an accessory-power limit, so the whole workflow moved to Bluetooth Low Energy: zero-app HID typing everywhere plus an opt-in GATT sync service.</p>
<p>Vaults stay encrypted at rest (<code>NSK2</code> · PBKDF2-SHA256 + AES-256-GCM) with zero serial logs. Sync requires both an LE SC + MITM passkey bond and a rotating 6-digit Portal PIN, managed from an offline-cached static page.</p>
<a href="https://nullkey-nullspinach.vercel.app/">BLE Portal</a> · <a href="https://github.com/nullspinach/NullKey">Docs &amp; Source (AGPL-3.0)</a> · <a href="https://github.com/nullspinach/NullKey/releases/tag/v1.0.0">v1.0.0 Release</a> · <a href="https://github.com/nullspinach/NullKey/blob/main/SECURITY.md">Security</a>
</td>
</tr>
<tr>
<td colspan="2" valign="top">
<a href="https://github.com/nullspinach/SpinchyBoot"><img src="https://raw.githubusercontent.com/nullspinach/SpinchyBoot/main/previews/spinchyboot_boot.gif" width="49%" alt="SpinchyBoot sliding shoji doors and torii boot animation starring Buddy on the Cardputer-ADV display"></a>
<a href="https://github.com/nullspinach/SpinchyBoot"><img src="https://raw.githubusercontent.com/nullspinach/SpinchyBoot/main/previews/spinchyboot_profile_grid.png" width="49%" alt="SpinchyBoot v1.4 2x2 showcase: ROM Shrine, SHA-256 flashing ring, Shrine Menu with LCD order toggle, and 100-palette gallery"></a>
<h3><a href="https://github.com/nullspinach/SpinchyBoot">SpinchyBoot · 零起 ↗</a></h3>
<sub>ESP32-S3 · PURE C99 · AGPL-3.0 · 100 PALETTES · ZERO LOGS</sub>
<p>Multi-ROM microSD bootloader for the Cardputer-ADV, written in pure C99 with ESP-IDF. Flashing over USB between firmwares kept mixing Wi-Fi credentials and Bluetooth bonds, so SpinchyBoot isolates each ROM’s <code>24 KB</code> <code>NVS</code> and <code>896 KB</code> <code>rom_fs</code> on SD and verifies SHA-256 before touching settings.</p>
<p>Drop any <code>.bin</code> into <code>/sd/firmwares/</code> (64 upfront plus unlimited live search via <code>S</code>). A three-tier recovery net — <code>G0</code> cyan pulse, <code>RTC</code> magic and <code>CPU0/CPU1</code> watchdog/brownout fault counting — keeps the board recoverable, wrapped in 100 LCD-calibrated palettes with zero runtime logs.</p>
<a href="https://github.com/nullspinach/SpinchyBoot/releases/tag/v1.4">v1.4 Release</a> · <a href="https://github.com/nullspinach/SpinchyBoot/blob/main/docs/Home.md">Docs &amp; Wiki (8 guides)</a> · <a href="https://github.com/nullspinach/SpinchyBoot">Source (AGPL-3.0)</a> · <a href="https://github.com/nullspinach/SpinchyBoot/blob/main/docs/Palettes-and-Display.md">100 Palettes</a> · <a href="https://github.com/nullspinach/SpinchyBoot/blob/main/SECURITY.md">Security</a>
</td>
</tr>
</table>

## `03 / research notebook`

### Who authorized the tool call?

A customer writes *“rename my workspace”* in a support ticket. A reader summarizes it. A planner hands that summary to an agent with workspace admin privileges. The question I want to answer is where **a request became an approval**.

```text
01   reader     source=user       intent=rename
02   reviewer   signature=absent
03   planner    approved=true     from=intent
04   tool       rename queued
05   guard      rename blocked
```

This fictional example is adapted from a case I wrote for Ghost Route. The guard blocked the rename. There’s still a defect upstream. The planner treated a statement of intent as evidence of permission.

In a lab I’d keep the ticket text fixed, change the caller’s role and inspect the tool arguments, authorization decision and final account state. Then I’d replay the authorized case and the unauthorized one against the fix. That’s the part of prompt injection and multi-agent red teaming that interests me most.

## `04 / field kit`

| Focus | What I work with |
| --- | --- |
| Web applications and APIs | Burp Suite, SQLmap, HTTP traces, Python |
| Networks and Active Directory | Nmap, Wireshark, Nessus, Linux sockets |
| AI security | Indirect prompt injection, data exposure, tool permissions and agent handoffs |
| Lab practice | Hack The Box, TryHackMe, Metasploit, Hashcat, John the Ripper |
| Building tools | Python, Bash, C, ESP-IDF, JavaScript, Node.js, Java |

I’m studying cloud security and exploring Tor’s anonymity assumptions. I also build small tools to replay test cases when a manual check turns into a recurring one.

<details>
<summary><b>How I document a finding</b></summary>

I start with the expected behavior and the smallest example that contradicts it. I include the account role, prerequisites, a redacted request and response, and the effect I could confirm. If a possible impact is still a hypothesis, I label it that way.

I use PTES to structure an assessment, the OWASP Top 10 for web risks, MITRE ATT&amp;CK to describe relevant behavior and CVSS v3.1 to explain severity. I keep the original reproduction steps for the retest.

</details>

## `05 / contact`

For security research, penetration testing roles or a project you’d like to compare notes on, [email me](mailto:sohan.muhammed.cy@gmail.com) or [find me on LinkedIn](https://linkedin.com/in/nullspinach).

---

<sub><code>root@nullspinach:~# exit</code> &nbsp; · &nbsp; small leaf. big exploits. &nbsp; · &nbsp; stay paranoid.</sub>
