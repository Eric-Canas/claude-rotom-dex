# Tools & MCP Integration Guide

**Last Updated:** 2026-04-22

Reference for external tools, MCP servers, and data sources available for Pokemon Champions team analysis.

---

## MCP Servers

### 1. mcpkmn-showdown (Recommended — Competitive Data)
**Repo:** https://github.com/drewsungg/mcpkmn-showdown
**Type:** MCP server
**Best for:** Pokemon data lookups, Smogon sets, usage stats, counters/teammates, type effectiveness

**Available tools (15+):**
- `get_pokemon` — stats, typing, abilities
- `get_move` — move data
- `get_ability` — ability effects
- `get_item` — item data
- `get_type_effectiveness` — type chart lookups
- `search_pokemon_by_ability` — find all Pokemon with X ability
- `search_pokemon_by_stat` — find Pokemon by stat threshold
- `search_moves_by_effect` — find moves with a given effect keyword
- `get_smogon_usage` — usage stats by format
- `get_smogon_sets` — recommended competitive sets
- `get_pokemon_counters` — what counters a Pokemon
- `get_pokemon_teammates` — common teammates
- `get_format_info` — format rules

**Caveat:** Built for official Smogon formats (OU, VGC, etc.). Pokemon Champions may not have a dedicated format entry — use for data lookups and adapt to Champions rules manually.
**Works offline:** Yes — uses local JSON caches, no hallucination risk

**Config for `.claude/settings.json`:**
```json
"mcpkmn-showdown": {
  "command": "npx",
  "args": ["-y", "mcpkmn-showdown"]
}
```

---

### 2. pokemon-vgc-calc-mcp (Recommended — Damage Calculations)
**Repo:** https://github.com/jpbullalayao/pokemon-vgc-calc-mcp
**Type:** MCP server wrapping @smogon/calc
**Best for:** Damage calculations with KO probabilities

**Available tool:** `calculateDamage`
- Input: attacker stats/ability/item/move + defender stats + field conditions
- Output: damage range, KO probability, human-readable description

**Caveat:** Uses @smogon/calc under the hood. Pokemon Champions (released April 2026) may not be in @smogon/calc's data yet — provide stats manually rather than relying on name lookup.

**Config for `.claude/settings.json`:**
```json
"pokemon-vgc-calc": {
  "command": "npx",
  "args": ["-y", "pokemon-vgc-calc-mcp"]
}
```

---

### 3. pokeapi-mcp-server (Data Fallback)
**NPM:** pokeapi-mcp-server
**Repo:** https://github.com/Asthanaji05/MCP_Pokemon
**Type:** MCP server wrapping PokeAPI v2
**Best for:** Comprehensive Pokemon data (47 tools), evolution chains, regional data

**Key tools:**
- `getPokemonByName` — full stat block
- `getPokemonSpeciesByName` — species data, evolution info
- Move, item, ability data
- Type effectiveness

**Caveat:** PokeAPI covers mainline Pokemon data. Pokemon Champions-specific mechanics (Omni Ring, Champions-exclusive features) are not in PokeAPI.

**Config:**
```json
"pokeapi": {
  "command": "npx",
  "args": ["-y", "pokeapi-mcp-server"]
}
```

---

## Damage Calculator npm Packages

For programmatic damage calculation via Bash scripts or Node.js tools:

### @smogon/calc (Primary)
**NPM:** `npm install @smogon/calc`
**Repo:** https://github.com/smogon/damage-calc
**Powers:** Official Pokemon Showdown calculator (calc.pokemonshowdown.com)

```typescript
import { calculate, Generation, Pokemon, Move } from '@smogon/calc';

const gen = new Generation(/* gen 9 data */);
const result = calculate(
  gen,
  new Pokemon(gen, 'Charizard', { level: 50, item: 'Life Orb', evs: {spa: 252} }),
  new Pokemon(gen, 'Garchomp', { level: 50, evs: {hp: 252} }),
  new Move(gen, 'Fire Blast')
);
// result.damage → [min, ..., max] (16 values)
// result.desc() → human-readable description
```

**Important:** Specify `level: 50` explicitly. Default may be 100.
**Pokemon Champions coverage:** Unknown — game released April 2026. Base stats for Paldea Pokédex should be present (they're in Gen 9 data). Confirm before relying on name-based lookups.

### @pkmn/dmg (Alternative — More Flexible)
**NPM:** `npm install @pkmn/dmg`
**Repo:** https://github.com/pkmn/dmg
**Advantage:** Data-layer agnostic — can plug in custom data for Pokemon Champions-specific mechanics if needed
**Use when:** @smogon/calc doesn't have the data you need, or for custom Pokemon Champions mechanics

---

## Live Data Sources (WebFetch / WebSearch targets)

| Source | URL | Best For |
|--------|-----|---------|
| Pikalytics Champions | https://www.pikalytics.com/champions | Usage stats, team builder |
| ChampionsMeta.io | https://championsmeta.io | Tournament data, 4400+ tracked teams |
| Pokemon Zone Champions | https://www.pokemon-zone.com/champions/ | Usage, tier lists, cores |
| Champions Lab | https://championslab.xyz/meta | Meta analysis |
| Smogon VGC Reg M-A | https://www.smogon.com/forums/threads/vgc-reg-m-a-metagame-discussion-thread.3780373/ | Strategy discussion |
| Victory Road | https://victoryroad.pro/champions-regulations/ | Format rules |
| Serebii | https://www.serebii.net/pokemonchampions/ | Game database |
| DevonCorp (38 teams) | https://devoncorp.press/resources/38-teams-for-pokemon-champions-regulation-m-a | Ready-made teams |
| Bulbapedia list | https://bulbapedia.bulbagarden.net/wiki/List_of_Pok%C3%A9mon_in_Pok%C3%A9mon_Champions | Legal Pokemon list |

---

## Recommended Architecture

For a session needing full analysis:

1. **Data lookup:** `mcpkmn-showdown` → `get_pokemon` for stats, `get_smogon_usage` for usage context
2. **Damage calc:** `pokemon-vgc-calc-mcp` → `calculateDamage` with explicit Level 50 + stats
3. **Meta research:** WebFetch `https://www.pikalytics.com/champions` or `https://championsmeta.io`
4. **Team examples:** WebFetch `https://devoncorp.press/resources/38-teams-for-pokemon-champions-regulation-m-a`

If MCPs are not configured, fall back to:
- Manual damage calculation using the formula in `/knowledge/mechanics/damage-formula.md`
- WebSearch + WebFetch against the live data sources above

---

## Changelog

- 2026-04-22: File created. MCP servers researched and evaluated. @smogon/calc identified as best damage calc backend. Live data sources catalogued with URLs.
