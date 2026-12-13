# Findings · D5

**Status:** round 1 is done (5 participants); the design change and round 2 are still to come. This file is filled in from `sessions.csv` and `trials.csv` after each round. Every number here must come from a real session; a cell stays `–` until it does.

Tasks, answers and scoring rules: [PLAN.md](PLAN.md).

## Round 1 · Sun 13 Dec 2026 · n = 5

Sessions S01 to S05, all on build `bd16181`. The pilot (P01) is not counted.

| Task | Correct (x of n, 0.5 counts half) | Median time (s) | Every time (s) | Errors (total) | Median SEQ (1–7) |
|---|---|---|---|---|---|
| T1 Buses in Kalimantan Barat | 5 of 5 | 26 | 17, 26, 18, 37, 26 | 2 | 5 |
| T2 Highest truck share | 5 of 5 | 22 | 9, 24, 9, 22, 28 | 0 | 5 |
| T3 Car share, Jawa Barat or Jawa Timur | 4.5 of 5 | 18 | 12, 18, 18, 25, 22 | 2 | 5 |
| T4 Sumatera, buses per 1,000, keyboard only | 4 of 5 | 41 | 23, 47, 20, 90, 41 | 4 | 4 |
| T5 Largest motorcycle share | 5 of 5 | 11 | 10, 27, 9, 14, 11 | 0 | 6 |

Times are in the order S01 to S05. The 90 in T4 is S04, stopped at the limit without an answer.

### Findings

At least three, each tied to the task and sessions where it was seen.

1. **T1: the ratio is read before the bus count (S01, S02, S03, S04, S05).** In the detail panel the large "Buses per 1,000 vehicles" figure (0.55) stands above the table with the actual count (1,940), which is partly below the edge of a laptop screen. All five participants stopped at 0.55 or were confused by it, and S03 said it aloud. All five still found 1,940.
2. **T4: keyboard focus enters the map instead of the ranking (S01, S02, S04).** After Reset, Tab moves to provinces on the map whose names are not shown. S01 and S02 also landed on provinces that the Sumatera filter had faded. S04 selected Aceh by accident, then used the skip link, landed in the table at the bottom of the page and ran out of time. T4 has the longest median time, the most errors and the lowest ease score.
3. **English labels slow people down (S02, S03, S04, S05).** Four participants named the English wording as a difficulty. S02 and S05 stopped at the word "share" in T2 before choosing "Truck share".

## Design change · B2

| Finding | Change | Module and commit | Before / after |
|---|---|---|---|
| – | – | – | `docs/` |

## Round 2 · planned Mon 14 Dec 2026 · n = –

Same tasks, same order, same scoring as round 1.

| Task | Correct (x of n) | Median time (s) | Every time (s) | Errors (total) | Median SEQ (1–7) |
|---|---|---|---|---|---|
| T1 | – | – | – | – | – |
| T2 | – | – | – | – | – |
| T3 | – | – | – | – | – |
| T4 | – | – | – | – | – |
| T5 | – | – | – | – | – |

## Finding → change → round 2 result

| Round 1 finding | Change | Round 2 result |
|---|---|---|
| – | – | – |

Results are reported as they are, including tasks that did not improve.

## Limits

- Small samples (at least 5 and 3 people), so differences between rounds are signs, not proof.
- The task order is fixed, so later tasks may benefit from practice on earlier ones.
- Round 2 tests different people, so a change in results can come from the people as well as from the design change.
