# Before / After Sample Class Comparison (`submitted-fallback` vs `boundary`)

Side-by-side comparison of the unified sample class (`Class 6`, `English`, `Writing a short description of a place`, `40 minutes`) run end-to-end in real Chrome `158.0.0.0` (`Gemini Nano (Chrome built-in)` on-device + `gemini-3.5-flash-lite` in cloud).

- **Before (`submitted-fallback`)**: commit `12b6636` · live bundle `main-BTrXdCy3.js`
- **After (`boundary`)**: commit `31c2bbf` · preview bundle `main-CXeu7Cmh.js` (`https://staffroom-hybrid-8a71--boundary-1chqe61u.web.app/?capture=1`, `recordedAt: 2026-11-28T20:10:50.303Z`)

## 1. Summary Metrics

| Metric | Before (`submitted-fallback` @ `12b6636` / `main-BTrXdCy3.js`) | After (`boundary` @ `31c2bbf` / `main-CXeu7Cmh.js`) | Delta |
|---|---:|---:|---:|
| Raw notebook text leaked in `outgoing` | `"Class 6B, week of 16 November. Notes for myself."` (50 chars incl. `\n\n`) | **None (`0` chars, `0` notebook sentences)** | **-50 chars / 0 leakage** |
| Total `outgoing` length | `874` chars | **`824` chars** | **-50 chars** |
| Shared needs sent (`A..I, M..O`) | 12 | 12 | Equal (`12/12`) |
| Cloud draft timing (`gemini-3.5-flash-lite`) | 3,998 ms | **4,568 ms** (`4.6 s`) | Comparable |
| Materials timing (`gemini-3.5-flash-lite`) | 4,194 ms | **3,546 ms** (`3.5 s`) | **-648 ms** |
| Cloud stages generated | 5 stages (Starter, Teach, Practise, Check, Homework) | 5 stages (Starter, Teach, Practise, Check, Homework) | Equal |
| Need variations accounted (`variations` + `already suits`) | 8 variations + 4 `already suits` (`missing: []`) | **8 variations + 4 `already suits` (`missing: []`)** | Equal (`12/12`) |
| Materials differentiated versions (`versions` + `same`) | 8 versions + 4 `same` (`missing: []`) | **8 versions (`E, F, G, H, I, M, N, O`) + 4 `same` (`missing: []`)** | Equal (`12/12`) |
| Chalkboard / pen / notebook resource constraint | Respected | Respected | Equal |

## 2. Verdict on Whole-Class Quality

**No quality degradation observed.** Removing the unredacted notebook header sentence (`"Class 6B, week of 16 November. Notes for myself."`) did not weaken the lesson stages, chalkboard scripts, sensory writing model Paragraph (*My favourite place is the old banyan tree near the village well*), per-need variations, worksheets, or exit-ticket questions. All `12/12` need letters received concrete classroom-ready variations (`E, F, G, H, I, M, N, O`) or verified applicability (`A, B, C, D`, `missing: []`) and all `8` distinct differentiated worksheets were generated (`missing: []`). Therefore an optional `"Anything about the whole class?"` bypass field is **not needed** and was not added.

## 3. Outgoing Payload Comparison

### Before (`submitted-fallback` @ `12b6636`)
Started with unredacted notebook prose:
```text
Class 6B, week of 16 November. Notes for myself.

Needs in this class (no names and no reasons are given; a need may be one pupil's or several):
Need A: cannot stay after the last bell
...
```

### After (`boundary` @ `31c2bbf` / `main-CXeu7Cmh.js`, 824 chars)
Starts directly with fixed-catalogue needs and validated lesson metadata (zero notebook text):
```text
Needs in this class (no names and no reasons are given; a need may be one pupil's or several):
Need A: cannot stay after the last bell
Need B: no phone or internet at home
Need C: nothing that has to be bought or brought from home
Need D: cannot come before the first bell
Need E: away on Tuesdays
Need F: finds written tests hard; can answer aloud
Need G: finishes early and needs more to do
Need H: has missed recent lessons
Need I: works better apart from one classmate
Need M: has not handed in recent homework
Need N: needs time before speaking in front of the class
Need O: reads above the level of the class
Under "For each need", give an entry for every one of these letters: A, B, C, D, E, F, G, H, I, M, N, O.

Lesson
Class: Class 6
Subject: English
Topic: Writing a short description of a place
Length: 40 minutes
```

## 4. Lesson Stages Side-by-Side

| Stage | Before (`submitted-fallback` @ `12b6636`) | After (`boundary` @ `31c2bbf` / `main-CXeu7Cmh.js`) |
|---|---|---|
| **Title** | Class 6 English — Writing a Short Description of a Place | Class 6 English — Writing a Short Description of a Place |
| **Starter (5 minutes)** | Close eyes and think of a favourite room/park; chalkboard heading `Places We Know`; list 3 sight/sound/smell words. | Write chalkboard title `My Favourite Place`; ask what place in town/village pupils like and what they see; pupils write heading with pens. |
| **Teach (10 minutes)** | 3-sentence chalkboard model paragraph about bright yellow classroom, neem tree birds, damp soil breeze; pupils copy. | 4-sentence chalkboard model paragraph on the old banyan tree near the village well (shade, chirping sparrows, calm feeling); read aloud twice for repetition. |
| **Practise (15 minutes)** | Write 3 sentences using sight, sound, smell with notebooks and pens. | Write 4 descriptive sentences in notebooks with pens; teacher circulates prompting colour and sound details. |
| **Check (10 minutes)** | Exchange notebooks with a partner and check sight, sound, smell details; share one liked thing. | Volunteers read one sentence aloud; teacher writes one sample on chalkboard pointing out descriptive words. |
| **Homework** | Write 4 descriptive sentences in notebook about kitchen or walk to school. | Copy corrected 4-sentence description neatly; bring notebook for first bell and check spelling. |

## 5. Per-Need Variations Side-by-Side (`missing: []` in both)

- **Before (`submitted-fallback`)**: `8` variations (`H` Starter, `F/G/I/O` Practise, `N` Check, `E/M` Homework) + `4` `already suits` (`A, B, C, D`).
- **After (`boundary` @ `31c2bbf` / `main-CXeu7Cmh.js`)**:
  - `Need H` (`Teach`): Listen to short chalkboard recap on colour and size adjectives from yesterday's lesson.
  - `Need F` (`Practise`): Tell description aloud while teacher stands at desk, then write spoken sentences down.
  - `Need G` (`Practise`): Write two extra sentences describing smells and sounds of the favourite place.
  - `Need I` (`Practise`): Sit at the front desk alone away from usual seat while writing.
  - `Need M` (`Practise`): Hand in finished description notebook right at the end of the lesson.
  - `Need O` (`Practise`): Write a 6-sentence paragraph including weather and time-of-day details.
  - `Need N` (`Check`): Write sentence on slate or notebook first and show before speaking aloud.
  - `Need E` (`Homework`): Copy three chalkboard summary lines (`A description tells what we see and feel...`) before leaving.
  - `already suits`: `A, B, C, D`.

## 6. Materials Side-by-Side (`missing: []` in both)

- **Before (`submitted-fallback`)**: 7 board lines, 8 base sheet items, 8 differentiated versions (`E, F, G, H, I, M, N, O`), `same: ["A", "B", "C", "D"]`, 3 exit-ticket Q&As.
- **After (`boundary` @ `31c2bbf` / `main-CXeu7Cmh.js`)**: 7 board lines, 6 base sheet items, **8 differentiated versions (`E, F, G, H, I, M, N, O`)**, `same: ["A", "B", "C", "D"]`, 3 exit-ticket Q&As, `missing: []`.

## 7. Provenance

Captured directly from preview channel deployment of commit `31c2bbf` (bundle `main-CXeu7Cmh.js`) at `https://staffroom-hybrid-8a71--boundary-1chqe61u.web.app/?capture=1` (Chrome `158.0.0.0`, `recordedAt: 2026-11-28T20:10:50.303Z`) and saved to [`public/recorded-run.json`](../../../public/recorded-run.json).
