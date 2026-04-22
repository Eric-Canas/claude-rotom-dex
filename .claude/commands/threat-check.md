---
description: Identify the biggest threats to a given team from the current Pokemon Champions metagame. Returns a threat-by-threat breakdown with how dangerous each is and what counters it.
---

Use the `team-analyst` agent in threat-assessment mode for:

**Team:**
$ARGUMENTS

## Process

1. Load `/knowledge/meta/current.md` — get the top 15 meta threats
2. For each threat, simulate: "Can this threat sweep or break this team?"
   - Check: does the team have a safe switch-in?
   - Check: can the team KO it before it does critical damage?
   - Check: is the check reliable or does it require prior chip damage?
3. Classify each threat:
   - **Hard counter** — team member that wins cleanly
   - **Soft check** — team can handle it but requires careful play
   - **Problematic** — team struggles, needs specific conditions to handle
   - **Sweep threat** — can win the game if the answer is removed

## Output Format

```markdown
## Threat Analysis: [Team]

### Critical Threats (must address)
| Threat | Why It's Dangerous | Best Answer | Reliability |
|---|---|---|---|
| [Pokemon] | [specific damage/speed reason] | [team member] | [High/Medium/Low] |

### Manageable Threats
| Threat | Team's Answer | Notes |
|---|---|---|

### Non-Issues
[Brief list of meta threats this team handles comfortably]

### Threat Priority
The single most dangerous threat to this team is **[Pokemon]** because [reason].
If this team is to compete in the current meta, it must have a plan for this specific Pokemon before the tournament.
```

Update `/knowledge/meta/current.md` if the threat analysis reveals any threat that isn't already documented there.
