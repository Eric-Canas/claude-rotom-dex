# Rule: Ranking Pokemon by Stat

## Fastest Method

Parse `knowledge/pokemon-champions/all-pokemon.md` directly with Python. Every legal Pokemon has a consistent stat block:

```
| Spe  | <base> | <lv50max> |
```

```python
import re, math

def spd(base, ev=252, iv=31, nature=1.0, level=50):
    inner = math.floor((2*base + iv + math.floor(ev/4)) * level/100 + 5)
    return math.floor(inner * nature)

with open('knowledge/pokemon-champions/all-pokemon.md') as f:
    content = f.read()

sections = re.split(r'\n## ', content)
results = []
for section in sections:
    lines = section.strip().split('\n')
    name = lines[0].lstrip('#').strip()
    for line in lines:
        m = re.match(r'\|\s*Spe\s*\|\s*(\d+)\s*\|', line)  # swap Spe → HP/Atk/Def/SpA/SpD for other stats
        if m:
            base = int(m.group(1))
            results.append((base, spd(base, nature=1.1), spd(base), name))
            break

results.sort(key=lambda x: -x[0])
for i, (base, s_plus, s_neutral, name) in enumerate(results[:20], 1):
    print(f"{i:<4} {name:<30} {base:<10} {s_plus:<14} {s_neutral}")
```

## Why

- Faster and more complete than MCP queries or external sites for roster-wide rankings.
- all-pokemon.md has all 186+ legal entries with confirmed base stats.
- MCPs may not have Champions-specific data and require per-Pokemon queries.

## Stat Row Regex per Stat

| Stat | Regex pattern |
|---|---|
| Speed | `r'\|\s*Spe\s*\|\s*(\d+)\s*\|'` |
| HP | `r'\|\s*HP\s*\|\s*(\d+)\s*\|'` |
| Attack | `r'\|\s*Atk\s*\|\s*(\d+)\s*\|'` |
| Defense | `r'\|\s*Def\s*\|\s*(\d+)\s*\|'` |
| Sp. Atk | `r'\|\s*SpA\s*\|\s*(\d+)\s*\|'` |
| Sp. Def | `r'\|\s*SpD\s*\|\s*(\d+)\s*\|'` |