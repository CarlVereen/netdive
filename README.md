# NETDIVE — START HERE (handoff for resuming in Claude)

**What this is:** NETDIVE is a co-op, bag-building tabletop RPG with a 1990s hacker theme (the movie *Hackers*). You dive into a computer system layer by layer, fighting **ICE** (the security programs) with a team of 4 hackers. It is a full re-theme ("reskin") of a finished fantasy game called **RUNEDELVE** — same rules, same math, same tested balance, only the words/theme changed.

Everything you need to keep working on it is in this folder.

---

## The files in this folder

| File | What it is | How to use |
|---|---|---|
| **character.html** | The player sheet. Pick your hacker class, level up, track your damage/status. | Double-click to open in a web browser (Chrome/Edge). Works on phone too. Saves on that device. |
| **monsters.html** | The GM / "ICE Tracker." Runs the enemy side, does all the combat math, records playtests. | Open in a browser. Titled "ICE Tracker." |
| **rules.html** | The full printable rulebook + glossary + all 4 starter classes as cards. | Open in a browser, then Ctrl+P to print. |
| **netdive_data.js** | The game DATA — all 8 classes, every skill, all 15 ICE (enemies). The two tools above read from this. | Don't open to play; this is what you EDIT to change the game. |
| **design-notes.md** | The running design log + the full reskin map (fantasy word → hacker word). | Read it to understand decisions. |
| **NETDIVE-START-HERE** (this doc) | Orientation + how to pick up work in Claude. | You're reading it. |

**To just play it:** open `character.html` (one per player) and `monsters.html` (for whoever runs the enemies). That's it.

**To change/design it:** edit `netdive_data.js`. The two HTML tools automatically use whatever is in there.

> ⚠️ One gotcha when editing data: at the very top of `character.html` and `monsters.html` there's a line like `netdive_data.js?v=1`. If you change `netdive_data.js` and the tools don't seem to update, bump that number (`?v=2`, `?v=3`, …) in both HTML files. That forces the browser to reload the new data.

---

## How the game works (30-second version)

- **4 hackers vs. one ICE at a time.** You climb through 5 levels; each level rolls a random ICE. Level 5 is a boss.
- **Each player has a bag of colored bits (cubes).** Draw 3 a turn, use 1 skill matching a color you drew. Used bits get set aside; when the bag empties you reshuffle.
- **Trace (T0–T5)** is how much the ICE wants YOU. It attacks the highest-Trace hacker(s). Attacking is loud (high Trace); healing/defending is quiet.
- **Lockdown** is a countdown clock — beat the ICE before Lockdown hits 0 or you lose that fight.
- **Cred** is XP. Spend it to level up your 3 tracks (Health / Defense / Experience) and unlock stronger skill "lanes."
- **You never die** — you get knocked "Down" and can Recover.

The `monsters.html` tool does all this math for you and even records the whole playtest so you can tune the numbers.

---

## The 8 hacker classes

BruteForce (heavy hitter) · Spoofer (makes fake targets + feeds Cred) · Sysadmin (healer) · Sniper (ranged + suppress) · Overclock (self-Heat "blood mage") · Operator (buffs the team) · Saboteur (traps + slows the clock) · Surge (glass-cannon mage).

The 4 in the printable rulebook are **BruteForce, Spoofer, Sysadmin, Sniper**. The other 4 exist in the digital tools only (no printed cards yet).

---

## Where things stand (the honest current state)

**Done:** The whole game is playable and balanced (it was tested thoroughly as RUNEDELVE). Every word has been re-themed to hacker language. Data checks out — 8 classes + 15 ICE all load correctly.

**Not done yet (good places to pick up):**
1. **The neon "Hackers" look isn't applied.** Right now it's a normal dark theme. The classic green-on-black / CRT-terminal glitch look is just a CSS (styling) change — a great, self-contained first project.
2. **A few leftover fantasy words** in skill descriptions (like "— arterial", "— vent & fire") and some enemy hint text that still names old fantasy skills. Cosmetic cleanup.
3. **The other 4 classes have no printed cards** — only BruteForce/Spoofer/Sysadmin/Sniper are in `rules.html`.
4. **Not published online yet.** The fantasy version is live at howardsorchard.com/runedelve/. If NETDIVE goes online it should get its own separate address (like /netdive/) so it never overwrites the fantasy one.

---

## How to resume work with Claude on your computer

Open Claude Code (or Claude in your editor) **in this folder**, and just tell it what you want. Good opening messages:

- *"Read NETDIVE-START-HERE.md and design-notes.md, then give me the current state of the game."*
- *"Give the character.html and monsters.html a neon green-on-black 1990s Hackers terminal look. Don't change any game rules or numbers — only the styling."*
- *"Find and fix leftover fantasy words in netdive_data.js skill text and enemy hints."*
- *"Add printable class cards for the other 4 classes (Overclock, Operator, Saboteur, Surge) to rules.html, matching the style of the existing 4."*

**Two rules to give Claude every time:**
1. **Don't change the game's numbers/rules** unless you're asking for a balance change — the balance is already tested. Reskin/visual work should be display-only.
2. **After editing `netdive_data.js`, bump the `?v=` number** in both HTML files so changes show up.

---

## The reskin map (fantasy → hacker), for reference

**Frame:** RUNEDELVE→NETDIVE · delve→dive · monster→**ICE** · dungeon→system

**Classes:** Lancer→BruteForce · Sensei→Spoofer · Medic→Sysadmin · Hunter→Sniper · Bloodreaver→Overclock · Warlord→Operator · Sapper→Saboteur · Stormcaller→Surge

**Words:** ATK→**HACK** · Peril→**Trace** · Breach→**Lockdown** · Bleed→**Heat** 🔥 · Static→**Voltage** · Phantom→**Proxy** · Armor→**Firewall** · XP→**Cred** · heal→**patch** · Wounds→**Damage** · Cleanse→**Purge** · Bloodied→**Compromised** · Taunt→**Bait** · Mark→**Flag** · Stealth→**Ghost** 👻 · Fatigue→**Burnout** · Corruption→**Malware** · Stress→**Lag** · Rest/Reset/Cull→**Reboot/Recompile/Delete** · cube→**bit/packet**

**Boss ICE:** The Gibson · Da Vinci Worm (both nods to the *Hackers* movie).

---

*This is a copy for working on NETDIVE. The original master files live on Dad's computer. If you make great changes, send the updated files back so both copies stay in sync.*
