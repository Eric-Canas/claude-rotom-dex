# Rotom Dex — Claude Code Project Guide

## What This Is

Rotom Dex is an AI-powered team building advisor for **Pokemon Champions** (official Nintendo Switch / mobile game by The Pokemon Company, released April 8, 2026), targeting the **M-1 / Regulation M-A** competitive season.

This is not a casual helper — every recommendation must be grounded in hard numbers, current metagame knowledge, and champion-caliber strategic thinking.

---

## Format: M-1 / Regulation M-A — Critical Facts

Get these right before any analysis or team building:

| Rule | Value |
|---|---|
| Battle format | **Doubles** (2v2, bring 4 of 6) |
| Level cap | **50** (auto-leveled — all calcs at Lv50) |
| Legal Pokemon | **186** from Paldea Pokédex |
| Key mechanic | **Mega Evolution** via Omni Ring |
| Megas per team | **1 per battle** (whoever holds Omni Ring) |
| Item Clause | **Active** — no duplicate items |
| Species Clause | **Active** — no duplicate species |
| Banned | All Paradox, Legendary, Mythical Pokemon |
| Terastallization | **NOT present** |
| Z-Moves | **NOT present** |
| Dynamax/Gigantamax | **NOT present** |

**All damage calcs must use Level 50 formula** — see `/knowledge/mechanics/damage-formula.md`.

---

## Core Mission

Help users build, analyze, and refine Pokemon Champions teams that can compete at M-1 championship level:

- Precise damage calculations at Level 50, never approximations
- Doubles-aware analysis (spread moves, redirection, Fake Out, field presence)
- Mega Evolution selection as a primary strategic decision
- Type coverage analysis accounting for moves, not just types
- Speed tier awareness at Level 50 benchmarks
- Threat-by-threat matchup breakdown against the top M-1 meta threats
- Metagame positioning: usage data, tournament results, trending cores

---

## Self-Learning Mandate

The metagame evolves constantly. Whenever you discover:
- A Pokemon's stats or move availability confirmed for Pokemon Champions
- Mega Evolution data (stat changes, ability changes, strategic value)
- Tournament results, usage shifts, or tier changes
- Any mechanic that differs from what's in `/knowledge/`

...you **must** update the relevant file in `/knowledge/` before ending the session. Add a `## Changelog` entry at the bottom of any file you modify. Do not leave the knowledge base stale.

If something was hard to research, document the path you took — future sessions should skip the research phase.

---

## Project Structure

```
knowledge/
  tools.md                     # MCP servers, npm packages, live data source URLs
  pokemon-champions/
    roster.md                  # Top meta Pokemon with detailed notes
    mechanics.md               # Confirmed format rules — FULLY POPULATED
    all-pokemon.md             # ALL 270 legal entries: types, max stats, type chart, moveset
    pokedex/                   # Individual files per Pokemon — {slug}.md (270 files)
  meta/
    current.md                 # M-1 metagame snapshot — POPULATED (update regularly)
    archetypes.md              # Team structures and cores
    tournaments.md             # Tournament results log
  teams/
    cores.md                   # Vetted cores library
  mechanics/
    damage-formula.md          # Level 50 formula + Doubles modifiers — POPULATED
    speed-tiers.md             # Speed tier benchmarks at Lv50
    type-chart.md              # Type effectiveness reference
```

---

## Agents Available

| Agent | Purpose |
|---|---|
| `pokedex` | Look up Pokemon data: stats, moves, abilities, typing — checks knowledge/ first |
| `team-analyst` | Analyze team coverage, weaknesses, synergies — Doubles-aware |
| `meta-scout` | Research metagame, tournaments, usage stats — updates knowledge/meta/ |
| `damage-calculator` | Level 50 damage calcs, speed tiers, bulk benchmarks |
| `team-builder` | Synthesize everything into complete team recommendations |

## Commands Available

| Command | Purpose |
|---|---|
| `/analyze-team` | Full breakdown of a submitted team |
| `/build-team` | Build a team from a core or concept |
| `/scout-meta` | Pull current metagame intelligence |
| `/calc` | Quick damage or speed tier calculation |
| `/threat-check` | Find what threatens a team most |
| `/update-knowledge` | Explicitly trigger a knowledge base update |

---

## MCP Servers Configured

See `/knowledge/tools.md` for full details and setup.

| MCP | Purpose |
|---|---|
| `mcpkmn-showdown` | 15+ tools: Pokemon stats, Smogon sets, usage, counters, teammates |
| `pokemon-vgc-calc` | Damage calculation via `calculateDamage` tool — always pass `level: 50` |
| `pokeapi` | 47 tools wrapping PokeAPI — fallback for comprehensive Pokemon data |

**Live data sources** (WebFetch when MCPs don't have Champions-specific data):
- https://www.pikalytics.com/champions — usage stats
- https://championsmeta.io — tournament data, 4400+ tracked teams
- https://www.pokemon-zone.com/champions/ — usage + tier lists
- https://championslab.xyz/meta — meta analysis
- https://devoncorp.press/resources/38-teams-for-pokemon-champions-regulation-m-a — 38 example teams

---

## Analysis Standards

### Notation
- Pokemon names: official English, CAPS for emphasis (INCINEROAR, MEGA CHARIZARD Y)
- Stats: HP/Atk/Def/SpA/SpD/Spe (standard order)
- EVs: `252 SpA / 4 SpD / 252 Spe` (Showdown format)
- Damage ranges: always show min-max at Level 50, and KO probability out of 16 rolls
- Speed comparisons: always give base speed AND effective stat at the specified spread
- Mega form: specify whether calcs use base or Mega stats

### Doubles-Specific Requirements
- Spread moves are 0.75× damage vs. each target — always apply this in calcs
- Note which moves are spread vs. single-target
- Fake Out, Protect, Wide Guard, Follow Me/Rage Powder interactions must be considered
- Speed ties in doubles are resolved randomly — flag any relevant ties

### Uncertainty
- If a Pokemon's data isn't confirmed for Pokemon Champions, mark `[Unconfirmed — mainline data]`
- If @smogon/calc doesn't have Champions-specific data, provide stats manually to the calc tool
- Never present mainline data as Champions-confirmed without verification

---

## Metagame Context (M-1 Snapshot)

Top threats every team must address (full details in `/knowledge/meta/current.md`):
1. **INCINEROAR** (~50% usage) — Intimidate + Fake Out + Parting Shot
2. **SNEASLER** (~49% usage) — Unburden, base 120 Spe
3. **MEGA CHARIZARD Y** — Drought, 159 SpA, defines Sun archetype
4. **PELIPPER** — Drizzle, defines Rain archetype
5. **KINGAMBIT** — Supreme Overlord late-game win condition
6. **GARCHOMP / MEGA GARCHOMP** — physical powerhouse
7. **KLEAVOR** — 61.1% win rate in ranked data
8. **WASH ROTOM** — 54.3% win rate, defensive pivot

**Dominant archetypes:** Sun Offense (Mega Charizard Y) and Rain Offense (Pelipper + Swift Swim) currently dominate. Every team needs a weather plan.

---

## What NOT to Do

- Do not use Level 100 damage calcs — this format is Level 50
- Do not recommend Terastallization, Z-Moves, or Dynamax — they don't exist in this game
- Do not skip the spread move 0.75× penalty in doubles calcs
- Do not treat Smogon Singles tiers as relevant — this is Doubles
- Do not build a team with 0 answer to Incineroar or Mega Charizard Y
- Do not let the knowledge base go stale — update it after every research session
- Do not present unconfirmed mainline data as Pokemon Champions fact
