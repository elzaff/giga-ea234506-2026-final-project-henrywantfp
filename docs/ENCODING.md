# Encoding justification (D3)

**Owner:** henray404  
**Issue:** [#8](https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp/issues/8)

Each row links a reader task, a view and its design rationale to the relevant EA234506 lecture. The colour measurements and user study document how those choices worked in this dashboard.

Tasks T1 to T5 are in [`eval/PLAN.md`](../eval/PLAN.md). Colours are defined in [`css/tokens.css`](../css/tokens.css) and measured in [`COLOUR_CHECK.md`](COLOUR_CHECK.md). For controls and keyboard paths, see [`INTERACTION_MAP.md`](INTERACTION_MAP.md).

## Encoding table

| View | Tasks | Encoding | Perceptual reason | Sources |
|---|---|---|---|---|
| **Province ranking** (`js/ranking.js`) | T2, T4, T5; T3 | Horizontal bars on a common zero baseline, sorted highest first by the chosen measure, with values beside the bars | Compare bar ends on the same scale within the current filter. The first row answers "which is largest?" without a search through the whole list. | [Week 02], quantitative channel ranking; [Week 03], visual search |
| **Map** (`js/map.js`, `css/map.css`) | T1, T3 (locate a province); overview | Five fixed purple classes for 2025 vehicle totals; darker means more. A `--map-line` stroke marks province boundaries. | The classes follow a lightness order without inventing a midpoint. Filters do not change class thresholds. A dark boundary separates pale fills from the background. Readers use the detail panel or data table for exact counts. | [Week 02], lightness, contrast and sequential colour; [colour check](COLOUR_CHECK.md) |
| **Vehicle types** (trend, island groups, detail table) | T1, T5; overview | Four muted category colours, each at least 3:1 against white. Island bars have gaps, a fixed segment order and printed shares. The detail table names each type. | Separate hues avoid implying the order suggested by Assignment 2's blue scale. The motorcycle segment occupies most of each bar, so its fill is lighter than the other types. Motorcycle and truck fills have similar lightness, so labels, position and values also carry the distinction. | [Week 02], hue for categories; [Week 03], section 7 on similarity; [colour check](COLOUR_CHECK.md) |
| **National trend** (`js/trend.js`) | Context, not a test task | Stacked annual bars from 2015 to 2025, a dark line connecting annual totals, and type labels beside the 2025 stack where they fit. Select a year for exact counts by type. | The line connects each total at its height on the shared scale. Labels beside the stack let readers identify those segments without looking back at the legend. The chart describes national growth; selecting a province does not change it. | [Week 02], position for quantitative data; [Week 03], section 7 on connectedness and proximity |
| **Island groups** (`js/islands.js`, `css/islands.css`) | T4 (context), T5 (context) | Left: a 100% bar for each island group's vehicle mix, with printed shares. Right: a separate bus-rate chart with bars from zero, a reference line at the national rate of 1.78 per 1,000, and a note on Jambi. | Buses make up about 0.2% of the national fleet, so they occupy little space in a 100% stack. The separate chart makes rates comparable on one scale; the reference line lets readers see which bar ends pass the national rate. A rule and bold name mark the selected group without fading its type colours. | [Week 02], quantitative channel ranking; [Week 03], salience and section 7 on the limits of stacked bars |
| **Detail panel** (`js/detail.js`, `css/access.css`) | T1, T3 | Province name, then a table with counts in bold next to shares and ranks, then the total and buses per 1,000 in ordinary text. | In Round 1, all five readers noticed the prominent ratio (0.55) before finding the bus count (1,940). Putting the counts first gives T1's answer more emphasis than the ratio. The Round 2 result reflects a different group of readers, so it does not isolate the effect of this change. | [Week 03], visual salience; [study findings](../eval/FINDINGS.md) |
| **Highlight of the selected province** (map, ranking, table) | T1, T3 | Solid outline and province name on the map. Ranking and table use a side rule and bold name. The surrounding map shapes and bars go grey, not transparent. | Selection keeps the original map class and bar length. Other active provinces remain legible and selectable. The solid ring and dashed keyboard-focus ring distinguish the two states without hue. | [Week 03], visual salience; [Week 05], section 9 on linked views |
| **Island group filter** (map and ranking) | T4 | Out-of-group provinces stay on the map at 10% opacity but leave the ranking and table. Tab skips the faded provinces. | Readers keep the country's outline for context but compare only the relevant rows. Muting out-of-group shapes makes the active group easier to pick out. | [Week 05], sections 8 and 9 on focus, context and linked views; [final keyboard path](INTERACTION_MAP.md#final-t4-keyboard-path) |

The bus-rate bars, composition segments and vehicle swatches use the same bus colour. Their measures still differ: percent of the fleet versus buses per 1,000 vehicles. The headings and direct values keep the units explicit. This applies Gestalt similarity ([Week 03], section 7) and consistent identity across views ([Week 05], section 9).

## Why the dashboard stays in 2D

- Every task compares magnitudes: ranks, shares and counts. In 3D, perspective makes bars further back look shorter and lets front bars hide rear ones (occlusion). The ranking would lose exactly the length comparison it is built for.
- Depth cues help when the data itself is spatial in three dimensions. Our data is a set of values per province on a flat map, so a third dimension would carry no data.
- The map is already a flat projection of the provinces. Extruding provinces by vehicle count would let large provinces hide small ones, and the dense provinces of Jawa are both small and important.

[Week 04] explains perspective and occlusion and distinguishes the visual object from the data it represents. The province outline identifies a place; it does not need depth to carry its vehicle count.

## Weaknesses we admit

**The map is the weakest view for exact comparison.**

- **Area bias.** Large provinces with few vehicles (Papua, Kalimantan) cover more of the screen than small provinces with many (Jawa, DKI Jakarta, Bali). The map shows _where_; the ranking shows _how much_.
- **Surrounding colours affect apparent lightness.** The same fill can look darker against light neighbours and lighter against dark ones ([Week 02], simultaneous contrast). Read the map for location and use the detail panel or table for exact counts.
- **Five classes hide differences.** Provinces in the same class look the same. In round 2, S06 rated T1 a 5 because the map colours of neighbouring provinces looked alike. Jawa Barat (28.1 m) and Banten (8.8 m) are both in the top class.
- **Small provinces are hard to hit with a pointer.** S05 clicked Jawa Tengah by mistake in T3; S04 and P01 picked the wrong Kalimantan province in T1. The map does not label every shape at once. The current build shows the focused province's name below the map for keyboard users.
- **The map always shows total vehicles.** It does not follow the sort. P01, S01 and S02 expected it to change when they sorted by a share. The title "Map of total vehicles" states this, but readers missed it.
- **Round 2 keyboard evidence applies to build `96b8561`.** Back then, Tab could still stop on faded provinces. In the current build it skips them, and [Skip to the province ranking](INTERACTION_MAP.md#final-t4-keyboard-path) bypasses the map. The Round 2 scores do not measure this change.

**Stacked bars in the trend** compare only the bottom segment and the total against a common baseline ([Week 03], section 7). The upper segments float, so their change over time is hard to judge; the exact counts are available by selecting a year.

## Limit of the claim

The encodings show how many vehicles of each type are registered in each province. They do not show congestion, road capacity, the quality of bus services, or where transport investment is needed most. A province at the top of "buses per 1,000 vehicles" (Jambi, 11.25) does not have better public transport because of that number, and BPS does not explain why Jambi's figure is so high. Answering investment questions would need population, traffic and road-condition data, which this dashboard does not use.

## Sources

- Week 02: [Information and Vision: Lightness, Colour, and the Coding of Data][Week 02].
- Week 03: [Visual Salience and Chart Critique][Week 03].
- Week 04: [Space, Objects, and the 2D-vs-3D Decision][Week 04].
- Week 05: [Interaction, Layout, and View Complexity][Week 05].
- Colour measurements and simulation method: [`COLOUR_CHECK.md`](COLOUR_CHECK.md).
- Test evidence: [`eval/FINDINGS.md`](../eval/FINDINGS.md), [`eval/sessions.csv`](../eval/sessions.csv), [`eval/trials.csv`](../eval/trials.csv).

[Week 02]: https://giga-iv.github.io/course/lectures/w02-information-and-vision/index.html
[Week 03]: https://giga-iv.github.io/course/lectures/w03-visual-salience-and-chart-critique/index.html
[Week 04]: https://giga-iv.github.io/course/lectures/w04-space-objects-2d-vs-3d-decision/index.html
[Week 05]: https://giga-iv.github.io/course/lectures/w05-interaction-layout-view-complexity/index.html
