# Speed Tiers — Pokemon Champions M-1 (Level 50)

**Last Updated:** 2026-04-22
**Critical:** All values are at **Level 50** with 31 Speed IVs. Pokemon Champions auto-levels to 50.

---

## Speed Stat Formula at Lv50

```
Speed = floor(floor((2 × Base + 31 + floor(EV/4)) × 50/100 + 5) × Nature)
```

**Correct simplified forms (252 EVs, 31 IVs, Lv50):**

| Scenario | Formula | Notes |
|---|---|---|
| +Nature, 252 EVs | `floor((B + 52) × 1.1)` | e.g. Timid/Jolly |
| Neutral, 252 EVs | `B + 52` | exact integer |
| Neutral, 0 EVs | `B + 20` | exact integer |

> **Common mistake:** The formula is NOT `floor((2B + 99) × Nature)` — that skips the ×50/100 step and gives ~2× too high values.

**Quick Python snippet for any calc:**
```python
import math
def spd(base, ev=252, iv=31, nature=1.0, level=50):
    inner = math.floor((2*base + iv + math.floor(ev/4)) * level/100 + 5)
    return math.floor(inner * nature)
```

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
| SNEASLER | 120 | 189 | 172 | 140 | S-tier threat; Unburden doubles to 344 |
| GENGAR | 110 | 178 | 162 | 130 | Fast special attacker |
| MEGA CHARIZARD Y | 100 | 167 | 152 | 120 | Mega doesn't gain Speed; base 100 stays |
| GARCHOMP | 102 | 169 | 154 | 122 | Slightly outspeeds base 100 |
| MEGA GARCHOMP | 92 | 158 | 144 | 112 | LOSES 10 Speed on Mega — slower than base Chomp |
| DRAGONITE | 80 | 145 | 132 | 100 | Multiscale makes Speed tier matter less |
| PELIPPER | 65 | 128 | 117 | 85 | Drizzle setter — doesn't need to be fast |
| SINISTCHA | 70 | 134 | 122 | 90 | Mid-speed special attacker |
| WASH ROTOM | 86 | 151 | 138 | 106 | Solid speed tier for a defensive pivot |
| MOW ROTOM | 86 | 151 | 138 | 106 | Same as other Rotom formes |
| KLEAVOR | 105 | 172 | 157 | 125 | Faster than Garchomp — surprise factor |
| KINGAMBIT | 50 | 112 | 102 | 70 | Slow — relies on Sucker Punch priority |
| INCINEROAR | 60 | 123 | 112 | 80 | Intentionally slow — bulky pivot |
| FARIGIRAF | 60 | 123 | 112 | 80 | Trick Room setter candidate |
| LUXRAY | 70 | 134 | 122 | 90 | Rain team support |

---

## Speed Modifiers at Lv50

### Choice Scarf (×1.5)

| Pokemon | Base Neutral 252 | With Scarf |
|---------|-----------------|------------|
| SNEASLER (base 120) | 172 | 258 |
| KLEAVOR (base 105) | 157 | 235 |
| GARCHOMP (base 102) | 154 | 231 |
| CHARIZARD (base 100) | 152 | 228 |
| GENGAR (base 110) | 162 | 243 |

### Tailwind (×2.0)

Under Tailwind, every Pokemon on the field doubles their current Speed stat:

| Pokemon | Neutral 252 | Under Tailwind |
|---------|-------------|----------------|
| INCINEROAR (base 60) | 112 | 224 |
| KINGAMBIT (base 50) | 102 | 204 |
| GARCHOMP (base 102) | 154 | 308 |
| SNEASLER (base 120) | 172 | 344 |

### Trick Room (Speed reversed, slower = "faster")

Under Trick Room, lower effective Speed acts first. Key slow Pokemon:
- KINGAMBIT: 70 (neutral, 0 EVs) → acts first in Trick Room
- INCINEROAR: 112 (neutral, 252 EVs) → solid Trick Room attacker
- FARIGIRAF: 112 (neutral, 252 EVs) → can SET Trick Room and attack after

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
- Neutral, no EVs: you need >154 effective Speed
- Timid/Jolly 252: you need >169 effective Speed

**"Do I outspeed Sneasler?"**
- Neutral 252: you need >172 effective Speed
- With Timid 252: you need >189 effective Speed
- Sneasler with Unburden activated: you need >344 (unreachable without Tailwind/Scarf on your side)

**"Incineroar Fake Out turn 1"**
- Incineroar goes first if both Pokemon have base Spe > 60 (or if Incineroar has +1 priority from Fake Out — it always does on T1)
- Fake Out always goes first in the +3 priority bracket — Speed irrelevant

---

## Changelog

- 2026-04-22: Full rewrite at Level 50. Added M-1 meta Pokemon speed stats, Tailwind/Scarf/TR values, Chlorophyll/Swift Swim, priority table. Previous Level 100 generic table removed.
- 2026-04-22: CORRECTED all speed stat values — previous simplified formula `floor((2B+99)×Nature)` was wrong (skipped ×50/100 step). Correct forms: neutral 252 = B+52, +nature 252 = floor((B+52)×1.1), 0 EVs neutral = B+20. All table values, Scarf/Tailwind/benchmark figures updated. Added Python snippet for future calcs.
