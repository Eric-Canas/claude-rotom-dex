# Weather & Terrain — Pokemon Champions M-1 / Regulation M-A

**Last Updated:** 2026-04-22
**Format:** M-1 / Regulation M-A — Doubles (2v2), Level 50, 186 legal Pokemon
**Sources:** Bulbapedia Weather/Terrain pages (Gen IX mechanics), existing knowledge base (abilities.md, items.md, current.md, speed-tiers.md)

> **Format note:** NO Terastallization, NO Z-Moves, NO Dynamax. Weather and terrain are the two dominant strategic axes in M-1 — Sun Offense and Rain Offense are the top two archetypes. Every team must have explicit answers to both.

---

## Table of Contents

1. [Weather Conditions](#weather-conditions)
   - [Harsh Sunlight](#harsh-sunlight)
   - [Rain](#rain)
   - [Sandstorm](#sandstorm)
   - [Snow](#snow)
   - [Fog](#fog)
2. [Terrain Conditions](#terrain-conditions)
   - [Electric Terrain](#electric-terrain)
   - [Grassy Terrain](#grassy-terrain)
   - [Misty Terrain](#misty-terrain)
   - [Psychic Terrain](#psychic-terrain)
3. [Speed Control in Weather/Terrain Context](#speed-control-in-weatherterrain-context)
4. [Weather War Reference](#weather-war-reference)
5. [Field Condition Interactions Table](#field-condition-interactions-table)
6. [Changelog](#changelog)

---

# Weather Conditions

**General rules:**
- Only one weather condition can be active at a time. A new weather immediately overwrites the old one.
- Base weather duration is **5 turns** (including the turn it is set). Weather rocks extend this to **8 turns**.
- When two weather-setting abilities activate simultaneously (both Pokemon sent in on the same turn), they resolve in Speed order — fastest first, slowest last. **The slower setter's weather takes precedence** because it activates last.
- Weather set by a move (Sunny Day, Rain Dance, etc.) lasts the standard 5 turns regardless.
- Weather does NOT deal end-of-turn damage to Pokemon with Safety Goggles. [Unconfirmed — mainline data]

---

## Harsh Sunlight

**Setters:**
| Source | Type | Notes |
|--------|------|-------|
| Drought (ability) | Ability | Mega Charizard Y — activates on Mega Evolution |
| Sunny Day | Move | 5 turns; can be used by any Pokemon that has it |

> **M-1 context:** Mega Charizard Y is the only reliable legal Drought user. Torkoal (Drought) is NOT in the Paldea Pokédex. Ninetales/Alolan Ninetales Drought legality is `[Unconfirmed — verify if either form is in the 186 legal Pokemon]`. Groudon (Desolate Land / Drought) is Legendary and banned.

**Duration:**
- Base: **5 turns** (turn of activation counts)
- With **Heat Rock**: **8 turns**

> Heat Rock is held by the Pokemon that sets the weather (the Drought user or Sunny Day user), not any other team member.

**Damage effects:**
| Move type | Multiplier | Notes |
|-----------|-----------|-------|
| Fire-type moves | **×1.5** | Applies to all Fire moves used by any Pokemon in sun |
| Water-type moves | **×0.5** | Applies to all Water moves used by any Pokemon in sun |

**Status effects:**
- Freezing is **impossible** in harsh sunlight — no Pokemon can be frozen while sun is active
- Prevents freeze thaw timing issues — any Fire move that hits a frozen target still thaws them, but no new freezes can occur

**Ability interactions:**
| Ability | Effect | Legal Users (M-1) |
|---------|--------|-------------------|
| Chlorophyll | **×2 Speed** during harsh sunlight | Venusaur (base 80 Spe → 132+52=184 neutral, ×2=232), Leafeon (95→147→294), Whimsicott (HA, 116→168→336), Jumpluff (110→162→324) |
| Solar Power | +50% SpA, -1/16 HP per turn | Mega Houndoom (Mega ability) |
| Flower Gift | +50% Atk and SpDef for user and ally | `[Unconfirmed — check if Cherrim is in 186 legal pool]` |
| Harvest | 100% chance to restore consumed Berry at end of turn | `[Unconfirmed — verify if relevant in M-1]` |
| Dry Skin | Takes 1/8 max HP damage per turn in sun | `[Unconfirmed — check legal Dry Skin users]` |

**Move interactions:**
| Move | Sun Effect |
|------|-----------|
| Solar Beam / Solar Blade | **No charge turn** — fires immediately |
| Weather Ball | Becomes **Fire-type**, power doubles to **100 BP** (before STAB, spread, etc.) |
| Synthesis / Morning Sun / Moonlight | Restores **2/3 max HP** instead of 1/2 |
| Thunder | Accuracy drops to **50%** |
| Hurricane | Accuracy drops to **50%** |
| Blizzard | No change in sun |
| Growth | **+2 Atk AND +2 SpA** (doubles the stat boost) |

**End-of-turn damage:** None. Harsh Sunlight does not chip Pokemon.

**Legal setters in M-1 (186 pool):**
| Pokemon | Setter | Usage |
|---------|--------|-------|
| MEGA CHARIZARD Y (#6) | Drought (on Mega Evolution) | ~18% |

**Top users in M-1:**
| Pokemon | Reason | Core Move |
|---------|--------|-----------|
| MEGA CHARIZARD Y | The setter itself — 159 SpA + STAB Fire Blast at ×1.5 = devastating | Fire Blast, Solar Beam, Heat Wave |
| VENUSAUR (Chlorophyll) | Doubles Speed in sun, bulky special attacker | Giga Drain, Sludge Bomb, Sleep Powder |
| LEAFEON (Chlorophyll) | 95 base Spe → 294 in sun; physical Grass attacker | Leaf Blade, X-Scissor |
| JUMPLUFF (Chlorophyll) | 110 base Spe → 324 in sun; support/speed control | Sleep Powder, Tailwind, Encore |
| WHIMSICOTT (Chlorophyll HA) | 116 base Spe → 336 in sun; also Prankster on non-HA | Tailwind, Moonblast, Energy Ball |
| MEGA HOUNDOOM | Solar Power in sun, Fire/Dark coverage | Fire Blast, Dark Pulse |

**Counterplay:**
- **Pelipper (Drizzle):** Rain Dance overrides sun immediately; the weather war — see [Weather War Reference](#weather-war-reference)
- **Tyranitar (Sand Stream):** Sand overrides sun; Tyranitar is faster than most sun setters so its sand usually lands last and overrides
- **Hippowdon (Sand Stream):** Slower sand setter; check speed vs. Charizard Y's effective speed to determine who sets last
- **Cloud Nine / Air Lock:** `[Unconfirmed — verify if any legal Pokemon have Cloud Nine; Altaria pre-Mega has Cloud Nine. Mega Altaria gains Pixilate. Golduck's HA is Cloud Nine — verify Golduck is in 186 pool]`
- **KO Mega Charizard Y:** Sun expires after 5 (or 8) turns, and the weather reverts to none. Remove the setter to end the threat.

---

## Rain

**Setters:**
| Source | Type | Notes |
|--------|------|-------|
| Drizzle (ability) | Ability | Pelipper — activates on entry/switch-in |
| Rain Dance | Move | 5 turns; any Pokemon with the move |

> **M-1 context:** Pelipper is the ONLY reliable legal Rain setter. Politoed (Drizzle) is not in the Paldea Pokédex. Kyogre (Primordial Sea) is Legendary and banned.

**Duration:**
- Base: **5 turns**
- With **Damp Rock**: **8 turns** (standard on Pelipper in Rain archetypes)

**Damage effects:**
| Move type | Multiplier | Notes |
|-----------|-----------|-------|
| Water-type moves | **×1.5** | Applies to all Water moves |
| Fire-type moves | **×0.5** | Fire moves are drastically weakened in rain |

**Status effects:**
- No direct status immunity from rain itself (unlike Misty Terrain)
- Synthesis/Morning Sun/Moonlight restore only **1/4 max HP** (down from 1/2) — punishes recovery moves during rain

**Ability interactions:**
| Ability | Effect | Legal Users (M-1) |
|---------|--------|-------------------|
| Swift Swim | **×2 Speed** during rain | Basculegion (78 Spe → 130+52=182→×2=264), Kingdra (85→137→274), Barraskewda (136→188→376), Seismitoad (74→126→252), Ludicolo (70→122→244) |
| Rain Dish | Restores 1/16 max HP per turn | `[Unconfirmed — verify legal Rain Dish users]` |
| Dry Skin | Restores 1/8 max HP per turn | `[Unconfirmed — verify legal Dry Skin users]` |
| Hydration | Cures non-volatile status at end of each turn | `[Unconfirmed — verify legal Hydration users]` |

**Move interactions:**
| Move | Rain Effect |
|------|-----------|
| Thunder | **100% accuracy** (ignores all accuracy/evasion checks) |
| Hurricane | **100% accuracy** (ignores all accuracy/evasion checks) |
| Blizzard | Power **halved** in rain |
| Solar Beam / Solar Blade | **Requires charge turn** (sun benefit is removed) — effectively unusable without Power Herb |
| Weather Ball | Becomes **Water-type**, power doubles to **100 BP** |
| Synthesis / Morning Sun / Moonlight | Restores only **1/4 max HP** |
| Electro Shot | **No charge turn** in rain — fires immediately with automatic +1 SpA boost |

> **Doubles note:** Archaludon's Electro Shot in Rain skips the charge turn. This is one of the highest-priority offensive interactions in the current meta — Pelipper + Archaludon means Electro Shot fires on turn 1 with no setup.

**End-of-turn damage:** None. Rain does not chip Pokemon.

**Legal setters in M-1 (186 pool):**
| Pokemon | Setter | Usage |
|---------|--------|-------|
| PELIPPER (#279) | Drizzle (ability) | ~16% |

**Top users in M-1:**
| Pokemon | Reason | Core Move |
|---------|--------|-----------|
| PELIPPER | The setter itself; Hurricane 100% accuracy in rain | Hurricane, U-turn, Tailwind |
| ARCHALUDON | Electro Shot no charge in rain; Stamina bulk builds; Hadron Engine if Electric Terrain active | Electro Shot, Flash Cannon, Thunder |
| MEGA BLASTOISE | Mega Launcher + Origin Pulse in rain = ×1.5 Rain × ×1.5 Mega Launcher × ×1.5 STAB × ×0.75 spread = ×2.53 per target | Origin Pulse, Water Pulse, Shell Smash |
| BARRASKEWDA | 136 base Spe → 376 in rain (fastest Swift Swim abuser); pure physical Water attacker | Liquidation, Close Combat, Psychic Fangs |
| BASCULEGION | Swift Swim + Adaptability; Last Respects Water move at ×2 STAB × ×1.5 Rain in rain | Last Respects, Wave Crash, Shadow Ball |
| KINGDRA | Swift Swim; Dragon/Water = excellent coverage; Dragon-type resists resists Water | Draco Meteor, Surf, Scald |
| LUXRAY | 73% win rate correlation with Mega Blastoise — likely as Intimidate support enabling Blastoise setup | Strong attacker, Intimidate user |

**Counterplay:**
- **Mega Charizard Y (Drought):** Sun overwrites rain; rain teams must account for this matchup
- **Tyranitar (Sand Stream):** Sand overwrites rain; Tyranitar at 100 base Spe vs. Pelipper at 65 base Spe — in simultaneous send, Tyranitar's Sand sets first (faster), Pelipper's Rain sets second (slower) → **Rain wins** that exchange. But Tyranitar can switch in later to override Rain mid-game.
- **Hippowdon (Sand Stream):** Base 47 Spe — slower than Pelipper (65). In simultaneous send, Pelipper sets Rain first, Hippowdon sets Sand second → **Sand wins**.
- **KO Pelipper:** Rain expires naturally in 5–8 turns. Without a way to reset, rain teams lose their core advantage after those turns.

---

## Sandstorm

**Setters:**
| Source | Type | Notes |
|--------|------|-------|
| Sand Stream (ability) | Ability | Tyranitar, Hippowdon — activates on entry |
| Sand Spit (ability) | Ability | `[Unconfirmed — check if Sand Spit users are in 186 legal pool]` |
| Sandstorm | Move | 5 turns |

**Duration:**
- Base: **5 turns**
- With **Smooth Rock**: **8 turns**

**Damage effects:**
- No move power boosts from sandstorm specifically
- Rock-type Special Defense is **boosted by ×1.5** for Rock-type Pokemon during sandstorm (Gen IV+)

**Status effects:** None (sandstorm does not grant status immunity)

**Ability interactions:**
| Ability | Effect | Legal Users (M-1) |
|---------|--------|-------------------|
| Sand Rush | **×2 Speed** during sandstorm | Excadrill (110 Spe → 162+52=214→×2=428 in sand — extremely fast), Lycanroc (112→164→328) |
| Sand Force | +30% power to Rock, Ground, and Steel-type moves | MEGA GARCHOMP (Mega ability), standard Garchomp lacks Sand Force (has Sand Veil or Rough Skin) |
| Sand Veil | +20% evasion during sandstorm | GARCHOMP (base form, non-Mega) |
| Sand Spit | Sets sandstorm when hit by an attack | `[Unconfirmed]` |
| Shore Up | Restores 2/3 max HP during sandstorm instead of 1/2 | Sandygast/Palossand `[Unconfirmed — verify legal pool]` |

**Move interactions:**
| Move | Sand Effect |
|------|-----------|
| Weather Ball | Becomes **Rock-type**, power doubles to **100 BP** |
| Solar Beam / Solar Blade | **Requires charge turn** |
| Synthesis / Morning Sun / Moonlight | Restores only **1/4 max HP** |

**End-of-turn damage:**
- All Pokemon NOT of Rock, Ground, or Steel type take **1/16 of their max HP** per turn
- This chips: Mega Charizard Y, Dragonite (Multiscale at full HP? — the chip damage DOES break Multiscale), Sneasler, Incineroar, most of the meta
- **Immune types (no chip):** Rock, Ground, Steel — and any Pokemon with Sand Veil, Sand Rush, Sand Force, Overcoat, Magic Guard, or Safety Goggles

**Legal setters in M-1 (186 pool):**
| Pokemon | Setter | Speed (Spe stat) |
|---------|--------|-------------------|
| TYRANITAR (#248) | Sand Stream | Base 100 — neutral 252 = 152 |
| HIPPOWDON (#450) | Sand Stream | Base 47 — neutral 252 = 99 |

**Top users in M-1:**
| Pokemon | Reason | Core Move |
|---------|--------|-----------|
| MEGA GARCHOMP | Sand Force boosts Earthquake (+30%), resists sand chip (Dragon/Ground = Ground, immune) | Earthquake, Dragon Claw, Stone Edge |
| EXCADRILL | Sand Rush doubles speed to 428 — fastest Pokemon on field; Steel/Ground types immune to sand chip | Earthquake, Iron Head, Rock Slide |
| TYRANITAR | The setter itself; Rock/Dark — immune to sand chip; +50% SpD in sand; Supreme Overlord counter with Chople Berry | Stone Edge, Crunch, Earthquake |
| HIPPOWDON | Slower setter; bulky Ground — immune to sand chip; Shore Up recovery in sand | Earthquake, Slack Off, Stealth Rock `[Unconfirmed if hazards in Champions]` |

**Counterplay:**
- **Pelipper (Drizzle):** Rain overwrites Sand
- **Mega Charizard Y (Drought):** Sun overwrites Sand
- Sand is the **third** weather archetype in M-1 — less dominant than Sun/Rain but a real threat against teams without Ground/Rock/Steel coverage
- Sand chip gradually wears down non-immune Pokemon — even bulky pivots like Incineroar take 1/16 HP per turn

---

## Snow

> **Generation note:** In Generation IX (Scarlet/Violet and Pokemon Champions), **Hail has been replaced by Snow** (set by Snowscape or Chilly Reception). Snow Warning and Icy Rock still function as setters/extenders. The behavior is different from Hail — Snow does NOT chip non-Ice-type Pokemon.

**Setters:**
| Source | Type | Notes |
|--------|------|-------|
| Snow Warning (ability) | Ability | Aurorus (primary legal user), Mega Abomasnow |
| Snowscape | Move | 5 turns |
| Chilly Reception | Move | Sets snow and switches user out |

**Duration:**
- Base: **5 turns**
- With **Icy Rock**: **8 turns**

**Damage effects:**
- Ice-type Defense is **boosted by ×1.5** for Ice-type Pokemon during Snow (Gen IX+)
- No move power boosts

**Status effects:** None

**Ability interactions:**
| Ability | Effect | Legal Users (M-1) |
|---------|--------|-------------------|
| Slush Rush | **×2 Speed** during Snow | Cetitan (base 71 Spe → 123+52=175→×2=350), Alolan Sandshrew/Sandslash `[Unconfirmed — verify Alolan forms in 186 legal pool]` |
| Ice Body | Restores 1/16 max HP per turn during Snow/Hail | `[Unconfirmed — verify Ice Body users in 186 pool]` |
| Snow Cloak | +20% evasion during Snow/Hail | Alolan Ninetales, Glaceon, others `[Unconfirmed — verify legal pool]` |

**Move interactions:**
| Move | Snow Effect |
|------|-----------|
| Blizzard | **100% accuracy** in Snow (ignores accuracy/evasion) |
| Weather Ball | Becomes **Ice-type**, power doubles to **100 BP** |
| Solar Beam / Solar Blade | **Requires charge turn** |
| Synthesis / Morning Sun / Moonlight | Restores only **1/4 max HP** |

**End-of-turn damage:** **NONE in Snow (Gen IX+).** Unlike the old Hail mechanic, Snow does not chip non-Ice-type Pokemon. This is a significant departure from Gen VIII and earlier.

> **Historical note:** In Gen VIII and earlier, Hail dealt 1/16 HP chip damage to non-Ice types each turn (mirroring Sandstorm). Pokemon Champions uses Gen IX mechanics — Snow replaces Hail with no chip damage.

**Legal setters in M-1 (186 pool):**
| Pokemon | Setter | Notes |
|---------|--------|-------|
| AURORUS (#699) | Snow Warning | Rock/Ice — ironically takes ×4 from Fighting, ×4 from Steel `[Unconfirmed — confirm Aurorus in 186 legal pool]` |
| MEGA ABOMASNOW (#460) | Snow Warning | Grass/Ice — gets STAB Blizzard in own weather |

**Top users in M-1:**
Snow is the least meta-relevant weather archetype in M-1. It does not feature prominently in the dominant archetypes.

| Pokemon | Reason |
|---------|--------|
| CETITAN | Slush Rush + thick physical bulk (100 HP, 135 Atk) |
| MEGA ABOMASNOW | Snow Warning sets own weather; Blizzard 100% accuracy + STAB |

**Counterplay:**
- Any other weather setter overwrites Snow
- Snow teams are uncommon in M-1 — they are rarely a primary threat, but Blizzard at 100% accuracy in Snow can be disruptive against unprepared teams (110 BP spread move hitting both opponents at ×0.75 = 82.5 effective BP to each)

---

## Fog

**Setters:** Fog cannot be set by any move or ability in competitive play. It is an overworld condition in Sinnoh and Hisui games.

**Effects:** Reduces accuracy of all moves.

**M-1 relevance:** **None.** Fog does not exist as a competitive weather condition in Pokemon Champions. Not relevant to M-1 team building or matchup analysis.

---

# Terrain Conditions

**General rules:**
- Only one terrain can be active at a time. New terrain immediately overwrites old terrain.
- Base terrain duration is **5 turns** (including the turn set). Terrain Extender extends to **8 turns**.
- Terrain only affects **grounded** Pokemon. A Pokemon is airborne (and thus unaffected by terrain) if it is:
  - Flying-type (unless Gravity or Smack Down grounds them)
  - Holding an Air Balloon (until it pops)
  - Using Magnet Rise or Telekinesis
  - In the semi-invulnerable turn of a move (Fly, Bounce, Dig, etc.)
- Levitate ability users are grounded for terrain purposes `[Unconfirmed — clarify: in Gen IX, Levitate does NOT grant air status for terrain, but does grant Ground immunity. Verify Champions-specific ruling]`
- Terrain effects apply to all grounded Pokemon regardless of which side set the terrain.
- The current terrain affects Nature Power (selects a terrain-specific move), Terrain Pulse (type change + power double), and Secret Power.

---

## Electric Terrain

**Setters:**
| Source | Type | Notes |
|--------|------|-------|
| Electric Surge (ability) | Ability | Pincurchin — activates on entry |
| Hadron Engine (ability) | Ability | ARCHALUDON — sets Electric Terrain AND boosts SpA by ×4/3 while terrain is active |
| Electric Terrain | Move | 5 turns |

**Duration:**
- Base: **5 turns**
- With **Terrain Extender**: **8 turns**

**Move boost:** Electric-type moves used by grounded Pokemon deal **×1.3 damage** (Gen VIII+).
> Note: The boost was ×1.5 in Generation VI–VII. Pokemon Champions uses Gen IX mechanics — the boost is ×1.3.

**Status protection:** Grounded Pokemon **cannot be put to sleep** while Electric Terrain is active. Yawn (delayed sleep) also fails to induce sleep on grounded targets.

**Other effects:**
- **Surge Surfer** ability (legal user: Alolan Raichu `[Unconfirmed — verify]`): doubles Speed on Electric Terrain
- **Hadron Engine** (Archaludon): sets Electric Terrain on entry AND grants Archaludon a ×4/3 (~33%) SpA boost while the terrain remains active — stacks with the ×1.3 move boost for Electric moves
- Nature Power becomes Thunderbolt in Electric Terrain
- Terrain Pulse becomes Electric-type with doubled power (100 BP) in Electric Terrain

**Legal setters in M-1 (186 pool):**
| Pokemon | Setter | Notes |
|---------|--------|-------|
| PINCURCHIN (#816) | Electric Surge | Electric-type; sets terrain on entry |
| ARCHALUDON (#1018) | Hadron Engine | 12.8% usage; Electric/Steel; self-benefits from terrain it sets |

**Doubles interactions:**
- **Archaludon + Pelipper core:** Electric Terrain from Archaludon AND Rain from Pelipper stack. Archaludon's Electro Shot skips charge in Rain AND gets the Hadron Engine SpA boost AND the ×1.3 terrain Electric boost if grounded. This is extremely powerful.
- **Sleep immunity in doubles:** Electric Terrain blocks Spore, Yawn, Sleep Powder from affecting grounded targets — prevents Amoonguss (`[Unconfirmed — verify if legal]`) redirection + sleep strategies
- **Spread consideration:** Thunderbolt is single-target. Discharge is spread (hits ally too!) — be careful not to chip a Slush Rush or Swift Swim ally

**Counterplay:**
- Any other terrain overwrites Electric Terrain
- Grassy Terrain from the opponent is the most common counterplay — it simultaneously benefits the opposing team
- Airborne Pokemon (Flying-types, Air Balloon) do not get the sleep immunity — they can still be put to sleep in Electric Terrain

---

## Grassy Terrain

**Setters:**
| Source | Type | Notes |
|--------|------|-------|
| Grassy Surge (ability) | Ability | `[Unconfirmed — verify if any legal Paldea Pokemon have Grassy Surge; Tapu Bulu has it but is Legendary. Rillaboom has Grassy Surge as HA — verify if Rillaboom is in 186 pool]` |
| Seed Sower (ability) | Ability | Arboliva `[Unconfirmed — verify]` |
| Grassy Terrain | Move | 5 turns |

**Duration:**
- Base: **5 turns**
- With **Terrain Extender**: **8 turns**

**Move boost:** Grass-type moves used by grounded Pokemon deal **×1.3 damage** (Gen VIII+).

**Status protection:** None (Grassy Terrain does not block status conditions).

**Other effects:**
- All grounded Pokemon restore **1/16 of max HP** at the end of each turn
- **Earthquake, Bulldoze, and Magnitude** have their power **halved (×0.5)** while Grassy Terrain is active — critical doubles interaction
- **Grassy Glide** move (if legal `[Unconfirmed]`): gains +1 priority in Grassy Terrain (becomes +1 priority Grass-type move)
- **Grass Pelt** ability: +50% Defense while Grassy Terrain is active
- Nature Power becomes Energy Ball in Grassy Terrain
- Terrain Pulse becomes Grass-type with doubled power (100 BP) in Grassy Terrain

**Legal setters in M-1 (186 pool):**
`[Unconfirmed — needs verification. Rillaboom (Grassy Surge HA) is a key question. If Rillaboom is not in the 186 Paldea pool, Grassy Terrain must be set via move only]`

**Doubles interactions:**
- **Earthquake halved:** This is the most important Grassy Terrain doubles interaction. Earthquake normally hits all adjacent Pokemon (both opponents + ally in standard doubles). Under Grassy Terrain, Earthquake's already-nerfed spread damage is halved again: 100 BP × 0.75 (spread) × 0.5 (Grassy Terrain) = **37.5 effective BP** per target. Earthquake becomes nearly useless in Grassy Terrain.
- **Healing for both sides:** The 1/16 HP/turn heal applies to ALL grounded Pokemon, including opponents. Setting Grassy Terrain heals the opponent's grounded Pokemon too. Use only when the Grass move boost or Earthquake suppression is more valuable than giving the opponent free healing.
- **Grassy Glide doubles spike:** If legal, +1 priority Grass move in own terrain is a strong anti-Rain tool (hits Swift Swim Water-types).

**Counterplay:**
- Any other terrain overwrites Grassy Terrain
- Airborne Pokemon cannot receive the 1/16 HP heal
- The heal also benefits the opponent — be careful not to set Grassy Terrain into bulky opposing Pokemon that benefit more from the passive recovery

---

## Misty Terrain

**Setters:**
| Source | Type | Notes |
|--------|------|-------|
| Misty Surge (ability) | Ability | Galarian Weezing (HA) — also has Neutralizing Gas as standard ability |
| Misty Terrain | Move | 5 turns |

**Duration:**
- Base: **5 turns**
- With **Terrain Extender**: **8 turns**

**Move "boost":**
- Halves the damage of **Dragon-type moves** targeting grounded Pokemon (×0.5 to Dragon moves hitting grounded targets)
- This is NOT a boost for the setter's team — it is a debuff to Dragon moves affecting grounded Pokemon on BOTH sides

**Status protection:**
- **Prevents all non-volatile status conditions** from being inflicted on grounded Pokemon (no Burn, Freeze, Paralysis, Sleep, Poison, or Toxic while grounded in Misty Terrain)
- **Prevents confusion** on grounded Pokemon (Gen VII+)

**Other effects:**
- Nature Power becomes Moonblast in Misty Terrain
- Terrain Pulse becomes Fairy-type with doubled power (100 BP) in Misty Terrain

**Legal setters in M-1 (186 pool):**
| Pokemon | Setter | Notes |
|---------|--------|-------|
| GALARIAN WEEZING (#110) | Misty Surge (HA) | Fairy/Poison; also has Neutralizing Gas as standard — check which ability is run |

`[Unconfirmed — verify if any other Paldea-legal Pokemon have Misty Surge]`

**Doubles interactions:**
- **Status immunity in doubles:** Misty Terrain blocks Incineroar's Will-O-Wisp, Sneasler's Dire Claw secondary effects (no sleep/paralysis/poison from Dire Claw while grounded under Misty Terrain), paralysis from Thunder Wave, burn from Flamethrower secondaries — extremely powerful blanket protection
- **Dragon-type debuff:** Halves Dragonite's Dragon moves, Mega Garchomp's Draco Meteor. Useful defensively but does not help the setter's own Dragon-type allies either
- **Misty Terrain + Galarian Weezing:** If Galarian Weezing runs Misty Surge instead of Neutralizing Gas, it trades ability suppression utility for team-wide status immunity — a fundamentally different support role
- **Does NOT block:** Gastro Acid (move-based ability suppression), stat drops from moves (Intimidate is an ability, not status — verify if Misty Terrain blocks Intimidate's Attack drop: it does NOT, Intimidate is not a status condition)

**Counterplay:**
- Any other terrain overwrites Misty Terrain
- Airborne Pokemon are not protected by Misty Terrain — Thunder Wave can still paralyze a Flying-type even in Misty Terrain
- The Dragon-type damage halving affects both sides — setting Misty Terrain while running Dragon-type attackers is self-defeating

---

## Psychic Terrain

**Setters:**
| Source | Type | Notes |
|--------|------|-------|
| Psychic Surge (ability) | Ability | `[Unconfirmed — Tapu Lele has Psychic Surge but is Legendary. Verify if any legal Paldea Pokemon have Psychic Surge]` |
| Psychic Terrain | Move | 5 turns |

**Duration:**
- Base: **5 turns**
- With **Terrain Extender**: **8 turns**

**Move boost:** Psychic-type moves used by grounded Pokemon deal **×1.3 damage** (Gen VIII+).

**Status protection:** None.

**Other effects:**
- **Prevents priority moves from hitting grounded Pokemon.** This blocks ALL priority moves (positive priority) targeting grounded Pokemon — including Fake Out (+3), Extreme Speed (+2), Sucker Punch (+1), Aqua Jet (+1), Quick Attack (+1), etc.
- This is NOT the same as Armor Tail — Psychic Terrain blocks priority moves hitting grounded targets regardless of the terrain setter's position; Armor Tail is an ability with specific interactions
- Nature Power becomes Psychic in Psychic Terrain
- Terrain Pulse becomes Psychic-type with doubled power (100 BP) in Psychic Terrain
- **Expanding Force:** If legal, becomes spread move (hits both opponents) and gains ×1.5 power in Psychic Terrain on top of the ×1.3 terrain boost

**Legal setters in M-1 (186 pool):**
`[Unconfirmed — if no legal ability setter exists, Psychic Terrain must be set via move only. This severely limits its viability as a primary strategy]`

**Doubles interactions:**
- **Priority blocking is massive in doubles.** Fake Out is the #1 priority move in the format (~50% Incineroar usage). If Psychic Terrain is active, Fake Out cannot hit grounded targets. This completely shuts down Incineroar's opening turn tempo play.
- **Does NOT block:** Fake Out against airborne targets (Flying-type opponents). Prankster-boosted moves `[Unconfirmed — verify if Psychic Terrain blocks Prankster-boosted status moves targeting grounded opponents; mainline data suggests Prankster moves gain priority from Prankster, so they should be blocked by Psychic Terrain]`.
- **Sucker Punch is blocked:** Kingambit's primary priority finisher cannot hit grounded opponents in Psychic Terrain.
- **Grassy Glide would be blocked:** If legal, Grassy Glide (+1 priority in Grassy Terrain) would be blocked by Psychic Terrain if Psychic Terrain overwrites Grassy Terrain.

**Counterplay:**
- Any other terrain overwrites Psychic Terrain
- Airborne Pokemon (Flying-types, Air Balloon holders) are NOT protected — priority moves can still hit airborne targets in Psychic Terrain
- Use priority moves BEFORE Psychic Terrain is set, or switch to targeting the Psychic Terrain user

---

# Speed Control in Weather/Terrain Context

## Swift Swim + Rain

**Mechanic:** Swift Swim doubles the holder's Speed stat during Rain (from Drizzle or Rain Dance). This is a flat ×2 multiplier applied after all other stat calculations.

**Formula:** Effective Speed = (calculated Speed stat) × 2

| Pokemon | Base Spe | Neutral 252 Spe | Under Rain (×2) | Notes |
|---------|----------|-----------------|-----------------|-------|
| BARRASKEWDA | 136 | 188 | **376** | Fastest Swift Swim abuser; outspaces everything |
| EXCADRILL | 110 | 162 | **324** | Also has Sand Rush for Sand teams |
| KINGDRA | 85 | 137 | **274** | Solid; Dragon/Water typing adds coverage |
| BASCULEGION | 78 | 130 | **260** | Adaptability + Rain bonus on Water moves |
| SEISMITOAD | 74 | 126 | **252** | Ground coverage vs. Electric-type switch-ins |
| LUDICOLO | 70 | 122 | **244** | Grass/Water — resists Water; Rain advantage |

**Rain core setup:** Pelipper leads and sets Rain on entry (Drizzle). Swift Swim user is sent alongside or after — it immediately reaches double Speed on the first full turn Rain is active (or even the turn Pelipper sets it, depending on who moves first).

**Key threat level:** Barraskewda at 376 effective Speed outspeeds EVERYTHING in M-1 including Sneasler at max (189 with +nature 252 EVs). In Rain, Barraskewda is the fastest non-Unburden Pokemon in the format.

---

## Chlorophyll + Sun

**Mechanic:** Chlorophyll doubles the holder's Speed during Harsh Sunlight. Same ×2 multiplier as Swift Swim.

| Pokemon | Base Spe | Neutral 252 Spe | Under Sun (×2) | Notes |
|---------|----------|-----------------|----------------|-------|
| WHIMSICOTT (HA) | 116 | 168 | **336** | Also has Prankster on non-HA — choose ability |
| JUMPLUFF | 110 | 162 | **324** | Utility/support; fast sleep moves in sun |
| LEAFEON | 95 | 147 | **294** | Physical Grass attacker |
| VENUSAUR | 80 | 132 | **264** | Bulky; Giga Drain + Sludge Bomb |

**Sun core setup:** Mega Charizard Y Mega-Evolves (activating Drought immediately) — Chlorophyll users on the field simultaneously double their Speed on that same turn. No setup delay.

**Key threat level:** Whimsicott HA at 336 effective Speed in Sun matches well against Rain's Barraskewda (376). However, Whimsicott's Speed is only relevant if running Chlorophyll (HA) — the standard Prankster Whimsicott does not have Chlorophyll.

---

## Tailwind

**Mechanic:** Tailwind doubles the Speed of all Pokemon on the user's side for **4 turns** (including the turn it is set). The Tailwind user's Speed also doubles immediately.

**Duration:** 4 turns (shorter than weather or terrain — cannot be extended by any item).

**Tailwind setters in M-1:**
| Pokemon | Setter | Priority? |
|---------|--------|-----------|
| WHIMSICOTT (Prankster) | Tailwind (status move) | YES — Prankster gives Tailwind **+1 priority**, making it near-unblockable on turn 1 |
| PELIPPER | Tailwind | No priority — goes in normal Speed order |
| FARIGIRAF | Tailwind | No priority |
| TOGEKISS `[Unconfirmed — verify Paldea legal]` | Tailwind | No priority |

**Key Speed values under Tailwind (×2):**
| Pokemon | Neutral 252 | Under Tailwind |
|---------|-------------|----------------|
| SNEASLER (120) | 172 | **344** |
| GARCHOMP (102) | 154 | **308** |
| MEGA CHARIZARD Y (100) | 152 | **304** |
| WASH ROTOM (86) | 138 | **276** |
| DRAGONITE (80) | 132 | **264** |
| SINISTCHA (70) | 122 | **244** |
| INCINEROAR (60) | 112 | **224** |
| KINGAMBIT (50) | 102 | **204** |

**Doubles use:** Whimsicott with Prankster Tailwind is the primary Tailwind setter in M-1. Because Prankster gives status moves +1 priority, Tailwind activates before most opponents can move — guaranteeing Speed control for the following turns. This is a major opener for Sun Offense and Balance teams.

---

## Trick Room

**Mechanic:** Trick Room reverses Speed order for **5 turns** (including the turn it is set). Under Trick Room, lower effective Speed acts first. Trick Room has -6 priority — it is used LAST in its activation turn.

**Duration:** 5 turns. Using Trick Room again while it is active **cancels it immediately**.

**Trick Room setters in M-1:**
| Pokemon | Speed (at 0 Spe EVs, min Speed) | Notes |
|---------|--------------------------------|-------|
| FARIGIRAF | 80 (0 EVs neutral) | 11.6% usage; Armor Tail blocks priority disruption |
| HATTERENE `[Unconfirmed]` | `[Check]` | Classic TR setter if legal |
| BRONZONG `[Unconfirmed]` | `[Check]` | Slow TR setter if legal |

> **Trick Room EV strategy:** Pokemon intended to act first under Trick Room run 0 Speed EVs, a -Speed nature (Quiet/Brave/Relaxed/Sassy), and minimum Speed IVs (0 IVs). This maximizes their "slowness," ensuring they act first in the reversed order.

**Optimal Trick Room speed range (to act first under TR):**
Lower effective Speed = higher Trick Room priority.
Target Speed below 80 (neutral, 0 EVs) to reliably outspeed most things under TR.

| Pokemon | TR Speed (0 EVs, -nature, 0 IVs) | Why it works |
|---------|----------------------------------|--------------|
| KINGAMBIT | ~50 base → ~50 effective | Naturally slow; Supreme Overlord sweeper under TR |
| INCINEROAR | ~60 base → ~55 effective | Pivot under TR; Fake Out still first regardless |
| FARIGIRAF | ~60 base → ~55 effective | Sets TR and acts "fast" under it |

**Trick Room vs. weather:** Trick Room does not affect weather or terrain directly. However, under Trick Room, **weather wars resolve differently** — slower Speed order means the FASTER Pokemon sets weather last (since ability resolution goes slowest → fastest under TR activation order? `[Unconfirmed — Trick Room affects move order, not ability activation order. Ability activation for entry remains fastest-first regardless of Trick Room]`).

---

# Weather War Reference

## Fundamental Rule

When two Pokemon with weather-setting abilities are sent onto the field simultaneously (e.g., both players reveal their lead Pokemon), their abilities activate in **Speed order from fastest to slowest**. The **last ability to activate determines the weather that remains active**.

> Fastest Pokemon's weather sets first → Slower Pokemon's weather overrides it → Slowest weather wins.

**Mnemonic: "Slow setter wins the weather war."**

## Simultaneous Send Weather Resolution

| Matchup | Faster (sets first) | Slower (sets last = WINS) | Resulting Weather |
|---------|--------------------|--------------------------|--------------------|
| Pelipper (65 Spe) vs. Tyranitar (100 Spe) | Tyranitar — Sand first | Pelipper — Rain last | **Rain** |
| Pelipper (65) vs. Hippowdon (47) | Pelipper — Rain first | Hippowdon — Sand last | **Sand** |
| Tyranitar (100) vs. Hippowdon (47) | Tyranitar — Sand first | Hippowdon — Sand last | **Sand** (no change, both Sand) |
| Mega Charizard Y (100) vs. Pelipper (65) | Mega Charizard Y — Sun first (on Mega) | Pelipper — Rain last | **Rain** (if Charizard Y megas on turn 1 and Pelipper is simultaneously sent) |
| Pelipper (65) vs. Aurorus (58 Spe) `[Unconfirmed Spe]` | Pelipper — Rain first | Aurorus — Snow last | **Snow** |

> **Critical nuance for Mega Charizard Y:** Drought activates when Charizard Mega-Evolves, which happens at the start of the turn it is commanded. If BOTH Charizard Y megas and Pelipper enters simultaneously, Drought activates in Speed order with Drizzle. Since Charizard Y base 100 Spe > Pelipper base 65 Spe, Charizard Y's Drought fires first and Pelipper's Drizzle fires second → **Rain overrides Sun** in that specific simultaneous activation.

**However:** In practice, Pelipper often leads (turn 1 switch-in) and sets Rain. Mega Charizard Y then Mega-Evolves on turn 1 or 2, triggering Drought on that turn — which overrides Rain immediately. Who sets weather last is turn-by-turn, not just based on initial leads.

## Weather Override Priority (Mid-Game)

**Last setter always wins.** If Pelipper sets Rain on Turn 1, then Tyranitar switches in on Turn 3, Tyranitar's Sand Stream activates on Turn 3 entry and overrides Rain for a fresh 5 turns of Sand. There is no "protection" for existing weather — any new weather-setting entry resets the clock and overwrites.

**Practical implications:**
- **Rain teams vs. Sun teams:** This is the central arms race of M-1. Pelipper sets Rain; Mega Charizard Y megas and overrides with Sun; the team with more flexibility to bring their setter back wins the weather. Pelipper can U-turn out and in again to reset Rain after Charizard Y's Sun.
- **Sand as a disruptor:** Tyranitar or Hippowdon can switch into Rain or Sun and immediately override. Sand teams use this to destabilize weather-dependent archetypes.
- **Weather expiry:** All weather lasts 5 turns (or 8 with rock). After expiry, weather returns to none. Teams should track turns carefully — attacking into the last turn of Rain and then losing Rain can be devastating.

## Weather Turn Counter

| Weather | Base Duration | With Rock | Typical Archetype |
|---------|--------------|-----------|-------------------|
| Harsh Sunlight | 5 turns | 8 turns (Heat Rock) | Sun Offense (Mega Charizard Y) |
| Rain | 5 turns | 8 turns (Damp Rock) | Rain Offense (Pelipper + Swift Swim) |
| Sandstorm | 5 turns | 8 turns (Smooth Rock) | Sand (Tyranitar/Hippowdon + Sand Force/Rush) |
| Snow | 5 turns | 8 turns (Icy Rock) | Snow (niche) |

## Disrupting Opposing Weather

**Cloud Nine / Air Lock:**
- Cloud Nine (Golduck HA, Lickitung, others) and Air Lock (Mega Rayquaza — banned) suppress all weather effects while the user is on the field — weather is set but has no mechanical effect.
- `[Unconfirmed — verify if Golduck is in the 186 legal pool and if Cloud Nine is accessible on legal Pokemon. Golduck (#055) is in Paldea Pokédex — verify Cloud Nine as accessible HA]`
- Mega Altaria's pre-Mega base form (Altaria) has Cloud Nine as its HA — but Mega Altaria gains Pixilate, suppressing Cloud Nine. Cloud Nine only functions on **base Altaria** before Mega-Evolving.

**Neutralizing Gas (Weezing/Galarian Weezing):**
- Suppresses ALL abilities while Weezing is on field, including Drizzle, Drought, and Sand Stream. Weather-setting abilities do not activate under Neutralizing Gas.
- However, Neutralizing Gas only prevents NEW weather from setting — it does not remove weather that was already set before Weezing entered.

**Speed manipulation to control weather war:**
- Teams run Pelipper at minimum Speed investment to guarantee Pelipper is slower than opposing Sand/Snow setters → Pelipper's Rain sets last and overrides in simultaneous leads.
- **Intentionally slow Pelipper:** If Pelipper's team wants to win simultaneous leads against Tyranitar (100 Spe), they need Pelipper to be SLOWER than Tyranitar, which it already is (65 < 100) — so Rain naturally overrides Sand in that matchup.

---

# Field Condition Interactions Table

Quick reference for how each field condition affects key meta moves. "Grounded" = applies only to grounded Pokemon using or being targeted by the move.

| Move | Sun | Rain | Sand | Snow | Electric Terrain | Grassy Terrain | Misty Terrain | Psychic Terrain |
|------|-----|------|------|------|-----------------|---------------|---------------|-----------------|
| **Earthquake** (100 BP, Ground, spread) | No change | No change | No chip immunity (user) | No change | No change | **×0.5 power** (37.5 eff. BP spread) | No change | No change |
| **Rock Slide** (75 BP, Rock, spread) | No change | No change | No change | No change | No change | No change | No change | No change |
| **Heat Wave** (95 BP, Fire, spread) | **×1.5** (142.5 BP spread → 107 eff. BP each) | **×0.5** (47.5 BP spread → 35.6 eff. BP each) | No change | No change | No change | No change | No change | No change |
| **Blizzard** (110 BP, Ice, spread) | No change | **×0.5 power** (55 BP spread) | No change | **100% accuracy** | No change | No change | No change | No change |
| **Thunder** (110 BP, Electric) | **50% accuracy** | **100% accuracy** | No change | No change | **×1.3** (grounded) | No change | No change | No change |
| **Solar Beam** (120 BP, Grass) | **No charge turn** | **Requires charge turn** | Requires charge turn | Requires charge turn | No change | **×1.3** (grounded) | No change | **×1.3** (grounded) — no, Psychic terrain only boosts Psychic moves |
| **Weather Ball** (50 BP base, varies) | **Fire, 100 BP** | **Water, 100 BP** | **Rock, 100 BP** | **Ice, 100 BP** | No change (stays same type unless weather active) | No change | No change | No change |
| **Terrain Pulse** (50 BP base, varies) | No change | No change | No change | No change | **Electric, 100 BP** (grounded) | **Grass, 100 BP** (grounded) | **Fairy, 100 BP** (grounded) | **Psychic, 100 BP** (grounded) |
| **Hurricane** (110 BP, Flying) | **50% accuracy** | **100% accuracy** | No change | No change | No change | No change | No change | No change |
| **Electro Shot** (130 BP, Electric) | No change | **No charge turn** + **+1 SpA** auto-boost | No change | No change | **×1.3** (grounded) | No change | No change | No change |
| **Fake Out** (+3 priority, Normal) | No change | No change | No change | No change | **Blocked vs. grounded** (sleep rule doesn't apply; flinch ≠ sleep — Fake Out IS blocked by Psychic Terrain) | No change | No change | **Blocked vs. grounded targets** |
| **Surf** (90 BP, Water, spread) | **×0.5** (45 BP spread → 33.75 eff.) | **×1.5** (135 BP spread → 101 eff. BP each) | No change | No change | No change | No change | No change | No change |

> **Solar Beam clarification:** Solar Beam power is not directly affected by terrain. The terrain column entries for Solar Beam above only apply to the move power modifier (there is none from terrain). Sun removes the charge turn. Other weather conditions restore the charge turn.
>
> **Psychic Terrain + Fake Out clarification:** Psychic Terrain blocks priority moves targeting grounded Pokemon. Fake Out has +3 priority. Therefore Fake Out CANNOT hit grounded targets while Psychic Terrain is active. This is a hard block, not a damage reduction.

---

# Changelog

- 2026-04-22: Initial build. Covers all 5 weather types (Harsh Sunlight, Rain, Sandstorm, Snow, Fog), 4 terrains (Electric, Grassy, Misty, Psychic), speed control context (Swift Swim, Chlorophyll, Tailwind, Trick Room), weather war resolution mechanics, and field condition interactions table for key meta moves. M-1-specific legal setters, top users, and counterplay documented throughout. Items marked [Unconfirmed] require Champions-specific verification against the 186 legal pool. Gen IX Snow (no chip damage) vs. Gen VIII Hail (1/16 chip) distinction noted.
