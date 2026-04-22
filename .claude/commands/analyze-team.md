---
description: Full championship-level analysis of a Pokemon Champions team. Covers type chart, speed tiers, win condition, threat matchups, and structural weaknesses with concrete fixes.
---

Run a complete analysis on the following team using the `team-analyst` agent:

**Team to analyze:**
$ARGUMENTS

## What to Produce

1. **Type coverage map** — offensive and defensive, with explicit gap identification
2. **Speed tier breakdown** — who outspeeds whom on this team vs. the current meta top threats
3. **Win condition clarity** — what needs to happen for this team to win
4. **Threat matchup table** — top 10 meta threats vs. this team (from `/knowledge/meta/current.md`)
5. **Structural weaknesses** — top 3 issues, ranked by severity, each with a concrete fix

## Standards

- All claims must be backed by numbers (damage ranges, speed stats, HP percentages)
- Check `/knowledge/meta/current.md` for current threat landscape before assessing matchups
- If metagame data is stale, note it and flag that the matchup assessment may be outdated
- If the team has a set provided (EVs/moves), use it exactly; if not, state the spread assumption

## Output length

Full report — do not truncate. This is pre-tournament prep level analysis.
