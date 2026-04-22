---
description: Explicitly trigger a knowledge base update. Use when you've found new Pokemon Champions data, a tournament result just came in, or a mechanic was clarified. Saves new information to the right /knowledge/ file.
---

Update the knowledge base with the following new information:

**Information to save:**
$ARGUMENTS

## Routing Logic

Determine which file(s) to update based on the content:

| Content Type | Target File |
|---|---|
| Pokemon base stats confirmed for Pokemon Champions | `/knowledge/pokemon-champions/roster.md` |
| Move availability for a specific Pokemon | `/knowledge/pokemon-champions/movepool/{pokemon}.md` |
| Mechanic that differs from mainline Pokemon | `/knowledge/mechanics/damage-formula.md` or `/knowledge/pokemon-champions/mechanics.md` |
| Tournament result | `/knowledge/meta/tournaments.md` |
| Metagame tier shift or new threat | `/knowledge/meta/current.md` |
| Confirmed strong core | `/knowledge/teams/cores.md` |
| Speed tier benchmark | `/knowledge/mechanics/speed-tiers.md` |

## Update Protocol

1. Read the current file content
2. Add the new information in the correct section
3. Do NOT delete existing entries — only add or correct
4. Append a `## Changelog` entry at the bottom:
   ```
   - YYYY-MM-DD: [what was added/changed] — Source: [where this came from]
   ```
5. If a new file needs to be created (e.g., a new movepool file), create it with proper markdown headers

## After Updating

Report back:
- Which files were updated
- What was added
- If any existing entry was corrected (and what the old value was)
