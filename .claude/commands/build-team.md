---
description: Build a complete championship-ready Pokemon Champions team around a given Pokemon, core, or playstyle. Produces full sets with EVs, items, moves, and strategic justification.
---

Use the `team-builder` agent to build a complete team based on:

**Request:**
$ARGUMENTS

## Process

1. Use the `pokedex` agent to confirm all Pokemon data against Pokemon Champions specifically
2. Check `/knowledge/meta/current.md` for the current metagame context
3. Build the team using the full team-builder protocol (core → weakness coverage → set optimization → validation)
4. Run the complete team through the `team-analyst` agent before finalizing
5. Verify key KO and survival thresholds with the `damage-calculator` agent

## Required Output

- Complete 6-Pokemon roster with full sets in Showdown format
- Strategic explanation for every slot and every set choice
- Key damage calcs proving the spreads work
- Matchup guide against the top 10 meta threats
- Clear win condition and game plan

## If Ambiguous

If the request could go in multiple directions (e.g., multiple viable cores around the anchor), present 2 options briefly and ask which direction before building the full team.

Do not guess the user's intent and build the wrong team. Ask once, build once.
