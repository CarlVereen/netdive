# NETDIVE — design notes

**NETDIVE is a hacker-themed reskin of RUNEDELVE (1995 *Hackers* aesthetic).**
It is a *separate, parallel* file system — the RUNEDELVE originals in `App\OS\RUNEDELVE\`
are never touched. Same rules, same math, same balance; only the theme/vocabulary changed.

## Files
- `netdive_data.js` — game data (`window.NETDIVE_DATA`). Reskin of `runedelve_data.js`.
- `character.html` — player sheet. Loads `netdive_data.js?v=1`.
- `monsters.html` — GM / ICE tracker.
- `rules.html` — rules + glossary (reskin of the v1.0 playtest rules).
- `reskin.js` — the transform script that generated the above from copies of the originals (re-runnable).

## What is IDENTICAL to RUNEDELVE (do not expect changes)
All mechanics/numbers: HP, Firewall(Armor), Trace(Peril) bands, Lockdown(Breach), the
Bx threat formula, the `auto` flags, level costs, monster stats. The trackers compute
damage from the structured `auto` flags and manual steppers — the reskin only changed
**display text**, so the validated balance carries over untouched.

## Reskin map (RUNEDELVE → NETDIVE)

### Frame
| Fantasy | Hacker |
|---|---|
| RUNEDELVE / delve / dungeon | NETDIVE / dive / system |
| monster | ICE |
| beast | daemon |

### Classes
| RUNEDELVE | NETDIVE |
|---|---|
| Lancer | BruteForce |
| Sensei | Spoofer |
| Medic | Sysadmin |
| Hunter | Sniper |
| Bloodreaver | Overclock |
| Warlord | Operator |
| Sapper | Saboteur |
| Stormcaller | Surge |

### Mechanics / keywords
| RUNEDELVE | NETDIVE |
|---|---|
| ATK / Atk | HACK / Hack |
| Peril (P0–P5) | Trace (T0–T5) |
| Breach | Lockdown |
| Bleed (incl. self-Bleed 🩸) | Heat (🔥) |
| Static | Voltage |
| Phantom | Proxy |
| Armor | Firewall |
| XP | Cred |
| heal | patch |
| Wounds | Damage |
| Cleanse | Purge |
| Bloodied | Compromised |
| Taunt | Bait |
| Mark | Flag |
| Stealth (🥷) | Ghost (👻) |
| Fatigue | Burnout |
| Corruption | Malware |
| Stress | Lag |
| Rest / Reset / Cull | Reboot / Recompile / Delete |
| cube(s) / rune(s) | bit(s) / packet(s) |

### Monsters → ICE
Watchdog · Packet Sniffer · Polymorphic Virus · Countermeasure · Total System Crash ·
Port Scanner · Trace Routine · Honeypot · Data Vault · DDoS Node · Kernel Guardian ·
Mainframe Sentinel · Lockdown Protocol · **The Gibson** (boss) · **Da Vinci Worm** (boss).

## Known rough edges (cosmetic, safe — polish pass TODO)
- Some **lane suffixes** (the text after "— ") are still generic/fantasy ("— arterial",
  "— vent & fire"). The lane *prefixes* and mechanics are reskinned; suffixes ride the
  mechanical word-map only.
- Monster **⚔ Best/Worst GM hints** reference a few original lane names (e.g. "Sysadmin
  Corrosion" where the lane is now "Rootkit") — hint text wasn't lane-scoped.
- **Visual skin unchanged** — this is a vocabulary reskin; the neon/CRT *Hackers* look
  (green-on-black, glitch type) is a separate CSS pass, not yet applied.

## Deploy (later)
Not deployed. RUNEDELVE lives at howardsorchard.com/runedelve/. When ready, publish
NETDIVE to a *separate* path (e.g. /netdive/) so it never overwrites RUNEDELVE.
