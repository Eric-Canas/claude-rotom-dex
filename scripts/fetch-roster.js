#!/usr/bin/env node
/**
 * fetch-roster.js
 * Fetches competitive data for all legal Pokemon in Pokemon Champions M-1 (Reg M-A)
 * from PokeAPI and writes structured JSON + markdown knowledge files.
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// ─── Type Chart ─────────────────────────────────────────────────────────────
// attacking type -> defending type -> multiplier
const TYPES = ['normal','fire','water','electric','grass','ice','fighting','poison',
               'ground','flying','psychic','bug','rock','ghost','dragon','dark','steel','fairy'];

const TYPE_CHART = {
  normal:   { rock:0.5, ghost:0, steel:0.5 },
  fire:     { fire:0.5, water:0.5, grass:2, ice:2, bug:2, rock:0.5, dragon:0.5, steel:2 },
  water:    { fire:2, water:0.5, grass:0.5, ground:2, rock:2, dragon:0.5 },
  electric: { water:2, electric:0.5, grass:0.5, ground:0, flying:2, dragon:0.5 },
  grass:    { fire:0.5, water:2, grass:0.5, poison:0.5, ground:2, flying:0.5, bug:0.5, rock:2, dragon:0.5, steel:0.5 },
  ice:      { fire:0.5, water:0.5, grass:2, ice:0.5, ground:2, flying:2, dragon:2, steel:0.5 },
  fighting: { normal:2, ice:2, poison:0.5, flying:0.5, psychic:0.5, bug:0.5, rock:2, ghost:0, dark:2, steel:2, fairy:0.5 },
  poison:   { grass:2, poison:0.5, ground:0.5, rock:0.5, ghost:0.5, steel:0, fairy:2 },
  ground:   { fire:2, electric:2, grass:0.5, poison:2, flying:0, bug:0.5, rock:2, steel:2 },
  flying:   { electric:0.5, grass:2, fighting:2, bug:2, rock:0.5, steel:0.5 },
  psychic:  { fighting:2, poison:2, psychic:0.5, dark:0, steel:1 },
  bug:      { fire:0.5, grass:2, fighting:0.5, poison:0.5, flying:0.5, psychic:2, ghost:0.5, dark:2, steel:0.5, fairy:0.5 },
  rock:     { fire:2, ice:2, fighting:0.5, ground:0.5, flying:2, bug:2, steel:0.5 },
  ghost:    { normal:0, psychic:2, ghost:2, dark:0.5 },
  dragon:   { dragon:2, steel:0.5, fairy:0 },
  dark:     { fighting:0.5, psychic:2, ghost:2, dark:0.5, fairy:0.5 },
  steel:    { fire:0.5, water:0.5, electric:0.5, ice:2, rock:2, steel:0.5, fairy:2 },
  fairy:    { fire:0.5, fighting:2, poison:0.5, dragon:2, dark:2, steel:0.5 },
};

function calcDefenseChart(type1, type2) {
  const result = {};
  for (const atk of TYPES) {
    const chart = TYPE_CHART[atk] || {};
    const m1 = chart[type1] !== undefined ? chart[type1] : 1;
    const m2 = type2 ? (chart[type2] !== undefined ? chart[type2] : 1) : 1;
    result[atk] = m1 * m2;
  }
  return result;
}

// ─── Stat Formulas ───────────────────────────────────────────────────────────
function calcMaxHP(base) {
  return Math.floor((2 * base + 31 + 63) * 0.5 + 60);
}

function calcMaxStat(base) {
  return Math.floor(Math.floor((2 * base + 31 + 63) * 0.5 + 5) * 1.1);
}

// ─── Pokemon Roster ──────────────────────────────────────────────────────────
// PokeAPI slugs for all 186 legal Pokemon in Pokemon Champions M-1 (Regulation M-A)
// Format: [displayName, pokeApiSlug, natDex]
// Regional forms, Mega evolutions, and special forms use their PokeAPI identifiers.
const ROSTER = [
  // Gen 1 base
  ['Venusaur', 'venusaur', 3],
  ['Mega Venusaur', 'venusaur-mega', 3],
  ['Charizard', 'charizard', 6],
  ['Mega Charizard X', 'charizard-mega-x', 6],
  ['Mega Charizard Y', 'charizard-mega-y', 6],
  ['Blastoise', 'blastoise', 9],
  ['Mega Blastoise', 'blastoise-mega', 9],
  ['Beedrill', 'beedrill', 15],
  ['Mega Beedrill', 'beedrill-mega', 15],
  ['Pidgeot', 'pidgeot', 18],
  ['Mega Pidgeot', 'pidgeot-mega', 18],
  ['Arbok', 'arbok', 24],
  ['Pikachu', 'pikachu', 25],
  ['Raichu', 'raichu', 26],
  ['Raichu-Alola', 'raichu-alola', 26],
  ['Clefable', 'clefable', 36],
  ['Mega Clefable', 'clefable-mega', 36],
  ['Ninetales', 'ninetales', 38],
  ['Ninetales-Alola', 'ninetales-alola', 38],
  ['Arcanine', 'arcanine', 59],
  ['Arcanine-Hisui', 'arcanine-hisui', 59],
  ['Alakazam', 'alakazam', 65],
  ['Mega Alakazam', 'alakazam-mega', 65],
  ['Machamp', 'machamp', 68],
  ['Victreebel', 'victreebel', 71],
  ['Mega Victreebel', 'victreebel-mega', 71],
  ['Slowbro', 'slowbro', 80],
  ['Slowbro-Galar', 'slowbro-galar', 80],
  ['Mega Slowbro', 'slowbro-mega', 80],
  ['Gengar', 'gengar', 94],
  ['Mega Gengar', 'gengar-mega', 94],
  ['Kangaskhan', 'kangaskhan', 115],
  ['Mega Kangaskhan', 'kangaskhan-mega', 115],
  ['Starmie', 'starmie', 121],
  ['Mega Starmie', 'starmie-mega', 121],
  ['Pinsir', 'pinsir', 127],
  ['Mega Pinsir', 'pinsir-mega', 127],
  ['Tauros', 'tauros', 128],
  ['Tauros-Paldea-Combat', 'tauros-paldea-combat-breed', 128],
  ['Tauros-Paldea-Blaze', 'tauros-paldea-blaze-breed', 128],
  ['Tauros-Paldea-Aqua', 'tauros-paldea-aqua-breed', 128],
  ['Gyarados', 'gyarados', 130],
  ['Mega Gyarados', 'gyarados-mega', 130],
  ['Ditto', 'ditto', 132],
  ['Vaporeon', 'vaporeon', 134],
  ['Jolteon', 'jolteon', 135],
  ['Flareon', 'flareon', 136],
  ['Aerodactyl', 'aerodactyl', 142],
  ['Mega Aerodactyl', 'aerodactyl-mega', 142],
  ['Snorlax', 'snorlax', 143],
  ['Dragonite', 'dragonite', 149],
  ['Mega Dragonite', 'dragonite-mega', 149],
  // Gen 2 base
  ['Meganium', 'meganium', 154],
  ['Mega Meganium', 'meganium-mega', 154],
  ['Typhlosion', 'typhlosion', 157],
  ['Typhlosion-Hisui', 'typhlosion-hisui', 157],
  ['Feraligatr', 'feraligatr', 160],
  ['Mega Feraligatr', 'feraligatr-mega', 160],
  ['Ariados', 'ariados', 168],
  ['Ampharos', 'ampharos', 181],
  ['Mega Ampharos', 'ampharos-mega', 181],
  ['Azumarill', 'azumarill', 184],
  ['Politoed', 'politoed', 186],
  ['Espeon', 'espeon', 196],
  ['Umbreon', 'umbreon', 197],
  ['Slowking', 'slowking', 199],
  ['Slowking-Galar', 'slowking-galar', 199],
  ['Forretress', 'forretress', 205],
  ['Steelix', 'steelix', 208],
  ['Mega Steelix', 'steelix-mega', 208],
  ['Scizor', 'scizor', 212],
  ['Mega Scizor', 'scizor-mega', 212],
  ['Heracross', 'heracross', 214],
  ['Mega Heracross', 'heracross-mega', 214],
  ['Skarmory', 'skarmory', 227],
  ['Mega Skarmory', 'skarmory-mega', 227],
  ['Houndoom', 'houndoom', 229],
  ['Mega Houndoom', 'houndoom-mega', 229],
  ['Tyranitar', 'tyranitar', 248],
  ['Mega Tyranitar', 'tyranitar-mega', 248],
  // Gen 3
  ['Pelipper', 'pelipper', 279],
  ['Gardevoir', 'gardevoir', 282],
  ['Mega Gardevoir', 'gardevoir-mega', 282],
  ['Sableye', 'sableye', 302],
  ['Mega Sableye', 'sableye-mega', 302],
  ['Aggron', 'aggron', 306],
  ['Mega Aggron', 'aggron-mega', 306],
  ['Medicham', 'medicham', 308],
  ['Mega Medicham', 'medicham-mega', 308],
  ['Manectric', 'manectric', 310],
  ['Mega Manectric', 'manectric-mega', 310],
  ['Sharpedo', 'sharpedo', 319],
  ['Mega Sharpedo', 'sharpedo-mega', 319],
  ['Camerupt', 'camerupt', 323],
  ['Mega Camerupt', 'camerupt-mega', 323],
  ['Torkoal', 'torkoal', 324],
  ['Altaria', 'altaria', 334],
  ['Mega Altaria', 'altaria-mega', 334],
  ['Milotic', 'milotic', 350],
  ['Castform', 'castform', 351],
  ['Banette', 'banette', 354],
  ['Mega Banette', 'banette-mega', 354],
  ['Chimecho', 'chimecho', 358],
  ['Mega Chimecho', 'chimecho-mega', 358],
  ['Absol', 'absol', 359],
  ['Mega Absol', 'absol-mega', 359],
  ['Glalie', 'glalie', 362],
  ['Mega Glalie', 'glalie-mega', 362],
  // Gen 4
  ['Torterra', 'torterra', 389],
  ['Infernape', 'infernape', 392],
  ['Empoleon', 'empoleon', 395],
  ['Luxray', 'luxray', 405],
  ['Roserade', 'roserade', 407],
  ['Rampardos', 'rampardos', 409],
  ['Bastiodon', 'bastiodon', 411],
  ['Lopunny', 'lopunny', 428],
  ['Mega Lopunny', 'lopunny-mega', 428],
  ['Spiritomb', 'spiritomb', 442],
  ['Garchomp', 'garchomp', 445],
  ['Mega Garchomp', 'garchomp-mega', 445],
  ['Lucario', 'lucario', 448],
  ['Mega Lucario', 'lucario-mega', 448],
  ['Hippowdon', 'hippowdon', 450],
  ['Toxicroak', 'toxicroak', 454],
  ['Abomasnow', 'abomasnow', 460],
  ['Mega Abomasnow', 'abomasnow-mega', 460],
  ['Weavile', 'weavile', 461],
  ['Rhyperior', 'rhyperior', 464],
  ['Leafeon', 'leafeon', 470],
  ['Glaceon', 'glaceon', 471],
  ['Gliscor', 'gliscor', 472],
  ['Mamoswine', 'mamoswine', 473],
  ['Gallade', 'gallade', 475],
  ['Mega Gallade', 'gallade-mega', 475],
  ['Froslass', 'froslass', 478],
  ['Mega Froslass', 'froslass-mega', 478],
  ['Rotom', 'rotom', 479],
  ['Rotom-Heat', 'rotom-heat', 479],
  ['Rotom-Wash', 'rotom-wash', 479],
  ['Rotom-Frost', 'rotom-frost', 479],
  ['Rotom-Fan', 'rotom-fan', 479],
  ['Rotom-Mow', 'rotom-mow', 479],
  // Gen 5
  ['Serperior', 'serperior', 497],
  ['Emboar', 'emboar', 500],
  ['Mega Emboar', 'emboar-mega', 500],
  ['Samurott', 'samurott', 503],
  ['Samurott-Hisui', 'samurott-hisui', 503],
  ['Watchog', 'watchog', 505],
  ['Liepard', 'liepard', 510],
  ['Simisage', 'simisage', 512],
  ['Simisear', 'simisear', 514],
  ['Simipour', 'simipour', 516],
  ['Excadrill', 'excadrill', 530],
  ['Mega Excadrill', 'excadrill-mega', 530],
  ['Audino', 'audino', 531],
  ['Mega Audino', 'audino-mega', 531],
  ['Conkeldurr', 'conkeldurr', 534],
  ['Whimsicott', 'whimsicott', 547],
  ['Krookodile', 'krookodile', 553],
  ['Cofagrigus', 'cofagrigus', 563],
  ['Garbodor', 'garbodor', 569],
  ['Zoroark', 'zoroark', 571],
  ['Zoroark-Hisui', 'zoroark-hisui', 571],
  ['Reuniclus', 'reuniclus', 579],
  ['Vanilluxe', 'vanilluxe', 584],
  ['Emolga', 'emolga', 587],
  ['Chandelure', 'chandelure', 609],
  ['Mega Chandelure', 'chandelure-mega', 609],
  ['Beartic', 'beartic', 614],
  ['Stunfisk', 'stunfisk', 618],
  ['Stunfisk-Galar', 'stunfisk-galar', 618],
  ['Golurk', 'golurk', 623],
  ['Mega Golurk', 'golurk-mega', 623],
  ['Hydreigon', 'hydreigon', 635],
  ['Volcarona', 'volcarona', 637],
  // Gen 6
  ['Chesnaught', 'chesnaught', 652],
  ['Mega Chesnaught', 'chesnaught-mega', 652],
  ['Delphox', 'delphox', 655],
  ['Mega Delphox', 'delphox-mega', 655],
  ['Greninja', 'greninja', 658],
  ['Mega Greninja', 'greninja-mega', 658],
  ['Diggersby', 'diggersby', 660],
  ['Talonflame', 'talonflame', 663],
  ['Vivillon', 'vivillon', 666],
  ['Floette-Eternal', 'floette-eternal', 670],
  ['Florges', 'florges', 671],
  ['Pangoro', 'pangoro', 675],
  ['Furfrou', 'furfrou', 676],
  ['Meowstic', 'meowstic-male', 678],
  ['Meowstic-F', 'meowstic-female', 678],
  ['Mega Meowstic', 'meowstic-mega', 678],
  ['Aegislash', 'aegislash-shield', 681],
  ['Aromatisse', 'aromatisse', 683],
  ['Slurpuff', 'slurpuff', 685],
  ['Clawitzer', 'clawitzer', 693],
  ['Heliolisk', 'heliolisk', 695],
  ['Tyrantrum', 'tyrantrum', 697],
  ['Aurorus', 'aurorus', 699],
  ['Sylveon', 'sylveon', 700],
  ['Hawlucha', 'hawlucha', 701],
  ['Mega Hawlucha', 'hawlucha-mega', 701],
  ['Dedenne', 'dedenne', 702],
  ['Goodra', 'goodra', 706],
  ['Goodra-Hisui', 'goodra-hisui', 706],
  ['Klefki', 'klefki', 707],
  ['Trevenant', 'trevenant', 709],
  ['Gourgeist', 'gourgeist-average', 711],
  ['Avalugg', 'avalugg', 713],
  ['Avalugg-Hisui', 'avalugg-hisui', 713],
  ['Noivern', 'noivern', 715],
  // Gen 7
  ['Decidueye', 'decidueye', 724],
  ['Decidueye-Hisui', 'decidueye-hisui', 724],
  ['Incineroar', 'incineroar', 727],
  ['Primarina', 'primarina', 730],
  ['Toucannon', 'toucannon', 733],
  ['Crabominable', 'crabominable', 740],
  ['Mega Crabominable', 'crabominable-mega', 740],
  ['Lycanroc', 'lycanroc-midday', 745],
  ['Lycanroc-Midnight', 'lycanroc-midnight', 745],
  ['Lycanroc-Dusk', 'lycanroc-dusk', 745],
  ['Toxapex', 'toxapex', 748],
  ['Mudsdale', 'mudsdale', 750],
  ['Araquanid', 'araquanid', 752],
  ['Salazzle', 'salazzle', 758],
  ['Tsareena', 'tsareena', 763],
  ['Oranguru', 'oranguru', 765],
  ['Passimian', 'passimian', 766],
  ['Mimikyu', 'mimikyu-disguised', 778],
  ['Drampa', 'drampa', 780],
  ['Mega Drampa', 'drampa-mega', 780],
  ['Kommo-o', 'kommo-o', 784],
  // Gen 8
  ['Corviknight', 'corviknight', 823],
  ['Flapple', 'flapple', 841],
  ['Appletun', 'appletun', 842],
  ['Sandaconda', 'sandaconda', 844],
  ['Polteageist', 'polteageist', 855],
  ['Hatterene', 'hatterene', 858],
  ['Mr. Rime', 'mr-rime', 866],
  ['Runerigus', 'runerigus', 867],
  ['Alcremie', 'alcremie', 869],
  ['Morpeko', 'morpeko-full-belly', 877],
  ['Dragapult', 'dragapult', 887],
  // Gen 8 / Hisui
  ['Wyrdeer', 'wyrdeer', 899],
  ['Kleavor', 'kleavor', 900],
  ['Basculegion', 'basculegion-male', 902],
  ['Basculegion-F', 'basculegion-female', 902],
  ['Sneasler', 'sneasler', 903],
  // Gen 9
  ['Meowscarada', 'meowscarada', 908],
  ['Skeledirge', 'skeledirge', 911],
  ['Quaquaval', 'quaquaval', 914],
  ['Maushold', 'maushold-family-of-three', 925],
  ['Maushold (Family of Four)', 'maushold-family-of-four', 925],
  ['Garganacl', 'garganacl', 934],
  ['Armarouge', 'armarouge', 936],
  ['Ceruledge', 'ceruledge', 937],
  ['Bellibolt', 'bellibolt', 939],
  ['Scovillain', 'scovillain', 952],
  ['Mega Scovillain', 'scovillain-mega', 952],
  ['Espathra', 'espathra', 956],
  ['Tinkaton', 'tinkaton', 959],
  ['Palafin', 'palafin-zero', 964],
  ['Palafin-Hero', 'palafin-hero', 964],
  ['Orthworm', 'orthworm', 968],
  ['Glimmora', 'glimmora', 970],
  ['Mega Glimmora', 'glimmora-mega', 970],
  ['Farigiraf', 'farigiraf', 981],
  ['Kingambit', 'kingambit', 983],
  ['Sinistcha', 'sinistcha', 1013],
  ['Archaludon', 'archaludon', 1018],
  ['Hydrapple', 'hydrapple', 1019],
  // Floette Eternal (event) - no separate Mega form in PokeAPI, Floette-Eternal already fetched above
  // Mega Floette not in PokeAPI - skipped
];

// ─── HTTP Helper ─────────────────────────────────────────────────────────────
function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'rotom-dex-builder/1.0' } }, (res) => {
      if (res.statusCode === 404) {
        resolve(null);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        return;
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { reject(e); }
      });
    });
    req.on('error', reject);
    req.setTimeout(30000, () => { req.destroy(); reject(new Error(`Timeout: ${url}`)); });
  });
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ─── Move Filter ─────────────────────────────────────────────────────────────
const GEN9_VERSION_GROUPS = new Set([
  'scarlet-violet',
  'the-teal-mask',
  'the-indigo-disk',
]);

const GEN9_LEARN_METHODS = new Set(['level-up', 'machine', 'egg', 'tutor']);

function extractMoves(movesData) {
  const byMethod = { 'level-up': new Set(), 'machine': new Set(), 'egg': new Set(), 'tutor': new Set() };

  for (const moveEntry of movesData) {
    const moveName = moveEntry.move.name;
    for (const vgd of moveEntry.version_group_details) {
      const vg = vgd.version_group.name;
      const method = vgd.move_learn_method.name;
      if (GEN9_VERSION_GROUPS.has(vg) && GEN9_LEARN_METHODS.has(method)) {
        byMethod[method].add(moveName);
      }
    }
  }

  return {
    levelUp: [...byMethod['level-up']].sort(),
    tm:      [...byMethod['machine']].sort(),
    egg:     [...byMethod['egg']].sort(),
    tutor:   [...byMethod['tutor']].sort(),
  };
}

// ─── Stat Extraction ─────────────────────────────────────────────────────────
function extractStats(statsData) {
  const statMap = {};
  for (const s of statsData) {
    statMap[s.stat.name] = s.base_stat;
  }
  return {
    hp:  statMap['hp']  || 0,
    atk: statMap['attack'] || 0,
    def: statMap['defense'] || 0,
    spa: statMap['special-attack'] || 0,
    spd: statMap['special-defense'] || 0,
    spe: statMap['speed'] || 0,
  };
}

// ─── Competitive Role Inference ───────────────────────────────────────────────
function inferRole(stats) {
  const { hp, atk, def, spa, spd, spe } = stats;
  const bst = hp + atk + def + spa + spd + spe;
  const offAtk = Math.max(atk, spa);
  const defTotal = def + spd;

  if (hp >= 100 && defTotal >= 160 && offAtk < 90) return 'wall';
  if (spe >= 110 && offAtk >= 110) return 'sweeper';
  if (spe >= 100 && offAtk >= 100) return 'attacker';
  if (hp >= 90 && defTotal >= 140 && spe >= 60) return 'pivot';
  if (offAtk >= 120) return 'attacker';
  if (hp >= 95 && defTotal >= 150) return 'wall';
  if (spe >= 90 && offAtk >= 90) return 'attacker';
  if (hp >= 80 && defTotal >= 130) return 'support';
  return 'support';
}

// ─── Main Fetch Loop ─────────────────────────────────────────────────────────
async function fetchAllPokemon() {
  const results = [];
  const failed = [];
  const total = ROSTER.length;

  console.log(`Fetching data for ${total} Pokemon entries...`);

  for (let i = 0; i < ROSTER.length; i++) {
    const [displayName, slug, natDex] = ROSTER[i];
    const url = `https://pokeapi.co/api/v2/pokemon/${slug}`;

    process.stdout.write(`[${i + 1}/${total}] ${displayName} (${slug})... `);

    try {
      const data = await fetchJSON(url);
      if (!data) {
        console.log('NOT FOUND (404)');
        failed.push({ displayName, slug, natDex, reason: '404 Not Found' });
        await sleep(150);
        continue;
      }

      const types = data.types
        .sort((a, b) => a.slot - b.slot)
        .map(t => t.type.name);

      const baseStats = extractStats(data.stats);
      const maxStats = {
        hp:  calcMaxHP(baseStats.hp),
        atk: calcMaxStat(baseStats.atk),
        def: calcMaxStat(baseStats.def),
        spa: calcMaxStat(baseStats.spa),
        spd: calcMaxStat(baseStats.spd),
        spe: calcMaxStat(baseStats.spe),
      };
      const bst = baseStats.hp + baseStats.atk + baseStats.def + baseStats.spa + baseStats.spd + baseStats.spe;

      const defChart = calcDefenseChart(types[0], types[1] || null);
      const moves = extractMoves(data.moves);
      const role = inferRole(baseStats);

      results.push({
        displayName,
        slug,
        natDex,
        types,
        baseStats,
        bst,
        maxStats,
        defChart,
        moves,
        role,
      });

      console.log(`OK (${types.join('/')}, BST ${bst})`);
    } catch (err) {
      console.log(`ERROR: ${err.message}`);
      failed.push({ displayName, slug, natDex, reason: err.message });
    }

    // Rate limit: 150ms between requests
    await sleep(150);
  }

  return { results, failed };
}

// ─── Markdown Generation ──────────────────────────────────────────────────────
function multStr(mult) {
  if (mult === 0)    return '0×';
  if (mult === 0.25) return '¼×';
  if (mult === 0.5)  return '½×';
  if (mult === 1)    return '1×';
  if (mult === 2)    return '2×';
  if (mult === 4)    return '4×';
  return `${mult}×`;
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function formatTypeName(t) {
  const names = {
    normal:'Normal', fire:'Fire', water:'Water', electric:'Electric', grass:'Grass',
    ice:'Ice', fighting:'Fighting', poison:'Poison', ground:'Ground', flying:'Flying',
    psychic:'Psychic', bug:'Bug', rock:'Rock', ghost:'Ghost', dragon:'Dragon',
    dark:'Dark', steel:'Steel', fairy:'Fairy'
  };
  return names[t] || capitalize(t);
}

function generatePokemonMd(p) {
  const typeStr = p.types.map(t => capitalize(t)).join(' / ');
  const lines = [];

  lines.push(`## ${p.displayName} (#${p.natDex})`);
  lines.push(`**Types:** ${typeStr}`);
  lines.push(`**Competitive Slot:** ${p.role}`);
  lines.push('');
  lines.push('### Base Stats & Lv50 Max (best nature + 252 EVs)');
  lines.push('| Stat | Base | Lv50 Max |');
  lines.push('|------|------|----------|');
  lines.push(`| HP   | ${p.baseStats.hp}  | ${p.maxStats.hp}      |`);
  lines.push(`| Atk  | ${p.baseStats.atk}  | ${p.maxStats.atk}      |`);
  lines.push(`| Def  | ${p.baseStats.def}  | ${p.maxStats.def}      |`);
  lines.push(`| SpA  | ${p.baseStats.spa}  | ${p.maxStats.spa}      |`);
  lines.push(`| SpD  | ${p.baseStats.spd}  | ${p.maxStats.spd}      |`);
  lines.push(`| Spe  | ${p.baseStats.spe}  | ${p.maxStats.spe}      |`);
  lines.push(`| BST  | ${p.bst}  | —        |`);
  lines.push('');
  lines.push('### Defensive Type Chart');

  const nonNeutral = TYPES.filter(t => p.defChart[t] !== 1);
  if (nonNeutral.length === 0) {
    lines.push('All attacking types deal 1× damage.');
  } else {
    lines.push('| Attacking Type | Multiplier |');
    lines.push('|----------------|------------|');
    for (const t of TYPES) {
      const mult = p.defChart[t];
      if (mult !== 1) {
        lines.push(`| ${formatTypeName(t).padEnd(14)} | ${multStr(mult)} |`);
      }
    }
  }

  lines.push('');
  lines.push('### Moveset (Gen 9 / Pokemon Champions)');

  const moveLabel = (arr) => arr.length ? arr.join(', ') : '—';
  lines.push(`**Level-up:** ${moveLabel(p.moves.levelUp)}`);
  lines.push(`**TM:** ${moveLabel(p.moves.tm)}`);
  lines.push(`**Egg:** ${moveLabel(p.moves.egg)}`);
  lines.push(`**Tutor:** ${moveLabel(p.moves.tutor)}`);

  return lines.join('\n');
}

// ─── Entry Point ──────────────────────────────────────────────────────────────
async function main() {
  const { results, failed } = await fetchAllPokemon();

  // Write raw JSON
  const jsonPath = path.join(__dirname, 'roster-data.json');
  fs.writeFileSync(jsonPath, JSON.stringify({ results, failed, generatedAt: new Date().toISOString() }, null, 2));
  console.log(`\nWrote ${jsonPath}`);

  // Write all-pokemon.md
  const knowledgeDir = path.join(__dirname, '..', 'knowledge', 'pokemon-champions');
  const pokedexDir = path.join(knowledgeDir, 'pokedex');
  fs.mkdirSync(pokedexDir, { recursive: true });

  const allLines = [];
  allLines.push('# All Legal Pokemon — Pokemon Champions M-1 (Regulation M-A)');
  allLines.push('');
  allLines.push('> Data source: PokeAPI (Gen 9). Movesets reflect Gen 9 learnsets; confirm Champions-specific availability.');
  allLines.push('');

  for (const p of results) {
    const md = generatePokemonMd(p);
    allLines.push(md);
    allLines.push('');
    allLines.push('---');
    allLines.push('');

    // Individual file
    const safeName = p.slug;
    const indivPath = path.join(pokedexDir, `${safeName}.md`);
    const indivLines = [`# ${p.displayName} (#${p.natDex})`, '', md, ''];
    fs.writeFileSync(indivPath, indivLines.join('\n'));
  }

  allLines.push('## Changelog');
  allLines.push('- 2026-04-22: File generated from PokeAPI data for Gen 9. Movesets are Gen 9 learnsets — confirm Champions-specific availability.');

  const allPath = path.join(knowledgeDir, 'all-pokemon.md');
  fs.writeFileSync(allPath, allLines.join('\n'));
  console.log(`Wrote ${allPath}`);
  console.log(`Wrote ${results.length} individual files to ${pokedexDir}`);

  // Summary
  console.log('\n=== SUMMARY ===');
  console.log(`Successfully fetched: ${results.length} / ${ROSTER.length}`);
  console.log(`Failed: ${failed.length}`);
  if (failed.length > 0) {
    console.log('\nFailed entries:');
    for (const f of failed) {
      console.log(`  - ${f.displayName} (${f.slug}): ${f.reason}`);
    }
  }
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
