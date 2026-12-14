# Vehicles of Indonesia: Ask the Dashboard · Final Project

**Information Visualization · EA234506 · Semester 2026/1**
**Team:** Group 4 · HenrywantFP · **Track:** D (Dashboard)
**Due (Final Project, 15%):** Tue 15 Dec 2026, 23:59 WIB. The last commit before the freeze counts.
**Demo and defence:** Wed 16 Dec 2026, from 09:40 WIB. Our proposed slot is 10:16.

> **Status, 14 Dec 2026:** all views are built and live at <https://elzaff.github.io/giga-ea234506-2026-final-project-henrywantfp/>. Round 1 (5 participants) is done, the design change from it is merged ([#26](https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp/pull/26)), and round 2 is in progress. Work is tracked in [issues](https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp/issues).

## Team

| Name | NRP | GitHub username | Main role in the project |
| --- | --- | --- | --- |
| Fazle Mawla Wahyuhanda | 5054241020 | elzaff | Project manager: web scaffold, sort and filter controls, PR review, AI disclosure, submission package |
| Rafli Djanuar Anangsyah | 5054241025 | Sjankaczar | Interaction Lead: province map, national trend, interaction map |
| Mochammad Henry Alifian | 5054241024 | henray404 | Encoding Lead: colour system, island group charts, encoding justification with Ware references |
| Syahri Banun | 5054241003 | ilena031 | Build Lead: detail panel, data table and text summary, deployment, run instructions, `STACK.md` |
| Jeremy Mattathias Mboe | 5054241012 | proprophet2503 | Evaluation Lead: province ranking, test protocol, consent script, findings |

Everyone also brings one participant to each test round, checks the design change, and prepares for the defence.

## 0 · The project in one paragraph

> Reader, limit, build and evidence, in this order.

**Reader & problem.** Transport planners at the Ministry of Transportation (Kemenhub) look at vehicle data on a meeting-room screen. Our Assignment 2 dashboard gives them a good overview, but it is a fixed picture. They cannot read the exact values of the 28 provinces outside the Top 10, because those provinces appear only as a colour class on the map.

**Why interaction.** Printing every value of 38 provinces and 4 vehicle types on one screen would bury the overview. Different planners also ask about different provinces, and we cannot predict which. Interaction keeps the overview and gives the detail only when someone asks for it.

**What we build.** An interactive version of that dashboard that runs in a browser with nothing to install. Readers can select a province, sort and filter all 38 provinces, and read exact values. Everything also works with the keyboard, and the same data is available as a table and as text.

**How we will know it works.** We test it with at least 5 people, make one design change from what we find, and test it again with at least 3 new people. We count correct answers, time and errors for each task. We do not use "they liked it" as our main evidence.

**What the data cannot say.** Vehicle counts do not prove congestion, road capacity, the quality of bus services, or where investment is needed most. That would need population, traffic and road condition data.

## 1 · The limit we answer

> Track D starts from a limit we stated ourselves in Assignment 2.

| What the fixed dashboard cannot do | What we plan to add |
| --- | --- |
| Show exact values on demand | Detail panel and data table |
| Isolate one vehicle type | Sort by the share of one vehicle type |
| Filter provinces | Island group filter |
| Re-sort provinces by bus or truck share | Sort control for all 38 provinces |
| Highlight the same province on the map and in the bars | One shared selection across every view |

**The part we leave out:** filtering provinces by year. New provinces in Papua have their own figures only in 2025, so a year filter would compare areas with different borders. We show the national trend for 2015 to 2025 instead.

## 2 · Data and sources

> Every source is cited. The data contains no information about individual people.

**Main dataset:** Badan Pusat Statistik (BPS), _Jumlah Kendaraan Bermotor Menurut Provinsi dan Jenis Kendaraan (unit)_, 2015 to 2025, [BPS table](https://www.bps.go.id/id/statistics-table/3/VjJ3NGRGa3dkRk5MTlU1bVNFOTVVbmQyVURSTVFUMDkjMw==/jumlah-kendaraan-bermotor-menurut-provinsi-dan-jenis-kendaraan--unit---2023.html?year=2025). It covers 38 provinces in 2025 and four types: passenger cars, buses, trucks and motorcycles.

**What we checked:** in every year from 2015 to 2025, the four types add up to each province's total, and the provinces add up to the national row.

| National figure | Value |
| --- | --- |
| Total vehicles, 2025 | 172,938,093 |
| Growth since 2015 (105,303,318) | +64.2% |
| Motorcycles, share of the 2025 fleet | 84.0% |
| Motorcycles, share of the growth since 2015 | 83.7% |
| Buses per 1,000 vehicles, 2025 | 1.8 |

**Three things a reader must know:**

1. **The 2025 figures are provisional.** BPS marks them with (*).
2. **Jambi's bus count is unusual.** It has 11.25 buses per 1,000 vehicles, while the next province has 3.83. Without Jambi, Sumatera falls from 2.09 to 1.25, below the national figure. BPS published this number and we do not know the reason.
3. **Papua was divided into more provinces.** Four new provinces have their own figures only in 2025, so any comparison over time has to merge them back.

## 3 · Reader tasks

> Every task is a question that the display can answer directly. Correct answers and scoring rules will be in `eval/PLAN.md`, committed before the first participant.

| Task | Question | View that answers it |
| --- | --- | --- |
| T1 | How many buses are there in Kalimantan Barat? | Detail panel, table |
| T2 | Which province has the highest share of trucks? | Ranking |
| T3 | Which has the larger share of cars, Jawa Barat or Jawa Timur? | Map or ranking with the detail panel |
| T4 | In Sumatera, which province has the most buses per 1,000 vehicles? | Island group filter and ranking |
| T5 | Which province depends most on motorcycles? | Ranking |

These are proposed tasks. The final wording is fixed in [D5](https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp/issues/10).

## 4 · Interaction

> Three to five techniques, each serving at least one task. A technique without a task is removed.

| Technique | What the reader does | What changes | Tasks |
| --- | --- | --- | --- |
| Linked selection | Selects a province on the map, ranking or data table | The same province is highlighted across the map, ranking, detail panel and table | T3 |
| Details on demand | Reads the panel after selecting | Exact values, shares, buses per 1,000 and rank | T1, T3 |
| Sort | Chooses total, buses per 1,000, or the share of one type | All 38 provinces change order | T2, T4, T5 |
| Filter | Chooses an island group | The map fades provinces outside the group; ranking and table show only that group | T4 |

**Second path, without sight or touch:** every control works with the keyboard. A data table follows the current sort and filter, and a text summary announces each change to screen readers. The full interaction map will be in `docs/INTERACTION_MAP.md`.

## 5 · Encoding

[`docs/ENCODING.md`](docs/ENCODING.md) links each choice to a perceptual reason and separates references from dashboard measurements and study findings. It cites Ware's _Information Visualization: Perception for Design_ (2nd ed.) and _Visual Thinking for Design_.

| View | Encoding | Why |
| --- | --- | --- |
| Ranking | Position and bar length, starting at zero, sorted | Readers compare bar ends on a common scale and find the largest value at the top |
| Map | Purple ramp from light to dark, 5 fixed classes: 0–500,000; 500,001–1,000,000; 1,000,001–3,000,000; 3,000,001–5,000,000; and over 5,000,000 | Lightness shows the order of the classes. The map shows where; the data table gives exact counts |
| National trend | Stacked annual bars by vehicle type with a connected national-total line; select a year for its vehicle counts | The stacked bars compare the national fleet composition over time, while the line shows the total trend. This is a national trend, not province-level growth. |
| Vehicle types | Different hues with a legend and direct labels where they fit on the 2025 stack | Types are categories, so one light-to-dark ramp would suggest an order that does not exist |
| Buses per 1,000 | Its own chart | Buses are about 0.2% of the fleet and disappear inside a stacked bar |
| Selected province | Solid outline on the map; side rule and bold name in the ranking and table | Other active shapes and bars go grey, not transparent. Selection keeps every map class, bar length and numeric label readable |

Two problems from Assignment 2 that we fix here: trucks and buses had a contrast of only 2.53:1 and 1.52:1 against white, below the 3:1 minimum for graphics. Three of the four vehicle colours were also used for map classes. See the [colour check](docs/COLOUR_CHECK.md) for the revised palette.

## 6 · Evaluation

| Round | Participants | When | Output |
| --- | --- | --- | --- |
| 1 | At least 5 adults | Sun 13 Dec 2026 | Findings per task, as x of n |
| Design change | – | Mon 14 Dec 2026 | One specific change, with before and after screenshots |
| 2 | At least 3 new adults | Mon 14 Dec 2026 | The same tasks and the same scoring rules |

- **Who:** adults aged 18 or older who are not in this class.
- **How:** we read the consent script and the tasks word for word and give no hints. A session takes about 7 minutes.
- **What we record:** success (1, 0.5 or 0), time, errors, and one ease question after each task.
- **What we never record:** names, NRP, phone numbers, faces or voices. Participants are `S01`, `S02` and so on.
- **What we report:** real sessions only, including results that did not improve.

## 7 · How to run

> Nothing to install. Checked on a fresh clone with the network blocked on 13 Dec 2026; details, limits and rejected alternatives are in [`STACK.md`](STACK.md).

1. Clone or download this repository (**Code → Download ZIP** works too, then unzip it).

   ```bash
   git clone https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp.git
   ```

2. Open `index.html` in a current browser (Chrome, Edge, Firefox or Safari). Double-clicking it is enough.

The build uses plain HTML, SVG and JavaScript. It needs no installation, no build step and no internet connection.

Optional: serve it locally with `python3 -m http.server 8000` and open <http://localhost:8000>, or check the data, shared state and ranking with `node tests/state.test.js` and `node tests/ranking.test.js` (Node.js 18 or newer).

**Live build:** <https://elzaff.github.io/giga-ea234506-2026-final-project-henrywantfp/> (GitHub Pages, rebuilt from `main` on every merge).

**Data sources:** BPS, _Jumlah Kendaraan Bermotor Menurut Provinsi dan Jenis Kendaraan (unit)_, 2015 to 2025 (§2). Province boundaries: [mashadinoor/Indonesia-Geojson-2026](https://github.com/mashadinoor/Indonesia-Geojson-2026) (§11).

**Structure:**

```text
index.html        the page
js/               shared state and one file per view
css/              colour tokens and one file per view
data/             BPS data, province boundaries, island groups
docs/             encoding table, interaction map, colour check, before/after screenshots
eval/             test plan, consent script, sessions.csv, trials.csv, findings
CONTRIBUTIONS.md  what each member did
AI_USE.md         where we used AI
STACK.md          what we build with, and why
```

## 8 · Plan

| When | What is finished |
| --- | --- |
| Sat 12 Dec, 21:00 | Web scaffold and shared state |
| Sun 13 Dec, 12:00 | Test protocol, first deployment |
| Sun 13 Dec, 15:00 | All five modules |
| Sun 13 Dec, 21:00 | Test round 1 |
| Mon 14 Dec, 14:00 | Design change |
| Mon 14 Dec, 21:00 | Test round 2, encoding table, interaction map |
| Tue 15 Dec, 20:00 | Submission, video and final tag (official deadline 23:59) |

**How we work:** one branch and one pull request per module or document, and each member edits only the files they own. The file list and the shared rules are in [M1](https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp/issues/1).

## 9 · What we still do not know

| Unknown | How we will find out | By when |
| --- | --- | --- |
| Can readers outside the class answer the five tasks without help? | Test round 1 | Sun 13 Dec 2026 |
| Does our design change help? | Compare the same tasks in round 2 | Mon 14 Dec 2026 |
| Is the table and text path usable with a real screen reader? | **Answered, 13 Dec 2026:** all 7 steps passed with VoiceOver (macOS 26.6.2, Safari 26.6.2), see [#4](https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp/issues/4). NVDA on Windows was not tested. | Done |
| Why is Jambi's bus count so high? | We cannot tell from this dataset, so we show the number with a note | Open |
| Under what terms may we reuse the province boundaries? | **Answered, 14 Dec 2026:** both source repositories are under the MIT License (§11) | Done |
| Under what terms may we reuse the BPS tables? | Read the terms of use on the BPS website | Before the freeze |

## 10 · AI disclosure

- **What we used an AI assistant for:** on 12 Dec 2026 we used Claude Code (Anthropic, claude-opus-5-5) to summarise the brief and course material, check the BPS totals, draft the issues, and draft this README.
- **One thing we disagreed with it about, and what we did instead:** its first task split gave some members more work than others. We rejected it and asked for an equal split: one module and one document each, with testing shared by all five.

Later use will be recorded in `AI_USE.md` with the tool, model, date and purpose.

## 11 · Asset provenance log

> Everything we did not make from scratch for this project.

| Asset | Source | By whom | Licence or terms | What we changed |
| --- | --- | --- | --- | --- |
| Vehicle data, 2015 to 2025 | BPS, linked in §2 | BPS | TODO: check the BPS terms of use | 2025 table converted from CSV to JSON and JavaScript for Assignment 2; national total kept separate from the provinces |
| Province boundaries | [mashadinoor/Indonesia-Geojson-2026](https://github.com/mashadinoor/Indonesia-Geojson-2026), a fork of [ardian28/GeoJson-Indonesia-38-Provinsi](https://github.com/ardian28/GeoJson-Indonesia-38-Provinsi) | Ardian Saputra Hasibuan (copyright holder in both repositories' `LICENSE`) | MIT License, Copyright (c) 2024 Ardian Saputra Hasibuan; reuse allowed with this notice kept | Simplified to about 12 km and projected to a flat plane for Assignment 2 |
| Dashboard layout | Our own Assignment 2 dashboard, [Figma](https://www.figma.com/design/TonSUGqCtwVQcSMurLVtNF/VISIN) | HenrywantFP | Our own work | Starting point for the interactive version |

## Sign-off

> Each member ticks their own line in their own commit, so the history shows who agreed.

- [ ] Fazle Mawla Wahyuhanda · I have read this plan and agree to it · ___
- [ ] Rafli Djanuar Anangsyah · I have read this plan and agree to it · ___
- [ ] Mochammad Henry Alifian · I have read this plan and agree to it · ___
- [x] Syahri Banun · I have read this plan and agree to it · 2026-12-14
- [ ] Jeremy Mattathias Mboe · I have read this plan and agree to it · ___
