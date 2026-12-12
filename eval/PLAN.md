# Test plan · D5

**Owner:** proprophet2503 · **Issue:** [#10](https://github.com/elzaff/giga-ea234506-2026-final-project-henrywantfp/issues/10)

This plan is fixed before the first participant. Round 1 and round 2 use the same tasks, the same order, the same answers and the same scoring rules. Any change after the first session is written in the log at the bottom, with the date and the reason.

## Who and where

- Adults aged 18 or older who are not in this class. Each member brings one participant per round. Round 2 uses only people who did not take part in round 1.
- One facilitator per session, who reads [CONSENT.md](CONSENT.md) and the task wording word for word and gives no hints.
- A laptop with a physical keyboard and a mouse or trackpad, so that T4 can be done with the keyboard only. The browser window is at least 1280 px wide.
- The build is the commit written in `build_commit`. Open `index.html` fresh (reload) before the session.

## Session, about 7 minutes

| Step | Time |
|---|---|
| Read the consent script, wait for a yes | 1 min |
| Let the participant look at the page without a task | 30 s |
| T1 to T5, in this order, each followed by the ease question | 5 min |
| "Was anything confusing?" (one open question, write the answer in `notes`) | 30 s |

Before every task the facilitator presses **Reset sort, filter and selection**, so every task starts from the same view. The participant says the answer out loud. Time runs from the end of the task wording until the participant says their final answer. The facilitator stops a task at **90 seconds**.

## Tasks

The wording below is read exactly as written. It names what to find, never where to find it or which control to use, and never the answer.

| ID | Wording read aloud | Correct answer | Input |
|---|---|---|---|
| T1 | "How many buses are registered in Kalimantan Barat?" | 1,940 | Any |
| T2 | "Which province has the highest share of trucks among its vehicles?" | Papua Pegunungan (13.50%) | Any |
| T3 | "Which province has the larger share of passenger cars: Jawa Barat or Jawa Timur?" | Jawa Timur (20.93%, against 10.62% for Jawa Barat) | Any |
| T4 | "Using only the keyboard: among the provinces of Sumatera, which one has the most buses per 1,000 vehicles?" | Jambi (11.25) | Keyboard only |
| T5 | "Which province has the largest share of motorcycles among its vehicles?" | Nusa Tenggara Barat (90.49%) | Any |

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

Scrolling, looking around and hovering are not errors. Reading a value aloud while thinking is not a final answer; the facilitator asks "Is that your answer?" only when it is unclear.

## After each task: ease (SEQ)

Read: **"Overall, how difficult or easy was this task? 1 is very difficult, 7 is very easy."** Write the number in `seq_1_7`.

## What is recorded

`sessions.csv`, one row per session:

| Column | Meaning |
|---|---|
| `session_id` | `S01`, `S02`, … in the order sessions happen, never reused |
| `round` | `1` or `2` |
| `date` | `YYYY-MM-DD` |
| `facilitator_code` | `F1` elzaff, `F2` Sjankaczar, `F3` henray404, `F4` ilena031, `F5` proprophet2503 |
| `device` | `laptop` plus the operating system, e.g. `laptop-windows` |
| `input_mode` | `mouse`, `trackpad` or `touch`, for T1–T3 and T5 |
| `consent` | `yes`. A session without a yes is not run and not recorded |
| `build_commit` | short commit hash of the build that was tested |

`trials.csv`, one row per task per session:

| Column | Meaning |
|---|---|
| `session_id` | as above |
| `task_id` | `T1` … `T5` |
| `score` | `1`, `0.5` or `0` |
| `time_s` | whole seconds, `90` when stopped |
| `errors` | count, as defined above |
| `seq_1_7` | 1 to 7 |
| `notes` | what happened, in the facilitator's words, with no personal details |

**Never recorded:** name, NRP, phone number, e-mail, face, voice, screen recording with the participant's face or voice. Notes never describe a person, only what happened on the screen.

Add rows only after a real session. Pull before adding, push right after.

## Before round 1

- [ ] Check the myITS brief for a required format for the evaluation data, and adjust the columns here if it has one (log the change).
- [ ] Pilot one full session with a team member and write the result in the log. The pilot is not recorded in the CSV files.

## Log of ambiguous cases and changes

| Date | Session | What happened | Decision |
|---|---|---|---|
| 2026-12-12 | – | T5: Kalimantan Barat (90.28%) is very close to Nusa Tenggara Barat (90.49%). | Kalimantan Barat scores 0. The ranking shows two decimals, so the difference is readable. Watch for this in round 1. |
| 2026-12-12 | – | T3 can be answered from the ranking (sorted by passenger car share) or from the detail panel. | Both paths are fine; only the answer is scored. |
