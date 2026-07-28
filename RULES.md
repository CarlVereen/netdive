# NETDIVE — How to Play

A co-op hacking RPG for 1 to 4 players. You are a crew of hackers diving into a computer system, breaking through one security layer at a time. Each layer is guarded by a piece of **ICE** (the system's defense program). Beat all the ICE before the system locks you out.

This is the same game as the fantasy version *RUNEDELVE*, just re-themed to a 1990s hacker world. The rules and numbers are identical and already balanced.

> **What you need:** the two web tools (`character.html` for each player, `monsters.html` for whoever runs the ICE) do most of the math for you. This document explains what those tools are doing so everyone understands the game.

---

## The big picture

- You always play as a **party of 4 hackers** (even with fewer people, you run 4 characters between you).
- You fight **one ICE at a time**, climbing through **5 levels**. Level 5 is a boss.
- You **win a fight** by reducing the ICE's Health to 0.
- You **lose a fight** if the ICE's **Lockdown** clock hits 0 first.
- Nobody dies. If you take too much damage you get knocked **Down** and can get back up.

---

## Your character

Each hacker has:

- **Health** — how much Damage you can take before you go Down.
- **Firewall** — armor. It subtracts from every hit you take.
- **6 skills**, one for each bit color: Red, Orange, Green, Blue, Yellow, Purple.
- **A bag of bits (cubes)** — you start with **2 of each color (12 bits total)**.

Your 6 skills are grouped into **3 categories**, two skills each:
- **Health** (Red + Orange) — raises your max Health as you level it.
- **Defense** (Green + Blue) — raises your Firewall.
- **Experience** (Yellow + Purple) — raises the Cred bounty you earn.

> For black-and-white printing, each color also shows a letter: **R** red, **O** orange, **G** green, **B** blue, **Y** yellow, **P** purple.

---

## A turn, step by step

1. **(Optional) Level up.** At the very start of your turn you may spend **Cred** to level a category (see *Leveling* below). You can do this mid-fight.
2. **Draw 3 bits** from your bag.
3. **Take ONE action** — activate one skill.
   - **Matching color:** if you drew the skill's color, spend **1 matching bit**. Your **Trace** this turn is the number printed on that skill.
   - **Off-cast** (using a skill whose color you did NOT draw): spend any **2 bits whose color does not match** the skill, your **Trace becomes 3**, and you **add 1 Lag bit** to your bag (a junk bit, the cost of forcing an unready skill).
4. **Deplete.** All 3 bits you drew go to your discard pile.
5. **The ICE attacks** (see *How the ICE hits you*).
6. **Lockdown drops by 1.**

When your bag runs empty, shuffle your discard back in and keep going. That reshuffle is a **Recompile**, and each Recompile adds **+1 Burnout** (see below).

**Reboot** is an alternative to a normal action: spend your **whole turn** to reshuffle your discard into your bag, permanently remove (**Delete**) 1 bit, **and clear all your Burnout**. A Reboot does not heal you.

---

## Trace: who the ICE attacks

**Trace (T0 to T5)** is how badly the ICE wants to catch *you* this turn. It equals the Trace number of the action you took.

- **Attacking is loud** (high Trace). **Healing and helping allies are quieter.** **Defending only yourself is silent (T0).**
- Each round, the ICE strikes the **highest-Trace line** — every hacker tied at the highest Trace.
- **If 2 or more players share that line,** reduce the ICE's Attack by **1 for each body on the line** (players plus any Proxies), then **each of them takes the remaining damage** (their own Firewall still applies).
- **A lone player on the line takes the FULL Attack** (no reduction).
- **A player at T0 cannot be targeted** at all (unless the attack is party-wide or un-splittable, which ignores this).

**Example:** the ICE's Attack is 7. Three hackers sit at Trace 3 together, so 7 − 3 bodies = **4 damage each**. But if one hacker is alone at the top, they take the full **7**. Bunching up softens each hit, but sitting at high Trace draws the fire.

Some skills let you **choose your Trace** (go high to soak a hit on your Firewall, or low to hide). **Bait** forces your Trace to the maximum so the ICE comes at you.

---

## Taking damage

- **Damage = the ICE's Attack − your Firewall.** You track Damage as a number counting up.
- **Down:** at the start of a round, if your Damage is equal to or above your Health, you are **Downed**. You cannot act except to **Recover**, and you have no Trace (the ICE ignores you). **You never die.**
- **Recover** (only while Downed): restores **+4 Health**, needs no bit, and also gives you a free **Reboot** on the same action.
- **Patch N** removes N Damage (heals you or an ally).
- **Compromised:** any target that has lost **half or more** of its Health. Some skills hit harder against a Compromised ICE, or react to a Compromised ally.

---

## The Lockdown clock

- **Lockdown** is the fight's countdown. It drops by **1 at the end of every round**.
- If Lockdown reaches **0 before the ICE dies, you lose** that fight.
- Beat the ICE and every hacker earns its **Bounty** (Cred), then you move to the next level.

---

## Leveling up (spending Cred)

**Cred** is your XP. You start the game with **2 Cred** to spend before the first fight. After that you earn Cred from your Experience skills during fights and from ICE bounties.

At the start of any turn, pay a category's cost to **level that category**. When you do, take all three:
1. Bump that category's **stat** one step (more Health, Firewall, or Cred bounty).
2. Add **+1 bit** of your choice between that category's two colors.
3. Advance the tier on **both** of that category's skills (they get stronger, following your chosen lane).

**Lane-pairs:** each category has **3 lane-pairs** (a themed pair of upgrade paths). You pick **one pair** and are locked to it. You may **switch to a different pair only when you take the L4 upgrade**. No mixing lanes from different pairs.

**Cost table:**

| Category | to L2 | to L3 | to L4 | to L5 | total to L5 |
|---|---|---|---|---|---|
| Health / Defense | 2 | 4 | 8 | 16 | **30** |
| Experience | 3 | 6 | 12 | 24 | **45** |

The doubling cost means: about **one** category reaching L4 is normal, a second L4 needs a Cred-focused build, three L4s is nearly impossible, and an L5 is legendary. That is intentional, it keeps each hacker a clear specialist.

---

## Burnout (the survival clock)

The longer your dive drags on, the more worn out you get.

- You gain **+1 Burnout** each time you **Recompile** (refill an empty bag), plus a lump at the **end of each ICE fight**: **+2 after the 1st, +3 after the 2nd, +4 after the 3rd**, and so on.
- Each point of Burnout is a bit placed on one of your skills in a **color you choose**. That skill now costs its normal bit **+1 bit of that color** to use. Spread Burnout across all 6 skills before stacking a second on any one.
- Burnout **persists the whole dive**. Only a **Reboot** clears it (all at once).

---

## Keyword glossary

**Bag & bits**
- **Bit (cube):** a colored token in your bag. Draw 3 a turn.
- **Deplete:** at the end of your turn, the 3 drawn bits go to your discard.
- **Recompile:** auto-reshuffle when your bag empties. Adds +1 Burnout.
- **Reboot:** a full-turn action: reshuffle discard, Delete 1 bit, clear all Burnout. Does not heal.
- **Recycle N:** move N bits from discard back to your bag, without using your turn.
- **Delete (Cull):** permanently remove a bit from the game.
- **Malware:** a dead junk bit forced into your bag. It does nothing and **spreads** (drawing one adds another to your discard). Can't pay for actions. Purge it away.
- **Lag:** a dead junk bit you gain from off-casting. Does nothing, can't pay for actions, but does **not** spread (when drawn it just goes to discard).

**Combat**
- **Trace (T0 to T5):** your exposure this turn. The ICE hits the highest-Trace line.
- **Firewall:** your armor, subtracts from each hit. On the ICE side, it reduces each hit the ICE takes.
- **Damage:** what you carry. Damage = Attack − Firewall.
- **Down / Recover:** knocked out at Damage >= Health; Recover heals +4 and grants a free Reboot.
- **Un-splittable:** an ICE attack that ignores the line reduction. Everyone on the line takes the full hit (Firewall still applies). Late bosses use this.
- **Compromised:** a target below half Health.
- **Proxy:** a fake body you conjure onto the targeted line. It counts as a body (−1 to the Attack) but takes no damage. Does nothing against Un-splittable attacks.
- **Bait:** forces your Trace to maximum so the ICE targets you.
- **Ghost:** a stealth token. Each Ghost you hold is −1 to your Trace every round (passive). All your Ghost is wiped the moment you take damage, get targeted, or take a loud action (base Trace 4+). **Ambush** spends your whole Ghost stack on one big strike.

**Status you put on the ICE**
- **Heat N:** the ICE loses N Health at the start of each round. Ignores its Firewall. Stacks.
- **Flag +N:** the next hit on the ICE deals +N extra, then it's spent.
- **−N Attack:** lower the ICE's Attack ("permanently" = rest of the fight, else this round).
- **−N Firewall:** lower the ICE's Firewall so every hit on it lands harder.
- **Voltage:** a charge you build on the ICE (the Surge class). "Tempest" skills deal bonus damage equal to your Voltage, then add more. Ignores Firewall.

**Healing & defense**
- **Patch N:** remove N Damage from a target.
- **+N Firewall:** raise a target's Firewall for the round (written "[perm]" = rest of the fight, and it stacks).
- **Purge:** remove a Heat or Malware token.
- **Ignore the next hit:** a shield that fully negates the next hit on you.

**Reading an ICE's stats**
- Three numbers: **Health**, **Attack**, **Lockdown**.
- **7 to 8** = the number changes at a phase (usually half Health). **7+** = it grows during the fight (Enrage).
- **Enrage:** permanently gains Attack when a condition is met. **Phase:** changes its rules at a Health threshold. **Regenerate N:** heals N each round.
- **Firewall N (Resist N):** the ICE reduces each hit it takes by N. Heat and Voltage ignore it. Written with a **+** (e.g. *Firewall 3+*) it **hardens**, gaining +1 each round, so crack it early.
- **Pierce (ignore N Firewall):** an attack that slices through the ICE's Firewall for that one hit.
- **Shatter Firewall:** a capstone that drops the ICE's Firewall to 0 for the **whole party** for the rest of the fight.

---

## The 8 hacker classes (quick identity)

- **BruteForce** — the heavy hitter and damage-soak. Deals the most, sits at high Trace, tanks it with the biggest Health pool. Simplest class, good for a first game.
- **Spoofer** — makes fake targets (Proxies) to dilute the ICE's attack and feeds the party Cred. Squishy, scales hardest.
- **Sysadmin** — the healer. Patches the team and can permanently weaken the ICE.
- **Sniper** — ranged damage and suppression; shrinks the ICE's big hits and can buy time on the Lockdown clock.
- **Overclock** — a "blood mage": powers its own skills by building **Heat** on itself, which hurts, then cashes it in.
- **Operator** — the commander; buffs allies and taunts.
- **Saboteur** — traps, slows the clock, and cuts the ICE's Attack.
- **Surge** — a glass-cannon mage that builds **Voltage** for huge single-target bursts.

The four with full printed cards in `rules.html` are **BruteForce, Spoofer, Sysadmin, Sniper**. The other four live in the digital character sheet for now.

---

*This plain-language rulebook matches the printable `rules.html` in this folder. If they ever disagree, the game data in `netdive_data.js` and the glossary in `rules.html` are the final word.*
