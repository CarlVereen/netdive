/* NETDIVE reskin — transforms the copied RUNEDELVE files into the hacker theme.
   Runs on the NETDIVE copies only; never touches the RUNEDELVE originals.
   Safety model:
   - Player skill effect text is DISPLAY-ONLY (trackers use manual steppers), so mechanical
     keywords in the data are safe to rename for display.
   - Monster ability regex triggers (every player / un-splittable / lowest / two highest) and
     all structured `auto` keys are PRESERVED untouched.
   - JSON structural keys ("peril","armor","breach","corruption","monsters") are sentinel-protected
     before lowercase mechanical replacements, then restored.
   - Trackers (with live JS) get only capitalized/display-safe replacements so lowercase JS
     identifiers (peril, atk, bleedM, staticM, armorMap, phantoms, cube...) stay intact.
*/
const fs = require('fs');
const path = require('path');
const DIR = __dirname;

// ---------- CLASS NAMES (global, whole-word; + auto UPPERCASE header variant) ----------
const classMap = {
  'Lancer':'BruteForce', 'Sensei':'Spoofer', 'Medic':'Sysadmin', 'Hunter':'Sniper',
  'Bloodreaver':'Overclock', 'Warlord':'Operator', 'Sapper':'Saboteur', 'Stormcaller':'Surge'
};

// ---------- BASE SKILL NAMES (scoped to "skill": lines only) ----------
const skillMap = {
  // multi-word first
  'Treat Wounds':'Repair', 'Create Illusion':'Spoof', 'Acid Vial':'Exploit',
  'Spray Poison':'Inject', 'Distribute Bandages':'Rollout', 'Spike Trap':'Logicbomb',
  // single word
  'Spear':'Ping','Charge':'Flood','Spar':'Peer','Practice':'Grind','Jab':'Poke',
  'Fists':'Script','Feint':'Bluff','Instruct':'Brief','Triage':'Triage',
  'Bow':'Probe','Envenom':'Throttle','Provoke':'Honeypot','Ensnare':'Tarpit',
  'Bloodbolt':'Heatspike','Rend':'Fry','Siphon':'Vent','Clot':'Heatsink',
  'Bloodlore':'Datamine','Bloodrite':'Overclock','Strike':'Push','Rally':'Sync',
  'Guard':'Cover','Bulwark':'Bastion','Command':'Direct','Warhorn':'Broadcast',
  'Snare':'Choke','Barricade':'Harden','Delay':'Buffer','Tinker':'Tinker',
  'Sabotage':'Sabotage','Spark':'Spark','Tempest':'Packetstorm','Ward':'Insulate',
  'Mist':'Scramble','Study':'Study','Surge':'Amp'
};

// ---------- LANE PREFIX RESKIN (scoped to "lane": lines; only overtly-fantasy prefixes) ----------
const lanePrefixMap = {
  // Overclock (ex-Bloodreaver) blood -> heat/data
  'Bloodbolt':'Heatspike','Crimson Lance':'Ion Lance','Rupture Bolt':'Vent & Fire',
  'Twin Wound':'Double Fault','Contagion':'Infect','Coagulate':'Detonate Cache',
  'Clot Over':'Heatsink','Convert':'Recycle','Bloodfeast':'Leech','Hemoplate':'Firewall Graft',
  'Blood Wraiths':'Proxy Daemons','Blood Mirror':'Honeypot Mirror','Pain Teaches':'Crash Logs',
  'Field Ritual':'Batch Job','Coven':'Botnet','Open the Vein':'Overclock','Transfusion':'Failover',
  'Blood Bond':'Mesh',
  // Operator (ex-Warlord)
  'Vanguard':'Point Man','Bloodied Edge':'Killswitch','Warcry':'Alarm','Cleave':'Root Crack',
  'Warhorn':'Broadcast','Anthem':'Hype Reel','Chaplain':'Backup Op','Warleader':'Handler',
  // Spoofer (ex-Sensei)
  'Iron Palm':'Cold Read','Chi Heal':'Self Patch','Bewilder':'Jam','Mirage':'Fork Bomb',
  'Smoke':'Smokescreen','Zen':'Deep Focus','Misdirect':'Redirect',
  // Sysadmin (ex-Medic)
  'Plague':'Ransomware','Miasma':'Aura Firewall','Triage Field':'Mass Patch','Lifegiver':'Failover',
  'First Aid':'Hotfix','Inspire Recovery':'Restore Point','Corrosion':'Rootkit','Solvent':'Debug',
  // Sniper (ex-Hunter)
  'Toxic Arrow':'Payload','Piercing Shot':'Injection','Hemotoxin':'Killproc','Crippling Shot':'Throttle Shot',
  'Goad':'Bait','Camouflage':'Cloak','Field Dressing':'Hotfix','Snare Shot':'Tarpit Shot',
  // Surge (ex-Stormcaller)
  'Bolt':'Jolt','Smite':'Overvolt','Thunderhead':'Power Surge','Stormshield':'Live Wire',
  'Glimmer':'Trickle','Shroud':'Static Cloak','Veil':'Ghost Copies','Conduit':'Wire',
  // Lancer -> BruteForce
  'Berserker':'Brute Force','Vampiric':'Leech','Skirmish':'Probe','Mender':'Self Repair',
  'Mentor':'Pair Up','Field Surgeon':'Self Patch','Chaplain2':'x'
};

// ---------- MONSTER NAMES (global, whole-word) ----------
const monsterNameMap = {
  'Gnarled Brute':'Watchdog','Bog Fisher':'Packet Sniffer','Bramble Horror':'Polymorphic Virus',
  'Aegisbane':'Countermeasure','The Drowned Sovereign':'Total System Crash','Rimefang Pup':'Port Scanner',
  'Hollow Stagling':'Trace Routine','Ember Wisp':'Honeypot','Tunnel Maw':'Data Vault',
  'Maelstrom Eel':'DDoS Node','Bonecrush Troll':'Kernel Guardian','Direwood Colossus':'Mainframe Sentinel',
  'Gravetide Warden':'Lockdown Protocol','The Hollow Crown':'The Gibson','Gravecaller Aurochthon':'Da Vinci Worm'
};

// ---------- MONSTER ABILITY BOLD-NAMES (global phrases) ----------
const abilityNameMap = {
  'Piercing Harpoon':'Packet Injection','Searing Skin':'Honeypot Burn','Gristle Hide':'Deep Buffer',
  'Whirlpool':'Broadcast Storm','Bonecrush':'Kernel Smash','Crushing Blow':'Root Crush',
  'Rising Dirge':'Escalating Alarm','Dread Reign + Aegis Plate':'Lockdown Reign + Hardened Shell',
  'Doomtoll':'Total Wipe','Quickening':'Ramp','Tidal Wrath':'System Flood','Rising Tide':'Rising Load',
  'Aegis Plate':'Hardened Shell'
};

// ---------- FANTASY FLAVOR LINES (exact, global) ----------
const flavorMap = {
  'The hammer.':'The sledgehammer script.',
  'Soak your own peril.':'Soak your own trace.',
  'A single white-hot lance of lightning.':'A single white-hot packet of voltage.',
  'Channel the whole storm and pay for it.':'Dump the whole capacitor and pay for it.',
  'The sky answers, and so does every monster.':'The grid answers, and so does every ICE.',
  'The storm builds with every strike.':'The charge builds with every strike.',
  'Pack the clouds fast — the payoff comes later.':'Bank the charge fast — the payoff comes later.',
  'Each stored charge lands twice as hard.':'Each banked charge lands twice as hard.',
  'A thin shimmer of static keeps you standing.':'A thin shimmer of voltage keeps you standing.',
  "Smoke-shapes of you scatter the storm's wrath.":'Decoy signals of you scatter the ICE’s fire.',
  'Strike the shield and it strikes back.':'Touch the live wire and it bites back.',
  'More of you than the storm can count.':'More of you than the ICE can count.',
  'The ward draws spent runes back to you.':'The buffer draws spent packets back to you.',
  'A cloak of false storms wraps you.':'A cloak of false signals wraps you.',
  'Quiet hours bent over storm-lore.':'Quiet hours bent over the source.',
  'Power gathers behind the next spell.':'Power gathers behind the next call.',
  'The pattern of the lightning starts to make sense.':'The pattern in the traffic starts to make sense.',
  'Learning and lightning in the same breath.':'Learning and voltage in the same breath.',
  'Eyes closed, counting the thunder.':'Eyes closed, counting the packets.',
  'You become the wire the storm runs through.':'You become the wire the current runs through.',
  'The more you bleed, the louder it screams.':'The hotter you run, the louder it screams.',
  'A spear of your own blood.':'A lance of your own heat.',
  'Open a vein, then let fly.':'Vent the core, then let fly.',
  'One cut opens two.':'One fault opens two.',
  'Cast your bleeding onto the beast.':'Dump your heat onto the ICE.',
  'Burst every wound at once.':'Detonate every fault at once.',
  'Bind the wounds and breathe.':'Flush the core and breathe.',
  'Turn the bleeding into mending.':'Turn the heat into uptime.',
  'Drink to close your own wounds.':'Leech to close your own faults.',
  'Your blood hardens on a friend.':'Your firewall grafts onto a friend.',
  'Blood-doubles take the blow; you mend behind them.':'Proxy daemons take the blow; you recover behind them.',
  'The blood-scent draws it in.':'The open port draws it in.',
  'Every wound is a lesson.':'Every crash is a lesson.',
  'The coven grows together.':'The botnet grows together.',
  'Pay in blood for power.':'Pay in heat for power.',
  'Empty your veins to save a friend.':'Empty your core to save a friend.',
  'One blood, one wound, one mending.':'One mesh, one fault, one recovery.',
  'He leads from the front.':'She runs point.',
  '"Now — hit them!" The whole party swings harder.':'"Now — push it!" The whole crew hits harder.',
  "Reaps what the party's cuts have sown.":'Cashes in every fault the crew has opened.',
  'His voice breaks their nerve.':'The alarm breaks its logic.',
  'Carve the plate; the party pours through.':'Crack the firewall; the crew pours through.',
  'Plant your feet and hold the line.':'Lock the port and hold the line.',
  'He steps between.':'She jumps in front.',
  'His standard raised, all stand taller.':'Signal up, the whole crew stands taller.',
  'A commander keeps his people standing.':'A good handler keeps the crew online.',
  'Steadies the whole line at once.':'Steadies the whole crew at once.',
  'Immovable — and the line strikes past him.':'Immovable — and the crew strikes past her.',
  'He sees the lesson in every fight.':'She sees the lesson in every run.',
  'One blast, the whole band grows.':'One broadcast, the whole crew levels.',
  'Belief makes them dangerous.':'Confidence makes them dangerous.',
  'He trains them to live and learn.':'She trains them to survive and learn.',
  'He builds the next leader.':'She builds the next operator.',
  'The song that wins wars.':'The signal that wins runs.'
};

// ---------- MECHANICAL MAP ----------
// full = data + rules (prose); tracker = display-safe subset for live-JS files
function mechFull(s){
  // protect JSON structural keys before lowercase passes (data file). Harmless on rules (no keys).
  s = s.replace(/"peril":/g,'"§PERIL§":').replace(/"armor":/g,'"§ARMOR§":')
       .replace(/"breach":/g,'"§BREACH§":').replace(/"corruption":/g,'"§CORR§":')
       .replace(/"monsters":/g,'"§MON§":');
  s = mechCommon(s);
  // lowercase / prose-only
  s = s.replace(/\bbleed\b/g,'heat').replace(/\bBleeding\b/g,'Heating').replace(/\bbleeding\b/g,'heating')
       .replace(/\barmor\b/g,'firewall')
       .replace(/\bbreach\b/g,'lockdown')
       .replace(/\bcorruption\b/g,'malware')
       .replace(/\bstatic\b/g,'voltage')
       .replace(/\bphantom(s?)\b/g,'proxy$1').replace(/\bPhantoms\b/g,'Proxies')
       .replace(/\bheal\b/g,'patch').replace(/\bheals\b/g,'patches').replace(/\bhealed\b/g,'patched').replace(/\bhealing\b/g,'patching')
       .replace(/\bcleanse\b/g,'purge').replace(/\bcleansed\b/g,'purged').replace(/\bcleansing\b/g,'purging')
       .replace(/\bwounds\b/g,'damage').replace(/\bwound\b/g,'damage')
       .replace(/\bcull\b/g,'delete').replace(/\bculled\b/g,'deleted')
       .replace(/\bcube(s?)\b/g,'bit$1')
       .replace(/\bdungeon\b/g,'system').replace(/\bdelve\b/g,'dive').replace(/\brunes?\b/g,'packets')
       .replace(/\bbeast\b/g,'daemon').replace(/\bperil\b/g,'trace');
  // restore keys
  s = s.replace(/"§PERIL§":/g,'"peril":').replace(/"§ARMOR§":/g,'"armor":')
       .replace(/"§BREACH§":/g,'"breach":').replace(/"§CORR§":/g,'"corruption":')
       .replace(/"§MON§":/g,'"monsters":');
  return s;
}
function mechCommon(s){
  return s
    .replace(/\bATK\b/g,'HACK').replace(/\bAtk\b/g,'Hack')
    .replace(/\[monster/g,'[ICE').replace(/\bmonster's\b/g,"ICE's").replace(/\bMonster's\b/g,"ICE's")
    .replace(/\bmonster\b/g,'ICE').replace(/\bMonster\b/g,'ICE').replace(/\bmonsters\b/g,'ICE')
    .replace(/\bBleed\b/g,'Heat')
    .replace(/\bStatic\b/g,'Voltage')
    .replace(/\bPhantom\b/g,'Proxy')
    .replace(/\bBloodied\b/g,'Compromised')
    .replace(/\bTaunt\b/g,'Bait')
    .replace(/\bCleanse\b/g,'Purge')
    .replace(/\bArmor\b/g,'Firewall')
    .replace(/\bBreach\b/g,'Lockdown')
    .replace(/\bPeril\b/g,'Trace')
    .replace(/\bXP\b/g,'Cred')
    .replace(/\bHeal\b/g,'Patch')
    .replace(/\bWounds\b/g,'Damage').replace(/\bWound\b/g,'Damage').replace(/\bWnd\b/g,'Dmg')
    .replace(/\bMark\b/g,'Flag')
    .replace(/\bStealth\b/g,'Ghost').replace(/🥷/g,'👻')
    .replace(/\bFatigue\b/g,'Burnout')
    .replace(/\bCorruption\b/g,'Malware')
    .replace(/\bStress\b/g,'Lag')
    .replace(/\bRest\b/g,'Reboot').replace(/\bReset\b/g,'Recompile')
    .replace(/🩸/g,'🔥')
    .replace(/·\s*P(\d)/g,'· T$1')        // " · P3" -> " · T3"
    .replace(/\bP([0-5])\b/g,'T$1')            // P0..P5 tokens
    .replace(/P0[–-]P5/g,'T0–T5');
}
function mechTracker(s){
  // display-safe only: capitalized terms + peril template + P-number tokens; NO lowercase id churn
  s = mechCommon(s);
  s = s.replace(/P\$\{([^}]*[Pp]eril[^}]*)\}/g,'T${$1}');  // P${...peril...} -> T${...}
  return s;
}

// ---------- helpers ----------
function applyWholeWordMap(s, map){
  for(const k of Object.keys(map).sort((a,b)=>b.length-a.length)){
    const re = new RegExp('\\b'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','g');
    s = s.replace(re, map[k]);
  }
  return s;
}
function applyClassMap(s){
  for(const [k,v] of Object.entries(classMap)){
    s = s.replace(new RegExp('\\b'+k+'\\b','g'), v);
    s = s.replace(new RegExp('\\b'+k.toUpperCase()+'\\b','g'), v.toUpperCase());
  }
  return s;
}
function reskinSkillLines(s){
  return s.split('\n').map(line=>{
    if(!/"skill":/.test(line)) return line;
    for(const k of Object.keys(skillMap).sort((a,b)=>b.length-a.length)){
      line = line.replace(new RegExp('\\b'+k.replace(/[-/\\^$*+?.()|[\]{}]/g,'\\$&')+'\\b','g'), skillMap[k]);
    }
    return line;
  }).join('\n');
}
function reskinLaneLines(s){
  return s.split('\n').map(line=>{
    if(!/"lane":/.test(line)) return line;
    for(const k of Object.keys(lanePrefixMap).sort((a,b)=>b.length-a.length)){
      line = line.replace(new RegExp('\\b'+k.replace(/[-/\\^$*+?.()|[\]{}]/g,'\\$&')+'\\b','g'), lanePrefixMap[k]);
    }
    return line;
  }).join('\n');
}

// ---------- process DATA ----------
(function(){
  let s = fs.readFileSync(path.join(DIR,'netdive_data.js'),'utf8');
  s = s.replace('window.RUNEDELVE_DATA','window.NETDIVE_DATA');
  s = reskinSkillLines(s);
  s = reskinLaneLines(s);
  s = applyWholeWordMap(s, monsterNameMap);
  s = applyWholeWordMap(s, abilityNameMap);
  for(const [k,v] of Object.entries(flavorMap)) s = s.split(k).join(v);
  s = applyClassMap(s);
  s = mechFull(s);
  fs.writeFileSync(path.join(DIR,'netdive_data.js'), s);
  console.log('netdive_data.js done');
})();

// ---------- process RULES (static HTML prose) ----------
(function(){
  let s = fs.readFileSync(path.join(DIR,'rules.html'),'utf8');
  s = applyWholeWordMap(s, monsterNameMap);
  s = applyWholeWordMap(s, abilityNameMap);
  for(const [k,v] of Object.entries(flavorMap)) s = s.split(k).join(v);
  s = applyClassMap(s);
  s = mechFull(s);
  s = s.replace(/RUNEDELVE/g,'NETDIVE').replace(/RuneDelve/g,'NetDive').replace(/Runedelve/g,'Netdive');
  fs.writeFileSync(path.join(DIR,'rules.html'), s);
  console.log('rules.html done');
})();

// ---------- process TRACKERS (live JS: display-safe only) ----------
['character.html','monsters.html'].forEach(fn=>{
  let s = fs.readFileSync(path.join(DIR,fn),'utf8');
  s = s.replace(/runedelve_data\.js\?v=\d+/g,'netdive_data.js?v=1');
  s = s.replace(/window\.RUNEDELVE_DATA/g,'window.NETDIVE_DATA').replace(/RUNEDELVE_DATA/g,'NETDIVE_DATA');
  s = applyWholeWordMap(s, monsterNameMap);
  s = applyWholeWordMap(s, abilityNameMap);
  s = applyClassMap(s);
  s = mechTracker(s);
  s = s.replace(/RUNEDELVE/g,'NETDIVE');
  fs.writeFileSync(path.join(DIR,fn), s);
  console.log(fn+' done');
});
console.log('RESKIN COMPLETE');
