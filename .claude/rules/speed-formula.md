# Rule: Lv50 Speed Stat Formula

## Correct Formula

```
Speed = floor(floor((2 × Base + IV + floor(EV/4)) × Level/100 + 5) × Nature)
```

## Simplified Forms (252 EVs, 31 IVs, Lv50)

| Scenario | Formula |
|---|---|
| +Nature (Timid/Jolly), 252 EVs | `floor((B + 52) × 1.1)` |
| Neutral, 252 EVs | `B + 52` (exact) |
| Neutral, 0 EVs | `B + 20` (exact) |

## Python Snippet for Precise Calcs

```python
import math
def spd(base, ev=252, iv=31, nature=1.0, level=50):
    inner = math.floor((2*base + iv + math.floor(ev/4)) * level/100 + 5)
    return math.floor(inner * nature)
```

## WRONG — Never Use

`floor((2B + 99) × Nature)` — this skips the `× 50/100` step and produces values ~2× too high.

**Origin of the bug:** The formula `floor((2B + 31 + 63 + 5) × Nature)` drops the level division step and incorrectly treats all terms as additive. Discovered 2026-04-22 when Sneasler (base 120) showed 195 instead of the correct 189.

## Nature Multipliers

| Nature | Multiplier |
|---|---|
| + (Timid, Jolly, etc.) | 1.1 |
| Neutral | 1.0 |
| − (Quiet, Brave, etc.) | 0.9 |

## Derived Values (for quick reference)

- Scarf: `floor(neutral_252 × 1.5)`
- Tailwind: `neutral_252 × 2`
- Unburden (item consumed): `current_speed × 2`
- Chlorophyll / Swift Swim (weather active): `current_speed × 2`