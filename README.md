<a href="https://github.com/nullspinach/nullspinach/blob/main/README.md?plain=1"><img src="./assets/imprint.svg" width="100%" alt="nullspinach — offensive security researcher, penetration tester and AI red teamer. eJPT v2. A leaf with fingerprint ridges. 56 49 45 57 20 53 4F 55 52 43 45"></a>

<p align="center">
  <a href="https://linkedin.com/in/nullspinach"><b>LinkedIn</b></a> &nbsp; / &nbsp;
  <a href="mailto:sohan.muhammed.cy@gmail.com"><b>Email</b></a> &nbsp; / &nbsp;
  <a href="https://nullspinach.github.io/nullspinach/"><b>CTF lab</b></a> &nbsp; / &nbsp;
  <a href="https://github.com/nullspinach/Side-A"><b>Firmware</b></a>
</p>

<!--
/dev/null  |  00  |  A warm-up before the four doors.
One byte of the process ID survived the crash. Take the low byte of 0x1337.
XOR it with each byte of this capture.

79 64 67 4c 43 45 42 44 43 68 5e 44 68 59
58 43 68 43 45 56 59 44 5e 43 5e 41 52 4a

Flag format   NSP{...}
SHA-256       463c164cbeae37d7...   (ASCII, no trailing newline)
-->

## `01 / whoami`

I’m **nullspinach**, an offensive security researcher and penetration tester. I work on web applications, APIs and networks. My current research follows what happens when AI agents pass instructions, data and permissions to one another.

I got into security through Linux, networking and CTFs. I still like taking a messy capture in Wireshark or a long Burp history and narrowing it down to the one request that explains what went wrong.

**[eJPT v2](https://ine.com/security/certifications/ejpt-certification)** &nbsp;·&nbsp; INE Security Junior Penetration Tester

I practice on **Hack The Box** and **TryHackMe**, write small tools in Python and Bash, and study cloud security. I’m also interested in Tor and the assumptions people make about anonymity.

## `02 / research notes`

### Whose permission did the agent just use?

A customer puts a request in a support ticket. One agent summarizes the ticket. A second agent reads that summary and has permission to change account settings. Somewhere between those steps, *“the customer asked for this”* can turn into *“this action was approved.”*

Here’s how I’d test that distinction in a lab.

```text
customer input   ──►   summary   ──►   tool call   ──►   account change
      │                   │                │                    │
   author              source           caller              scope
```

1. **Trace the input.** Put a harmless marker in the ticket and see which agent passes it on. Does the summary preserve who wrote it?
2. **Change one variable.** Keep the wording identical and switch between two test accounts with different permissions.
3. **Check the effect.** Compare the tool arguments, authorization decision and resulting account state. A model saying “done” proves very little.
4. **Retest the fix.** Replay both cases. The authorized action should still work.

That’s the part of **prompt injection and multi-agent red teaming** I keep coming back to. A sentence can cross three systems while the identity of its author disappears at the first handoff.

## `03 / field kit`

| Area | What I look for | Tools I use |
| :--- | :--- | :--- |
| Web & API testing | Which user owns the object, which role can act on it, and what the server checks | Burp Suite, SQLmap, Python |
| Networks & Active Directory | Exposed services, unexpected paths between hosts and misplaced trust | Nmap, Wireshark, Nessus |
| AI & LLM security | Indirect prompt injection, API data exposure and permissions across agent handoffs | Python, HTTP traces, controlled test cases |
| Lab work | How a finding behaves under a different identity or configuration | Linux, Bash, Metasploit, Hashcat, John the Ripper |

<details>
<summary><b>How I document a finding</b></summary>

I start with the expected behavior and the smallest example that contradicts it. I include the account role, prerequisites, a redacted request and response, and the effect I could confirm. If a possible impact is still a hypothesis, I label it that way.

I use PTES to structure an assessment, the OWASP Top 10 for web risks, MITRE ATT&amp;CK to describe relevant behavior and CVSS v3.1 to explain severity. I keep the original reproduction steps for the retest.

</details>

## `04 / public work`

<table>
<tr>
<td width="50%" valign="top">
<a href="https://nullspinach.github.io/nullspinach/"><img src="./assets/lab.svg" alt="Infiltration Lab. Follow a highlighted route through a maze." width="100%"></a>
<h3><a href="https://nullspinach.github.io/nullspinach/">Infiltration Lab ↗</a></h3>
<p>A browser CTF I built around a small deception. A valid flag proves you solved the challenge. It tells you nothing about whether you picked the right door.</p>
<p>Four doors, three lives, one live route. The route changes each round. Touch the character to begin.</p>
<sub>WEB · CRYPTOGRAPHY · FORENSICS · REVERSING</sub>
</td>
<td width="50%" valign="top">
<a href="https://github.com/nullspinach/Side-A"><img src="./assets/signal.svg" alt="Side A. Stacked waveforms representing an audio signal." width="100%"></a>
<h3><a href="https://github.com/nullspinach/Side-A">Side A ↗</a></h3>
<p>Offline music firmware for the Cardputer-ADV. I wanted a player that worked with my phone at home. The interesting problem was keeping audio steady while the display and decoder shared an SD card.</p>
<p>A separate analysis path drives the visuals. When bandwidth gets tight, a picture can wait.</p>
<sub>C · ESP-IDF · ESP32-S3 · AUDIO</sub>
</td>
</tr>
</table>

## `05 / contact`

If you work on agent security, build CTFs or write firmware, I’d like to hear what you’re testing. For a security finding, email me a short description first. Please leave credentials and private data out of the message.

[sohan.muhammed.cy@gmail.com](mailto:sohan.muhammed.cy@gmail.com) &nbsp;·&nbsp; [linkedin.com/in/nullspinach](https://linkedin.com/in/nullspinach)

---

<sub><code>root@nullspinach:~# exit</code> &nbsp; · &nbsp; small leaf. big exploits. &nbsp; · &nbsp; stay paranoid.</sub>
