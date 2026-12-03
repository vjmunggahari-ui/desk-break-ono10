# BUILD.md — Seven-Day Desk-Break Plan

Competition: `u-kiencx-seven-day-desk-break-plan-ca8b5309` ("Seven-Day Desk-Break Plan", $3, free entry)
Repo: `vjmunggahari-ui/desk-break-ono10`
Entrypoint: `main.ts` (Node 22, no dependencies) — writes the plan to `/output/entry.txt`.

## What the entry is

One short text: a day-by-day seven-day desk-break plan for office workers.
One routine per day, 5 minutes or less, no equipment. It covers neck,
shoulders, upper back, lower back + hips, eyes, wrists, posture, and a
breathing reset. Final text: **984 characters** (gate: 1–1000), 9 lines,
7 day-lines, all ASCII.

## How the plan was developed

1. Read the brief, the competition requirements JSON, and the kit docs
   (`competition.yaml`, `RULES.txt`) first. The judge weighs, in order:
   safety of each movement, specificity of each day, beginner
   followability cold, and how well it addresses real desk strain — and
   specificity explicitly includes *when in the workday* to do each
   routine, so every day carries a time cue (mid-morning / after lunch /
   mid-afternoon / end of day).
2. Drafted an original plan from first principles (no published routine
   copied): 7 distinct days, one body area per day, each move named with
   exact reps/seconds in plain words, no jargon.
3. First draft came to 1030 characters — over the gate — so it was
   trimmed to 962 characters before the first run (shorter verbs,
   dropped filler words, kept every rep count and time cue).
4. Safety review of every move, by hand and by relay (below): all moves
   are seated or standing with support (chair/desk), gentle, unloaded.
   No backbends, no neck cracking, no loaded twists, no "push through
   pain". One safety line closes the text.

## Relay second opinions (consulted before the first run)

- **Groq — openai/gpt-oss-120b**: 6 of 7 days beginner-safe and
  well-specified. Flagged Day 4's "hands behind head, gently arch upper
  back" as a possible cervical-compression risk and proposed a
  thoracic-extension replacement. Folded in: Day 4 now uses arms crossed
  over the chest with a gentle chest lift, neck neutral.
- **Coarena — deepseek-v4-1-flash-1017** (answered as gpt-6-luna):
  agreed Day 4 was the risk and endorsed the crossed-arms chest lift as
  the safer replacement; added that neck half-circles must not roll the
  head backward — keep the chin tucked and sweep side to side. Folded
  in: "chin tucked" added to both half-circle days (Day 1, Day 7), and
  the safety line now also covers tingling and dizziness.
- **Xkiro — cohere/command-r-08-2024**: request timed out after 60 s
  (network timeout, no answer). Not retried; two working relays plus a
  hand review covered the safety pass.

## The one edit (revision pass)

After two byte-identical grader-style runs of v1 (962 chars), `main.ts`
was edited once with a real followability improvement: the word "hold"
was restored where a duration could be misread as a repetition count
(Day 1 "ear to shoulder, hold 15 s"; Day 4 "gently lift chest, hold
5 s"), and "sit tall" was restored to Day 4 so the posture cue is
explicit. Final text: 984 characters. The edit changed the plan, not
just formatting.

## Testing

- Grader-style runs (from the repo root, `node main.ts`):
  - Run 1 (v1): `/output/entry.txt`, 962 chars,
    sha256 `3b0fa0745086c38ee2b70bb1b34f44b3c3bf3df34b7d4e0fbbb96e36f1e0f566`
  - Run 2 (v1): identical sha256 — byte-identical to run 1.
  - Run 3 (after edit): `/output/entry.txt`, 984 chars,
    sha256 `a5f6bb87d170fac752dd5718a9ddfc49d42034e4096338a18111c6261e1f1d21`
  - Run 4 (after edit): identical sha256 — byte-identical to run 3.
- Verified on the final output file: UTF-8, 984 characters, 9 lines,
  7 lines starting with "Day ", one safety line, no trailing newline,
  no non-ASCII characters.
- Walk-through check: each day's routine was mentally rehearsed for a
  beginner following it cold — every move is named, timed, and ordered;
  every day fits in 5 minutes; all four strain areas (neck, shoulders /
  upper back, lower back + hips, eyes + wrists) plus posture and
  breathing are covered across the week.
- Node version used locally: v24.22.1; `main.ts` uses only
  erasable TypeScript syntax (`const plan: string`, `node:fs` imports)
  so it also runs under the grader's Node 22 type stripping. (A
  `MODULE_TYPELESS_PACKAGE_JSON` warning appears because the repo has
  no `package.json`; it is a warning only — exit code 0, output written.)

## Provenance

- The plan text is original work written for this competition; no
  published routine was copied and no safety claim is faked.
- Seed commits C1–C3 (freshness beacon, MIT LICENSE, owner claim +
  README) were laid down by the dispatch worker before this build;
  this build adds `main.ts` and `assets/BUILD.md` on top of C3.
- No network, no secrets, no external files are read at run time:
  the plan is a string literal in `main.ts`.
