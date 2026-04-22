# Pokemon Champions — Game Mechanics & Format Rules

**Last Updated:** 2026-04-22
**Source:** Serebii, MetaVGC, Victory Road, official champions.pokemon.com

---

## Game Overview

**Pokemon Champions** is an official Nintendo Switch / mobile game by The Pokemon Company (developed by The Pokemon Works), released **April 8, 2026**. It is the official competitive platform replacing Pokemon Scarlet/Violet for VGC.

---

## M-1 Format Rules (Regulation M-A)

**Season period:** April 8 – June 17, 2026 (M-1 ranked season ended May 13, 2026)

### Battle Structure
- **Format: Doubles** — 2v2 with 4 Pokemon selected from 6
- **Level cap: 50** — all Pokemon are auto-leveled to 50
- **Team preview:** 90 seconds
- **Move selection:** 45 seconds per turn
- **Player total time:** 7 minutes
- **Game time:** 20 minutes

### Legal Pokemon Pool
- **186 Pokemon** from the Paldea Pokédex (with Paldea Origin Mark)
- Paldea Pokédex covers National Dex #001–375 and #388–392
- **59 Mega Evolutions** are available

### Key Mechanic: Mega Evolution
- **Mega Evolution IS AVAILABLE and central to the format**
- Requires the **Omni Ring** held item to trigger
- **Only 1 Mega Evolution per team per battle** (the Pokemon holding the Omni Ring)
- This is NOT Z-Moves. NOT Dynamax/Gigantamax. NOT Terastallization — those are absent.
- Every competitive team should have a Mega strategy — not having one is a structural disadvantage

### Held Items
- **117 items are legal** in M-1
- **Item Clause is in effect:** No two Pokemon on the same team may hold the same item
- The Omni Ring is the Mega Evolution enabler — it counts toward Item Clause

### Clauses in Effect
- **Species Clause:** No two Pokemon of the same species on one team
- **Item Clause:** No duplicate held items
- (No Sleep Clause confirmed — verify if needed)

### Banned Pokemon (NOT legal in M-A)
- All Paradox Pokemon (Great Tusk, Iron Hands, Flutter Mane, etc.)
- Treasures of Ruin (Wo-Chien, Chien-Pao, Ting-Lu, Chi-Yu)
- All Legendary and Mythical Pokemon (Koraidon, Miraidon, etc.)
- Any Pokemon outside the Paldea Pokédex

### Legal Moves
- **467 legal moves** in M-1

---

## Critical Implications for Team Building

1. **Mega slot is a premium.** The Pokemon holding the Omni Ring is your Mega user. Choose who Mega-Evolves based on which form gives the most strategic value, not just raw power.

2. **Item Clause forces creativity.** With 6 Pokemon and 117 available items, Item Clause rarely restricts but must be tracked — two Life Orbs or two Choice Specs are illegal.

3. **Doubles mechanics apply fully:**
   - Spread moves hit both opponents (and may hit ally) at 0.75× power
   - Fake Out only works once per battle per Pokemon (flinch mechanic)
   - Redirection moves (Follow Me, Rage Powder) are central to doubles
   - Protect/Wide Guard/Quick Guard matter significantly
   - Both opposing Pokemon are on field simultaneously — positioning matters

4. **Level 50 stat differences matter** — all calcs should be done at Level 50, not 100.

---

## Level 50 Stat Formula

At Level 50 (NOT Level 100 as in Smogon formats):

```
Stat = floor(floor((2 × Base + IV + floor(EV/4)) × 50/100 + 5) × Nature)
HP = floor((2 × Base + IV + floor(EV/4)) × 50/100 + 50 + 10)
```

This produces significantly lower absolute numbers than Level 100 calcs. Always specify Level 50 in damage calculations.

---

## External Resources

- Official game: https://champions.pokemon.com/en-us/
- Legal Pokemon list: https://metavgc.com/guides/pokemon-champions-format-legal-pokemon-items-moves
- Serebii Regulation M-A: https://www.serebii.net/pokemonchampions/rankedbattle/seasonm-1.shtml
- Victory Road: https://victoryroad.pro/champions-regulations/
- Bulbapedia Pokemon list: https://bulbapedia.bulbagarden.net/wiki/List_of_Pok%C3%A9mon_in_Pok%C3%A9mon_Champions

---

## Changelog

- 2026-04-22: File fully populated. Confirmed Doubles format, Level 50, Mega Evolution (Omni Ring), 186 legal Pokemon, 117 items, Item Clause, Species Clause, battle time limits.
