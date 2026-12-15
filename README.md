# Vehicles of Indonesia: Ask the Dashboard · Final Project

**Information Visualization · EA234506 · Semester 2026/1**
**Team:** Group 4 · HenrywantFP · **Track:** D (Dashboard)
**Due (Final Project, 15%):** Tue 15 Dec 2026, 23:59 WIB. The last commit before the freeze counts.
**Demo and defence:** Wed 16 Dec 2026, from 09:40 WIB. Our proposed slot is 10:16.

**[Open the dashboard](https://elzaff.github.io/giga-ea234506-2026-final-project-henrywantfp/).** The map, ranking, province detail, island groups and data table show 2025 figures. The national chart shows 2015 to 2025.

Both rounds of user testing are complete, with five participants each. Round 2 tested `96b8561` after the [counts-first change](https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp/pull/26). Later changes are release work, not part of the user study. See the [findings](eval/FINDINGS.md) and [release checklist](https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp/issues/14).

## Team

| Name | NRP | GitHub username | Main role in the project |
| --- | --- | --- | --- |
| Fazle Mawla Wahyuhanda | 5054241020 | elzaff | Project manager: web scaffold, sort and filter controls, PR review, AI disclosure, submission package |
| Rafli Djanuar Anangsyah | 5054241025 | Sjankaczar | Interaction Lead: province map, national trend, interaction map |
| Mochammad Henry Alifian | 5054241024 | henray404 | Encoding Lead: colour system, island group charts, encoding justification with Ware references |
| Syahri Banun | 5054241003 | ilena031 | Build Lead: detail panel, data table and text summary, deployment, run instructions, `STACK.md` |
| Jeremy Mattathias Mboe | 5054241012 | proprophet2503 | Evaluation Lead: province ranking, test protocol, consent script, findings |

Each member brought one participant to each round. See [CONTRIBUTIONS.md](CONTRIBUTIONS.md) for each member's work and its record. Everyone prepares to explain the whole build at the defence.

## 0 · The project in one paragraph

> Reader, limit, build and evidence, in this order.

**Reader & problem.** Transport planners at the Ministry of Transportation (Kemenhub) look at vehicle data on a meeting-room screen. Our Assignment 2 dashboard gives them a good overview, but it is a fixed picture. They cannot read the exact values of the 28 provinces outside the Top 10, because those provinces appear only as a colour class on the map.

**Why interaction.** Printing every value of 38 provinces and 4 vehicle types on one screen would bury the overview. Different planners also ask about different provinces, and we cannot predict which. Interaction keeps the overview and gives the detail only when someone asks for it.

**What we built.** Readers can select a province, sort and filter the 38 provinces, and read exact values without installing anything. The table and text summary support a keyboard and screen reader path.

**What we checked.** Two groups of five adults attempted the same tasks before and after a change to the detail panel. We recorded success, time, errors and ease for each task.

**What the data cannot say.** Vehicle counts do not prove congestion, road capacity, the quality of bus services, or where investment is needed most. That would need population, traffic and road condition data.

## 1 · The limit we answer

> Track D starts from a limit we stated ourselves in Assignment 2.

| What the fixed dashboard cannot do | How the interactive dashboard addresses it |
| --- | --- |
| Show exact values on demand | Detail panel and data table |
| Filter provinces | Island group filter |
| Re-rank provinces by vehicle type | Sort all 38 provinces by each type's share, or by buses per 1,000 vehicles |
| Highlight the same province on the map and in the bars | Shared selection across the map, ranking, detail and table |

**The part we leave out:** filtering provinces by year. New provinces in Papua have their own figures only in 2025, so a year filter would compare areas with different borders. We show the national trend for 2015 to 2025 instead.

## 2 · Data and sources

> Every source is cited. The data contains no information about individual people.

**Main dataset:** Badan Pusat Statistik (BPS), [_Jumlah Kendaraan Bermotor Menurut Provinsi dan Jenis Kendaraan (unit)_](https://www.bps.go.id/id/statistics-table/3/VjJ3NGRGa3dkRk5MTlU1bVNFOTVVbmQyVURSTVFUMDkjMw==/jumlah-kendaraan-bermotor-menurut-provinsi-dan-jenis-kendaraan--unit---2023.html?year=2025), accessed 15 Dec 2026. The series covers 2015 to 2025 and four types: passenger cars, buses, trucks and motorcycles. The 2025 table covers 38 provinces.

**What the repository checks:** for 2025, the province counts add up to the national counts for each vehicle type. The 2025 total also matches the final year in the national series. Earlier years ship as national totals by type, without province rows.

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

> The questions below are summaries. See the [test protocol](eval/PLAN.md) for the exact wording, correct answers and scoring rules.

| Task | Question | View that answers it |
| --- | --- | --- |
| T1 | How many buses are there in Kalimantan Barat? | Detail panel, table |
| T2 | Which province has the highest share of trucks? | Ranking |
| T3 | Which has the larger share of cars, Jawa Barat or Jawa Timur? | Map or ranking with the detail panel |
| T4 | In Sumatera, which province has the most buses per 1,000 vehicles? | Island group filter and ranking |
| T5 | Which province has the highest motorcycle share? | Ranking |

## 4 · Interaction

| Technique | What the reader does | What changes | Tasks |
| --- | --- | --- | --- |
| Linked selection | Chooses a province by name or selects it on the map, in the ranking or in the data table | The same province is highlighted across the map, ranking, detail panel and table | T3 |
| Details on demand | Reads the panel after selecting | Exact values, shares, buses per 1,000 and rank | T1, T3 |
| Sort | Chooses total, buses per 1,000, or the share of one type | The ranking and table reorder the current group; the map keeps its total-vehicle scale | T2, T4, T5 |
| Filter | Chooses an island group | The map fades provinces outside the group; ranking and table show only that group | T4 |

**Keyboard and screen reader path:** choose a province by name without navigating the map, or skip to the ranking or data table. The table follows the sort and filter, and a text summary announces the selection and bus count. When a group is selected, Tab skips provinces outside it. See the [interaction map](docs/INTERACTION_MAP.md) for the T4 keyboard sequence.

## 5 · Encoding

[`docs/ENCODING.md`](docs/ENCODING.md) links each encoding to the relevant EA234506 lecture. It lists the colour measurements and study findings separately.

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

| Round | Participants | Date | Build |
| --- | --- | --- | --- |
| 1 | 5 adults (S01 to S05) | Sun 13 Dec 2026 | `bd16181` |
| 2 | 5 new adults (S06 to S10) | Mon 14 Dec 2026 | `96b8561` |

The pilot (P01) is separate. We used the same tasks and scoring in both rounds, recorded no identifying details, and kept the [consent script](eval/CONSENT.md), [sessions](eval/sessions.csv) and [trials](eval/trials.csv).

Round 1 readers stopped at the bus ratio before they found the count in T1. We moved counts above the ratio ([before](docs/b2-before.png), [after](docs/b2-after.png)). Median T1 time went from 26 to 14 seconds; both groups scored 5/5. T4 fell from 4/5 to 2.5/5. See the [findings](eval/FINDINGS.md) for the other results and the limits of comparing two small groups. The release smoke tests in [`STACK.md`](STACK.md#checked) are not participant sessions.

## 7 · How to run

> Nothing to install. We opened `000c4e7` from a fresh clone in Chromium with HTTP(S) blocked. See the [check results](STACK.md#checked) for the offline, keyboard and phone checks.

1. Clone or download this repository (**Code → Download ZIP** works too, then unzip it).

   ```bash
   git clone https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp.git
   ```

2. Open `index.html` in a current browser (Chrome, Edge, Firefox or Safari). Double-clicking it is enough.

The build uses plain HTML, SVG and JavaScript. It needs no installation, no build step and no internet connection.

Optional: serve it locally with `python3 -m http.server 8000` and open <http://localhost:8000>, or check the data, shared state and ranking with `node tests/state.test.js` and `node tests/ranking.test.js` (Node.js 18 or newer).

**Live build:** <https://elzaff.github.io/giga-ea234506-2026-final-project-henrywantfp/> (GitHub Pages deploys from `main`).

**Data sources:** BPS, _Jumlah Kendaraan Bermotor Menurut Provinsi dan Jenis Kendaraan (unit)_, 2015 to 2025 (§2). Province boundaries: [mashadinoor/Indonesia-Geojson-2026](https://github.com/mashadinoor/Indonesia-Geojson-2026) (§11).

**Structure:**

```text
index.html        the page
js/               shared state and one file per view
css/              colour tokens and one file per view
data/             BPS data, province boundaries, island groups
docs/             encoding table, interaction map, colour check, before/after screenshots
eval/             test plan, consent script, sessions.csv, trials.csv, findings
submission/       design rationale, evaluation report and backup demo
CONTRIBUTIONS.md  what each member did
AI_USE.md         where we used AI
STACK.md          what we build with, and why
```

## 8 · Release and submission

The dashboard and both evaluation rounds are complete. [#14](https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp/issues/14) tracks sign-off and the myITS submission.

- [Design rationale (PDF, 6 pages)](submission/G04_HenrywantFP_TrackD_Design_Rationale.pdf)
- [Evaluation report (PDF, 4 pages plus appendix)](submission/G04_HenrywantFP_TrackD_Evaluation_Report.pdf)
- [Backup demo (MP4, 3 minutes)](submission/G04_HenrywantFP_TrackD_Backup_Demo.mp4)

## 9 · What remains unverified

- The table and text path passed seven steps in the 13 Dec VoiceOver/Safari check ([#4](https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp/issues/4)). That was an earlier build. We did not test NVDA on Windows.
- BPS reports the high bus count for Jambi. The dataset does not explain why.

## 10 · AI disclosure

See [AI_USE.md](AI_USE.md) for how we used Claude Code, ChatGPT and Codex, and which decisions and checks we kept with the team.

## 11 · Asset provenance log

> Everything we did not make from scratch for this project.

| Asset | Source | By whom | Licence or terms | What we changed |
| --- | --- | --- | --- | --- |
| Vehicle data, 2015 to 2025 | BPS table, linked in §2 | Badan Pusat Statistik | [BPS Terms of Use](https://www.bps.go.id/id/term-of-use), §13: reuse with attribution and no implied endorsement | 2025 figures and national history packaged as JavaScript; the national total is kept separate from province rows |
| Province boundaries | [mashadinoor/Indonesia-Geojson-2026](https://github.com/mashadinoor/Indonesia-Geojson-2026), a fork of [ardian28/GeoJson-Indonesia-38-Provinsi](https://github.com/ardian28/GeoJson-Indonesia-38-Provinsi) | Ardian Saputra Hasibuan | [MIT License and copyright notice](data/LICENSE-boundaries.txt) | Simplified to about 12 km, projected to a flat plane, and adjusted so neighbouring borders meet |
| Plus Jakarta Sans | [Plus Jakarta Sans](https://github.com/tokotype/PlusJakartaSans) | The Plus Jakarta Sans Project Authors | SIL Open Font License 1.1, included in [`css/atlas-font.css`](css/atlas-font.css) | Embedded the Latin variable WOFF2 from Google Fonts for offline use |
| Dashboard layout | Our own Assignment 2 dashboard, [Figma](https://www.figma.com/design/TonSUGqCtwVQcSMurLVtNF/VISIN) | HenrywantFP | Our own work | Starting point for the interactive version |
| Jakarta traffic photo (`css/jakarta-traffic*.webp`) | [Busy Urban Street with Traffic in Jakarta](https://www.pexels.com/photo/busy-urban-street-with-traffic-in-jakarta-29366002/) | Defrino Maasy | [Pexels License](https://www.pexels.com/license/); attribution is not required | Cropped for the header, saved locally as 1× and 2× WebP, and faded into the background |

## Sign-off

> Each member ticks their own line in their own commit, so the history shows who agreed.

- [x] Fazle Mawla Wahyuhanda · I have read this plan and agree to it · 2026-12-15
- [x] Rafli Djanuar Anangsyah · I have read this plan and agree to it · 2026-12-15
- [x] Mochammad Henry Alifian · I have read this plan and agree to it · 2026-12-15
- [x] Syahri Banun · I have read this plan and agree to it · 2026-12-15
- [x] Jeremy Mattathias Mboe · I have read this plan and agree to it · 2026-12-15
