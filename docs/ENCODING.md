# Encoding justification · D3

**Owner:** henray404 · **Issue:** [#8](https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp/issues/8)

Each row links a reader task to the view that answers it, the visual encoding, the perceptual reason, and the chapter of Colin Ware, _Information Visualization: Perception for Design_, 4th edition (Morgan Kaufmann). Tasks T1 to T5 are in [`eval/PLAN.md`](../eval/PLAN.md). Colours are in [`css/tokens.css`](../css/tokens.css) and checked in [`COLOUR_CHECK.md`](COLOUR_CHECK.md). Interactions are in [`INTERACTION_MAP.md`](INTERACTION_MAP.md).

"It looks better" is not used as a reason anywhere below.

## Ware chapters used

| Ch. | Title | Used for |
|---|---|---|
| 3 | Lightness, Brightness, Contrast, and Constancy | Map grey ramp, borders, contrast of faded marks |
| 4 | Color | Map lightness ramp vs. vehicle-type hues |
| 5 | Visual Salience and Finding Information | Selected province, detail panel hierarchy |
| 6 | Static and Moving Patterns | Bars aligned on one baseline, direct labels, gaps between segments |
| 7 | Space Perception | Why the dashboard stays in 2D |
| 10 | Interacting with Visualizations | Sort, filter, linked selection, details on demand |
| 11 | Visual Thinking Processes | Direct labels and reading values without a legend lookup |

**Check against the book (required by #8):** the chapter numbers and titles above match the 4th edition table of contents on the [publisher's page](https://shop.elsevier.com/books/information-visualization/ware/978-0-12-812875-6) (checked 14 Dec 2026). The "Page" column below is still empty: fill each page number from the printed or e-book 4th edition, not from the lecture slides. A claim that cannot be found in its chapter must be changed before submission.

## Encoding table

| View | Tasks | Encoding | Perceptual reason | Ware, 4th ed. | Page |
|---|---|---|---|---|---|
| **Province ranking** (`js/ranking.js`) | T2, T4, T5; T3 | Horizontal bars for all 38 provinces, one common zero baseline, sorted highest first by the chosen measure; the exact value is printed next to each bar | Lengths that share a baseline are compared by their end positions, which is more precise than comparing areas or colours (Cleveland and McGill 1984; this ranking of channels is not a Ware claim). Sorting turns "find the largest" into "read the first row", so T2, T4 and T5 need no search. Aligned bars form one group (Gestalt continuity and proximity), so a row out of order is easy to see | ch. 6 (patterns, Gestalt grouping); ch. 10 (sort as a view change) | – |
| **Map** (`js/map.js`, `css/map.css`) | T1, T3 (locate a province); overview | Choropleth of 2025 total vehicles: one grey ramp, light = few, dark = many, in 5 fixed classes (0–500,000 … over 5,000,000). Every province has a `--map-line` border | Total is ordered data, and lightness is the channel that carries order; hue does not (no one reads red as "more" than green). A single grey ramp also leaves hue free for the highlight. Fixed class limits keep the same count in the same class under every filter. The two lightest classes are below 3:1 on white, so the border keeps every province visible against the page. A thin border around a colour-coded area also reduces simultaneous contrast from its neighbours. Contrast still makes exact values hard to read from a grey map, so exact values come from the ranking | ch. 3 (lightness and contrast, contrast errors when reading grey-scale maps); ch. 4 (ordered data uses lightness, not hue; borders reduce contrast effects) | – |
| **Vehicle types** (trend, island groups, detail table) | T1, T5; overview | Four different hues: motorcycles `#137e63`, passenger cars `#863709`, trucks `#909108`, buses `#cf48ab`; each at least 3:1 on white; a 2 px gap between stacked segments, fixed order, and the value printed as text | Types are categories with no order, so they get different hues, not steps of one ramp (Assignment 2 used one blue ramp, which suggested an order). Four hues stay well below the number of colour codes people can tell apart reliably. Colour is never the only cue: in greyscale trucks and buses are only 1.21:1 apart, so the gap, the fixed order and the printed numbers carry the same information | ch. 4 (colour for nominal codes, number of distinguishable colours, colour blindness) | – |
| **National trend** (`js/trend.js`) | Context, not a test task | Stacked annual bars 2015–2025 by type on a zero baseline, a dark line for the national total, gridlines at 60 m steps, direct type labels beside the 2025 stack; select a year for exact counts | The total is read from the top of each stack against one baseline and repeated by the line, so the growth trend is a position judgement. Direct labels sit next to the marks they name, so the reader does not hold a legend in working memory while scanning. The chart says it is national, not per province | ch. 6 (continuity of the line); ch. 11 (labels next to marks, visual working memory) | – |
| **Island groups** (`js/islands.js`, `css/islands.css`) | T4 (context), T5 (context) | Left: one 100% bar per island group split by type share, with every share printed. Right: buses per 1,000 vehicles as bars from zero with a dashed line at the Indonesian average (1.78), and a note on Jambi | Buses are about 0.2% of the fleet, so inside a stacked bar they are a sliver no one can judge. Their own bar chart gives them a full scale. The dashed reference line turns "is this group above average?" into a left-or-right judgement at one position. The chosen group gets a dark rule and bold name; nothing fades, because faded type colours would drop below 3:1 | ch. 6 (reference line and alignment); ch. 3 (luminance contrast of the type colours) | – |
| **Detail panel** (`js/detail.js`, `css/access.css`) | T1, T3 | Province name, then a table of counts, share and rank per type with counts in bold, then total vehicles and buses per 1,000 as ordinary text lines (after the B2 change in PR #26) | A larger, bolder item is more salient and draws attention first; that the top of the panel is read first is our test evidence, not a Ware claim. Before B2 the ratio 0.55 was the largest number at the top, and all five round 1 participants stopped at it before finding the bus count 1,940 (finding 1 in `eval/FINDINGS.md`). Now the count table comes first and the ratio is the same size as the table text | ch. 5 (size and weight make an item salient); ch. 10 (details on demand) | – |
| **Highlight of the selected province** (map, ranking, table) | T1, T3 | One saturated blue `--highlight` (`#0007cb`), used for nothing else. Map: blue fill and 3 px outline, other provinces at 45% opacity. Ranking: blue bar, bold name, 5 px rule on the left, other bars at 75% opacity | A single saturated hue among greys is found without serial search (pop-out), and reserving it for the selection means it never competes with data colours. Pop-out is strongest when the target differs on one feature from uniform distractors, which is why the rest is grey and faded. The outline, bold name and rule keep the selection visible without colour vision. Faded bars stay at 3:1 against the panel | ch. 5 (pre-attentive pop-out, one distinct feature); ch. 3 (contrast of faded marks) | – |
| **Island group filter** (map and ranking) | T4 | Provinces outside the chosen group fade to 10% opacity on the map and leave the ranking and table | Fading keeps the outline of Indonesia as context while the group stands out as the only dark area. Removing rows from the ranking means T4 needs no mental filtering | ch. 5 (reducing distractors); ch. 10 (filtering) | – |

## Why the dashboard stays in 2D

- Every task compares magnitudes: ranks, shares and counts. In 3D, perspective makes bars further back look shorter and lets front bars hide rear ones (occlusion). The ranking would lose exactly the length comparison it is built for.
- Depth cues help when the data itself is spatial in three dimensions. Our data is a set of values per province on a flat map, so a third dimension would carry no data.
- The map is already a flat projection of the provinces. Extruding provinces by vehicle count would let large provinces hide small ones, and the dense provinces of Jawa are both small and important.

Ware, ch. 7 (space perception: depth cues, occlusion, why 3D distorts size judgements). Page: –

## Weaknesses we admit

**The map is the weakest view for exact comparison.**

- **Area bias.** Large provinces with few vehicles (Papua, Kalimantan) cover more of the screen than small provinces with many (Jawa, DKI Jakarta, Bali). The map shows _where_; the ranking shows _how much_.
- **Contrast distorts grey values.** The same grey looks darker next to light provinces and lighter next to dark ones (simultaneous contrast, Ware ch. 3), so the map is read for location and the ranking for values.
- **Five classes hide differences.** Provinces in the same class look the same. In round 2, S06 rated T1 a 5 because the map colours of neighbouring provinces looked alike. Jawa Barat (28.1 m) and Banten (8.8 m) are both in the top class.
- **Small provinces are hard to hit.** S05 clicked Jawa Tengah by mistake in T3; S04 and P01 picked the wrong Kalimantan province in T1, because names appear only on hover.
- **The map always shows total vehicles.** It does not follow the sort. P01, S01 and S02 expected it to change when they sorted by a share. The title "Map of total vehicles" states this, but readers missed it.
- **Keyboard focus visits faded provinces.** With a filter on, Tab still stops on provinces outside the group, which show no name (finding 2 in `eval/FINDINGS.md`).

**Stacked bars in the trend** compare only the bottom segment and the total against a common baseline. The upper segments float, so their change over time is hard to judge; the exact counts are available by selecting a year.

## Limit of the claim

The encodings show how many vehicles of each type are registered in each province. They do not show congestion, road capacity, the quality of bus services, or where transport investment is needed most. A province at the top of "buses per 1,000 vehicles" (Jambi, 11.25) does not have better public transport because of that number, and BPS does not explain why Jambi's figure is so high. Answering investment questions would need population, traffic and road-condition data, which this dashboard does not use.

## Sources

- Ware, C. _Information Visualization: Perception for Design_, 4th edition. Morgan Kaufmann.
- Cleveland, W. S. and McGill, R. (1984). Graphical perception: theory, experimentation, and application to the development of graphical methods. _Journal of the American Statistical Association_, 79(387), 531–554.
- Colour measurements: [`COLOUR_CHECK.md`](COLOUR_CHECK.md) (contrast ratios; simulated colour blindness after Machado et al. 2009).
- Test evidence: [`eval/FINDINGS.md`](../eval/FINDINGS.md), [`eval/sessions.csv`](../eval/sessions.csv), [`eval/trials.csv`](../eval/trials.csv).
