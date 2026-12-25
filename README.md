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

## Rules and sources

- The capacity and troop availability are validated for the *lowest* TH in each group and the max-level Clan Castle at that TH. Ordinary troops can be donated above their training unlock (sometimes at level 1); Super Troops are subject to the receiver's base troop level cap. This is not a per-account check of an unupgraded Castle.
- Supercell donation rules (including wars): https://supercell.com/en/games/clashofclans/blog/news/clan-castle-troop-donation-changes-2/
- Super Troop minimum receiving TH and housing space: https://clash-of-clans.1337wiki.com/super-troops/
- Current source recommendations: https://www.allclash.com/best-clan-war-defending-troops/ ; https://coc.tools/cc-defense ; https://cocwarbase.com/best-defensive-clan-castle-troops/ ; https://blueprintcoc.com/blogs/clash-of-clans-faqs/best-clan-castle-combo-every-town-hall ; https://www.clash.ninja/guides/what-defending-clan-castle-troops-should-you-use
- A defense result depends on the base, troop levels, attack and game mode. No comparative in-game testing by CoCArmy is claimed here.
- Icons: WinslayS/CoCImage WebP assets, sourced from a community archive of Clash of Clans art. Game art © Supercell; unofficial fan content. See asset_sources.json.

## Editing

`combinations.js` contains troop space, minimum receiving TH and guide blocks. Each block is a list of shared troops or a list of mutually exclusive alternatives. `render.js` expands and validates all choices; it rejects duplicates, unavailable troops, incorrect capacities and Archer fillers with Headhunters. `validated_combinations.json` is the current expanded snapshot. `styles.css` controls the visual layout, including the chamfered Hall art panel and adaptive group width.


## Branding and responsive viewer

The approved gold castle shield is available in `assets/brand/` (mark, stacked and horizontal SVGs for light and dark backgrounds). The viewer uses the inline mark and SVG favicon. On narrow displays the poster reflows without shrinking the whole infographic; the sticky Town Hall selector is a responsive left sidebar from 701px (156–200px on tablets, up to 256px on desktop) and an all-visible two-row grid on phones. The guide reflows according to its own available width, and the legend stays in one compact horizontal strip. Preview images fade in after decoding, respecting reduced-motion preferences. PNG export still uses the canonical 1120px poster at 2×, regardless of viewport. `clan_castle_local.html` embeds the updated viewer and favicon for offline use.
