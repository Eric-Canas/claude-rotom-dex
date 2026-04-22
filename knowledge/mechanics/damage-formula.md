# Damage Formula — Pokemon Champions (M-1 / Regulation M-A)

**Last Updated:** 2026-04-22
**Critical:** All Pokemon Champions competitive play is at **Level 50**, not Level 100.

---

## Level 50 Damage Formula

```
Damage = floor(floor(floor(2 × 50 / 5 + 2) × Power × A/D / 50) + 2)
         × Targets × Weather × Critical × Random × STAB × Type × Burn × Other
```

Step by step at Level 50:
```
Step 1: floor(2 × 50 / 5 + 2) = floor(22) = 22   ← NOT 42 (which is Level 100)
Step 2: 22 × Power
Step 3: floor(22 × Power × A / D)
Step 4: floor(Step3 / 50) + 2
Step 5: × Targets (0.75 for spread moves hitting 2 opponents in doubles)
Step 6: × Weather (1.5 or 0.5)
Step 7: × Critical (1.5)
Step 8: × Random (0.85–1.00, 16 values)
Step 9: × STAB (1.5 standard, 2.0 Adaptability)
Step 10: × Type1 effectiveness
Step 11: × Type2 effectiveness
Step 12: × Burn (0.5 physical + Burned attacker)
Step 13: × All other modifiers
```

---

## Level 50 Stat Formula

```
Stat = floor(floor((2 × Base + IV + floor(EV/4)) × 50/100 + 5) × Nature)
HP   = floor((2 × Base + IV + floor(EV/4)) × 50/100 + 50 + 10)
```

Standard competitive assumptions:
- **Level:** 50
- **IVs:** 31 in all stats
- **EVs:** 0–252, multiples of 4 (252 max per stat, 510 total)
- **Nature:** ×1.1 (boosting) / ×0.9 (hindering) / ×1.0 (neutral)

### Quick Reference: Level 50 Max Speed Stats

| Base Spe | +Nature 252 EVs | Neutral 252 EVs | 0 EVs neutral |
|----------|-----------------|-----------------|---------------|
| 130 | 207 | 189 | 152 |
| 120 | 195 | 177 | 142 |
| 115 | 188 | 172 | 137 |
| 110 | 182 | 166 | 132 |
| 102 | 171 | 156 | 124 |
| 100 | 167 | 152 | 121 |
| 95  | 160 | 146 | 116 |
| 90  | 152 | 139 | 110 |
| 80  | 137 | 125 | 99  |
| 70  | 122 | 111 | 88  |
| 65  | 115 | 105 | 83  |
| 60  | 107 | 98  | 77  |
| 50  | 93  | 84  | 66  |

---

## Doubles-Specific Modifiers

### Spread Move Penalty
Moves that hit both opponents (and sometimes the ally) in doubles deal **0.75×** damage per target. Applies to:
- Earthquake, Surf, Rock Slide, Blizzard, Heat Wave, Sludge Bomb (when spread), etc.
- Single-target moves are NOT penalized

### Redirection
- Rage Powder / Follow Me redirects all single-target moves to the user
- Does NOT redirect spread moves
- Does NOT work on Ghost-type moves

### Helping Hand
- Boosts partner's move power by **1.5×**
- Stacks multiplicatively with other modifiers

---

## Common Damage Modifiers

| Modifier | Multiplier | Notes |
|---|---|---|
| Life Orb | ×1.3 | +10% HP cost per move |
| Choice Band/Specs | ×1.5 | Locks into one move |
| Eviolite (Def/SpD) | ×1.5 | Defender, can-evolve Pokemon only |
| Assault Vest (SpD) | ×1.5 | Defender, no status moves allowed |
| Light Screen | ×0.5 | vs Special moves (×0.66 with 2 targets in doubles) |
| Reflect | ×0.5 | vs Physical moves |
| Sun + Fire move | ×1.5 | Harsh Sunlight active |
| Sun + Water move | ×0.5 | Harsh Sunlight active |
| Rain + Water move | ×1.5 | Rain active |
| Rain + Fire move | ×0.5 | Rain active |
| Terrain + matching type | ×1.3 | Grounded, correct terrain |
| Helping Hand | ×1.5 | Partner used Helping Hand |
| Spread move | ×0.75 | In doubles, hitting multiple targets |
| Mega Launcher (Blastoise) | ×1.5 | Pulse/Ball moves |

---

## Critical Hits

- Crit chance: 1/24 (~4.2%) base
- Crit multiplier: **1.5×**
- Crits ignore negative Attack/Sp. Attack drops AND positive Defense/Sp. Defense boosts on the target
- Focus Energy: raises crit ratio to 3/24 → with High Crit moves: 4/24 or 8/24

---

## Paralysis & Burn

- **Paralysis:** Halves Speed stat (does not affect already-calculated speed tiers; changes effective Speed in practice)
- **Burn:** Physical moves deal 0.5× damage. Does NOT affect Special moves. Guts ability ignores the damage drop.
- **Frozen:** Thaws on attacking (Fire moves thaw immediately)

---

## Priority Tiers

| Priority | Moves |
|---|---|
| +3 | Fake Out (only first turn, flinches) |
| +2 | Extreme Speed, Follow Me, Rage Powder |
| +1 | Quick Attack, Aqua Jet, Bullet Punch, Mach Punch, Ice Shard, Shadow Sneak, Sucker Punch (conditional), Grassy Glide (Grassy Terrain) |
| 0 | All normal moves |
| -3 | Focus Punch |
| -6 | Trick Room (sets/ends last regardless of Speed) |

**Doubles note:** Fake Out is extremely powerful — flinches one target for a free turn. Only works on the first turn the user is on the field per game.

---

## Mega Evolution Interaction with Damage

When a Pokemon Mega-Evolves:
- Stats change **immediately** (same turn as Mega Evolution)
- Ability changes immediately — e.g., Mega Charizard Y activates Drought on the same turn it Mega-Evolves
- The Pokemon acts at its pre-Mega Speed for turn order, but deals damage as its Mega form
- Holding Omni Ring: the ring is consumed on Mega Evolution (item slot is no longer filled)

---

## Confirmed Differences from Mainline Pokemon Scarlet/Violet

1. **Level cap is 50** (mainline competitive also uses Lv50 at VGC, so this matches VGC norms)
2. **Mega Evolution replaces Terastallization** — no Tera mechanic in Pokemon Champions M-1
3. **Omni Ring** is the Mega stone equivalent — one per team (Item Clause makes it unique by definition)
4. **467 legal moves** — some moves from mainline may be cut. Verify move availability before building sets.

---

## Changelog

- 2026-04-22: File fully rewritten. Critical correction: Level 50 formula, not Level 100. Added Doubles-specific modifiers (spread penalty, redirection, Helping Hand). Confirmed Mega Evolution mechanics and timing. Added Doubles priority tier table.
