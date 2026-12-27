# CoCCastle — Clan Castle Defense

Static HTML/CSS/JavaScript guide for TH8–19. Open `index.html` through a local static server or Vercel. No dependencies or backend required. `?slots=45` opens the corresponding guide. Save PNG exports only the selected infographic at 2× resolution. `python build_standalone.py clan_castle_local.html` rebuilds the fully embedded offline version.

## Guides (December 2026)

| TH | Max CC spaces | MAIN | TEST |
|---|---:|---:|---:|
| 19 | 60 | 15 | 14 |
| 17–18 | 55 | 15 | 14 |
| 15–16 | 50 | 8 | 12 |
| 13–14 | 45 | 10 | 11 |
| 12 | 40 | 9 | 9 |
| 10–11 | 35 | 9 | 7 |
| 9 | 30 | 5 | 6 |
| 8 | 25 | 5 | 4 |

153 unique variants across the eight guides. MAIN indicates recommended candidates based on contemporary guides and previous CoCArmy curation, not an independently measured win-rate ranking. TEST is situational or experimental. The high-TH guides retain the previously agreed 52 variants and add six experiments. The lower-TH guides combine fresh published recommendations, previously discussed candidates and clearly experimental adaptations. Fillers with Headhunters use Goblins instead of Archers. Electro Dragon and Meteor Golem are excluded; Electro Titan is low-TH TEST only.

## Guide rules

- The capacity and troop availability are validated for the *lowest* TH in each group and the max-level Clan Castle at that TH. Ordinary troops can be donated above their training unlock (sometimes at level 1); Super Troops are subject to the receiver's base troop level cap. This is not a per-account check of an unupgraded Castle.
- Supercell donation rules (including wars): https://supercell.com/en/games/clashofclans/blog/news/clan-castle-troop-donation-changes-2/
- A defense result depends on the base, troop levels, attack and game mode. The recommendations are not presented as independently verified in-game test results.
- Icons are provided by [CoCImage](https://github.com/WinslayS/CoCImage). Clash of Clans game artwork © Supercell. This is unofficial fan content and is not endorsed by Supercell. See the [Supercell Fan Content Policy](https://supercell.com/en/fan-content-policy/). Asset provenance is recorded in `asset_sources.json`.

## Editing

`combinations.js` contains troop space, minimum receiving TH and guide blocks. Each block is a list of shared troops or a list of mutually exclusive alternatives. `render.js` expands and validates all choices; it rejects duplicates, unavailable troops, incorrect capacities and Archer fillers with Headhunters. `validated_combinations.json` is the current expanded snapshot. `styles.css` controls the visual layout, including the chamfered Hall art panel and content-aware modular rows.


## Branding and responsive viewer

The approved gold castle shield is available in `assets/brand/` (mark, stacked and horizontal SVGs for light and dark backgrounds). The viewer uses the inline mark and SVG favicon. On narrow displays the poster reflows without shrinking the whole infographic; the sticky Town Hall selector is a responsive left sidebar from 701px (156–200px on tablets, up to 256px on desktop) and an all-visible two-row grid on phones. The guide reflows according to its own available width, and adjacent combinations share a row only when both fit at one of the approved width ratios, with consistent troop sizes and left alignment. The compact legend is placed below the last section. The same list composition is used for PNG exports. Preview images fade in after decoding, respecting reduced-motion preferences. PNG export still uses the canonical 1120px poster at 2×, regardless of viewport. `clan_castle_local.html` embeds the updated viewer and favicon for offline use.

## Modular layout settings

- `layout.js`: `config.shares` controls the permitted pair splits (25/75, 33/67, 50/50 and mirrored); `minPairWidth` controls when pairing is allowed; `safety` adds a small fitting margin. The planner minimizes row count without reordering guide groups, then minimizes deviation from their measured width ratio. If a pair cannot fit, a single card uses the whole row. There are never more than two cards in a row.
- `styles.css`: change `--tile`, `--gap`, `--card-gutter`, padding and separator sizes in the modular layout rules. The measurement reads actual CSS dimensions, so there is no per-guide width table or separate hardcoded formula to update.
- Add or edit compositions only in `combinations.js`. The same layout engine runs after rendering and when the poster width changes; PNG recalculates at its canonical 1120px width before export. The CLI uses the same PNG renderer. Rebuild the offline document after edits.

Combination styling: all card and troop-block outlines use `--line`, regardless of section or whether the block contains alternatives. Every semantic block uses `--block-surface`, a shared radius and matching padding; `+` and `/` use one neutral operator color. Gold and blue identify section headings and numbers, not troop-block borders. Individual alternatives are not separately framed. Group numbers are 18px (15px in narrow guide areas), without changing the number column width. The same CSS is used for exports.
