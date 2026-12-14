# Test plan · D5

**Owner:** proprophet2503 · **Issue:** [#10](https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp/issues/10)

This plan is fixed before the first participant. Round 1 and round 2 use the same tasks, the same order, the same answers and the same scoring rules. Any change after the first session is written in the log at the bottom, with the date and the reason.

## Who and where

- Adults aged 18 or older who are not in this class. Each member brings one participant per round. Round 2 uses only people who did not take part in round 1.
- One facilitator per session, who reads [CONSENT.md](CONSENT.md) and the task wording word for word and gives no hints. If a second member is there, they keep the time and count the errors. Use a stopwatch; never estimate a time afterwards.
- The consent script, the tasks and the ease question are read in Indonesian. The English lines are translations for the report; read them only if the participant prefers English, and write that in `notes`.
- A laptop with a physical keyboard and a mouse or trackpad, so that T4 can be done with the keyboard only. The browser window is at least 1280 px wide.
- A session can be in person or remote. In a remote session the participant opens a single-file HTML copy of the same build on their own laptop and shares only that window in a call. The file is sent after consent. The call is not recorded.
- The build is the commit written in `build_commit`. Open `index.html` fresh (reload) before the session.

## Session, about 7 minutes

| Step | Time |
|---|---|
| Read the consent script, wait for a yes | 1 min |
| Let the participant look at the page without a task | 30 s |
| T1 to T5, in this order, each followed by the ease question | 5 min |
| **"Ada yang membingungkan?"** (*Was anything confusing?* Write the answer in `notes` of `sessions.csv`) | 30 s |

Before every task the facilitator presses **Reset sort, filter and selection**, so every task starts from the same view. The participant says the answer out loud. Time runs from the end of the task wording until the participant says their final answer. The facilitator stops a task at **90 seconds**.

## Tasks

The wording below is read exactly as written. It names what to find, never where to find it or which control to use, and never the answer.

| ID | Wording read aloud | Translation | Correct answer | Input |
|---|---|---|---|---|
| T1 | **"Berapa jumlah bus yang terdaftar di Kalimantan Barat?"** | *How many buses are registered in Kalimantan Barat?* | 1,940 | Any |
| T2 | **"Provinsi mana yang persentase truknya paling tinggi dari seluruh kendaraannya?"** | *Which province has the highest share of trucks among its vehicles?* | Papua Pegunungan (13.50%) | Any |
| T3 | **"Provinsi mana yang persentase mobil penumpangnya lebih besar: Jawa Barat atau Jawa Timur?"** | *Which province has the larger share of passenger cars: Jawa Barat or Jawa Timur?* | Jawa Timur (20.93%, against 10.62% for Jawa Barat) | Any |
| T4 | **"Dengan keyboard saja, tanpa mouse atau trackpad: dari provinsi-provinsi di Sumatera, mana yang busnya paling banyak per 1.000 kendaraan?"** | *Using only the keyboard: among the provinces of Sumatera, which one has the most buses per 1,000 vehicles?* | Jambi (11.25) | Keyboard only |
| T5 | **"Provinsi mana yang persentase sepeda motornya paling besar dari seluruh kendaraannya?"** | *Which province has the largest share of motorcycles among its vehicles?* | Nusa Tenggara Barat (90.49%) | Any |

The answers were checked against `data/data.js` with the shared state in `js/state.js` on 12 Dec 2026. `tests/state.test.js` checks T2, T4 and T5.

## Scoring

| Score | When |
|---|---|
| **1** | The first final answer is correct, within 90 seconds. |
| **0.5** | The answer is correct only after the participant changed a final answer they had already said, **or** T1 is the right province with a number read from the wrong vehicle type, **or** T4 is correct but the participant used the mouse or touch for any step. |
| **0** | Wrong answer, no answer, "I don't know", the 90 seconds ran out, or the facilitator had to help. |

A number for T1 is correct with or without the thousands separator. A province name is correct when it is unambiguous ("NTB" counts for Nusa Tenggara Barat, "Papua" does not count for Papua Pegunungan).

## What counts as an error

An **error** is one action that moves away from the answer and has to be undone or ignored to finish the task. Count each one in `errors`:

- choosing a sort or an island group that does not help with the task;
- selecting a province that is not the one asked about;
- saying a final answer that is wrong (before correcting it).

Scrolling, looking around and hovering are not errors. Reading a value aloud while thinking is not a final answer; the facilitator asks **"Itu jawaban Anda?"** only when it is unclear.

## After each task: ease (SEQ)

Read: **"Secara keseluruhan, seberapa sulit atau mudah tugas tadi? Angka 1 artinya sangat sulit, angka 7 artinya sangat mudah."** (*Overall, how difficult or easy was this task? 1 is very difficult, 7 is very easy.*) Write the number in `seq`. Ask it after every task, not once at the end.

## What is recorded

The column names follow the two data files of Assignment 3, so the group already knows them. `round`, `input_mode` and `build_commit` are new. The Assignment 3 columns about two conditions, model visitors and the kiosk building are left out, because this test has one version and no building.

`sessions.csv`, one row per session:

| Column | Meaning |
|---|---|
| `session_id` | `S01`, `S02`, … in the order sessions happen, never reused. Pilots are `P01`, `P02` |
| `phase` | `main` or `pilot`. Only `main` counts as a participant |
| `round` | `1` or `2`; `na` for a pilot |
| `date` | `YYYY-MM-DD` |
| `start_time` | `HH:MM`, 24-hour, WIB |
| `setting` | device and operating system, e.g. `laptop-windows`; add `-remote` for a session by call, e.g. `laptop-windows-remote` |
| `input_mode` | `mouse`, `trackpad` or `touch`, for T1–T3 and T5 |
| `build_commit` | short commit hash of the build that was tested |
| `age_18_plus` | `yes`. Anyone under 18 does not take part |
| `not_in_ea234506` | `yes`. Students of this class are not participants. `no` is allowed for a pilot only |
| `consent_verbal` | `yes`. A session without a yes is not run and not recorded |
| `team_present` | GitHub usernames of the members at the session, separated by spaces |
| `notes` | the answer to the last question, and anything unusual. No personal details |

`trials.csv`, one row per task per session:

| Column | Meaning |
|---|---|
| `session_id` | as above |
| `task_id` | `T1` … `T5` |
| `attempt_order` | `1` for the first task of the session, `2` for the second, and so on |
| `success` | `1`, `0.5` or `0`, by the scoring table above |
| `time_s` | whole seconds, `90` when stopped |
| `errors` | count, as defined above. Write `0` only when no errors were observed. Leave blank if the count is unavailable |
| `seq` | 1 to 7 |
| `observation` | what happened on the screen, in the facilitator's words, with no personal details |

A main session is complete when it has five rows in `trials.csv` and no empty `success`, `time_s`, `errors` or `seq`. Report only complete main sessions in the round results. If a text contains a comma, put the whole text between double quotes.

**Never recorded:** name, NRP, phone number, e-mail, face, voice, screen recording with the participant's face or voice. Notes never describe a person, only what happened on the screen.

Add rows only after a real session. Pull before adding, push right after.

## Before round 1

- [ ] Check the myITS brief for a required format for the evaluation data, and adjust the columns here if it has one (log the change).
- [x] Pilot one full session with a team member, record it as `P01` with `phase` = `pilot`, and write the result in the log. It never counts as a participant.
- [ ] Lock the tasks. No task is added or reworded after the first main session.

## Log of ambiguous cases and changes

| Date | Session | What happened | Decision |
|---|---|---|---|
| 2026-12-12 | – | T5: Kalimantan Barat (90.28%) is very close to Nusa Tenggara Barat (90.49%). | Kalimantan Barat scores 0. The ranking shows two decimals, so the difference is readable. Watch for this in round 1. |
| 2026-12-12 | – | T3 can be answered from the ranking (sorted by passenger car share) or from the detail panel. | Both paths are fine; only the answer is scored. |
| 2026-12-13 | – | T5: the island group chart shows Maluku first (89.0% motorcycles), so a participant may answer with an island group. | Maluku scores 0. The question asks for a province, and the answer is Nusa Tenggara Barat. |
| 2026-12-13 | – | Before any session: the wording read aloud is now Indonesian, and the CSV columns follow Assignment 3. | Tasks, answers, order and scoring rules did not change. |
| 2026-12-13 | – | Before any session: participants may open the page on their own laptop and share the window in a call. | Allowed, with `-remote` in `setting`. The facilitator still reads the tasks, keeps the time and takes the notes. |
| 2026-12-13 | P01 | Pilot session (8 min, remote, build `bd16181`): 5/5 correct (10–29 s, 2 errors in T1 and T4, SEQ 4–7). Consent script, task wording and 90 s limit were clear with no hints; English labels ("share", "Passenger car") needed a brief pause, and T4 keyboard focus visited faded map provinces and reset the Sumatera filter when Enter was pressed on Bali. | Protocol and tasks kept unchanged for round 1; `P01` recorded with `phase=pilot` and excluded from participant counts. |
| 2026-12-13 | S02, S03 | After round 1: S02 said "Maluku" in T5 and S03 said "0,55" in T1. Asked "Itu jawaban Anda?", neither confirmed it, and both went on to the correct answer. `errors` had been entered as 1. | Not a final answer, so `success` stays 1 and `errors` is corrected from 1 to 0 in both rows. Round 2 follows the same reading. The scoring rules did not change. |
| 2026-12-14 | S07 | Round 2, in person, facilitator ilena031 with henray404 and proprophet2503 present, laptop-mac, Safari, trackpad, build `96b8561`, 13:53 to 13:58 WIB. First logged as not counted because the facilitator's notes had no per-task times. The same day the facilitator confirmed that the times were kept with a stopwatch during the session: T1 12 s, T2 10 s, T3 14 s, T4 33 s, T5 10 s; no errors; all five correct; SEQ 6, 6, 5, 4, 7. The facilitator confirmed that the participant did not take part in round 1. | Counted as a round 2 main session and added to `sessions.csv` and `trials.csv` with these stopwatch times. |
| 2026-12-14 | S08 | Round 2, in person, facilitator `proprophet2503`, Windows laptop, Edge, trackpad, build `96b8561`, 13:59 to 14:05 WIB. Adult participant, not in this class, new to round 2, with verbal consent confirmed. Per-task stopwatch times and error counts were missing from the initial entry. | `henray404` supplied the records in `0a23b2c`. S08 is complete and counted in Round 2. |
| 2026-12-14 | S09 | Round 2, in person, facilitator `elzaff`, Windows laptop, Edge, trackpad, build `96b8561`, 14:06 to 14:14 WIB. Adult participant, not in this class, new to round 2, with verbal consent confirmed. The facilitator did not have the per-task stopwatch times and error counts when entering the session. | `henray404` supplied the records in `8ba6fc7`. S09 is complete and counted in Round 2. |
| 2026-12-14 | S10 | `Sjankaczar` corrected the original T4 score and the error counts for T1, T2, T3 and T5 in `f79add4`. | Use the corrected CSV values: T4 scores 0 and all five error counts are 0. The scoring rules did not change. |
