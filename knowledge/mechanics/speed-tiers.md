# Speed Tiers — Pokemon Champions M-1 (Level 50)

**Last Updated:** 2026-04-22
**Critical:** All values are at **Level 50** with 31 Speed IVs. Pokemon Champions auto-levels to 50.

---

## Speed Stat Formula at Lv50

```
Speed = floor(floor((2 × Base + 31 + floor(EV/4)) × 50/100 + 5) × Nature)
```

Simplified for 252 EVs: `floor((2 × Base + 31 + 63 + 5) × Nature)` → `floor((2B + 99) × Nature)`

| Nature | Multiplier |
|---|---|
| + (Timid, Jolly, etc.) | 1.1 |
| Neutral | 1.0 |
| − (Quiet, Brave, etc.) | 0.9 |

---

## M-1 Meta Speed Tiers

### Key Pokemon Speed Stats (Lv50)

| Pokemon | Base Spe | +Nature 252 | Neutral 252 | 0 EVs neutral | Notes |
|---------|----------|-------------|-------------|---------------|-------|
| SNEASLER | 120 | 195 | 177 | 142 | S-tier threat; Unburden doubles to 354 |
| GENGAR | 110 | 182 | 166 | 132 | Fast special attacker |
| MEGA CHARIZARD Y | 100 | 167 | 152 | 121 | Mega doesn't gain Speed; base 100 stays |
| GARCHOMP | 102 | 171 | 156 | 124 | Slightly outspeeds base 100 |
| MEGA GARCHOMP | 92 | 156 | 142 | 113 | LOSES 10 Speed on Mega — slower than base Chomp |
| DRAGONITE | 80 | 137 | 125 | 99 | Multiscale makes Speed tier matter less |
| PELIPPER | 65 | 115 | 105 | 83 | Drizzle setter — doesn't need to be fast |
| SINISTCHA | 70 | 122 | 111 | 88 | Mid-speed special attacker |
| WASH ROTOM | 86 | 148 | 135 | 107 | Solid speed tier for a defensive pivot |
| MOW ROTOM | 86 | 148 | 135 | 107 | Same as other Rotom formes |
| KLEAVOR | 105 | 174 | 158 | 127 | Faster than Garchomp — surprise factor |
| KINGAMBIT | 50 | 93 | 84 | 66 | Slow — relies on Sucker Punch priority |
| INCINEROAR | 60 | 107 | 98 | 77 | Intentionally slow — bulky pivot |
| FARIGIRAF | 60 | 107 | 98 | 77 | Trick Room setter candidate |
| LUXRAY | 70 | 122 | 111 | 88 | Rain team support |

---

## Speed Modifiers at Lv50

### Choice Scarf (×1.5)

| Pokemon | Base Neutral 252 | With Scarf |
|---------|-----------------|------------|
| SNEASLER (base 120) | 177 | 265 |
| KLEAVOR (base 105) | 158 | 237 |
| GARCHOMP (base 102) | 156 | 234 |
| CHARIZARD (base 100) | 152 | 228 |
| GENGAR (base 110) | 166 | 249 |

### Tailwind (×2.0)

Under Tailwind, every Pokemon on the field doubles their current Speed stat:

| Pokemon | Neutral 252 | Under Tailwind |
|---------|-------------|----------------|
| INCINEROAR (base 60) | 98 | 196 |
| KINGAMBIT (base 50) | 84 | 168 |
| GARCHOMP (base 102) | 156 | 312 |
| SNEASLER (base 120) | 177 | 354 |

### Trick Room (Speed reversed, slower = "faster")

Under Trick Room, lower effective Speed acts first. Key slow Pokemon:
- KINGAMBIT: 84 (neutral, 0 EVs) → acts first in Trick Room
- INCINEROAR: 98 (neutral, 252 EVs) → solid Trick Room attacker
- FARIGIRAF: 98 (neutral, 252 EVs) → can SET Trick Room and attack after

### Chlorophyll / Swift Swim (×2 in Sun / Rain)

In Sun (Mega Charizard Y):
- Any Chlorophyll user doubles Speed. At base 100 neutral 252: 152 × 2 = 304
- Outspeeds everything in the meta that isn't under its own weather or Scarf

In Rain (Pelipper):
- Any Swift Swim user doubles Speed similarly

---

## Priority Moves (Bypass Speed)

Speed is irrelevant within a priority bracket. Key priority interactions in M-1:

| Priority | Move | Users | Notes |
|----------|------|-------|-------|
| +3 | Fake Out | INCINEROAR, many others | Flinches target; first turn on field only |
| +2 | Extreme Speed | DRAGONITE | Near-unresistable priority sweep from 134 Atk |
| +2 | Follow Me | FARIGIRAF, others | Redirects to user |
| +2 | Rage Powder | — | Redirects to user (Bug/Grass only) |
| +1 | Sucker Punch | KINGAMBIT | Only works if target is using an attacking move |
| +1 | Bullet Punch | MEGA METAGROSS (if legal) | Check legality |
| +1 | Mach Punch | — | Fighting-type priority |
| +1 | Aqua Jet | — | Water-type priority |

**Fake Out interaction:** Cannot be redirected by Follow Me/Rage Powder. Flinch only works first turn the Fake Out user is on the field.

---

## Benchmarks to Know

**"Do I outspeed Garchomp?"**
- Neutral, no EVs: you need >156 effective Speed
- Timid/Jolly 252: you need >171 effective Speed

**"Do I outspeed Sneasler?"**
- Neutral 252: you need >177 effective Speed
- With Timid 252: you need >195 effective Speed
- Sneasler with Unburden activated: you need >354 (unreachable without Tailwind/Scarf on your side)

**"Incineroar Fake Out turn 1"**
- Incineroar goes first if both Pokemon have base Spe > 60 (or if Incineroar has +1 priority from Fake Out — it always does on T1)
- Fake Out always goes first in the +3 priority bracket — Speed irrelevant

---

## Changelog

- 2026-04-22: Full rewrite at Level 50. Added M-1 meta Pokemon speed stats, Tailwind/Scarf/TR values, Chlorophyll/Swift Swim, priority table. Previous Level 100 generic table removed.
