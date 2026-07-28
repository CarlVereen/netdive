window.NETDIVE_DATA = {
 "classes": [
  {
   "name": "BruteForce",
   "baseHP": 9,
   "baseKit": [
    {
     "color": "🔴R",
     "skill": "Ping",
     "effect": "HACK 2 [ICE]",
     "peril": 2,
     "category": "Health"
    },
    {
     "color": "🟠O",
     "skill": "Flood",
     "effect": "HACK 4 [ICE]",
     "peril": 3,
     "category": "Health"
    },
    {
     "color": "🟢G",
     "skill": "Repair",
     "effect": "patch 5 [you]",
     "peril": 0,
     "category": "Defense"
    },
    {
     "color": "🔵B",
     "skill": "Peer",
     "effect": "+1 Cred [you] & +1 Cred [ally]",
     "peril": 3,
     "category": "Defense"
    },
    {
     "color": "🟡Y",
     "skill": "Grind",
     "effect": "+1 Cred [you]",
     "peril": 3,
     "category": "Experience"
    },
    {
     "color": "🟣P",
     "skill": "Poke",
     "effect": "HACK 1 [ICE]",
     "peril": 1,
     "category": "Experience"
    }
   ],
   "lanes": [
    {
     "colorClass": "red",
     "skill": "🔴R Ping",
     "category": "Health",
     "lane": "Brute Force — raw damage",
     "tiers": {
      "L2": "HACK 4 [ICE] — or HACK 6 if the ICE is Compromised · T3",
      "L3": "HACK 5 [ICE] — or HACK 7 if the ICE is Compromised · T3",
      "L4": "HACK 6 [ICE] — or HACK 9 if the ICE is Compromised · T4",
      "L5": "HACK 7 [ICE] — or HACK 10 if the ICE is Compromised · T4"
     },
     "flavor": "The sledgehammer script."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Flood",
     "category": "Health",
     "lane": "Brute Force — nuke",
     "tiers": {
      "L2": "HACK 6 [ICE] · T4",
      "L3": "HACK 8 [ICE] · T4",
      "L4": "HACK 10 [ICE] · T5",
      "L5": "HACK 13 [ICE] · T5"
     },
     "flavor": "Biggest hit in the game."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Ping",
     "category": "Health",
     "lane": "Sunder — firewall pierce",
     "tiers": {
      "L2": "HACK 3 [ICE], ignore 1 Firewall · T3",
      "L3": "HACK 4 [ICE], ignore 2 Firewall · T3",
      "L4": "HACK 5 [ICE], ignore 3 Firewall · T4",
      "L5": "HACK 6 [ICE], shatter Firewall [ICE, perm] — [all] ignore its Firewall · T4"
     },
     "flavor": "Punches through plate; the capstone shatters it for the whole party."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Flood",
     "category": "Health",
     "lane": "Leech — self-sustain",
     "tiers": {
      "L2": "HACK 5 [ICE], patch 2 [you] · T3",
      "L3": "HACK 6 [ICE], patch 2 [you] · T4",
      "L4": "HACK 7 [ICE], patch 3 [you] · T4",
      "L5": "HACK 9 [ICE], patch 5 [you] · T5"
     },
     "flavor": "Soak your own trace."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Ping",
     "category": "Health",
     "lane": "Probe — chip",
     "tiers": {
      "L2": "HACK 3 [ICE], +1 Firewall [you] · T3",
      "L3": "HACK 3 [ICE], +2 Firewall [you] · T4",
      "L4": "HACK 3 [ICE], +3 Firewall [you] · T4",
      "L5": "HACK 3 [ICE], +4 Firewall [you] · T5"
     },
     "flavor": "Steady chip while your guard climbs."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Flood",
     "category": "Health",
     "lane": "Bulwark — firewall on hit",
     "tiers": {
      "L2": "HACK 3 [ICE], +1 Firewall [you] · T2",
      "L3": "HACK 3 [ICE], +1 Firewall [you], +1 Firewall [ally] · T3",
      "L4": "HACK 4 [ICE], +1 Firewall [you, perm] · T3",
      "L5": "HACK 6 [ICE], +2 Firewall [you, perm] · T4"
     },
     "flavor": "Controlled front-liner — the wall goes up for good."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Repair",
     "category": "Defense",
     "lane": "Self Repair — self-patch",
     "tiers": {
      "L2": "patch 6 [you] · T0",
      "L3": "patch 7 [you] · T0",
      "L4": "patch 8 [you] · T0",
      "L5": "patch 10 [you] · T0"
     },
     "flavor": "Never go down."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Peer",
     "category": "Defense",
     "lane": "Pair Up — Cred focus",
     "tiers": {
      "L2": "+1 Cred [you] & +1 Cred [ally] · T3",
      "L3": "+2 Cred [you] & +1 Cred [ally] · T3",
      "L4": "+2 Cred [you] & +2 Cred [ally] · T3",
      "L5": "+3 Cred [you] & +2 Cred [ally] · T3"
     },
     "flavor": "Feed the team."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Repair",
     "category": "Defense",
     "lane": "Self Patch — purge",
     "tiers": {
      "L2": "patch 5 [you], purge 1 [you] · T0",
      "L3": "patch 6 [you], purge 1 [you] · T0",
      "L4": "patch 7 [you], purge 2 [you] · T0",
      "L5": "patch 8 [you], purge ALL [you] · T0"
     },
     "flavor": "Answer to DoT/curse."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Peer",
     "category": "Defense",
     "lane": "Drillmaster — Cred + tempo",
     "tiers": {
      "L2": "+1 Cred [you] — or +2 if you're the lowest Trace · T3",
      "L3": "+1 Cred [you] — or +3 if you're the lowest Trace · T3",
      "L4": "+2 Cred [you] — or +3 if you're the lowest Trace · T3",
      "L5": "+2 Cred [you] — or +4 if you're the lowest Trace · T3"
     },
     "flavor": "Fights bag-depletion."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Repair",
     "category": "Defense",
     "lane": "Backup Op — patch ally",
     "tiers": {
      "L2": "patch 4 [ally] · T2",
      "L3": "patch 5 [ally] · T3",
      "L4": "patch 6 [ally] · T3",
      "L5": "patch 8 [ally] · T4"
     },
     "flavor": "Save the squishy."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Peer",
     "category": "Defense",
     "lane": "Handler — Cred + buff",
     "tiers": {
      "L2": "+1 Cred [you], +1 HACK [ally, next] · T3",
      "L3": "+1 Cred [you], +2 HACK [ally, next] · T3",
      "L4": "+2 Cred [you], +2 HACK [ally, next] · T3",
      "L5": "+2 Cred [you], +3 HACK [ally, next] · T3"
     },
     "flavor": "Set up a big swing."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Grind",
     "category": "Experience",
     "lane": "Scholar — raw Cred",
     "tiers": {
      "L2": "+2 Cred [you] · T3",
      "L3": "+3 Cred [you] · T3",
      "L4": "+4 Cred [you] · T3",
      "L5": "+5 Cred [you] · T3"
     },
     "flavor": "Engine fuel."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Poke",
     "category": "Experience",
     "lane": "Pummel — attack scaling",
     "tiers": {
      "L2": "HACK 3 [ICE] — or HACK 5 if an ally attacked before you · T2",
      "L3": "HACK 4 [ICE] — or HACK 6 if an ally attacked before you · T3",
      "L4": "HACK 5 [ICE] — or HACK 7 if an ally attacked before you · T3",
      "L5": "HACK 6 [ICE] — or HACK 8 if an ally attacked before you · T4"
     },
     "flavor": "Reliable 2nd attack."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Grind",
     "category": "Experience",
     "lane": "Meditate — Cred safely",
     "tiers": {
      "L2": "+2 Cred [you] · T1",
      "L3": "+2 Cred [you], patch 1 [you] · T1",
      "L4": "+3 Cred [you], patch 2 [you] · T1",
      "L5": "+4 Cred [you], patch 3 [you] · T1"
     },
     "flavor": "Earn while you build."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Poke",
     "category": "Experience",
     "lane": "Quick Jab — mark setup",
     "tiers": {
      "L2": "HACK 2 [ICE], Flag +1 [ICE] · T2",
      "L3": "HACK 3 [ICE], Flag +1 [ICE] · T3",
      "L4": "HACK 3 [ICE], Flag +2 [ICE] · T3",
      "L5": "HACK 4 [ICE], Flag +2 [ICE] · T3"
     },
     "flavor": "Sets up the team's big hits."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Grind",
     "category": "Experience",
     "lane": "Tactician — Cred + control",
     "tiers": {
      "L2": "+2 Cred [you] — or +3 if you're the highest Trace · T3",
      "L3": "+2 Cred [you] — or +4 if you're the highest Trace · T3",
      "L4": "+3 Cred [you] — or +4 if you're the highest Trace · T3",
      "L5": "+3 Cred [you] — or +5 if you're the highest Trace · T3"
     },
     "flavor": "Earn AND blunt."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Poke",
     "category": "Experience",
     "lane": "Riposte — attack + defense",
     "tiers": {
      "L2": "HACK 2 [ICE] — or HACK 4 if you were hit since your last turn · T1",
      "L3": "HACK 3 [ICE] — or HACK 5 if you were hit since your last turn · T2",
      "L4": "HACK 3 [ICE] — or HACK 6 if you were hit since your last turn · T2",
      "L5": "HACK 4 [ICE] — or HACK 7 if you were hit since your last turn · T3"
     },
     "flavor": "Chip while guarding."
    }
   ]
  },
  {
   "name": "Spoofer",
   "baseHP": 6,
   "baseKit": [
    {
     "color": "🔴R",
     "skill": "Script",
     "effect": "HACK 2 [ICE]",
     "peril": 1,
     "category": "Health"
    },
    {
     "color": "🟠O",
     "skill": "Bluff",
     "effect": "HACK 1 [ICE] · +1 Cred [you]",
     "peril": 3,
     "category": "Health"
    },
    {
     "color": "🟢G",
     "skill": "Repair",
     "effect": "patch 4 [you]",
     "peril": 0,
     "category": "Defense"
    },
    {
     "color": "🔵B",
     "skill": "Spoof",
     "effect": "conjure +1 Proxy this round (the ICE's attack splits among one extra target)",
     "peril": 1,
     "category": "Defense"
    },
    {
     "color": "🟡Y",
     "skill": "Grind",
     "effect": "+1 Cred [you]",
     "peril": 3,
     "category": "Experience"
    },
    {
     "color": "🟣P",
     "skill": "Brief",
     "effect": "+1 Cred [ally]",
     "peril": 3,
     "category": "Experience"
    }
   ],
   "lanes": [
    {
     "colorClass": "red",
     "skill": "🔴R Script",
     "category": "Health",
     "lane": "Flurry — momentum",
     "tiers": {
      "L2": "HACK 3 [ICE] · T2",
      "L3": "HACK 4 [ICE] · T3",
      "L4": "HACK 5 [ICE], +1 if attacked last turn · T3",
      "L5": "HACK 6 [ICE], +2 if attacked last turn · T4"
     },
     "flavor": "Rewards offense."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Bluff",
     "category": "Health",
     "lane": "Opportunist — Cred + dmg",
     "tiers": {
      "L2": "HACK 2 [ICE], +1 Cred [you] · T3",
      "L3": "HACK 2 [ICE], +2 Cred [you] · T3",
      "L4": "HACK 3 [ICE], +2 Cred [you] · T3",
      "L5": "HACK 4 [ICE], +3 Cred [you] · T4"
     },
     "flavor": "Paid to attack."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Script",
     "category": "Health",
     "lane": "Pressure Point — debuff",
     "tiers": {
      "L2": "HACK 2 [ICE], −1 Attack [ICE, next] · T2",
      "L3": "HACK 3 [ICE], −1 Attack [ICE, next] · T3",
      "L4": "HACK 3 [ICE], −2 Attack [ICE, next] · T3",
      "L5": "HACK 4 [ICE], −2 Attack [ICE, next] · T3"
     },
     "flavor": "Hit + soften."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Bluff",
     "category": "Health",
     "lane": "Redirect — Cred + dilute",
     "tiers": {
      "L2": "+1 Proxy — or +2 if an ally is at higher Trace · T1",
      "L3": "+1 Proxy — or +2 if an ally is at higher Trace · T1",
      "L4": "+2 Proxy — or +3 if an ally is at higher Trace · T1",
      "L5": "+2 Proxy — or +3 if an ally is at higher Trace · T1"
     },
     "flavor": "Doubles the identity."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Script",
     "category": "Health",
     "lane": "Cold Read — chip",
     "tiers": {
      "L2": "HACK 3 [ICE] — or HACK 5 if an ally is at higher Trace · T2",
      "L3": "HACK 4 [ICE] — or HACK 6 if an ally is at higher Trace · T3",
      "L4": "HACK 4 [ICE] — or HACK 6 if an ally is at higher Trace · T3",
      "L5": "HACK 5 [ICE] — or HACK 7 if an ally is at higher Trace · T3"
     },
     "flavor": "Steady chip."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Bluff",
     "category": "Health",
     "lane": "Counter — Cred + defense",
     "tiers": {
      "L2": "+1 Firewall [you] — or +2 if you were hit since your last turn · T0",
      "L3": "+2 Firewall [you] — or +3 if you were hit since your last turn · T0",
      "L4": "+2 Firewall [you] — or +4 if you were hit since your last turn · T0",
      "L5": "+3 Firewall [you] — or +4 if you were hit since your last turn · T0"
     },
     "flavor": "Earn while turtling."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Repair",
     "category": "Defense",
     "lane": "Self Repair — self-patch",
     "tiers": {
      "L2": "patch 5 [you] · T0",
      "L3": "patch 6 [you] · T0",
      "L4": "patch 7 [you] · T0",
      "L5": "patch 8 [you] · T0"
     },
     "flavor": "Stay alive."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Spoof",
     "category": "Defense",
     "lane": "Fork Bomb — more proxys",
     "tiers": {
      "L2": "+1 Proxy · T1",
      "L3": "+1 Proxy this round & next · T1",
      "L4": "+2 Proxies this round · T1",
      "L5": "+2 Proxies every round · T1"
     },
     "flavor": "Divide the attack away."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Repair",
     "category": "Defense",
     "lane": "Self Patch — purge",
     "tiers": {
      "L2": "patch 4 [you], purge 1 [you] · T0",
      "L3": "patch 5 [you], purge 1 [you] · T0",
      "L4": "patch 6 [you], purge 2 [you] · T0",
      "L5": "patch 7 [you], purge ALL [you] · T0"
     },
     "flavor": "Tech vs DoT."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Spoof",
     "category": "Defense",
     "lane": "Smokescreen — dilute + protect",
     "tiers": {
      "L2": "+1 Proxy — or +2 if you were hit since your last turn · T1",
      "L3": "+1 Proxy — or +2 if you were hit since your last turn · T1",
      "L4": "+2 Proxy — or +3 if you were hit since your last turn · T1",
      "L5": "+2 Proxy — or +3 if you were hit since your last turn · T1"
     },
     "flavor": "Shield team + self."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Repair",
     "category": "Defense",
     "lane": "Restore — patch ally",
     "tiers": {
      "L2": "patch 4 [ally] · T2",
      "L3": "patch 5 [ally] · T3",
      "L4": "patch 6 [ally] · T3",
      "L5": "patch 7 [ally] · T4"
     },
     "flavor": "Patch the line."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Spoof",
     "category": "Defense",
     "lane": "Jam — dilute + debuff",
     "tiers": {
      "L2": "+1 Proxy, −1 Attack [ICE, round] · T1",
      "L3": "+1 Proxy, −1 Attack [ICE, round] · T1",
      "L4": "+2 Proxies, −2 Attack [ICE, round] · T1",
      "L5": "+2 Proxies, −2 Attack [ICE, round] · T1"
     },
     "flavor": "Split AND shrink."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Grind",
     "category": "Experience",
     "lane": "Scholar — raw Cred",
     "tiers": {
      "L2": "+2 Cred [you] · T3",
      "L3": "+3 Cred [you] · T3",
      "L4": "+4 Cred [you] · T3",
      "L5": "+5 Cred [you] · T3"
     },
     "flavor": "Fastest scaling."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Brief",
     "category": "Experience",
     "lane": "Teacher — ally Cred",
     "tiers": {
      "L2": "+2 Cred [ally] — or +3 if an ally attacked before you · T3",
      "L3": "+2 Cred [ally] — or +3 if an ally attacked before you · T3",
      "L4": "+3 Cred [ally] — or +4 if an ally attacked before you · T3",
      "L5": "+3 Cred [ally] — or +5 if an ally attacked before you · T3"
     },
     "flavor": "Cred as co-op resource."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Grind",
     "category": "Experience",
     "lane": "Enlighten — Cred to all",
     "tiers": {
      "L2": "+2 Cred [you] · T3",
      "L3": "+2 Cred [you], +1 Cred [each ally] · T3",
      "L4": "+3 Cred [you], +1 Cred [each ally] · T3",
      "L5": "+3 Cred [you], +2 Cred [each ally] · T3"
     },
     "flavor": "Whole-party engine."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Brief",
     "category": "Experience",
     "lane": "Inspire — ally Cred + buff",
     "tiers": {
      "L2": "+1 Cred [ally], +1 HACK [ally, next] · T3",
      "L3": "+1 Cred [ally], +2 HACK [ally, next] · T3",
      "L4": "+2 Cred [ally], +2 HACK [ally, next] · T3",
      "L5": "+2 Cred [ally], +3 HACK [ally, next] · T3"
     },
     "flavor": "Fund + sharpen."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Grind",
     "category": "Experience",
     "lane": "Deep Focus — Cred safely",
     "tiers": {
      "L2": "+2 Cred [you] · T1",
      "L3": "+2 Cred [you] · T1",
      "L4": "+3 Cred [you], patch 1 [you] · T1",
      "L5": "+4 Cred [you], patch 2 [you] · T1"
     },
     "flavor": "Scale your engine."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Brief",
     "category": "Experience",
     "lane": "Coordinate — ally Cred + trace",
     "tiers": {
      "L2": "+1 Cred [ally], −1 trace [ally] · T3",
      "L3": "+1 Cred [ally], −2 trace [ally] · T3",
      "L4": "+2 Cred [ally], −2 trace [ally] · T3",
      "L5": "+2 Cred [ally], −3 trace [ally] · T3"
     },
     "flavor": "Pull an ally to safety."
    }
   ]
  },
  {
   "name": "Sysadmin",
   "baseHP": 6,
   "baseKit": [
    {
     "color": "🔴R",
     "skill": "Exploit",
     "effect": "HACK 1 [ICE]",
     "peril": 1,
     "category": "Health"
    },
    {
     "color": "🟠O",
     "skill": "Inject",
     "effect": "HACK 1 [ICE] · −1 Attack [ICE, perm]",
     "peril": 1,
     "category": "Health"
    },
    {
     "color": "🟢G",
     "skill": "Repair",
     "effect": "patch 4 [you]",
     "peril": 0,
     "category": "Defense"
    },
    {
     "color": "🔵B",
     "skill": "Rollout",
     "effect": "patch 1 [all]",
     "peril": 2,
     "category": "Defense"
    },
    {
     "color": "🟡Y",
     "skill": "Grind",
     "effect": "+1 Cred [you]",
     "peril": 3,
     "category": "Experience"
    },
    {
     "color": "🟣P",
     "skill": "Triage",
     "effect": "patch 1 [ally]",
     "peril": 1,
     "category": "Experience"
    }
   ],
   "lanes": [
    {
     "colorClass": "red",
     "skill": "🔴R Exploit",
     "category": "Health",
     "lane": "Rootkit — firewall-melt",
     "tiers": {
      "L2": "HACK 3 [ICE] · T2",
      "L3": "HACK 4 [ICE], ignore 1 Firewall · T3",
      "L4": "HACK 5 [ICE], ignore 1 Firewall · T3",
      "L5": "HACK 6 [ICE], shatter Firewall [ICE, perm] — [all] ignore its Firewall, −1 Attack [ICE, perm] · T4"
     },
     "flavor": "Eats armored bosses."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Inject",
     "category": "Health",
     "lane": "Ransomware — perma-sap (signature)",
     "tiers": {
      "L2": "−1 Attack [ICE, next] — or −2 if an ally is Compromised · T1",
      "L3": "−2 Attack [ICE, next] — or −3 if an ally is Compromised · T1",
      "L4": "−2 Attack [ICE, next] — or −3 if an ally is Compromised · T1",
      "L5": "−2 Attack [ICE, next] — or −4 if an ally is Compromised · T1"
     },
     "flavor": "Saps the ICE forever."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Exploit",
     "category": "Health",
     "lane": "Caustic — acid",
     "tiers": {
      "L2": "HACK 3 [ICE] · T2",
      "L3": "HACK 4 [ICE] · T3",
      "L4": "HACK 5 [ICE] · T3",
      "L5": "HACK 6 [ICE] · T4"
     },
     "flavor": "Straight acid damage."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Inject",
     "category": "Health",
     "lane": "Overdose — damage",
     "tiers": {
      "L2": "HACK 2 [ICE] — or HACK 4 if the ICE is Compromised · T1",
      "L3": "HACK 3 [ICE] — or HACK 5 if the ICE is Compromised · T2",
      "L4": "HACK 3 [ICE] — or HACK 5 if the ICE is Compromised · T2",
      "L5": "HACK 4 [ICE] — or HACK 6 if the ICE is Compromised · T3"
     },
     "flavor": "A Sysadmin that hits."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Exploit",
     "category": "Health",
     "lane": "Debug — debuff",
     "tiers": {
      "L2": "HACK 2 [ICE], −1 Attack [ICE, next] · T2",
      "L3": "HACK 2 [ICE], −1 Attack [ICE, next] · T2",
      "L4": "HACK 3 [ICE], −2 Attack [ICE, next] · T3",
      "L5": "HACK 4 [ICE], −2 Attack [ICE, next] · T3"
     },
     "flavor": "Chip + soften."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Inject",
     "category": "Health",
     "lane": "Aura Firewall — protect aura",
     "tiers": {
      "L2": "+1 Firewall [each ally] — or +2 if you share a Trace with an ally · T1",
      "L3": "+1 Firewall [each ally] — or +2 if you share a Trace with an ally · T1",
      "L4": "+2 Firewall [each ally] — or +3 if you share a Trace with an ally · T1",
      "L5": "+2 Firewall [each ally] — or +3 if you share a Trace with an ally · T1"
     },
     "flavor": "Sap + team shield."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Repair",
     "category": "Defense",
     "lane": "Self Repair — self-patch",
     "tiers": {
      "L2": "patch 5 [you] · T0",
      "L3": "patch 6 [you] · T0",
      "L4": "patch 7 [you] · T0",
      "L5": "patch 8 [you] · T0"
     },
     "flavor": "Keep yourself up."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Rollout",
     "category": "Defense",
     "lane": "Mass Patch — mass patch (signature)",
     "tiers": {
      "L2": "patch 2 [all] · T3",
      "L3": "patch 3 [all] · T3",
      "L4": "patch 4 [all] · T4",
      "L5": "patch 5 [all] · T5"
     },
     "flavor": "Tops the whole party."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Repair",
     "category": "Defense",
     "lane": "Patch Up — self-purge",
     "tiers": {
      "L2": "patch 4 [you], purge 1 [you] · T0",
      "L3": "patch 5 [you], purge 1 [you] · T0",
      "L4": "patch 6 [you], purge 2 [you] · T0",
      "L5": "patch 7 [you], purge ALL [you] · T0"
     },
     "flavor": "Tech vs DoT/curse."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Rollout",
     "category": "Defense",
     "lane": "Transfuse — move damage",
     "tiers": {
      "L2": "patch 4 [ally], take 1 damage [you] · T1",
      "L3": "patch 5 [ally], take 1 damage [you] · T2",
      "L4": "patch 6 [ally], take 1 damage [you] · T2",
      "L5": "patch [ally] fully, take 3 damage [you] · T5"
     },
     "flavor": "Soak a teammate's hurt."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Repair",
     "category": "Defense",
     "lane": "Failover — patch ally",
     "tiers": {
      "L2": "patch 5 [ally] · T3",
      "L3": "patch 6 [ally] · T3",
      "L4": "patch 7 [ally] · T4",
      "L5": "patch 9 [ally] · T4"
     },
     "flavor": "Big single-target save."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Rollout",
     "category": "Defense",
     "lane": "Ward — team firewall",
     "tiers": {
      "L2": "+1 Firewall [each ally], −1 Attack [ICE, next] · T1",
      "L3": "+1 Firewall [each ally], −1 Attack [ICE, next] · T1",
      "L4": "+2 Firewall [each ally], −1 Attack [ICE, next] · T1",
      "L5": "+2 Firewall [each ally], −2 Attack [ICE, next] · T1"
     },
     "flavor": "Pre-empt the hit."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Grind",
     "category": "Experience",
     "lane": "Scholar — raw Cred",
     "tiers": {
      "L2": "+2 Cred [you] · T3",
      "L3": "+3 Cred [you] · T3",
      "L4": "+4 Cred [you] · T3",
      "L5": "+5 Cred [you] · T3"
     },
     "flavor": "Engine fuel."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Triage",
     "category": "Experience",
     "lane": "Hotfix — ally patch",
     "tiers": {
      "L2": "patch 3 [ally] — or patch 5 if that ally shares your Trace · T3",
      "L3": "patch 4 [ally] — or patch 6 if that ally shares your Trace · T3",
      "L4": "patch 4 [ally] — or patch 6 if that ally shares your Trace · T3",
      "L5": "patch 7 [ally] — or patch 9 if that ally shares your Trace · T3"
     },
     "flavor": "Cheap ally save."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Grind",
     "category": "Experience",
     "lane": "Meditate — Cred safely",
     "tiers": {
      "L2": "+2 Cred [you] · T1",
      "L3": "+2 Cred [you], patch 1 [you] · T1",
      "L4": "+3 Cred [you], patch 2 [you] · T1",
      "L5": "+4 Cred [you], patch 3 [you] · T1"
     },
     "flavor": "Earn while you build."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Triage",
     "category": "Experience",
     "lane": "Stabilize — patch + purge",
     "tiers": {
      "L2": "patch 2 [ally], purge 1 [ally] · T1",
      "L3": "patch 3 [ally], purge 1 [ally] · T2",
      "L4": "patch 4 [ally], purge 2 [ally] · T2",
      "L5": "patch 5 [ally], purge ALL [ally] · T3"
     },
     "flavor": "Purge a teammate."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Grind",
     "category": "Experience",
     "lane": "Field Notes — Cred + control",
     "tiers": {
      "L2": "+2 Cred [you], +1 Firewall [ally] · T3",
      "L3": "+2 Cred [you], −1 Attack [ICE, next] · T3",
      "L4": "+3 Cred [you], +1 Lockdown · T3",
      "L5": "+4 Cred [you], +1 Firewall [ally], −1 Attack [ICE, next], +1 Lockdown · T3"
     },
     "flavor": "Earn AND blunt."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Triage",
     "category": "Experience",
     "lane": "Restore Point — patch + Cred",
     "tiers": {
      "L2": "patch 2 [ally], +1 Cred [ally] · T3",
      "L3": "patch 3 [ally], +1 Cred [ally] · T3",
      "L4": "patch 4 [ally], +2 Cred [ally] · T3",
      "L5": "patch 5 [ally], +2 Cred [ally] · T3"
     },
     "flavor": "Patch + fund at once."
    }
   ]
  },
  {
   "name": "Sniper",
   "baseHP": 7,
   "baseKit": [
    {
     "color": "🔴R",
     "skill": "Probe",
     "effect": "HACK 2 [ICE]",
     "peril": 1,
     "category": "Health"
    },
    {
     "color": "🟠O",
     "skill": "Throttle",
     "effect": "HACK 1 [ICE] · −1 Attack [ICE, round]",
     "peril": 1,
     "category": "Health"
    },
    {
     "color": "🟢G",
     "skill": "Repair",
     "effect": "patch 4 [you]",
     "peril": 0,
     "category": "Defense"
    },
    {
     "color": "🔵B",
     "skill": "Honeypot",
     "effect": "Lockdown +1 · +2 Attack [ICE, perm] (drawback)",
     "peril": 5,
     "category": "Defense"
    },
    {
     "color": "🟡Y",
     "skill": "Grind",
     "effect": "+1 Cred [you]",
     "peril": 3,
     "category": "Experience"
    },
    {
     "color": "🟣P",
     "skill": "Tarpit",
     "effect": "−1 Attack [ICE, round]",
     "peril": 1,
     "category": "Experience"
    }
   ],
   "lanes": [
    {
     "colorClass": "red",
     "skill": "🔴R Probe",
     "category": "Health",
     "lane": "Marksman — damage",
     "tiers": {
      "L2": "HACK 3 [ICE] · T2",
      "L3": "HACK 4 [ICE] · T2",
      "L4": "HACK 5 [ICE], ignore 1 Firewall · T3",
      "L5": "HACK 6 [ICE], ignore 2 Firewall · T3"
     },
     "flavor": "Steady ranged damage."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Throttle",
     "category": "Health",
     "lane": "Payload — suppress (signature)",
     "tiers": {
      "L2": "HACK 2 [ICE], −1 Attack [ICE, round] · T1",
      "L3": "HACK 2 [ICE], −2 Attack [ICE, round] · T2",
      "L4": "HACK 3 [ICE], −2 Attack [ICE, round] · T2",
      "L5": "HACK 4 [ICE], −3 Attack [ICE, round] · T3"
     },
     "flavor": "Shrinks the big hit."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Probe",
     "category": "Health",
     "lane": "Injection — Heat",
     "tiers": {
      "L2": "HACK 3 [ICE] + Heat 1 [ICE] · T2",
      "L3": "HACK 3 [ICE] + Heat 2 [ICE] · T2",
      "L4": "HACK 4 [ICE] + Heat 2 [ICE] · T3",
      "L5": "HACK 5 [ICE] + Heat 3 [ICE] · T3"
     },
     "flavor": "Damage-over-time."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Throttle",
     "category": "Health",
     "lane": "Killproc — perma-down",
     "tiers": {
      "L2": "−2 Attack [ICE, next] — or −3 if you're the lowest Trace · T1",
      "L3": "−2 Attack [ICE, next] — or −3 if you're the lowest Trace · T1",
      "L4": "−3 Attack [ICE, next] — or −4 if you're the lowest Trace · T1",
      "L5": "−3 Attack [ICE, next] — or −4 if you're the lowest Trace · T1"
     },
     "flavor": "Permanently weakens it."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Probe",
     "category": "Health",
     "lane": "Snipe — high-value",
     "tiers": {
      "L2": "HACK 3 [ICE] · T2",
      "L3": "HACK 4 [ICE] · T2",
      "L4": "HACK 5 [ICE] · T3",
      "L5": "HACK 6 [ICE] · T3"
     },
     "flavor": "Steady ranged damage."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Throttle",
     "category": "Health",
     "lane": "Throttle Shot — suppress + DoT",
     "tiers": {
      "L2": "Heat 1 [ICE] — or Heat 2 if the ICE is Compromised · T1",
      "L3": "Heat 2 [ICE] — or Heat 3 if the ICE is Compromised · T1",
      "L4": "Heat 2 [ICE] — or Heat 3 if the ICE is Compromised · T1",
      "L5": "Heat 2 [ICE] — or Heat 4 if the ICE is Compromised · T1"
     },
     "flavor": "Soften + heat."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Repair",
     "category": "Defense",
     "lane": "Self Repair — self-patch",
     "tiers": {
      "L2": "patch 5 [you] · T0",
      "L3": "patch 6 [you] · T0",
      "L4": "patch 7 [you] · T0",
      "L5": "patch 9 [you] · T0"
     },
     "flavor": "Stay in the fight."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Honeypot",
     "category": "Defense",
     "lane": "Bait — time-buy (signature)",
     "tiers": {
      "L2": "Lockdown +1, +2 Attack [ICE, perm] · T5",
      "L3": "Lockdown +1, +1 Attack [ICE, perm] · T5",
      "L4": "Lockdown +1, +1 Attack [ICE, perm] · T5",
      "L5": "Lockdown +1, NO drawback · T1"
     },
     "flavor": "Leveling removes the cost."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Repair",
     "category": "Defense",
     "lane": "Hotfix — purge",
     "tiers": {
      "L2": "patch 4 [you], purge 1 [you] · T0",
      "L3": "patch 5 [you], purge 1 [you] · T0",
      "L4": "patch 6 [you], purge 2 [you] · T0",
      "L5": "patch 7 [you], purge ALL [you] · T0"
     },
     "flavor": "Tech vs DoT."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Honeypot",
     "category": "Defense",
     "lane": "Hold the Line — tank taunt",
     "tiers": {
      "L2": "Bait, +2 Firewall [you] · T5",
      "L3": "Bait, +2 Firewall [you] · T5",
      "L4": "Bait, +3 Firewall [you] · T5",
      "L5": "Bait, +3 Firewall [you], +1 Firewall [each ally] · T5"
     },
     "flavor": "Becomes the wall."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Repair",
     "category": "Defense",
     "lane": "Cloak — patch + evade",
     "tiers": {
      "L2": "patch 4 [you], +1 Firewall [you] · T0",
      "L3": "patch 5 [you], +2 Firewall [you] · T0",
      "L4": "patch 6 [you], +2 Firewall [you] · T0",
      "L5": "patch 7 [you], ignore next hit [you] · T0"
     },
     "flavor": "Patch + slip the blow."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Honeypot",
     "category": "Defense",
     "lane": "Disrupt — clean time-buy",
     "tiers": {
      "L2": "Lockdown +1, −1 Attack [ICE, next] · T1",
      "L3": "Lockdown +1, −2 Attack [ICE, next] · T1",
      "L4": "Lockdown +1, −2 Attack [ICE, next], +1 Firewall [ally] · T1",
      "L5": "Lockdown +1, −3 Attack [ICE, next] · T1"
     },
     "flavor": "Buy time, no self-harm."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Grind",
     "category": "Experience",
     "lane": "Scholar — raw Cred",
     "tiers": {
      "L2": "+2 Cred [you] · T3",
      "L3": "+3 Cred [you] · T3",
      "L4": "+4 Cred [you] · T3",
      "L5": "+5 Cred [you] · T3"
     },
     "flavor": "Engine fuel."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Tarpit",
     "category": "Experience",
     "lane": "Trap — suppress (signature)",
     "tiers": {
      "L2": "−1 Attack [ICE, round] · T1",
      "L3": "−2 Attack [ICE, round] · T1",
      "L4": "−2 Attack [ICE, round], Lockdown +1 · T1",
      "L5": "−3 Attack [ICE, round], Lockdown +1 · T1"
     },
     "flavor": "Soften + buy time, safely."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Grind",
     "category": "Experience",
     "lane": "Meditate — Cred safely",
     "tiers": {
      "L2": "+2 Cred [you] · T1",
      "L3": "+2 Cred [you], patch 1 [you] · T1",
      "L4": "+3 Cred [you], patch 2 [you] · T1",
      "L5": "+4 Cred [you], patch 3 [you] · T1"
     },
     "flavor": "Earn while you build."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Tarpit",
     "category": "Experience",
     "lane": "Tarpit Shot — debuff + chip",
     "tiers": {
      "L2": "−1 Attack [ICE, next] — or −2 if you're the highest Trace · T1",
      "L3": "−1 Attack [ICE, next] — or −2 if you're the highest Trace · T1",
      "L4": "−2 Attack [ICE, next] — or −3 if you're the highest Trace · T1",
      "L5": "−2 Attack [ICE, next] — or −3 if you're the highest Trace · T1"
     },
     "flavor": "Chip while suppressing."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Grind",
     "category": "Experience",
     "lane": "Scout — Cred + intel",
     "tiers": {
      "L2": "+2 Cred [you], +1 Firewall [ally] · T3",
      "L3": "+2 Cred [you], −1 Attack [ICE, next] · T3",
      "L4": "+3 Cred [you], −2 Attack [ICE, next] · T3",
      "L5": "+4 Cred [you], −3 Attack [ICE, next] · T3"
     },
     "flavor": "Earn AND blunt."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Tarpit",
     "category": "Experience",
     "lane": "Hobble — suppress + DoT",
     "tiers": {
      "L2": "−1 Attack [ICE, next] — or −2 if you were hit since your last turn · T1",
      "L3": "−2 Attack [ICE, next] — or −3 if you were hit since your last turn · T1",
      "L4": "−2 Attack [ICE, next] — or −3 if you were hit since your last turn · T1",
      "L5": "−2 Attack [ICE, next] — or −4 if you were hit since your last turn · T1"
     },
     "flavor": "Soften + heat, safely."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Grind",
     "category": "Experience",
     "lane": "Vanish — stealth build",
     "tiers": {
      "L2": "Ghost +1 [you] · T1",
      "L3": "Ghost +1 [you], HACK 2 [ICE] · T1",
      "L4": "Ghost +2 [you] · T1",
      "L5": "Ghost +2 [you], HACK 3 [ICE] · T2"
     },
     "flavor": "Melt into cover. Each Ghost token is −1 Trace (passive) — but one hit, being targeted, or any loud (T4+) move wipes it all."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Tarpit",
     "category": "Experience",
     "lane": "Ambush — stealth payoff",
     "tiers": {
      "L2": "HACK 4 [ICE] +1 per Ghost, then lose all Ghost · T4",
      "L3": "HACK 5 [ICE] +1 per Ghost, then lose all Ghost · T4",
      "L4": "HACK 6 [ICE] +2 per Ghost, then lose all Ghost · T4",
      "L5": "HACK 8 [ICE] +2 per Ghost, then lose all Ghost · T4"
     },
     "flavor": "Cash the whole stack into one strike — bigger the more Ghost you saved. Always loud, so it spends your cover. Then you're exposed."
    }
   ]
  },
  {
   "name": "Overclock",
   "baseHP": 10,
   "baseKit": [
    {
     "color": "🔴R",
     "skill": "Heatspike",
     "effect": "HACK 1 [ICE], +1 per Heat [you]",
     "peril": 1,
     "category": "Health"
    },
    {
     "color": "🟠O",
     "skill": "Fry",
     "effect": "Heat 1 [ICE], Heat 1 [you]",
     "peril": 1,
     "category": "Health"
    },
    {
     "color": "🟢G",
     "skill": "Vent",
     "effect": "Purge 1 [you], patch 3 [you]",
     "peril": 0,
     "category": "Defense"
    },
    {
     "color": "🔵B",
     "skill": "Heatsink",
     "effect": "+1 Firewall [you], +1 per Heat [you]",
     "peril": 3,
     "category": "Defense"
    },
    {
     "color": "🟡Y",
     "skill": "Datamine",
     "effect": "+1 Cred [you], +1 per Heat [you]",
     "peril": 3,
     "category": "Experience"
    },
    {
     "color": "🟣P",
     "skill": "Overclock",
     "effect": "Heat 1 [you]",
     "peril": 3,
     "category": "Experience"
    }
   ],
   "lanes": [
    {
     "colorClass": "red",
     "skill": "🔴R Heatspike",
     "category": "Health",
     "lane": "Heatspike — arterial",
     "tiers": {
      "L2": "HACK 1 [ICE], +2 per Heat [you] · T1",
      "L3": "HACK 2 [ICE], +2 per Heat [you] · T1",
      "L4": "HACK 2 [ICE], +3 per Heat [you] · T2",
      "L5": "HACK 3 [ICE], +3 per Heat [you] · T2"
     },
     "flavor": "The hotter you run, the louder it screams."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Heatspike",
     "category": "Health",
     "lane": "Ion Lance — pierce",
     "tiers": {
      "L2": "HACK 1 [ICE], +1 per Heat [you], ignore 1 Firewall · T1",
      "L3": "HACK 2 [ICE], +1 per Heat [you], ignore 1 Firewall · T2",
      "L4": "HACK 2 [ICE], +1 per Heat [you], ignore 2 Firewall · T2",
      "L5": "HACK 3 [ICE], +2 per Heat [you], ignore ALL Firewall · T2"
     },
     "flavor": "A lance of your own heat."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Heatspike",
     "category": "Health",
     "lane": "Vent & Fire — vent & fire",
     "tiers": {
      "L2": "Heat 1 [you]; HACK 1 [ICE], +2 per Heat [you] · T3",
      "L3": "Heat 1 [you]; HACK 2 [ICE], +2 per Heat [you] · T3",
      "L4": "Heat 1 [you]; HACK 2 [ICE], +3 per Heat [you] · T4",
      "L5": "Heat 1 [you]; HACK 3 [ICE], +3 per Heat [you] · T5"
     },
     "flavor": "Vent the core, then let fly."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Fry",
     "category": "Health",
     "lane": "Double Fault — heat both",
     "tiers": {
      "L2": "Heat 2 [ICE], Heat 1 [you] · T2",
      "L3": "Heat 2 [ICE], Heat 1 [you] · T2",
      "L4": "Heat 3 [ICE], Heat 1 [you] · T2",
      "L5": "Heat 4 [ICE], Heat 1 [you] · T2"
     },
     "flavor": "One fault opens two."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Fry",
     "category": "Health",
     "lane": "Infect — give them your damage",
     "tiers": {
      "L2": "spend all Heat [you] → Heat [ICE] equal to the amount spent · T2",
      "L3": "spend all Heat [you] → Heat [ICE] equal to the amount spent · T2",
      "L4": "spend all Heat [you] → Heat [ICE] equal to the amount spent + 1 · T3",
      "L5": "spend all Heat [you] → Heat [ICE] equal to 2× the amount spent · T3"
     },
     "flavor": "Dump your heat onto the ICE."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Fry",
     "category": "Health",
     "lane": "Detonate Cache — detonate their heat",
     "tiers": {
      "L2": "HACK 1 [ICE], +1 per 2 Heat on [ICE] · T2",
      "L3": "HACK 2 [ICE], +1 per 2 Heat on [ICE] · T2",
      "L4": "HACK 2 [ICE], +1 per 2 Heat on [ICE] · T3",
      "L5": "HACK 3 [ICE], +3 per Heat on [ICE] · T3"
     },
     "flavor": "Detonate every fault at once."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Vent",
     "category": "Defense",
     "lane": "Heatsink — stanch",
     "tiers": {
      "L2": "Purge 1 [you], patch 4 [you] · T0",
      "L3": "Purge 1 [you], patch 5 [you] · T0",
      "L4": "Purge 2 [you], patch 6 [you] · T0",
      "L5": "Purge ALL [you], patch 7 [you] · T0"
     },
     "flavor": "Flush the core and breathe."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Vent",
     "category": "Defense",
     "lane": "Recycle — heat to patch",
     "tiers": {
      "L2": "patch 2 [you], +1 per Heat [you] · T1",
      "L3": "patch 3 [you], +1 per Heat [you] · T1",
      "L4": "patch 3 [you], +2 per Heat [you] · T2",
      "L5": "patch 4 [you], +2 per Heat [you] · T2"
     },
     "flavor": "Turn the heat into uptime."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Vent",
     "category": "Defense",
     "lane": "Leech — drain",
     "tiers": {
      "L2": "HACK 2 [ICE], patch 1 [you], +1 per Heat [you] · T3",
      "L3": "HACK 2 [ICE], patch 2 [you], +1 per Heat [you] · T3",
      "L4": "HACK 3 [ICE], patch 2 [you], +2 per Heat [you] · T4",
      "L5": "HACK 3 [ICE], patch 3 [you], +2 per Heat [you] · T5"
     },
     "flavor": "Leech to close your own faults."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Heatsink",
     "category": "Defense",
     "lane": "Firewall Graft — shield an ally",
     "tiers": {
      "L2": "+1 Firewall [ally] · T0",
      "L3": "+1 Firewall [ally], +1 per Heat [you] · T0",
      "L4": "+2 Firewall [ally], +1 per Heat [you] · T0",
      "L5": "+3 Firewall [ally], +2 per Heat [you] · T0"
     },
     "flavor": "Your firewall grafts onto a friend."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Heatsink",
     "category": "Defense",
     "lane": "Proxy Daemons — spectral guard",
     "tiers": {
      "L2": "patch 1 [you], +1 per Heat [you] · T0",
      "L3": "+1 Proxy, patch 2 [you], +1 per Heat [you] · T0",
      "L4": "+1 Proxy, patch 3 [you], +2 per Heat [you] · T0",
      "L5": "+2 Proxy, patch 3 [you], ignore next hit [you], +2 per Heat [you] · T0"
     },
     "flavor": "Proxy daemons take the blow; you recover behind them."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Heatsink",
     "category": "Defense",
     "lane": "Honeypot Mirror — draw the blow",
     "tiers": {
      "L2": "+1 Firewall [you], +1 per Heat [you], Bait · T5",
      "L3": "+2 Firewall [you], +1 per Heat [you], Bait · T5",
      "L4": "+2 Firewall [you], +2 per Heat [you], Bait · T5",
      "L5": "+3 Firewall [you], +2 per Heat [you], Bait · T5"
     },
     "flavor": "The open port draws it in."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Datamine",
     "category": "Experience",
     "lane": "Crash Logs — Cred scaling",
     "tiers": {
      "L2": "+1 Cred [you] — or +2 if you hold any Heat · T3",
      "L3": "+1 Cred [you], +1 per Heat [you] · T3",
      "L4": "+1 Cred [you], +1 per Heat [you] · T3",
      "L5": "+1 Cred [you], +2 per Heat [you] · T3"
     },
     "flavor": "Every crash is a lesson."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Datamine",
     "category": "Experience",
     "lane": "Batch Job — the blood ritual",
     "tiers": {
      "L2": "Ritual: actions = your Heat; each menu option ×1 · T3",
      "L3": "Ritual: actions = your Heat; each menu option ×1 · T3",
      "L4": "Ritual: actions = your Heat; each menu option ×2 · T3",
      "L5": "Ritual: actions = your Heat + 3; each menu option ×3 · T3"
     },
     "flavor": "Menu, one per action: +1 Cred [ally] · +1 Cred [you] · +1 HACK [you, next] · +1 Heat [you]."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Datamine",
     "category": "Experience",
     "lane": "Botnet — share the lore",
     "tiers": {
      "L2": "+2 Cred [you] · T3",
      "L3": "+2 Cred [you], +1 Cred [ally] · T3",
      "L4": "+3 Cred [you], +2 Cred [ally] · T3",
      "L5": "+4 Cred [you], +2 Cred [each ally] · T3"
     },
     "flavor": "The botnet grows together."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Overclock",
     "category": "Experience",
     "lane": "Overclock — ramp",
     "tiers": {
      "L2": "Heat 1 [you], +1 Cred [you] · T3",
      "L3": "Heat 2 [you], +1 Cred [you] · T3",
      "L4": "Heat 2 [you], +3 Cred [you] · T3",
      "L5": "Heat 3 [you], +5 Cred [you], +2 Cred [ally] · T3"
     },
     "flavor": "Pay in heat for power."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Overclock",
     "category": "Experience",
     "lane": "Failover — give your blood",
     "tiers": {
      "L2": "spend all Heat [you] → patch [ally] equal to 2× the amount spent · T2",
      "L3": "spend all Heat [you] → patch [ally] equal to 2× the amount spent + 2 · T2",
      "L4": "spend all Heat [you] → patch [ally] equal to 3× the amount spent · T3",
      "L5": "spend all Heat [you] → patch [ally] equal to 3× the amount spent + 3 · T3"
     },
     "flavor": "Empty your core to save a friend."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Overclock",
     "category": "Experience",
     "lane": "Mesh — shared blood",
     "tiers": {
      "L2": "Heat 1 [all]; HACK [ICE] = the party's total Heat; patch [all] each = their own Heat · T3",
      "L3": "Heat 1 [you]; HACK [ICE] = the party's total Heat; patch [all] each = their own Heat · T3",
      "L4": "Heat 1 [all]; HACK [ICE] = 2× the party's total Heat; patch [all] each = 2× their own Heat · T4",
      "L5": "HACK [ICE] = 3× the party's total Heat; patch [all] each = 3× their own Heat · T5"
     },
     "flavor": "One mesh, one fault, one recovery."
    }
   ]
  },
  {
   "name": "Operator",
   "baseHP": 8,
   "baseKit": [
    {
     "color": "🔴R",
     "skill": "Push",
     "effect": "HACK 3 [ICE]",
     "peril": 2,
     "category": "Health"
    },
    {
     "color": "🟠O",
     "skill": "Sync",
     "effect": "HACK 2 [ICE], +1 HACK [ally, next]",
     "peril": 3,
     "category": "Health"
    },
    {
     "color": "🟢G",
     "skill": "Cover",
     "effect": "+1 Firewall [ally]",
     "peril": 1,
     "category": "Defense"
    },
    {
     "color": "🔵B",
     "skill": "Bastion",
     "effect": "Bait, +2 Firewall [you]",
     "peril": 5,
     "category": "Defense"
    },
    {
     "color": "🟡Y",
     "skill": "Direct",
     "effect": "+1 Cred [ally]",
     "peril": 3,
     "category": "Experience"
    },
    {
     "color": "🟣P",
     "skill": "Broadcast",
     "effect": "+1 Cred [each ally]",
     "peril": 3,
     "category": "Experience"
    }
   ],
   "lanes": [
    {
     "colorClass": "red",
     "skill": "🔴R Push",
     "category": "Health",
     "lane": "Point Man — clean steel",
     "tiers": {
      "L2": "HACK 4 [ICE] · T3",
      "L3": "HACK 5 [ICE] · T3",
      "L4": "HACK 6 [ICE] · T4",
      "L5": "HACK 7 [ICE] · T4"
     },
     "flavor": "She runs point."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Sync",
     "category": "Health",
     "lane": "Rally — open the swing",
     "tiers": {
      "L2": "HACK 2 [ICE], +1 HACK [each ally, next] · T3",
      "L3": "HACK 2 [ICE], +2 HACK [each ally, next] · T4",
      "L4": "HACK 3 [ICE], +2 HACK [each ally, next] · T4",
      "L5": "HACK 3 [ICE], +3 HACK [each ally, next] · T5"
     },
     "flavor": "\"Now — hit them!\" The whole party swings harder."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Push",
     "category": "Health",
     "lane": "Killswitch — damage deep",
     "tiers": {
      "L2": "Heat 1 [ICE] if it has none; HACK 3 [ICE], +1 per Heat on [ICE] · T3",
      "L3": "Heat 1 [ICE] if it has none; HACK 4 [ICE], +1 per Heat on [ICE] · T3",
      "L4": "Heat 1 [ICE] if it has none; HACK 4 [ICE], +2 per Heat on [ICE] · T3",
      "L5": "Heat 1 [ICE] if it has none; HACK 5 [ICE], +2 per Heat on [ICE] · T4"
     },
     "flavor": "Cashes in every fault the crew has opened."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Sync",
     "category": "Health",
     "lane": "Alarm — soften the line",
     "tiers": {
      "L2": "HACK 3 [ICE] — or HACK 5 if you're the highest Trace · T2",
      "L3": "HACK 4 [ICE] — or HACK 6 if you're the highest Trace · T3",
      "L4": "HACK 4 [ICE] — or HACK 6 if you're the highest Trace · T3",
      "L5": "HACK 5 [ICE] — or HACK 7 if you're the highest Trace · T3"
     },
     "flavor": "The alarm breaks its logic."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Push",
     "category": "Health",
     "lane": "Root Crack — team swing setup",
     "tiers": {
      "L2": "HACK 4 [ICE], −1 Firewall [ICE] · T3",
      "L3": "HACK 4 [ICE], −2 Firewall [ICE] · T3",
      "L4": "HACK 5 [ICE], −2 Firewall [ICE] · T3",
      "L5": "HACK 6 [ICE], −3 Firewall [ICE] · T4"
     },
     "flavor": "Crack the firewall; the crew pours through."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Sync",
     "category": "Health",
     "lane": "Press — keep the pressure",
     "tiers": {
      "L2": "HACK 1 [ICE], +3 Firewall [you] · T3",
      "L3": "HACK 1 [ICE], +4 Firewall [you] · T3",
      "L4": "HACK 3 [ICE], +4 Firewall [you] · T4",
      "L5": "HACK 5 [ICE], +5 Firewall [you] · T5"
     },
     "flavor": "Lock the port and hold the line."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Cover",
     "category": "Defense",
     "lane": "Guard — cover an ally",
     "tiers": {
      "L2": "+1 Firewall [ally] · T1",
      "L3": "+2 Firewall [ally] · T1",
      "L4": "+2 Firewall [ally] · T1",
      "L5": "+3 Firewall [ally] · T1"
     },
     "flavor": "She jumps in front."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Bastion",
     "category": "Defense",
     "lane": "Bulwark — eat the hit",
     "tiers": {
      "L2": "Bait, +2 Firewall [you] · T5",
      "L3": "Bait, +3 Firewall [you] · T5",
      "L4": "Bait, +3 Firewall [you] · T5",
      "L5": "Bait, +4 Firewall [you], ignore next hit [you] · T5"
     },
     "flavor": "\"Me first.\""
    },
    {
     "colorClass": "green",
     "skill": "🟢G Cover",
     "category": "Defense",
     "lane": "Banner — shield the party",
     "tiers": {
      "L2": "+1 Firewall [each ally] · T1",
      "L3": "+1 Firewall [each ally] · T1",
      "L4": "+2 Firewall [each ally] · T1",
      "L5": "+2 Firewall [each ally] · T1"
     },
     "flavor": "Signal up, the whole crew stands taller."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Bastion",
     "category": "Defense",
     "lane": "Mend — tend the fallen",
     "tiers": {
      "L2": "patch 4 [ally] · T2",
      "L3": "patch 5 [ally] · T3",
      "L4": "patch 6 [ally] · T3",
      "L5": "patch 7 [ally] · T4"
     },
     "flavor": "A good handler keeps the crew online."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Cover",
     "category": "Defense",
     "lane": "Hold the Line — mend the ranks",
     "tiers": {
      "L2": "patch 1 [each ally] · T3",
      "L3": "patch 2 [each ally] · T4",
      "L4": "patch 2 [each ally] · T4",
      "L5": "patch 3 [each ally] · T5"
     },
     "flavor": "Steadies the whole crew at once."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Bastion",
     "category": "Defense",
     "lane": "Last Stand — dig in",
     "tiers": {
      "L2": "Bait, +2 Firewall [you], +1 HACK [each ally, next] · T5",
      "L3": "Bait, +3 Firewall [you], +2 HACK [each ally, next] · T5",
      "L4": "Bait, +4 Firewall [you], +2 HACK [each ally, next] · T5",
      "L5": "Bait, +4 Firewall [you], ignore next hit [you], +3 HACK [each ally, next] · T5"
     },
     "flavor": "Immovable — and the crew strikes past her."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Direct",
     "category": "Experience",
     "lane": "Command — sharpen an ally",
     "tiers": {
      "L2": "+1 Cred [ally] · T3",
      "L3": "+2 Cred [ally] · T3",
      "L4": "+2 Cred [ally] · T3",
      "L5": "+3 Cred [ally] · T3"
     },
     "flavor": "She sees the lesson in every run."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Broadcast",
     "category": "Experience",
     "lane": "Broadcast — feed the party",
     "tiers": {
      "L2": "+1 Cred [each ally] · T3",
      "L3": "+1 Cred [each ally] · T3",
      "L4": "+2 Cred [each ally] · T3",
      "L5": "+2 Cred [each ally] · T3"
     },
     "flavor": "One broadcast, the whole crew levels."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Direct",
     "category": "Experience",
     "lane": "Inspire — Cred + edge",
     "tiers": {
      "L2": "+2 Cred [you] — or +3 if an ally attacked before you · T3",
      "L3": "+2 Cred [you] — or +3 if an ally attacked before you · T3",
      "L4": "+3 Cred [you] — or +4 if an ally attacked before you · T3",
      "L5": "+3 Cred [you] — or +5 if an ally attacked before you · T3"
     },
     "flavor": "Confidence makes them dangerous."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Broadcast",
     "category": "Experience",
     "lane": "Drillmaster — Cred + ward",
     "tiers": {
      "L2": "+1 Firewall [ally] — or +2 if you share that ally's Trace · T1",
      "L3": "+2 Firewall [ally] — or +3 if you share that ally's Trace · T1",
      "L4": "+2 Firewall [ally] — or +3 if you share that ally's Trace · T1",
      "L5": "+3 Firewall [ally] — or +4 if you share that ally's Trace · T1"
     },
     "flavor": "She trains them to survive and learn."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Direct",
     "category": "Experience",
     "lane": "Field Promotion — invest deep",
     "tiers": {
      "L2": "+2 Cred [ally] — or +3 if that ally is at higher Trace · T3",
      "L3": "+3 Cred [ally] — or +4 if that ally is at higher Trace · T3",
      "L4": "+3 Cred [ally] — or +4 if that ally is at higher Trace · T3",
      "L5": "+4 Cred [ally] — or +5 if that ally is at higher Trace · T3"
     },
     "flavor": "She builds the next operator."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Broadcast",
     "category": "Experience",
     "lane": "Hype Reel — rouse them all",
     "tiers": {
      "L2": "+1 Cred [ally] — or +2 if that ally was injured last turn · T3",
      "L3": "+1 Cred [each ally] — or +2 to any ally injured last turn · T3",
      "L4": "+2 Cred [each ally] — or +3 to any ally injured last turn · T3",
      "L5": "+3 Cred [each ally] — or +6 to any ally injured last turn · T3"
     },
     "flavor": "The signal that wins runs."
    }
   ]
  },
  {
   "name": "Saboteur",
   "baseHP": 7,
   "baseKit": [
    {
     "color": "🔴R",
     "skill": "Logicbomb",
     "effect": "HACK 2 + Heat 1 [ICE]",
     "peril": 2,
     "category": "Health"
    },
    {
     "color": "🟠O",
     "skill": "Choke",
     "effect": "−1 Attack [ICE, round] + HACK 1 [ICE]",
     "peril": 1,
     "category": "Health"
    },
    {
     "color": "🟢G",
     "skill": "Harden",
     "effect": "+1 Firewall [you], patch 2 [you]",
     "peril": 0,
     "category": "Defense"
    },
    {
     "color": "🔵B",
     "skill": "Buffer",
     "effect": "+1 Lockdown",
     "peril": 0,
     "category": "Defense"
    },
    {
     "color": "🟡Y",
     "skill": "Tinker",
     "effect": "+1 Cred [you]",
     "peril": 3,
     "category": "Experience"
    },
    {
     "color": "🟣P",
     "skill": "Sabotage",
     "effect": "+1 Cred [you], −1 Attack [ICE, round]",
     "peril": 3,
     "category": "Experience"
    }
   ],
   "lanes": [
    {
     "colorClass": "red",
     "skill": "🔴R Logicbomb",
     "category": "Health",
     "lane": "Caltrops — heat mines",
     "tiers": {
      "L2": "HACK 2 + Heat 1 [ICE] · T2",
      "L3": "HACK 3 + Heat 2 [ICE] · T3",
      "L4": "HACK 3 + Heat 3 [ICE] · T3",
      "L5": "HACK 4 + Heat 4 [ICE] · T4"
     },
     "flavor": "Step here and heat."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Choke",
     "category": "Health",
     "lane": "Snare — weaken the daemon",
     "tiers": {
      "L2": "−1 Attack [ICE, next] — or −2 if the ICE is Compromised · T1",
      "L3": "−1 Attack [ICE, next] — or −2 if the ICE is Compromised · T1",
      "L4": "−2 Attack [ICE, next] — or −3 if the ICE is Compromised · T1",
      "L5": "−2 Attack [ICE, next] — or −3 if the ICE is Compromised · T1"
     },
     "flavor": "Tangle the legs, blunt the claws."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Logicbomb",
     "category": "Health",
     "lane": "Demolition — delayed payoff",
     "tiers": {
      "L2": "HACK 5 [ICE] — or HACK 7 if an ally attacked before you · T3",
      "L3": "HACK 6 [ICE] — or HACK 8 if an ally attacked before you · T4",
      "L4": "HACK 6 [ICE] — or HACK 9 if an ally attacked before you · T4",
      "L5": "HACK 6 [ICE] — or HACK 9 if an ally attacked before you · T4"
     },
     "flavor": "Light the fuse and run."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Choke",
     "category": "Health",
     "lane": "Hobble — stacked snares",
     "tiers": {
      "L2": "−2 Attack [ICE, next] — or −3 if an ally attacked before you · T1",
      "L3": "−2 Attack [ICE, next] — or −3 if an ally attacked before you · T1",
      "L4": "−3 Attack [ICE, next] — or −4 if an ally attacked before you · T1",
      "L5": "−3 Attack [ICE, next] — or −4 if an ally attacked before you · T1"
     },
     "flavor": "Every step costs it more."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Logicbomb",
     "category": "Health",
     "lane": "Pit — heavy spike",
     "tiers": {
      "L2": "HACK 3 + Heat 1 [ICE] · T3",
      "L3": "HACK 4 + Heat 2 [ICE] · T3",
      "L4": "HACK 5 + Heat 2 [ICE] · T4",
      "L5": "HACK 6 + Heat 3 [ICE] · T4"
     },
     "flavor": "The floor gives way."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Choke",
     "category": "Health",
     "lane": "Demolition Charge — wired snare",
     "tiers": {
      "L2": "HACK 6 [ICE] — or HACK 8 if the ICE is Compromised · T4",
      "L3": "HACK 7 [ICE] — or HACK 10 if the ICE is Compromised · T4",
      "L4": "HACK 8 [ICE] — or HACK 11 if the ICE is Compromised · T4",
      "L5": "HACK 8 [ICE] — or HACK 11 if the ICE is Compromised · T4"
     },
     "flavor": "The biggest blast leaves it limping."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Harden",
     "category": "Defense",
     "lane": "Barricade — dig in",
     "tiers": {
      "L2": "+1 Firewall [you], patch 2 [you] · T0",
      "L3": "+2 Firewall [you], patch 3 [you] · T0",
      "L4": "+3 Firewall [you], patch 4 [you] · T0",
      "L5": "+3 Firewall [you], patch 5 [you] · T0"
     },
     "flavor": "Sandbags and a deep breath."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Buffer",
     "category": "Defense",
     "lane": "Delay — buy the party time",
     "tiers": {
      "L2": "+1 Lockdown · T0",
      "L3": "+1 Lockdown, patch 2 [you] · T0",
      "L4": "+1 Lockdown · T0",
      "L5": "+1 Lockdown, +1 Firewall [you] · T0"
     },
     "flavor": "The clock waits for no one — except me."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Harden",
     "category": "Defense",
     "lane": "Bulwark — hard cover",
     "tiers": {
      "L2": "+1 Firewall [you], patch 1 [you] · T0",
      "L3": "+2 Firewall [you], Purge · T0",
      "L4": "+3 Firewall [you], patch 3 [you] · T0",
      "L5": "+3 Firewall [you], patch 4 [you], Purge · T0"
     },
     "flavor": "Nothing gets through the wall."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Buffer",
     "category": "Defense",
     "lane": "Stall — reset the clock",
     "tiers": {
      "L2": "+1 Lockdown · T0",
      "L3": "+1 Lockdown, +1 Firewall [you] · T0",
      "L4": "+1 Lockdown, patch 1 [you] · T0",
      "L5": "+1 Lockdown, patch 2 [you], +1 Firewall [you] · T0"
     },
     "flavor": "One more round. Always one more round."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Harden",
     "category": "Defense",
     "lane": "Minefield — perimeter aura",
     "tiers": {
      "L2": "+1 Firewall [you], −1 Attack [ICE, round] · T1",
      "L3": "+2 Firewall [you], −1 Attack [ICE, round] · T1",
      "L4": "+2 Firewall [you], −1 Attack [ICE, perm] · T1",
      "L5": "+3 Firewall [you], −1 Attack [ICE, perm] · T1"
     },
     "flavor": "Ring the camp in iron and powder."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Buffer",
     "category": "Defense",
     "lane": "Forewarning — guarded time",
     "tiers": {
      "L2": "+1 Firewall [you] — or +2 if you were hit since your last turn · T0",
      "L3": "+2 Firewall [you] — or +3 if you were hit since your last turn · T0",
      "L4": "+2 Firewall [you] — or +4 if you were hit since your last turn · T0",
      "L5": "+3 Firewall [you] — or +4 if you were hit since your last turn · T0"
     },
     "flavor": "I saw it coming, so we lived."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Tinker",
     "category": "Experience",
     "lane": "Tinker — safe salvage",
     "tiers": {
      "L2": "+2 Cred [you] · T3",
      "L3": "+3 Cred [you] · T3",
      "L4": "+4 Cred [you] · T3",
      "L5": "+5 Cred [you] · T3"
     },
     "flavor": "Scrap becomes spare parts."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Sabotage",
     "category": "Experience",
     "lane": "Sabotage — learn while you cripple",
     "tiers": {
      "L2": "+2 Cred [you] — or +3 if you're the lowest Trace · T3",
      "L3": "+3 Cred [you] — or +4 if you're the lowest Trace · T3",
      "L4": "+3 Cred [you] — or +4 if you're the lowest Trace · T3",
      "L5": "+3 Cred [you] — or +5 if you're the lowest Trace · T3"
     },
     "flavor": "Take notes on what you break."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Tinker",
     "category": "Experience",
     "lane": "Scavenge — field study",
     "tiers": {
      "L2": "+2 Cred [you] · T1",
      "L3": "+2 Cred [you], patch 2 [you] · T1",
      "L4": "+3 Cred [you], patch 1 [you] · T1",
      "L5": "+4 Cred [you], patch 3 [you] · T1"
     },
     "flavor": "Pick the wreckage clean."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Sabotage",
     "category": "Experience",
     "lane": "Detonate — rigged study",
     "tiers": {
      "L2": "+2 Cred [you], HACK 2 [ICE] · T3",
      "L3": "+3 Cred [you], HACK 3 [ICE] · T3",
      "L4": "+3 Cred [you], HACK 4 [ICE], Heat 1 [ICE] · T4",
      "L5": "+4 Cred [you], HACK 5 [ICE], Heat 2 [ICE] · T4"
     },
     "flavor": "Knowledge with a detonator attached."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Tinker",
     "category": "Experience",
     "lane": "Stockpile — deep cache",
     "tiers": {
      "L2": "+3 Cred [you] · T3",
      "L3": "+4 Cred [you] · T3",
      "L4": "+4 Cred [you], +1 Firewall [you] · T3",
      "L5": "+5 Cred [you], +1 Firewall [you] · T3"
     },
     "flavor": "Never burn your last charge."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Sabotage",
     "category": "Experience",
     "lane": "Detonate — control blast",
     "tiers": {
      "L2": "HACK 4 [ICE] — or HACK 6 if you're the highest Trace · T3",
      "L3": "HACK 5 [ICE] — or HACK 7 if you're the highest Trace · T3",
      "L4": "HACK 5 [ICE] — or HACK 8 if you're the highest Trace · T3",
      "L5": "HACK 5 [ICE] — or HACK 8 if you're the highest Trace · T3"
     },
     "flavor": "Blow the supports, watch it stumble."
    }
   ]
  },
  {
   "name": "Surge",
   "baseHP": 6,
   "baseKit": [
    {
     "color": "🔴R",
     "skill": "Spark",
     "effect": "HACK 3 [ICE]",
     "peril": 2,
     "category": "Health"
    },
    {
     "color": "🟠O",
     "skill": "Packetstorm",
     "effect": "HACK 2 [ICE] + 1 per Voltage, then +1 Voltage",
     "peril": 1,
     "category": "Health"
    },
    {
     "color": "🟢G",
     "skill": "Insulate",
     "effect": "+1 Firewall [you], patch 1 [you]",
     "peril": 0,
     "category": "Defense"
    },
    {
     "color": "🔵B",
     "skill": "Scramble",
     "effect": "Proxy 1",
     "peril": 1,
     "category": "Defense"
    },
    {
     "color": "🟡Y",
     "skill": "Study",
     "effect": "+1 Cred [you]",
     "peril": 3,
     "category": "Experience"
    },
    {
     "color": "🟣P",
     "skill": "Amp",
     "effect": "+1 Cred [you], +1 HACK [you, next]",
     "peril": 3,
     "category": "Experience"
    }
   ],
   "lanes": [
    {
     "colorClass": "red",
     "skill": "🔴R Spark",
     "category": "Health",
     "lane": "Jolt — raw single-target",
     "tiers": {
      "L2": "HACK 4 [ICE] · T3",
      "L3": "HACK 5 [ICE] · T3",
      "L4": "HACK 6 [ICE] · T4",
      "L5": "HACK 8 [ICE] · T4"
     },
     "flavor": "A single white-hot packet of voltage."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Packetstorm",
     "category": "Health",
     "lane": "Tempest — rolling thunder",
     "tiers": {
      "L2": "HACK 3 [ICE] + 1 per Voltage, then +1 Voltage · T2",
      "L3": "HACK 4 [ICE] + 1 per Voltage, then +1 Voltage · T3",
      "L4": "HACK 5 [ICE] + 1 per Voltage, then +1 Voltage · T3",
      "L5": "HACK 6 [ICE] + 1 per Voltage, then +2 Voltage · T4"
     },
     "flavor": "The charge builds with every strike."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Spark",
     "category": "Health",
     "lane": "Overload — backlash nuke",
     "tiers": {
      "L2": "HACK 7 [ICE], self-dmg 1 · T4",
      "L3": "HACK 9 [ICE], self-dmg 2 · T5",
      "L4": "HACK 11 [ICE], self-dmg 2 · T5",
      "L5": "HACK 13 [ICE], self-dmg 3 · T5"
     },
     "flavor": "Dump the whole capacitor and pay for it."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Packetstorm",
     "category": "Health",
     "lane": "Galvanize — overcharge",
     "tiers": {
      "L2": "HACK 2 [ICE] + 1 per Voltage, then +2 Voltage · T1",
      "L3": "HACK 3 [ICE] + 1 per Voltage, then +2 Voltage · T2",
      "L4": "HACK 3 [ICE] + 1 per Voltage, then +3 Voltage · T2",
      "L5": "HACK 4 [ICE] + 1 per Voltage, then +3 Voltage · T3"
     },
     "flavor": "Bank the charge fast — the payoff comes later."
    },
    {
     "colorClass": "red",
     "skill": "🔴R Spark",
     "category": "Health",
     "lane": "Overvolt — high-trace cannon",
     "tiers": {
      "L2": "HACK 4 [ICE] — or HACK 6 if you're the highest Trace · T3",
      "L3": "HACK 5 [ICE] — or HACK 7 if you're the highest Trace · T3",
      "L4": "HACK 6 [ICE] — or HACK 8 if you're the highest Trace · T4",
      "L5": "HACK 6 [ICE] — or HACK 9 if you're the highest Trace · T4"
     },
     "flavor": "The grid answers, and so does every ICE."
    },
    {
     "colorClass": "orange",
     "skill": "🟠O Packetstorm",
     "category": "Health",
     "lane": "Power Surge — heavy voltage",
     "tiers": {
      "L2": "HACK 3 [ICE] + 2 per Voltage, then +1 Voltage · T2",
      "L3": "HACK 4 [ICE] + 2 per Voltage, then +1 Voltage · T3",
      "L4": "HACK 5 [ICE] + 2 per Voltage, then +1 Voltage · T3",
      "L5": "HACK 6 [ICE] + 3 per Voltage, then +1 Voltage · T4"
     },
     "flavor": "Each banked charge lands twice as hard."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Insulate",
     "category": "Defense",
     "lane": "Ward — firewall & mend",
     "tiers": {
      "L2": "+1 Firewall [you], patch 2 [you] · T0",
      "L3": "+2 Firewall [you], patch 3 [you] · T0",
      "L4": "+2 Firewall [you], patch 4 [you] · T0",
      "L5": "+3 Firewall [you], patch 5 [you] · T0"
     },
     "flavor": "A thin shimmer of voltage keeps you standing."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Scramble",
     "category": "Defense",
     "lane": "Mist — proxy decoys",
     "tiers": {
      "L2": "Proxy 1 · T1",
      "L3": "Proxy 1, patch 1 [you] · T1",
      "L4": "Proxy 2 · T1",
      "L5": "Proxy 2, +1 Firewall [you] · T1"
     },
     "flavor": "Decoy signals of you scatter the ICE’s fire."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Insulate",
     "category": "Defense",
     "lane": "Live Wire — firewall & retaliate",
     "tiers": {
      "L2": "+1 Firewall [you], HACK 1 [ICE] · T1",
      "L3": "+2 Firewall [you], HACK 1 [ICE] · T1",
      "L4": "+2 Firewall [you], HACK 1 [ICE] · T1",
      "L5": "+3 Firewall [you], HACK 1 [ICE] · T1"
     },
     "flavor": "Touch the live wire and it bites back."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Scramble",
     "category": "Defense",
     "lane": "Ghost Copies — extra decoys",
     "tiers": {
      "L2": "Proxy 1 · T1",
      "L3": "Proxy 2 · T1",
      "L4": "Proxy 2, patch 1 [you] · T1",
      "L5": "Proxy 2, +1 Firewall [you] · T1"
     },
     "flavor": "More of you than the ICE can count."
    },
    {
     "colorClass": "green",
     "skill": "🟢G Insulate",
     "category": "Defense",
     "lane": "Trickle — mend & recover",
     "tiers": {
      "L2": "+1 Firewall [you], patch 2 [you] · T0",
      "L3": "+1 Firewall [you], patch 1 [you] · T0",
      "L4": "+2 Firewall [you], patch 3 [you] · T0",
      "L5": "+2 Firewall [you], patch 2 [you] · T0"
     },
     "flavor": "The buffer draws spent packets back to you."
    },
    {
     "colorClass": "blue",
     "skill": "🔵B Scramble",
     "category": "Defense",
     "lane": "Voltage Cloak — decoys & firewall",
     "tiers": {
      "L2": "Proxy 1 · T1",
      "L3": "Proxy 1, +1 Firewall [you] · T1",
      "L4": "Proxy 2 · T1",
      "L5": "Proxy 2, patch 2 [you] · T1"
     },
     "flavor": "A cloak of false signals wraps you."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Study",
     "category": "Experience",
     "lane": "Study — safe arcana",
     "tiers": {
      "L2": "+2 Cred [you] · T3",
      "L3": "+3 Cred [you] · T3",
      "L4": "+4 Cred [you] · T3",
      "L5": "+5 Cred [you] · T3"
     },
     "flavor": "Quiet hours bent over the source."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Amp",
     "category": "Experience",
     "lane": "Surge — charge-up",
     "tiers": {
      "L2": "+2 Cred [you], +1 HACK [you, next] · T3",
      "L3": "+3 Cred [you], +1 HACK [you, next] · T3",
      "L4": "+4 Cred [you], +1 HACK [you, next] · T3",
      "L5": "+5 Cred [you], +1 HACK [you, next] · T3"
     },
     "flavor": "Power gathers behind the next call."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Study",
     "category": "Experience",
     "lane": "Insight — deeper study",
     "tiers": {
      "L2": "+2 Cred [you] — or +3 if you're the highest Trace · T3",
      "L3": "+2 Cred [you] — or +4 if you're the highest Trace · T3",
      "L4": "+3 Cred [you] — or +4 if you're the highest Trace · T3",
      "L5": "+3 Cred [you] — or +5 if you're the highest Trace · T3"
     },
     "flavor": "The pattern in the traffic starts to make sense."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Amp",
     "category": "Experience",
     "lane": "Channel — Cred & strike",
     "tiers": {
      "L2": "+2 Cred [you], HACK 3 [ICE] · T3",
      "L3": "+2 Cred [you], HACK 4 [ICE] · T3",
      "L4": "+3 Cred [you], HACK 5 [ICE] · T4",
      "L5": "+3 Cred [you], HACK 6 [ICE] · T4"
     },
     "flavor": "Learning and voltage in the same breath."
    },
    {
     "colorClass": "yellow",
     "skill": "🟡Y Study",
     "category": "Experience",
     "lane": "Focus — steady gains",
     "tiers": {
      "L2": "+2 Cred [you] — or +3 if you're the lowest Trace · T3",
      "L3": "+2 Cred [you] — or +4 if you're the lowest Trace · T3",
      "L4": "+3 Cred [you] — or +4 if you're the lowest Trace · T3",
      "L5": "+3 Cred [you] — or +5 if you're the lowest Trace · T3"
     },
     "flavor": "Eyes closed, counting the packets."
    },
    {
     "colorClass": "purple",
     "skill": "🟣P Amp",
     "category": "Experience",
     "lane": "Wire — surge & spark",
     "tiers": {
      "L2": "+1 HACK [you, next] — or +2 if you're the highest Trace · T1",
      "L3": "+1 HACK [you, next] — or +2 if you're the highest Trace · T1",
      "L4": "+2 HACK [you, next] — or +3 if you're the highest Trace · T1",
      "L5": "+2 HACK [you, next] — or +3 if you're the highest Trace · T1"
     },
     "flavor": "You become the wire the current runs through."
    }
   ]
  }
 ],
 "monsters": [
  {
   "name": "Watchdog",
   "badge": "",
   "tag": "Level 1 · the lull",
   "level": 1,
   "hp": 24,
   "attack": "7",
   "breach": 4,
   "ability": "No ability — learn the loop + your first level-up. <i>Built to feel easy — let them believe the system is this gentle.</i> <b>⚔ Best/Worst:</b> even for every class — the control fight.",
   "bounty": "Bounty: +3 Cred each",
   "auto": {}
  },
  {
   "name": "Packet Sniffer",
   "badge": "",
   "tag": "Level 2 · first taste",
   "level": 2,
   "hp": 33,
   "attack": "9",
   "breach": 4,
   "ability": "<b>Packet Injection:</b> also strikes the trace tier just below the highest. Teaches trace-spread — clustering everyone onto one line gets <b>two</b> lines hit. <b>⚔ Best:</b> trace-control & spread parties (Spoofer Coordinate, −trace). <b>Worst:</b> stack-one-decoy proxy plans — the second line still eats it.",
   "bounty": "Bounty: +4 Cred each",
   "auto": {
    "alsoBelow": true
   }
  },
  {
   "name": "Polymorphic Virus",
   "badge": "⚠ WALL",
   "tag": "Level 3 · the gut-punch",
   "level": 3,
   "hp": 46,
   "attack": "10",
   "breach": 4,
   "ability": "<b>Thorns 2</b> (first attacker each round gains 2 damage) <b>+ Malware</b> (round-end: highest-trace player gains 1 dead bit until purged/Rested). Win, but limp out — unless someone scrubs the rot. <b>⚔ Best:</b> cleansers (Sysadmin/Saboteur/Spoofer Chi Patch) + a tough opener to eat the thorn. <b>Worst:</b> parties with no purge — the malware snowballs.",
   "bounty": "Bounty: +5 Cred each",
   "auto": {
    "thorns": 2,
    "corruption": true
   }
  },
  {
   "name": "Countermeasure",
   "badge": "⛓ TAX",
   "tag": "Level 4 · the curve",
   "level": 4,
   "hp": 54,
   "attack": "12 +Firewall",
   "breach": 4,
   "armor": 2,
   "ability": "<b>Firewall Tithe:</b> Attack = 12 + <b>the party's total Firewall</b> (you still subtract your own when hit), and it wears <b>Firewall 2</b> of its own (your hits −2 unless pierced; Heat ignores it). Raising your Firewall arms it — the cure is acid, not iron. <b>⚔ Best (GREAT firewall):</b> firewall-pierce/melt — Sysadmin Corrosion pierces AND keeps you light — + no-firewall dilution (Spoofer) + suppressors (Sniper/Saboteur). <b>Worst:</b> firewall-stackers & team-firewall — Operator's Banner, Overclock's Thick Hide and Saboteur's Barricade feed the tithe.",
   "bounty": "Bounty: +6 Cred each",
   "auto": {
    "atkFormula": "armorTithe",
    "atkBase": 12
   }
  },
  {
   "name": "Total System Crash",
   "badge": "★ BOSS · TAX",
   "tag": "Level 5 · the squeeze",
   "level": 5,
   "hp": 64,
   "attack": "7 / 2×P",
   "breach": 5,
   "ability": "<b>System Flood:</b> no single attack — <b>EVERY player</b> takes the <b>higher of 7 or 2× their Trace</b> as a separate hit (Firewall applies; <b>Un-splittable</b> — Proxies and trace-ties do nothing). <b>Rising Load:</b> the floor climbs <b>+2 each round</b> (7→9→11…). <b>⚔ Best:</b> suppressors (the floor obeys −Attack) + mass-healers + Lockdown-buyers (Saboteur/Sniper/Sysadmin). <b>Worst:</b> proxy/dilution & lone cannons — they eat the raw 7+ to the face.",
   "bounty": "Beat it → you WIN.",
   "auto": {
    "tidalWrath": true,
    "floor": 7,
    "perilMult": 2,
    "floorClimb": 2
   }
  },
  {
   "name": "Port Scanner",
   "badge": "",
   "tag": "Level 1 · the lull",
   "level": 1,
   "hp": 20,
   "attack": "7",
   "breach": 4,
   "ability": "No ability — a snapping frost-whelp with thin hide. Dies fast: a clean race that rewards opening big. <b>⚔ Best:</b> burst & nukers (end it round 1–2: BruteForce Charge, Surge Bolt/Overload, Overclock Sacrifice). <b>Worst:</b> slow ramp/DoT builds — it's dead before they spin up.",
   "bounty": "Bounty: +3 Cred each",
   "auto": {}
  },
  {
   "name": "Trace Routine",
   "badge": "",
   "tag": "Level 1 · the lull",
   "level": 1,
   "hp": 26,
   "attack": "6+",
   "breach": 4,
   "ability": "<b>Ramp:</b> gains <b>+1 Attack at the end of every round</b> (6→7→8…). The gentle teacher for the <b>Lockdown clock</b> — dawdle and the easy fight stops being easy. <b>⚔ Best:</b> suppressors & time-buyers (blunt the climb) and burst (end it early). <b>Worst:</b> slow ramp/Voltage — the clock outpaces them.",
   "bounty": "Bounty: +3 Cred each",
   "auto": {
    "enragePerRound": 1
   }
  },
  {
   "name": "Honeypot",
   "badge": "",
   "tag": "Level 2 · first taste",
   "level": 2,
   "hp": 30,
   "attack": "9",
   "breach": 4,
   "ability": "<b>Honeypot Burn:</b> the <b>first character to attack it each round gains 1 damage</b> (Thorns 1). A gentle first taste — mind <i>who</i> swings first. <b>⚔ Best:</b> high-HP/lifesteal openers (Overclock) + ranged attackers (Sniper/Surge) who can let the bruiser open. <b>Worst:</b> squishy melee forced to swing first.",
   "bounty": "Bounty: +4 Cred each",
   "auto": {
    "thorns": 1
   }
  },
  {
   "name": "Data Vault",
   "badge": "",
   "tag": "Level 2 · first taste",
   "level": 2,
   "hp": 40,
   "attack": "7",
   "breach": 5,
   "ability": "<b>Deep Buffer:</b> no special strike — just a deep well of HP behind a modest bite. The longer it lives, the more your ramp and heat compound. <b>⚔ Best:</b> Voltage/ramp (Surge) + Heat/DoT (Saboteur/Sniper/Overclock) + proxy dilution — slow value pays off. <b>Worst:</b> pure one-shot burst — overkill is wasted and the fight drags.",
   "bounty": "Bounty: +4 Cred each",
   "auto": {}
  },
  {
   "name": "DDoS Node",
   "badge": "⚠ WALL",
   "tag": "Level 3 · the gut-punch",
   "level": 3,
   "hp": 46,
   "attack": "7",
   "breach": 4,
   "ability": "<b>Broadcast Storm:</b> its attack is <b>party-wide</b> — <b>every</b> character takes 7 (Firewall applies; cannot be split or diluted — Proxies and trace-ties do nothing). No safe line; everyone bleeds every round. <b>⚔ Best:</b> mass-healers (Sysadmin Triage Field) + team-firewall (Operator Banner, Sysadmin Ward). <b>Worst:</b> proxy/dilution builds (Spoofer/Surge) & lone glass cannons — no decoy saves them.",
   "bounty": "Bounty: +5 Cred each",
   "auto": {
    "partyWide": true
   }
  },
  {
   "name": "Kernel Guardian",
   "badge": "⚠ WALL",
   "tag": "Level 3 · the gut-punch",
   "level": 3,
   "hp": 48,
   "attack": "11",
   "breach": 4,
   "ability": "<b>Kernel Smash:</b> its blow is <b>Un-splittable</b> — Proxies and trace-ties do nothing; everyone on the highest-trace line takes the <b>full 11</b> (Firewall applies). Someone has to actually stand in front of it. <b>⚔ Best:</b> high-HP tanks, taunt+firewall (Operator Bulwark) & lifesteal (Overclock/BruteForce eat it and live). <b>Worst:</b> proxy casters — dilution is dead weight here. <i>(Preview of the L4 Colossus.)</i>",
   "bounty": "Bounty: +5 Cred each",
   "auto": {
    "unsplit": true
   }
  },
  {
   "name": "Mainframe Sentinel",
   "badge": "⛓ TAX",
   "tag": "Level 4 · the curve",
   "level": 4,
   "hp": 60,
   "attack": "13",
   "breach": 4,
   "armor": 3,
   "ability": "<b>Root Crush:</b> <b>Un-splittable</b> — the highest-trace line takes the full <b>13</b> (Firewall applies); Proxies and trace-ties do nothing. A brick wall front and back: <b>Firewall 3</b> blunts every hit by 3 unless pierced (Heat ignores it). <b>⚔ Best (GREAT firewall):</b> tanks + lifesteal to survive the blow, AND big single hits / firewall-pierce to crack the plate (Overclock ignore-ALL Cleave, Sniper Marksman, Sysadmin Corrosion). <b>Worst:</b> proxy casters & small-chip attackers — neither dilutes the blow nor beats the plate.",
   "bounty": "Bounty: +6 Cred each",
   "auto": {
    "unsplit": true
   }
  },
  {
   "name": "Lockdown Protocol",
   "badge": "⛓ TAX",
   "tag": "Level 4 · the curve",
   "level": 4,
   "hp": 52,
   "attack": "8+",
   "breach": 4,
   "ability": "<b>Escalating Alarm:</b> <b>party-wide</b> AND <b>climbs +1 every round</b> (8→9→10…) — everyone takes it, Firewall applies, no splitting. A tax on time. <b>⚔ Best:</b> mass-patch + team-firewall + suppression/Lockdown-buy (Sysadmin/Operator/Saboteur/Sniper) — race and blunt the climb. <b>Worst:</b> proxy builds & slow ramp (Surge) — the climb out-scales them.",
   "bounty": "Bounty: +6 Cred each",
   "auto": {
    "partyWide": true,
    "enragePerRound": 1
   }
  },
  {
   "name": "The Gibson",
   "badge": "★ BOSS",
   "tag": "Level 5 · the squeeze",
   "level": 5,
   "hp": 66,
   "attack": "11+",
   "breach": 5,
   "armor": 3,
   "ability": "<b>Lockdown Reign + Hardened Shell:</b> <b>Un-splittable</b> (highest-trace line takes the full hit, Firewall applies), Attack <b>climbs +2/round</b> (11→13→15…) AND its <b>Firewall hardens +1 each round</b> (3→4→5…; Heat ignores it). The longer it lives, the more impenetrable it gets — crack it early or never. <b>⚔ Best (AMAZING firewall):</b> firewall-pierce is king (Overclock ignore-ALL, Sniper Marksman, Sysadmin Corrosion) + a tank to stand in front + suppressors to cap the climb + Operator buffing the alpha. <b>Worst:</b> proxy casters, small-chip & slow ramp — out-plated and out-scaled every round.",
   "bounty": "Beat it → you WIN.",
   "auto": {
    "unsplit": true,
    "enragePerRound": 2,
    "armorClimb": 1
   }
  },
  {
   "name": "Da Vinci Worm",
   "badge": "★ BOSS",
   "tag": "Level 5 · the squeeze",
   "level": 5,
   "hp": 70,
   "attack": "9+",
   "breach": 5,
   "ability": "<b>Total Wipe:</b> <b>party-wide AND Un-splittable</b> — <b>every</b> character takes the full hit (Firewall applies; nothing dilutes), climbing <b>+2 every round</b> (9→11→13…). No safe trace, no shared shield, no decoy. <b>⚔ Best:</b> mass-patch + team-firewall + suppression — the only mitigation left (Sysadmin/Operator/Sniper/Saboteur). <b>Worst:</b> proxys, lone cannons & self-harm builds (Overclock Sacrifice, Surge Overload) — you can't afford to heat yourself when everyone's already taking it.",
   "bounty": "Beat it → you WIN.",
   "auto": {
    "partyWide": true,
    "unsplit": true,
    "enragePerRound": 2
   }
  }
 ],
 "stat": {
  "Health": {
   "label": "max HP",
   "icon": "❤",
   "perLevel": 2,
   "fromBase": true
  },
  "Defense": {
   "label": "Firewall",
   "icon": "🛡",
   "perLevel": 1,
   "fromBase": false
  },
  "Experience": {
   "label": "Cred bounty",
   "icon": "✨",
   "perLevel": 1,
   "fromBase": false
  }
 },
 "levelCost": {
  "Health": {
   "2": 2,
   "3": 4,
   "4": 8,
   "5": 16
  },
  "Defense": {
   "2": 2,
   "3": 4,
   "4": 8,
   "5": 16
  },
  "Experience": {
   "2": 3,
   "3": 5,
   "4": 10,
   "5": 17
  }
 }
};
