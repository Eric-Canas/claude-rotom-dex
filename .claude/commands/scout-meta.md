---
description: Research and update the current Pokemon Champions metagame. Pulls tournament results, usage stats, and community analysis. Updates /knowledge/meta/ and returns a metagame briefing.
---

Use the `meta-scout` agent to research the current Pokemon Champions competitive metagame.

**Scope (if specified):**
$ARGUMENTS

## What to Do

1. Check when `/knowledge/meta/current.md` was last updated
2. If more than 14 days old (or if forced by the user), run a full metagame research pass:
   - Search for recent Pokemon Champions tournaments
   - Extract top team compositions and usage data
   - Identify dominant threats, common cores, and emerging strategies
3. Update `/knowledge/meta/current.md` and `/knowledge/meta/tournaments.md`
4. Return a metagame briefing

## Briefing Format

```
## Pokemon Champions — Metagame Snapshot
**Date:** YYYY-MM-DD
**Based on:** [data sources]

### Top Threats Right Now
1. [Pokemon] — [role] — [why it's dominant]
2. ...

### Dominant Cores
- [Core name]: [Pokemon A] + [Pokemon B] — [why this works]

### Trending Strategies
- [strategy and why it's gaining traction]

### Under-the-Radar Picks
- [Pokemon doing well but not widely known]

### Data Confidence
[High / Medium / Low] — [explain why]
```

If the data is very sparse or Pokemon Champions is hard to find online, document what was searched, what was found, and what's still unknown.
