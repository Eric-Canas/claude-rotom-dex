---
description: Run a damage calculation, speed tier check, or bulk benchmark for Pokemon Champions. Fast, precise, with full damage ranges.
---

Use the `damage-calculator` agent to run the following calculation:

**Calculation request:**
$ARGUMENTS

## Accepted Formats

- `ATTACKER move vs DEFENDER` — basic offensive calc
- `DEFENDER survives ATTACKER move` — bulk check  
- `Does ATTACKER outspeed DEFENDER` — speed tier
- `What spread lets POKEMON survive MOVE from ATTACKER` — spread optimization
- Any natural language description of a calc scenario

## Output Requirements

- Always show the full damage range (min and max), not just a single number
- Always state whether it's a guaranteed KO, a roll, or a guaranteed survive
- Show the KO probability out of 16 rolls (e.g., 12/16 = 75%)
- State all assumptions explicitly if not provided (EVs, nature, item, conditions)
- If the calc is for an important tournament matchup, also show the after-rocks version

## Speed Tier Checks

Show:
- Both Pokemon's base speed
- Both Pokemon's effective speed stat at the specified EVs/nature
- Result under: no modifier, +1 speed, Tailwind, Choice Scarf, Trick Room
