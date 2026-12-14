# Encoding justification · D3

**Owner:** henray404 · **Issue:** [#8](https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp/issues/8)

Each row links a reader task to a view, its encoding and the reason for that choice. Ware (2004) refers to _Information Visualization: Perception for Design_, 2nd edition, and Ware (2008) to _Visual Thinking for Design_, a separate book. The table distinguishes the principles in those sources from our design decisions and measurements.

Tasks T1 to T5 are in [`eval/PLAN.md`](../eval/PLAN.md). Colours are defined in [`css/tokens.css`](../css/tokens.css) and measured in [`COLOUR_CHECK.md`](COLOUR_CHECK.md). For controls and keyboard paths, see [`INTERACTION_MAP.md`](INTERACTION_MAP.md).

## Encoding table

| View | Tasks | Encoding | Perceptual reason | Sources |
|---|---|---|---|---|
| **Province ranking** (`js/ranking.js`) | T2, T4, T5; T3 | Horizontal bars for all 38 provinces on a common zero baseline, sorted highest first by the chosen measure, with values beside the bars | The reader can compare the positions of the bar ends on the same scale. Sorting puts the answer to "which is largest?" in the first row of the current list. | Cleveland and McGill (1984), position on a common scale; Ware (2008), ch. 3, “Structuring Two-Dimensional Space” (spatial order and alignment) |
| **Map** (`js/map.js`, `css/map.css`) | T1, T3 (locate a province); overview | Choropleth of 2025 vehicle totals in five fixed grey classes; darker means more. Each province has a `--map-line` border. | Lightness gives the classes a visible order and leaves hue free for the highlight. The same count stays in the same class under every filter. The two lightest fills fall below 3:1 against white, so we draw a darker boundary. The map shows where; readers use the detail panel or data table for exact counts. | Ware (2004), ch. 1, “Attribute Quality” (colour shows categories or ordered classes better than numeric intervals); Ware (2008), ch. 4, “Color Sequences” (greyscale maps and the limits of reading values); [colour check](COLOUR_CHECK.md) |
| **Vehicle types** (trend, island groups, detail table) | T1, T5; overview | Motorcycles `#137e63`, passenger cars `#863709`, trucks `#909108`, buses `#cf48ab`; each reaches 3:1 against white. The island bars also use gaps, fixed segment order and printed shares. The detail table names each type. | Vehicle types are categories. Distinct hues avoid implying the order suggested by Assignment 2's blue ramp. In greyscale, truck and bus fills differ by only 1.21:1, so readers need the segment order, gaps and text as well. | Ware (2004), ch. 1, “Attribute Quality” (nominal data); Ware (2008), ch. 4, “Color-Coding Information” (distinct category colours); [colour check](COLOUR_CHECK.md) |
| **National trend** (`js/trend.js`) | Context, not a test task | Stacked annual bars from 2015 to 2025, a dark line connecting annual totals, and type labels beside the 2025 stack where they fit. Select a year for exact counts by type. | The line connects each total at its height on the shared scale. Labels beside the stack let readers identify those segments without looking back at the legend. The chart describes national growth; selecting a province does not change it. | Cleveland and McGill (1984), position on a common scale; Ware (2008), ch. 3, “Structuring Two-Dimensional Space” (connected contours and spatial grouping) |
| **Island groups** (`js/islands.js`, `css/islands.css`) | T4 (context), T5 (context) | Left: a 100% bar for each island group's vehicle mix, with printed shares. Right: a separate bus-rate chart with bars from zero, a reference line at the national rate of 1.78 per 1,000, and a note on Jambi. | Buses make up about 0.2% of the national fleet, so they occupy little space in a 100% stack. The separate chart makes rates comparable on one scale; the reference line lets readers see which bar ends pass the national rate. A rule and bold name mark the selected group without fading its type colours. | Cleveland and McGill (1984), position on a common scale; Ware (2008), ch. 4, “Emphasis and Highlighting” (contrast for emphasis) |
| **Detail panel** (`js/detail.js`, `css/access.css`) | T1, T3 | Province name, then a table with counts in bold next to shares and ranks, then the total and buses per 1,000 in ordinary text. | In Round 1, all five readers noticed the prominent ratio (0.55) before finding the bus count (1,940). Putting the counts first gives T1's answer more emphasis than the ratio. The Round 2 result reflects a different group of readers, so it does not isolate the effect of this change. | Ware (2008), ch. 4, “Emphasis and Highlighting”; [study findings](../eval/FINDINGS.md) |
| **Highlight of the selected province** (map, ranking, table) | T1, T3 | Blue map fill with a dark-and-white outline; a blue bar, bold name and side rule in the ranking; a bold, underlined province name in the table. Other map shapes and ranking bars are muted. | A vivid target is easier to pick out among grey marks. The outline, text weight and side rule distinguish the selection without relying on hue alone. | Ware (2008), ch. 2, “What We Can Easily See” (visual search and target distinctness), and ch. 4, “Emphasis and Highlighting” |
| **Island group filter** (map and ranking) | T4 | Out-of-group provinces stay on the map at 10% opacity but leave the ranking and table. Tab skips the faded provinces. | Readers keep the country's outline for context but compare only the relevant rows. Muting out-of-group shapes makes the active group easier to pick out. | Ware (2008), ch. 4, “Emphasis and Highlighting”; [final keyboard path](INTERACTION_MAP.md#final-t4-keyboard-path) |

## Why the dashboard stays in 2D

- Every task compares magnitudes: ranks, shares and counts. In 3D, perspective makes bars further back look shorter and lets front bars hide rear ones (occlusion). The ranking would lose exactly the length comparison it is built for.
- Depth cues help when the data itself is spatial in three dimensions. Our data is a set of values per province on a flat map, so a third dimension would carry no data.
- The map is already a flat projection of the provinces. Extruding provinces by vehicle count would let large provinces hide small ones, and the dense provinces of Jawa are both small and important.

Ware (2008), ch. 5, “Getting the Information: Visual Space and Time,” explains depth cues and occlusion in “How Much of the Third Dimension?” The examples above apply those limits to our map and bars.

## Weaknesses we admit

**The map is the weakest view for exact comparison.**

- **Area bias.** Large provinces with few vehicles (Papua, Kalimantan) cover more of the screen than small provinces with many (Jawa, DKI Jakarta, Bali). The map shows _where_; the ranking shows _how much_.
- **Contrast distorts grey values.** A grey patch can look darker against light neighbours and lighter against dark ones (Ware 2008, ch. 4, “Channel Properties,” on simultaneous contrast). Read the map for location and use the detail panel or table for exact counts.
- **Five classes hide differences.** Provinces in the same class look the same. In round 2, S06 rated T1 a 5 because the map colours of neighbouring provinces looked alike. Jawa Barat (28.1 m) and Banten (8.8 m) are both in the top class.
- **Small provinces are hard to hit with a pointer.** S05 clicked Jawa Tengah by mistake in T3; S04 and P01 picked the wrong Kalimantan province in T1. The map does not label every shape at once. The current build shows the focused province's name below the map for keyboard users.
- **The map always shows total vehicles.** It does not follow the sort. P01, S01 and S02 expected it to change when they sorted by a share. The title "Map of total vehicles" states this, but readers missed it.
- **Round 2 keyboard evidence applies to build `96b8561`.** Back then, Tab could still stop on faded provinces. In the current build it skips them, and [Skip to the province ranking](INTERACTION_MAP.md#final-t4-keyboard-path) bypasses the map. The Round 2 scores do not measure this change.

**Stacked bars in the trend** compare only the bottom segment and the total against a common baseline. The upper segments float, so their change over time is hard to judge; the exact counts are available by selecting a year.

## Limit of the claim

The encodings show how many vehicles of each type are registered in each province. They do not show congestion, road capacity, the quality of bus services, or where transport investment is needed most. A province at the top of "buses per 1,000 vehicles" (Jambi, 11.25) does not have better public transport because of that number, and BPS does not explain why Jambi's figure is so high. Answering investment questions would need population, traffic and road-condition data, which this dashboard does not use.

## Sources

- Ware, C. (2004). [_Information Visualization: Perception for Design_, 2nd ed.](https://shop.elsevier.com/books/information-visualization/ware/978-1-55860-819-1) Morgan Kaufmann. Ch. 1, “Attribute Quality,” pp. 24–25.
- Ware, C. (2008). _Visual Thinking for Design_. Morgan Kaufmann. “What We Can Easily See” (ch. 2), “Structuring Two-Dimensional Space” (ch. 3), “Color” (ch. 4), and “Getting the Information: Visual Space and Time” (ch. 5).
- Cleveland, W. S. and McGill, R. (1984). Graphical perception: theory, experimentation, and application to the development of graphical methods. _Journal of the American Statistical Association_, 79(387), 531–554.
- Colour measurements: [`COLOUR_CHECK.md`](COLOUR_CHECK.md) (contrast ratios; simulated colour blindness after Machado et al. 2009).
- Test evidence: [`eval/FINDINGS.md`](../eval/FINDINGS.md), [`eval/sessions.csv`](../eval/sessions.csv), [`eval/trials.csv`](../eval/trials.csv).
