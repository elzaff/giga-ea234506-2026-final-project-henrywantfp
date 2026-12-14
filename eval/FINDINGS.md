# Findings · D5

**Status:** both rounds are complete, with five participants in each round. Round 2 tested the revised build after B2. Results come from [sessions.csv](sessions.csv) and [trials.csv](trials.csv).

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

1. **T1: the ratio is read before the bus count (S01, S02, S03, S04, S05).** In the detail panel the large "Buses per 1,000 vehicles" figure (0.55) stands above the table with the actual count (1,940), which is partly below the edge of a laptop screen. All five participants stopped at 0.55 or were confused by it, and S03 said it aloud. All five still found 1,940.
2. **T4: keyboard focus enters the map instead of the ranking (S01, S02, S04).** After Reset, Tab moves to provinces on the map whose names are not shown. S01 and S02 also landed on provinces that the Sumatera filter had faded. S04 selected Aceh by accident, then used the skip link, landed in the table at the bottom of the page and ran out of time. T4 has the longest median time, the most errors and the lowest ease score.
3. **English labels slow people down (S02, S03, S04, S05).** Four participants named the English wording as a difficulty. S02 and S05 stopped at the word "share" in T2 before choosing "Truck share".

## Design change · B2

| Finding | Change | Module and commit | Before / after |
|---|---|---|---|
| In T1, all five participants noticed the prominent ratio (0.55) before finding the actual bus count (1,940). | Moved the vehicle counts above the summary figures, bolded the counts, and reduced the ratio to a line below the table. | `js/detail.js`, `css/access.css` · `7fee919` | [Before](../docs/b2-before.png) · [After](../docs/b2-after.png) |

## Round 2 · Mon 14 Dec 2026 · n = 5

Sessions S06 to S10, all on build `96b8561`. None took part in round 1. The tasks, order, and scoring rules stayed the same.

| Task | Correct (x of n, 0.5 counts half) | Median time (s) | Every time (s) | Errors (total) | Median SEQ (1–7) |
|---|---|---|---|---|---|
| T1 Buses in Kalimantan Barat | 5 of 5 | 14 | 14, 12, 9, 15, 22 | 0 | 5 |
| T2 Highest truck share | 5 of 5 | 10 | 9, 10, 10, 12, 18 | 0 | 6 |
| T3 Car share, Jawa Barat or Jawa Timur | 4 of 5 | 14 | 11, 14, 18, 9, 14 | 1 | 7 |
| T4 Sumatera, buses per 1,000, keyboard only | 2.5 of 5 | 35 | 35, 33, 42, 45, 35 | 1 | 3 |
| T5 Largest motorcycle share | 5 of 5 | 10 | 10, 10, 9, 10, 12 | 0 | 7 |

Times are in order from S06 to S10 and include partial and unsuccessful attempts.

## Finding → change → round 2 result

| Round 1 finding | Change | Round 2 result |
|---|---|---|
| T1: participants saw the ratio before the bus count. | B2 put counts first and reduced the ratio's emphasis. | Median time fell from 26 to 14 seconds and errors fell from 2 to 0. Both rounds scored 5 of 5 and had a median SEQ of 5. S07 read 1,940 without pausing at the ratio; S10 still had to scroll to find the count. |
| T4: readers struggled with the keyboard path. | B2 did not change keyboard navigation. | Median time fell from 41 to 35 seconds, but the score fell from 4 of 5 to 2.5 of 5 and median SEQ fell from 4 to 3. S06 answered correctly after using the trackpad and received 0.5. S08 and S09 both gave ease a 1. |

T3 also scored lower (4.5 of 5 to 4 of 5) despite a shorter median time and higher median ease rating. S08 reported not understanding the question.

## Limits

- Five participants per round give a signal, not proof that B2 caused the difference.
- The task order was fixed, so later tasks may have benefited from practice on earlier ones.
- Round 2 tested different participants. Differences in familiarity with the device or keyboard may affect the comparison.
