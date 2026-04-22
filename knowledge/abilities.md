# Pokemon Champions — Abilities Reference (M-1 / Regulation M-A)

**Last Updated:** 2026-04-22
**Format:** M-1 / Regulation M-A — Doubles (2v2), Level 50, 186 legal Pokemon + 59 Mega Evolutions
**Sources:** Serebii AbilityDex, Bulbapedia, Pikalytics Champions, ChampionsMeta.io, existing knowledge base

> **Confirmation note:** Ability mechanics are sourced from Generation IX / Scarlet & Violet data, which forms the base for Pokemon Champions. Where Champions-specific deviations from mainline are unconfirmed, entries are marked `[Unconfirmed — mainline data]`.

---

## Table of Contents

1. [S-Tier Abilities — Format Definers](#s-tier-abilities)
2. [A-Tier Abilities — Major Strategic Value](#a-tier-abilities)
3. [B-Tier Abilities — Situational Impact](#b-tier-abilities)
4. [Full Ability Reference (All Legal Pokemon)](#full-ability-reference)
5. [Mega Evolution Ability Changes](#mega-evolution-ability-changes)
6. [Doubles-Specific Ability Interactions](#doubles-specific-ability-interactions)
7. [Ability Counters Index](#ability-counters-index)
8. [Changelog](#changelog)

---

## S-Tier Abilities

These abilities directly define the M-1 metagame. Every team must have an explicit plan for each of them.

---

### Intimidate

**Mechanical Effect:**
On entry (initial send-out or switch-in), lowers the Attack stat of all adjacent opposing Pokemon by 1 stage (-1 Atk). In Doubles, this hits **both** opposing Pokemon simultaneously.

**Key details:**
- Activates on every switch-in, not just at game start — looping Incineroar in/out via Parting Shot applies a new Intimidate on each re-entry
- Does NOT affect Special Attack
- The stat drop is immediate and cannot be prevented by Protect
- Immunity: Pokémon with **Inner Focus**, **Own Tempo**, **Oblivious**, **Clear Body**, **Hyper Cutter**, **White Smoke**, **Full Metal Body**, or **Scrappy** are immune to the Attack drop
- Dark-type immunity does NOT apply to Intimidate (only to Prankster status moves)

**Legal M-1 users (base form):**
| Pokemon | Usage | Type |
|---------|-------|------|
| INCINEROAR (#727) | ~54% | Fire/Dark |
| ARCANINE (#59) | Moderate | Fire |
| GYARADOS (#130) | Moderate | Water/Flying |
| LUXRAY (#405) | Moderate | Electric |
| SALAMENCE (#373) | Moderate | Dragon/Flying |
| STARAPTOR (#398) | Lower | Normal/Flying |
| KROOKODILE (#553) | Lower | Ground/Dark |

**Doubles interactions:**
- Two Intimidate users switching in on the same turn each apply their own Intimidate drop — the opponent ends up at -2 Atk for that sequence
- Incineroar + Arcanine leads apply -2 Atk to both opposing Pokemon before any moves are made
- Defiant and Competitive Pokemon gain +2 to their respective offensive stat for each Intimidate drop (Kingambit gains +2 Atk from Intimidate via Defiant)
- Yawn or Parting Shot into a fresh Intimidate is a core tempo play for Incineroar

**Answers/Counters:**
- Inner Focus (Dragonite, Lucario, Mienfoo/Mienshao) — total immunity
- Own Tempo (Indeedee, Slowbro) — total immunity
- Oblivious (Dondozo, Slowpoke line) — total immunity
- Clear Body (Metagross, Dragapult) — total immunity
- Defiant (Kingambit, Bisharp) — punishes with +2 Atk
- Taunt prevents Parting Shot cycling

---

### Drought

**Mechanical Effect:**
When the Pokemon enters battle, the weather changes to **Harsh Sunlight** for 5 turns. In M-1, only **Mega Charizard Y** has this ability in the legal pool (Groudon and Ninetales are not in the Paldea dex — Groudon is Legendary/banned).

**Key details:**
- Activates on Mega Evolution trigger — the moment Charizard mega-evolves, Drought activates
- Harsh Sunlight boosts Fire-type move power by ×1.5
- Harsh Sunlight halves Water-type move power
- Solar Beam and Solar Blade fire in one turn (no charge)
- Synthesis, Morning Sun, Moonlight restore 2/3 HP instead of 1/2
- Weather Ball becomes Fire-type and doubles in power
- Thunder and Hurricane have reduced accuracy (50%)
- Activates Chlorophyll and Solar Power abilities

**Legal M-1 users:**
| Pokemon | Form | Usage |
|---------|------|-------|
| MEGA CHARIZARD Y (#6) | Mega only | ~18% (Charizard total) |

> Note: Torkoal has Drought in mainline but is NOT in the Paldea dex. Ninetales (both forms) has Drought as a hidden ability in mainline but Alolan Ninetales is not Paldea-native, and standard Ninetales/Vulpix's Drought access may vary. `[Unconfirmed — verify Ninetales/Torkoal legal status for Champions]`

**Doubles interactions:**
- Weather wars: if Pelipper (Drizzle) is also sent in on the same turn, speed order determines which weather lands last and takes precedence (slower setter wins)
- Mega Charizard Y's Drought overrides Rain — if Charizard mega-evolves after Pelipper's Drizzle triggers, Sun replaces Rain
- Harsh Sunlight nerfs opposing Pelipper's Hurricane accuracy (normally 100% in Rain, drops to 50% in Sun)

**Answers/Counters:**
- Pelipper (Drizzle) — Rain overrides Sun
- Tyranitar (Sand Stream) — Sand overrides Sun
- Hippowdon (Sand Stream) — Sand overrides Sun
- Cloud Nine `[Unconfirmed — check if any legal Pokemon have Cloud Nine]`
- Air Lock (Mega Rayquaza — banned)
- Direct KO of Mega Charizard Y before 5 turns expire

---

### Drizzle

**Mechanical Effect:**
When the Pokemon enters battle, the weather changes to **Rain** for 5 turns.

**Key details:**
- Rain boosts Water-type move power by ×1.5
- Rain halves Fire-type move power
- Thunder hits with 100% accuracy in Rain
- Hurricane hits with 100% accuracy in Rain
- Activates Swift Swim and Rain Dish abilities

**Legal M-1 users:**
| Pokemon | Usage | Notes |
|---------|-------|-------|
| PELIPPER (#279) | ~16% | Primary Rain setter in M-1 |

> Politoed is not in the Paldea dex. Kyogre is Legendary/banned. Pelipper is the only reliable legal Rain setter.

**Doubles interactions:**
- Pelipper + Archaludon: Archaludon has Stamina, and its Electric Terrain interaction via Electric moves makes Thunder the obvious Rain spammer alongside Pelipper's Hurricane
- Rain vs. Sun weather war: whichever setter is slower when both enter simultaneously sets the final weather
- Pelipper is often run slow intentionally so its weather sticks even when paired with faster Drought users

**Answers/Counters:**
- Mega Charizard Y (Drought) — Sun overrides Rain
- Tyranitar (Sand Stream) — Sand overrides Rain
- Hippowdon (Sand Stream) — Sand overrides Rain

---

### Unburden

**Mechanical Effect:**
When the Pokemon's held item is consumed or lost, its Speed is **doubled**. The boost remains as long as the Pokemon stays in play and does not receive a new item.

**Key details:**
- Activates when item is consumed (e.g., Berry eaten) or knocked off / tricked away
- At base 120 Speed, Sneasler with Unburden reaches an **effective 240 Speed** — outspeeds everything in the legal pool
- Common item triggers: Sitrus Berry (eats when below 50% HP), Lum Berry, Petaya Berry, Liechi Berry, Focus Sash (consumed when surviving a KO hit)
- If a new item is received (via Trick or similar), the boost is lost
- Unburden boost is NOT a stat stage — it functions as a Speed multiplier separate from +/- stage modifications

**Speed math (Sneasler):**
- Base Speed: 120
- Max Lv50 Spe (252 EVs + +Spe nature): ~184
- With Unburden: ~368 effective Speed
- Only Tailwind or Choice Scarf on other Pokemon approaches this

**Legal M-1 users:**
| Pokemon | Base Spe | Unburden Speed | Notes |
|---------|----------|----------------|-------|
| SNEASLER (#903) | 120 | ~368 effective | Primary M-1 Unburden user |
| HAWLUCHA (#701) | 118 | ~364 effective | Legal but much lower usage |
| DRIFBLIM (#426) | 80 | ~248 effective | Niche use |

**Doubles interactions:**
- Sneasler with Unburden can outspeed Tailwind-boosted opponents
- Fake Out from Incineroar does NOT consume a Berry (Fake Out deals damage but doesn't trigger Berry threshold unless HP drops low enough)
- Opponents targeting Sneasler with moves that force Berry consumption (like Bug Bite eating a Berry) will accidentally trigger Unburden
- Protect is key for Sneasler to stall until Berry threshold

**Answers/Counters:**
- Prevent item consumption: avoid moves that eat/knock off items
- Gastro Acid suppresses Unburden
- Neutralizing Gas (Weezing) suppresses Unburden
- KO before item is consumed
- Trick Room — makes Sneasler's extreme speed a liability

---

## A-Tier Abilities

Major strategic value — define specific team archetypes or provide consistent advantage.

---

### Swift Swim

**Mechanical Effect:**
During Rain weather, the Pokemon's Speed is doubled.

**Legal M-1 users (Paldea legal):**
| Pokemon | Base Spe | Rain Speed | Notes |
|---------|----------|------------|-------|
| BASCULEGION (#902) | 78 | ~156 effective | Also has Adaptability |
| KINGDRA (#230) | 85 | ~170 effective | Also Dragon/Water |
| BARRASKEWDA (#847) | 136 | ~272 effective | Fastest Swift Swim abuser |
| SEISMITOAD (#537) | 74 | ~148 effective | |
| LUDICOLO (#272) | 70 | ~140 effective | Also Chlorophyll via HA |

**Doubles interactions:**
- Swift Swim + Pelipper is the core rain loop: Pelipper leads and sets Rain on entry; Swift Swim abuser immediately reaches double speed
- In doubles, two Swift Swim attackers on the field simultaneously both get the double speed bonus
- Note: Swift Swim is blocked by Cloud Nine (Golduck HA — check if legal)

---

### Chlorophyll

**Mechanical Effect:**
During Harsh Sunlight (Drought/Sunny Day), the Pokemon's Speed is doubled.

**Legal M-1 users (Paldea legal, relevant competitively):**
| Pokemon | Base Spe | Sun Speed | Notes |
|---------|----------|-----------|-------|
| VENUSAUR (#3) | 80 | ~160 effective | Classic Sun core partner |
| BELLOSSOM (#182) | 50 | ~100 effective | Very slow otherwise |
| LEAFEON (#470) | 95 | ~190 effective | |
| WHIMSICOTT (#547) | 116 | ~232 effective | HA only; also has Prankster |
| JUMPLUFF (#189) | 110 | ~220 effective | |

**Doubles interactions:**
- Mega Charizard Y sets Drought; Chlorophyll users immediately double speed on the same turn the Mega-evolves
- Mega Venusaur (Thick Fat ability) pairs well with Charizard Y — resists Rock and Water, doesn't share Fire weakness [Unconfirmed — verify Thick Fat on Mega Venusaur]
- Multiple Chlorophyll Pokemon on a Sun team stack speed advantage independently

---

### Supreme Overlord

**Mechanical Effect:**
When the Pokemon enters battle, its Attack AND Special Attack are each boosted by **10% per fainted ally** on the user's team. With 5 fainted allies, this is a 50% boost to both offensive stats (multiplicative with items and nature).

**Key details:**
- Exclusive to Kingambit
- Activates on entry — scales with how many allies have been KO'd by the time Kingambit comes in
- 1 fainted ally: +10% to Atk/SpA
- 5 fainted allies: +50% to Atk/SpA
- Combined with base 135 Atk and Sucker Punch (+1 priority Dark), this creates an endgame threat that is very difficult to deal with

**Late-game math (5 fainted allies):**
- Base 135 Atk × 1.5 (Supreme Overlord) = effective 202 Atk equivalent
- At Lv50 with +Atk nature + 252 EVs + 5 fainted allies: effectively ~+225 in damage calculation

**Legal M-1 users:**
| Pokemon | Notes |
|---------|-------|
| KINGAMBIT (#983) | The only Pokemon with this ability |

**Doubles interactions:**
- Kingambit is typically played as a back-line sweeper — not a lead
- In doubles, bringing Kingambit late means 3-4 fainted allies is realistic
- Sucker Punch is +1 priority — makes Kingambit threatening regardless of Speed in late game
- Defiant is Kingambit's other ability option — punishes Intimidate with +2 Atk; choose based on build

**Answers/Counters:**
- KO Kingambit before all 5 allies faint (obvious but crucial — don't let it stall)
- Fighting-type moves (4× weakness via Dark/Steel typing... no: Dark/Steel = 2× Fighting)
- Burn status halves physical Atk effectively
- Priority Fake Out (does not flinch if it has Inner Focus variant — Kingambit does not have Inner Focus)

---

### Multiscale

**Mechanical Effect:**
When the Pokemon's HP is at maximum (full HP), all damage taken is reduced by 50%.

**Key details:**
- Makes Dragonite nearly impossible to OHKO at full HP — any non-OHKO attempt gives Dragonite a free turn
- Any chip damage breaks Multiscale: Fake Out, Rock-type spread moves, even entry hazard chip (if hazards exist in Champions — `[Unconfirmed — verify if hazards like Stealth Rock are in Pokemon Champions]`)
- Hail/Sandstorm residual damage would also break it
- Mold Breaker, Turboblaze, Teravolt bypass Multiscale

**Legal M-1 users:**
| Pokemon | Notes |
|---------|-------|
| DRAGONITE (#149) | Hidden Ability — must be HA Dragonite |

> Lugia also has Multiscale but is Legendary/banned.

**Doubles interactions:**
- Fake Out from Incineroar is the premier Multiscale breaker in doubles — does minor damage that strips Multiscale, then partner can attack freely
- Incineroar + any attacker vs. Dragonite: Fake Out breaks Multiscale, then the other attacker can attempt a OHKO on the now-vulnerable Dragonite
- Extreme Speed is Dragonite's +2 priority move — dangerous even without Multiscale intact
- Double Intimidate can partially neuter Extreme Speed damage, but Dragonite's SpA (100) makes mixed sets viable too

**Answers/Counters:**
- Fake Out (breaks Multiscale with minimal damage)
- Spread moves like Rock Slide (breaks Multiscale, often hits both targets)
- Sandstorm / Hail chip
- Ice-type moves are 2× effective once Multiscale is broken

---

### Gale Wings

**Mechanical Effect:**
When the Pokemon's HP is at **maximum (full HP)**, all Flying-type moves gain +1 priority.

**Key details:**
- This is the Generation VII+ version — the Gen 6 version gave Gale Wings priority regardless of HP, but that was nerfed in Gen 7 and the nerf carries into Gen 9 / Champions
- At full HP: Brave Bird (Flying, 120 BP) becomes +1 priority — outspeeds everything at base priority
- After any chip damage, the priority bonus is lost
- Fake Out from Incineroar chips Talonflame, deactivating Gale Wings for the rest of the battle unless HP is restored

**Legal M-1 users:**
| Pokemon | Base Spe | Notes |
|---------|----------|-------|
| TALONFLAME (#663) | 126 | Only legal Gale Wings user of note |

**Doubles interactions:**
- Talonflame at full HP uses +1 priority Brave Bird — hits before Choice Scarf users and most priority moves
- Incineroar Fake Out immediately strips Gale Wings
- Wide Guard from Hitmontop (or similar) blocks Brave Bird if opponents protect both targets

**Answers/Counters:**
- Fake Out to chip HP below maximum
- Any spread move or priority move that chips Talonflame
- Rock Slide (×4 weakness, faster user chips first)

---

### Prankster

**Mechanical Effect:**
All **status-category moves** (non-damaging) used by this Pokemon gain +1 priority. Status moves used on Dark-type opponents fail (Dark-type immunity to Prankster-boosted moves).

**Key details:**
- Priority applies to moves like Tailwind, Helping Hand, Taunt, Thunder Wave, Encore, Ally Switch, Follow Me, Will-O-Wisp, etc.
- Dark-type targets are immune to any Prankster-boosted status move
- Does not affect damage-dealing moves

**Legal M-1 users (Paldea legal):**
| Pokemon | Notes |
|---------|-------|
| WHIMSICOTT (#547) | 20.1% usage — primary Prankster user in M-1 |
| GRIMMSNARL (#861) | Prankster + screens support |
| TORNADUS (#641) — `[Check legal status]` | If in Paldea dex |

**Common Prankster moves in doubles:**
- **Tailwind** — doubled team speed for 4 turns, boosted to +1 priority by Prankster; guarantees Tailwind before opponent can move
- **Helping Hand** — boosts partner's damage by 50%, +5 base priority becomes essentially unblockable
- **Encore** — locks opponent into a move, boosted to happen before opponent's next move
- **Taunt** — priority Taunt prevents opposing support moves
- **Thunder Wave** — priority paralysis

**Doubles interactions:**
- Prankster Tailwind is the dominant use — Whimsicott can guarantee Tailwind before any opponent moves on turn 1
- Helping Hand from Whimsicott is near-unblockable priority: it gets +1 from Prankster and Helping Hand's base priority is +5, making it effectively +6
- Incineroar (Dark-type) is immune to Prankster Tailwind, Thunder Wave, Taunt — a critical limitation; Whimsicott cannot cripple Incineroar with Prankster moves

**Answers/Counters:**
- Any Dark-type Pokemon on the field immune to Prankster status moves
- Taunt of the Whimsicott itself (Prankster Taunt still hits Whimsicott)

---

### Sand Stream

**Mechanical Effect:**
When the Pokemon enters battle, Sandstorm begins for 5 turns. During Sandstorm, Rock-type Pokemon gain +50% Special Defense. Non-Rock/Steel/Ground Pokemon take 1/16 max HP damage at end of each turn.

**Legal M-1 users (Paldea legal):**
| Pokemon | Usage | Notes |
|---------|-------|-------|
| TYRANITAR (#248) | ~15% | Dominant Sand setter; also Rock/Dark type |
| HIPPOWDON (#450) | Moderate | Ground-type; usually slower than Tyranitar |

**Doubles interactions:**
- Sand Stream + Sand Rush (Excadrill) or Sand Force (Mega Garchomp) are the premier Sand cores
- Sandstorm chip deals damage to Mega Charizard Y and most of the meta — disrupts Multiscale, strips HP from bulky pivot targets
- Tyranitar activates Sand on entry, immediately granting itself +50% SpD from the Rock-type bonus

**Answers/Counters:**
- Pelipper (Drizzle) overrides Sand with Rain
- Mega Charizard Y (Drought) overrides Sand with Sun

---

### Adaptability

**Mechanical Effect:**
The Same Type Attack Bonus (STAB) multiplier is increased from ×1.5 to ×2.

**Key details:**
- Normally STAB = ×1.5. With Adaptability, same-type moves deal ×2 — a significant damage increase
- Basculegion is Water/Ghost — both Water and Ghost moves deal ×2 damage

**Legal M-1 users (Paldea legal, competitive):**
| Pokemon | Type | Notes |
|---------|------|-------|
| BASCULEGION (#902) | Water/Ghost | ~22% usage; Adaptability is standard ability |
| PORYGON-Z (#474) | Normal | Adaptability available |
| EEVEE (#133) | Normal | Not competitively significant |

**Doubles interactions:**
- Basculegion's Last Respects + Adaptability is its primary damage source — Water-type Last Respects scales per fainted ally AND gets ×2 STAB from Adaptability
- In Rain (Pelipper Drizzle), Basculegion Water moves get: Rain ×1.5 × Adaptability ×2 = ×3 total multiplier

---

### Stamina

**Mechanical Effect:**
Each time the Pokemon is hit by an attack, its Defense stat rises by 1 stage (+1 Def).

**Key details:**
- Activates on each hit — multi-hit moves trigger it multiple times
- Makes bulky physical attackers increasingly difficult to KO over time

**Legal M-1 users (Paldea legal):**
| Pokemon | Notes |
|---------|-------|
| ARCHALUDON (#1018) | ~12.8% usage; Electric/Steel — key Rain core member |
| MUDSDALE (#750) | Lower usage |

**Doubles interactions:**
- Archaludon in Rain teams: Stamina + Electro Shot (charges instantly in Rain) + Stamina defense stacking makes it progressively harder to KO
- Spread moves trigger Stamina separately for each hit that connects with Archaludon

---

### Hospitality

**Mechanical Effect:**
When the Pokemon enters battle, it heals its partner Pokemon for up to 25% of the partner's maximum HP.

**Key details:**
- Exclusive to Poltchageist / Sinistcha line
- Free healing every time Sinistcha switches in — powerful utility in doubles
- Does not heal itself — purely partner-oriented

**Legal M-1 users:**
| Pokemon | Notes |
|---------|-------|
| SINISTCHA (#956) | ~34.6% usage; premier support + Hospitality user |
| POLTCHAGEIST (#955) | Pre-evolution; lower usage |

**Doubles interactions:**
- Hospitality synergizes with Incineroar (keeps it healthy through Parting Shot cycling)
- Switch Sinistcha in alongside Incineroar to reset Incineroar's HP for continued pivoting
- Sinistcha's 121 SpA means it's not purely defensive — it can hit hard while providing healing support

**Answers/Counters:**
- KO Sinistcha quickly before multiple Hospitality triggers
- Heal Block move (if legal and present in Champions) would prevent Hospitality `[Unconfirmed]`

---

## B-Tier Abilities

Situationally powerful — define specific niches or roles.

---

### Shadow Tag

**Mechanical Effect:**
While this Pokemon is in play, opposing Pokemon cannot switch or flee unless they are Ghost-type, hold a Shed Shell, or use moves that force switches (U-turn, Volt Switch, Baton Pass).

**Legal M-1 users (Paldea legal):**
| Pokemon | Notes |
|---------|-------|
| MEGA GENGAR (#94) | Shadow Tag on Mega only |
| WOBBUFFET (#202) | Shadow Tag as standard ability |

**Doubles interactions:**
- In doubles, Shadow Tag traps BOTH opposing Pokemon simultaneously
- Does NOT prevent Ghost-type opponents from switching — Gengar is Ghost itself but Shadow Tag still applies to trapped opponents who aren't Ghost
- Mega Gengar trapping opponents enables guaranteed KOs without fear of switching out
- In doubles, one of the two opponent slots being Ghost-type negates Shadow Tag only for that Pokemon, not both

---

### Sand Force

**Mechanical Effect:**
During Sandstorm, Rock-type, Ground-type, and Steel-type moves have their power boosted by 30%. The Pokemon also takes no Sandstorm chip damage.

**Legal M-1 users (Paldea legal):**
| Pokemon | Notes |
|---------|-------|
| MEGA GARCHOMP (#445) | Sand Force on Mega; pairs with Tyranitar Sand |

**Doubles interactions:**
- Mega Garchomp + Tyranitar: Tyranitar sets Sand on entry; Mega Garchomp's Earthquake gets ×1.3 boost from Sand Force
- Earthquake in doubles hits both opponents at ×0.75 spread penalty, but even with Sand Force: 100 BP × 0.75 (spread) × 1.3 (Sand Force) = 97.5 effective BP

---

### Aerilate

**Mechanical Effect:**
Normal-type moves become Flying-type and deal 20% more damage.

**Legal M-1 users:**
| Pokemon | Notes |
|---------|-------|
| MEGA SALAMENCE (#373) | Aerilate on Mega |
| MEGA PINSIR (#127) | Aerilate on Mega |

**Key move interaction:**
- Return (102 BP Normal) → 102 × 1.2 × 1.5 STAB = 183.6 effective BP as Flying
- Boomburst (140 BP Normal, spread) → 140 × 1.2 × 1.5 STAB × 0.75 spread = 189 effective BP — exceptional spread damage
- Hyper Voice (spread, 90 BP) → 90 × 1.2 × 1.5 × 0.75 = 121.5 effective BP spread

---

### Mega Launcher

**Mechanical Effect:**
Aura and Pulse moves have their power boosted by 50%.

**Boosted moves:** Aura Sphere, Dark Pulse, Dragon Pulse, Heal Pulse, Origin Pulse, Terrain Pulse, Water Pulse

**Legal M-1 users:**
| Pokemon | Notes |
|---------|-------|
| MEGA BLASTOISE (#9) | Mega Launcher on Mega; high usage in Rain cores |
| CLAWITZER (#693) | Standard ability |

**Doubles interactions:**
- Mega Blastoise + Pelipper: Origin Pulse in Rain gets ×1.5 Rain × ×1.5 Mega Launcher × STAB ×1.5 = ×3.375 total on spread damage. After spread penalty (×0.75): ×2.53 effective on each target — extreme spread pressure
- Water Pulse boosted = 90 × 1.5 = 135 BP single target

---

### Defiant

**Mechanical Effect:**
When any of the Pokemon's stats are lowered by an opponent, its Attack is raised by 2 stages.

**Key details:**
- Triggers on ANY opponent-caused stat drop — Intimidate is the most common trigger
- Does not trigger on self-inflicted drops (Close Combat's -Def/-SpD)
- +2 Atk per Intimidate means Kingambit with Defiant vs. two Intimidate users = +4 Atk before moving

**Legal M-1 users (Paldea legal):**
| Pokemon | Notes |
|---------|-------|
| KINGAMBIT (#983) | Defiant OR Supreme Overlord — choose based on build |
| BISHARP (#625) | Defiant as standard |
| PAWNIARD (#624) | Defiant as standard |

---

### Rough Skin

**Mechanical Effect:**
Pokemon that make physical contact with the user take 1/8 of their maximum HP in recoil damage.

**Legal M-1 users (Paldea legal):**
| Pokemon | Notes |
|---------|-------|
| GARCHOMP (#445) | Hidden Ability — non-Mega Garchomp; punishes contact |

**Doubles interactions:**
- Garchomp with Rough Skin + Rocky Helmet (if both are on different Pokemon — Item Clause applies) is illegal since only one item per Pokemon
- Rough Skin chips any Pokemon using Fake Out, U-turn contact, or Close Combat contact on Garchomp

---

### Speed Boost

**Mechanical Effect:**
At the end of each turn, the Pokemon's Speed rises by 1 stage (+1 Spe). Stacks indefinitely.

**Legal M-1 users (Paldea legal):**
| Pokemon | Notes |
|---------|-------|
| ESPATHRA (#956+) | Speed Boost as Hidden Ability; base 105 Spe |
| FLITTLE (#955+) | Pre-evolution |

> Note: Ninjask and Yanmega have Speed Boost in mainline but are not Paldea-legal `[Unconfirmed — verify if any other Speed Boost users are in the 186 legal pool]`

---

### Armor Tail

**Mechanical Effect:**
Prevents opponents from using priority moves against the user **or its allies**. In doubles, protects both active Pokemon on the Armor Tail user's team.

**Legal M-1 users:**
| Pokemon | Notes |
|---------|-------|
| FARIGIRAF (#981) | ~11.6% usage; Normal/Psychic |

**Doubles interactions:**
- Armor Tail blocks: Fake Out, Extreme Speed, Sucker Punch, Gale Wings Brave Bird, Quick Attack, Aqua Jet, Ice Shard, Bullet Punch, etc.
- Critically: Armor Tail BLOCKS Fake Out from Incineroar — a major counter to the most common opener
- Farigiraf + any sweeper = protected sweep from priority moves
- Cannot be copied via Trace or Role Play

**Answers/Counters:**
- Gastro Acid suppresses Armor Tail
- Neutralizing Gas (Weezing) suppresses Armor Tail
- Non-priority moves bypass Armor Tail entirely

---

### Neutralizing Gas

**Mechanical Effect:**
While the Pokemon with Neutralizing Gas is in battle, **all abilities of all Pokemon in battle are nullified and cannot activate.** This includes the user's own ability and allies' abilities.

**Key details:**
- Affects ALL abilities — Intimidate does not activate, Drizzle/Drought do not activate, Unburden does not trigger, etc.
- The nullification ends immediately when the Neutralizing Gas user leaves the field
- Extremely double-edged — shuts down your own team's abilities too

**Legal M-1 users (Paldea legal):**
| Pokemon | Notes |
|---------|-------|
| WEEZING (#110) | Standard ability; Paldea-legal |
| GALARIAN WEEZING (#110) | Fairy/Poison; Misty Surge or Neutralizing Gas |

**Doubles interactions:**
- Weezing on field = Incineroar does NOT get Intimidate, Sneasler's Unburden does not trigger, Pelipper's Drizzle does not activate
- Used in anti-meta builds to shut down ability-reliant teams (Sun/Rain/Intimidate spam)
- Major self-handicap if your own team relies on abilities

---

### Trace

**Mechanical Effect:**
When entering battle, copies one randomly-selected adjacent opponent's ability, gaining it for the duration of the battle (until Trace user switches out).

**Legal M-1 users (Paldea legal):**
| Pokemon | Notes |
|---------|-------|
| MEGA ALAKAZAM (#65) | Trace on Mega form |
| GARDEVOIR (#282) | Trace as secondary ability |
| PORYGON2 (#233) | Trace as secondary ability |
| RALTS / KIRLIA (#280/#281) | Trace as secondary ability |

**Doubles interactions:**
- Mega Alakazam copies a randomly selected adjacent opponent — in doubles, it randomly picks one of the two opponents' abilities
- Can copy Intimidate (then apply it to opponents), Drought, Drizzle, Swift Swim, etc.
- Copying Unburden on an ally that already consumed their item does nothing (no item remaining)

---

### Inner Focus

**Mechanical Effect:**
The Pokemon cannot flinch. Additionally (from Gen VIII onward), **blocks Intimidate** — the Attack drop does not apply.

**Legal M-1 users (Paldea legal, competitively relevant):**
| Pokemon | Notes |
|---------|-------|
| DRAGONITE (#149) | Inner Focus OR Multiscale (choose one) |
| LUCARIO (#448) | Inner Focus as standard |
| MIENSHAO (#620) | Inner Focus available |
| SNEASEL (#215) | Inner Focus available |

**Doubles interactions:**
- Inner Focus Dragonite completely ignores Incineroar's Intimidate — one of the best Intimidate counters in the format
- Inner Focus also blocks Fake Out flinch — so Dragonite with Inner Focus is immune to BOTH Fake Out's flinch AND Intimidate
- Note: Inner Focus Dragonite loses Multiscale — a significant trade-off. Assess based on team needs.

---

### Own Tempo

**Mechanical Effect:**
The Pokemon cannot become confused. Additionally (from Gen VIII onward), **blocks Intimidate**.

**Legal M-1 users (Paldea legal, competitively relevant):**
| Pokemon | Notes |
|---------|-------|
| INDEEDEE (#876) | Own Tempo available; popular support Pokemon |
| SLOWBRO (#80) | Own Tempo available |
| SLOWKING (#199) | Own Tempo available |
| MUDSDALE (#750) | Own Tempo available |

---

### Oblivious

**Mechanical Effect:**
The Pokemon cannot be infatuated (Attract), cannot be Taunted, and **blocks Intimidate**.

**Key details:**
- Does NOT block Fake Out flinch — flinch and Intimidate are separate mechanics
- Blocks Taunt: the Pokemon with Oblivious ignores Taunt completely

**Legal M-1 users (Paldea legal, competitively relevant):**
| Pokemon | Notes |
|---------|-------|
| DONDOZO (#977) | Oblivious as primary; extremely bulky Water-type |
| SLOWBRO (#80) | Oblivious or Own Tempo |
| SLOWKING (#199) | Oblivious or Own Tempo |

---

### Clear Body / Full Metal Body

**Mechanical Effect (Clear Body):**
Opponent-caused stat reductions have no effect. The Pokemon can still lower its own stats voluntarily.

**Legal M-1 users (Paldea legal, competitively relevant):**
| Pokemon | Notes |
|---------|-------|
| METAGROSS (#376) | Clear Body as standard |
| DRAGAPULT (#887) | Clear Body as standard |
| MEGA METAGROSS | Full Metal Body (functionally same as Clear Body, cannot be changed) |

---

## Full Ability Reference

Reference table for all abilities appearing on legal M-1 Pokemon. Sorted by meta relevance.

| Ability | Effect Summary | Key Legal Users | Doubles Note |
|---------|---------------|-----------------|--------------|
| Intimidate | -1 Atk to all adjacent opponents on entry | Incineroar, Arcanine, Gyarados, Luxray, Salamence, Staraptor, Krookodile | Hits both opponents in doubles; stacks on multiple switch-ins |
| Drought | Sets Harsh Sunlight 5T on entry | Mega Charizard Y | Weather war: slower setter wins in simultaneous send |
| Drizzle | Sets Rain 5T on entry | Pelipper | Same weather war rule applies |
| Unburden | Doubles Speed when held item consumed | Sneasler, Hawlucha, Drifblim | 120 → ~240 effective Spe for Sneasler |
| Supreme Overlord | +10% Atk/SpA per fainted ally on entry | Kingambit | Late-game only; +50% max with 5 fainted |
| Prankster | Status moves gain +1 priority; fails on Dark-types | Whimsicott, Grimmsnarl | Priority Tailwind, Helping Hand, Encore |
| Multiscale | -50% damage taken at full HP | Dragonite (HA) | Fake Out from Incineroar strips it |
| Gale Wings | +1 priority to Flying moves at full HP | Talonflame | Gen VII+ version: full HP only |
| Swift Swim | Doubles Speed in Rain | Basculegion, Kingdra, Barraskewda, Ludicolo | Core of Rain archetype |
| Chlorophyll | Doubles Speed in Sun | Venusaur, Leafeon, Whimsicott (HA), Jumpluff | Core of Sun archetype |
| Sand Stream | Sets Sandstorm 5T on entry | Tyranitar, Hippowdon | Rock-types gain +50% SpD in Sand |
| Sand Rush | Doubles Speed in Sandstorm | Excadrill, Lycanroc | Pairs with Tyranitar/Hippowdon |
| Sand Force | +30% to Rock/Ground/Steel moves in Sand | Mega Garchomp, Landorus | Mega Garchomp primary user |
| Adaptability | STAB ×2 instead of ×1.5 | Basculegion, Porygon-Z | Huge Last Respects / Water STAB damage boost |
| Stamina | +1 Def when hit by an attack | Archaludon, Mudsdale | Multi-hit moves trigger multiple times |
| Hospitality | Heals partner 25% max HP on entry | Sinistcha, Poltchageist | Core doubles support — pairs with Incineroar |
| Shadow Tag | Prevents opponent switching (non-Ghost) | Mega Gengar, Wobbuffet | Traps both opponents in doubles |
| Aerilate | Normal moves → Flying-type + 20% boost | Mega Salamence, Mega Pinsir | Boomburst/Return become exceptional spread moves |
| Mega Launcher | +50% to Aura/Pulse moves | Mega Blastoise, Clawitzer | Water Pulse 60→90; Origin Pulse/Dark Pulse/Dragon Pulse boosted |
| Snow Warning | Sets Snow 5T on entry | Aurorus | Less common; Slush Rush activator |
| Slush Rush | Doubles Speed in Snow | Cetitan, Alolan Sandshrew/Sandslash | Snow archetype speed control |
| Armor Tail | Prevents priority moves vs. user and allies | Farigiraf | Blocks Fake Out, Extreme Speed, Gale Wings Brave Bird |
| Defiant | +2 Atk when opponent lowers any stat | Kingambit, Bisharp, Braviary | Punishes Intimidate hard |
| Trace | Copies adjacent opponent's ability on entry | Mega Alakazam, Gardevoir, Porygon2 | Random target in doubles |
| Neutralizing Gas | Suppresses all abilities while on field | Weezing, Galarian Weezing | Mutual suppression — shuts own team too |
| Speed Boost | +1 Spe at end of each turn | Espathra | Stacks over time; niche in doubles |
| Rough Skin | Contact moves deal 1/8 max HP recoil to attacker | Garchomp (HA) | Punishes Fake Out users |
| Inner Focus | Flinch immunity; blocks Intimidate (Gen VIII+) | Dragonite, Lucario, Mienshao | Hard Intimidate counter |
| Own Tempo | Confusion immunity; blocks Intimidate (Gen VIII+) | Indeedee, Slowbro, Slowking | Doubles support role |
| Oblivious | Blocks Attract, Taunt, and Intimidate | Dondozo, Slowbro, Slowking | Taunt immunity is unique benefit |
| Clear Body | Blocks opponent-caused stat reductions | Metagross, Dragapult | Intimidate immunity; stat integrity |
| Hyper Cutter | Blocks opponent-caused Attack reductions only | Kingler, Corphish/Crawdaunt | Partial Intimidate counter |
| Blaze | +50% Fire move power below 1/3 HP | Charizard (base), Incineroar (base) | Not used in competitive — Intimidate/Drought preferred |
| Pressure | Opponent's moves use 2 PP per use | Kingambit (standard), Sneasler (standard) | Rarely relevant in competitive play |
| Torrent | +50% Water move power below 1/3 HP | Blastoise, Pelipper — no, Pelipper has Drizzle | Niche |
| Keen Eye | Accuracy cannot be lowered | Pelipper (standard, not used) | Not competitive |
| Misty Surge | Sets Misty Terrain 5T on entry | Galarian Weezing (HA) | Misty Terrain blocks non-volatile status and halves Dragon damage |
| Electric Surge | Sets Electric Terrain 5T on entry | Pincurchin | Archaludon utility — Electro Shot + terrain synergy |
| Thick Fat | Halves damage from Fire and Ice moves | Snorlax, Marill, Azumarill, Mega Venusaur `[Unconfirmed]` | Snorlax/Azumarill tank Fire in Sun |

---

## Mega Evolution Ability Changes

The following table documents ability changes that occur specifically on Mega Evolution. All Mega forms require the Omni Ring.

| Base Pokemon | Base Ability | Mega Form | Mega Ability | Ability Effect |
|-------------|-------------|-----------|-------------|----------------|
| Charizard | Blaze / Solar Power | Mega Charizard X | Tough Claws | +30% boost to contact moves |
| Charizard | Blaze / Solar Power | Mega Charizard Y | **Drought** | Sets Harsh Sunlight — defines Sun archetype |
| Blastoise | Torrent | Mega Blastoise | **Mega Launcher** | +50% Aura/Pulse move power |
| Venusaur | Overgrow / Chlorophyll | Mega Venusaur | Thick Fat `[Unconfirmed]` | Halves Fire and Ice damage |
| Beedrill | Swarm / Sniper | Mega Beedrill | Adaptability | STAB ×2 |
| Pidgeot | Keen Eye / Big Pecks | Mega Pidgeot | No Guard | All moves hit with 100% accuracy (both ways) |
| Alakazam | Synchronize / Inner Focus / Magic Guard | Mega Alakazam | **Trace** | Copies adjacent opponent's ability |
| Gengar | Cursed Body | Mega Gengar | **Shadow Tag** | Prevents opponent switching |
| Pinsir | Hyper Cutter / Mold Breaker | Mega Pinsir | **Aerilate** | Normal moves → Flying +20% |
| Gyarados | Intimidate / Moxie | Mega Gyarados | Mold Breaker | Bypasses target abilities in effect calc |
| Aerodactyl | Rock Head / Pressure | Mega Aerodactyl | Tough Claws | +30% contact move power |
| Mewtwo | Pressure / Unnerve | Mega Mewtwo X | Steadfast | +1 Spe when flinched |
| Mewtwo | Pressure / Unnerve | Mega Mewtwo Y | Insomnia | Cannot sleep |
| Ampharos | Static / Plus | Mega Ampharos | Mold Breaker | Bypasses target abilities |
| Scizor | Swarm / Technician | Mega Scizor | Technician | +50% to moves with ≤60 BP |
| Heracross | Swarm / Guts / Moxie | Mega Heracross | Skill Link | Multi-hit moves always hit max times |
| Houndoom | Early Bird / Flash Fire | Mega Houndoom | Solar Power | +50% SpA in Sun; -1/8 HP per turn |
| Tyranitar | Sand Stream / Unnerve | Mega Tyranitar | Sand Stream | Still sets Sand (no change in function) |
| Slowbro | Oblivious / Own Tempo / Regenerator | Mega Slowbro | Shell Armor | Immune to critical hits |
| Steelix | Rock Head / Sturdy / Sheer Force | Mega Steelix | Sand Force | +30% Ground/Rock/Steel in Sand |
| Kangaskhan | Early Bird / Scrappy | Mega Kangaskhan | Parental Bond | Second hit at 25% power — only one Kangaskhan in Paldea dex |
| Sableye | Keen Eye / Stall / Prankster | Mega Sableye | Magic Bounce | Reflects status moves back to user |
| Mawile | Hyper Cutter / Intimidate | Mega Mawile | Huge Power | Doubles effective Attack stat |
| Manectric | Static / Lightning Rod / Minus | Mega Manectric | Intimidate | Applies Intimidate on Mega-Evolution entry |
| Sharpedo | Rough Skin / Speed Boost | Mega Sharpedo | Strong Jaw | +50% to biting moves |
| Camerupt | Magma Armor / Solid Rock | Mega Camerupt | Sheer Force | +30% to moves with secondary effects, removes effects |
| Altaria | Natural Cure / Cloud Nine | Mega Altaria | Pixilate | Normal moves → Fairy +20% |
| Banette | Insomnia / Frisk / Cursed Body | Mega Banette | Prankster | Status moves +1 priority |
| Absol | Pressure / Super Luck / Justified | Mega Absol | Magic Bounce | Reflects status moves |
| Glalie | Ice Body / Inner Focus / Moody | Mega Glalie | Refrigerate | Normal moves → Ice +20% |
| Salamence | Intimidate / Moxie | Mega Salamence | **Aerilate** | Normal moves → Flying +20% |
| Metagross | Clear Body / Light Metal | Mega Metagross | Tough Claws | +30% contact move power |
| Latias | Levitate | Mega Latias | Levitate `[Check if Latias legal]` | Immune to Ground moves |
| Latios | Levitate | Mega Latios | Levitate `[Check if Latios legal]` | Immune to Ground moves |
| Garchomp | Sand Veil / Rough Skin | Mega Garchomp | **Sand Force** | +30% Ground/Rock/Steel in Sand |
| Lucario | Steadfast / Inner Focus / Justified | Mega Lucario | Adaptability | STAB ×2 |
| Abomasnow | Snow Warning / Soundproof | Mega Abomasnow | Snow Warning | Still sets Snow |
| Gallade | Steadfast / Sharpness | Mega Gallade | Inner Focus | Flinch immunity + blocks Intimidate |

> Items marked `[Unconfirmed]` require verification against the Pokemon Champions confirmed Mega list. The legal Mega list is 59 entries — verify full roster at https://metavgc.com/guides/pokemon-champions-format-legal-pokemon-items-moves

---

## Doubles-Specific Ability Interactions

### 1. Intimidate Stacking

Intimidate applies independently per Pokemon that has it and per switch-in event.

**Key rules:**
- Multiple Intimidate users switching in simultaneously both apply their Intimidate; the opponent receives stacked drops
- Incineroar + Arcanine lead = both opponents start at -2 Atk before turn 1 moves
- Each subsequent Parting Shot into a new Incineroar applies another Intimidate drop
- Maximum Atk drop from stat stages is -6 (6 Intimidate triggers in theory)
- Defiant Pokemon receive +2 Atk for EACH Intimidate drop — looping Intimidate vs. a Defiant Kingambit is catastrophically bad

**Immune abilities (no Intimidate drop at all):**
- Inner Focus (Dragonite, Lucario, Gallade Mega, Mienshao)
- Own Tempo (Indeedee, Slowbro, Slowking, Mudsdale)
- Oblivious (Dondozo, Slowbro, Slowking)
- Clear Body (Metagross, Dragapult)
- Hyper Cutter (Kingler, Pinsir, Gligar/Gliscor, Trapinch)
- White Smoke (Torkoal — `[Unconfirmed if Torkoal is legal in Champions]`)
- Scrappy `[Check which legal Pokemon have Scrappy]`
- Full Metal Body (Mega Metagross)
- Neutralizing Gas (Weezing on field suppresses ALL abilities including Intimidate)

---

### 2. Weather Wars

When two Pokemon with weather-setting abilities are sent onto the field simultaneously (doubles lead), the **slower Pokemon's weather takes precedence** — both abilities activate in speed order, so the last one to activate sticks.

**Resolution order (simultaneous entry):**
1. Faster Pokemon's weather ability activates first (e.g., Pelipper at base 65 Spe)
2. Slower Pokemon's weather ability activates second and overrides (e.g., Tyranitar at base 100 Spe — wait, Tyranitar is faster, so IT activates first... meaning Pelipper's Rain would override Sand)

**Corrected rule:** Abilities trigger from fastest to slowest. The LAST ability to trigger is the weather that remains. So:
- Tyranitar (100 Spe) vs. Pelipper (65 Spe): Tyranitar's Sand Stream activates first → Pelipper's Drizzle activates second → **Rain wins**
- Pelipper (65 Spe) vs. Hippowdon (47 Spe): Pelipper's Rain activates first → Hippowdon's Sand activates second → **Sand wins**
- Mega Charizard Y (100 Spe base, Mega activates after it's been sent in) — Drought activates when Mega-evolves (which happens before moves on that turn)

**Trick Room reversal:** Under Trick Room, slower Pokemon act first, reversing the weather resolution order.

**Weather priority for common matchups:**
| Matchup | Winner |
|---------|--------|
| Pelipper (65) vs. Tyranitar (100) | Rain (Pelipper slower, sets last) |
| Pelipper (65) vs. Hippowdon (47) | Sand (Hippowdon slower, sets last) |
| Mega Charizard Y vs. Pelipper | Depends on turn order — Drought on Mega-evolution beats prior Rain; opponent can reset by switching Pelipper back in |
| Tyranitar vs. Hippowdon | Sand stays (both Sand Stream — weather does not change) |

---

### 3. Ability Suppression

Two mechanics can suppress abilities mid-battle:

**Gastro Acid:**
- A move (not an ability) that suppresses the target's ability for the duration of the battle
- Commonly used to suppress: Unburden (prevents speed boost activation), Intimidate on switch-in, Stamina, Armor Tail
- `[Unconfirmed — verify if Gastro Acid is in the 467 legal moves for M-1]`

**Neutralizing Gas (Weezing/Galarian Weezing):**
- While Weezing is on the field, ALL abilities of ALL Pokemon on field are suppressed
- This includes: Intimidate (no drop), Drizzle/Drought (no weather), Unburden (no speed boost), Stamina (no Def rise), Multiscale (damage not halved), Armor Tail (priority moves work again)
- Critically shuts down ability-reliant teams: Rain teams lose Drizzle + Swift Swim; Sun teams lose Drought + Chlorophyll
- Self-harm: Weezing's own abilities are also suppressed (Neutralizing Gas suppresses itself — but the effect is already applied)
- When Weezing is KO'd or switched out, all ability suppression ends immediately

---

### 4. Fake Out Counters via Ability

Fake Out is the most common disruptive move in doubles (Incineroar, Ambipom, Lopunny, etc.). Abilities that interact with Fake Out:

| Ability | Pokemon | Effect on Fake Out |
|---------|---------|-------------------|
| Inner Focus | Dragonite, Lucario, Mienshao, Gallade (Mega) | Blocks flinch — Fake Out still deals damage but no flinch |
| Shield Dust `[Unconfirmed legal user]` | Dustox, Beautifly | Blocks secondary effects of moves including flinch |
| Armor Tail | Farigiraf | Completely prevents priority moves — Fake Out fails entirely |
| Own Tempo | Indeedee, Slowbro | Does NOT block Fake Out flinch (Own Tempo only blocks confusion and Intimidate) |
| Oblivious | Dondozo, Slowpoke line | Does NOT block Fake Out flinch |

> **Critical clarification:** Own Tempo and Oblivious block Intimidate (from Gen VIII onward) but do **NOT** block Fake Out's flinch. Flinch is not a confusion or infatuation effect. Only Inner Focus and Armor Tail (via priority blocking) fully counter Fake Out.

---

### 5. Redirection and Ability Interactions

Redirection moves (Follow Me, Rage Powder) direct all single-target moves to the redirector. Abilities interact with this:

- **Lightning Rod** `[Unconfirmed — check legal Pokemon]`: Draws Electric moves to self; Electric immunity; +1 SpA boost from absorbed Electric hit
- **Storm Drain** `[Unconfirmed — check legal Pokemon]`: Draws Water moves to self; Water immunity; +1 SpA boost
- **Rage Powder** (move): Draws attacks to user; does NOT redirect moves aimed at specific targets via some abilities
- Follow Me user with Prankster (Whimsicott) gets +1 priority on Follow Me, making it nearly guaranteed to set up redirection first

---

### 6. Priority Move Landscape

Understanding which abilities affect move priority is critical in doubles:

| Ability | Priority Effect | Pokemon |
|---------|----------------|---------|
| Prankster | Status moves +1 priority | Whimsicott, Grimmsnarl |
| Gale Wings | Flying moves +1 priority at full HP | Talonflame |
| Armor Tail | Prevents all opponent priority moves vs. team | Farigiraf |
| Queenly Majesty `[Unconfirmed]` | Prevents opponent priority vs. team | Tsareena if legal |

---

## Ability Counters Index

Quick reference: what answers which ability.

| Ability to Counter | Primary Answer | Secondary Answer |
|-------------------|---------------|-----------------|
| Intimidate | Inner Focus / Own Tempo / Oblivious | Defiant (+2 Atk back) |
| Drought (Mega Charizard Y) | Pelipper Drizzle overrides | Tyranitar Sand overrides; KO Charizard |
| Drizzle (Pelipper) | Mega Charizard Y Drought overrides | Tyranitar Sand overrides; KO Pelipper |
| Unburden (Sneasler) | KO before item consumed | Trick Room; Gastro Acid |
| Supreme Overlord (Kingambit) | KO Kingambit early | Burn (halves physical damage); Intimidate -Atk |
| Multiscale (Dragonite) | Fake Out chip | Sandstorm chip; Rock Slide spread |
| Gale Wings (Talonflame) | Chip any damage (Fake Out, spread moves) | Rock Slide (4× weakness) |
| Shadow Tag (Mega Gengar) | Ghost-type on team (can switch freely) | Shed Shell item |
| Armor Tail (Farigiraf) | Gastro Acid; Neutralizing Gas | Non-priority moves bypass it entirely |
| Prankster (Whimsicott) | Dark-type on team (immune to Prankster status) | Taunt the Whimsicott |
| Sand Stream (Tyranitar) | Drizzle or Drought weather override | KO Tyranitar |
| Neutralizing Gas (Weezing) | KO Weezing immediately | Use moves/strategy that doesn't rely on abilities |

---

## Changelog

- 2026-04-22: Initial build. Sourced from championsmeta.io (usage data), pikalytics.com/champions (top usage + ability highlights), serebii.net/abilitydex (individual ability pages), bulbapedia.bulbagarden.net (Intimidate doubles mechanics, weather interactions, Prankster details), and existing /knowledge/ files (roster.md, current.md, mechanics.md). Covers S-Tier through B-Tier abilities, full ability reference table, Mega Evolution ability changes table, and doubles interaction notes. Items marked [Unconfirmed] require Champions-specific verification.
