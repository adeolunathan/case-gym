# Case math gym

A mental math trainer for consulting case interviews. It runs as one HTML file with no build step: open `index.html`, or serve the folder with `python3 -m http.server`.

## How it trains you

- **23 skills in 5 stages**: fast facts, zeros and scale, division, percentages, and case speed (estimation, per-year conversions, chained market-sizing and breakeven math).
- Each skill opens with its method, a worked example solved step by step, and a "Try one" question whose answer and steps you can reveal. Then come 12-question rounds.
- **Steps after every answer**: right or wrong, the page shows a numbered solution, plus "Another way" where a second method helps. It waits for you to press Continue or Enter. A "Move on by itself when I'm right" option skips the wait on right answers. A wrong answer comes back later in the same round.
- **The clock is a stopwatch, not a penalty.** Each skill has a goal time (generous) and a sharp time (interview speed, half the goal). The bar fills toward the goal and turns grey past it; being slow never counts against you.
- **Levels** come from your last 20 answers on a skill. *Accurate* means 90% right, and that is what moves you along the path. *Fast* adds a median time within the goal. *Automatic* means 95% right with a median within the sharp time.
- **Interleaving**: rounds mix in a few questions from skills you've already practised.
- **Misses**: questions you get wrong go to a review queue, with their steps. A question clears after two right answers, at any speed.
- **Sprint**: 60 seconds of mixed questions, with a personal best for each stage. It races on without pausing, then lists every question with its steps at the end.
- **Cheat sheet**: fraction-to-percent table, zero rules, percent moves, multiplier shortcuts, rule of 72 and time anchors.

Answers accept K, M and B for zeros (`1.2M`, `450K`), plus a minus sign and decimals. Estimation skills accept anything within the stated tolerance.

## Where progress lives

Progress is saved in browser storage. When the page runs as a claude.ai artifact, it is also saved privately to your account so it follows you across devices.

## Adding questions

Each skill in the `SK` array has a `gen()` function that returns `{q, a, w, alt}`: the question text, the numeric answer, the solution steps (an array of strings, ending at the answer) and an optional second method. Optional fields are `tol` (`{abs}` or `{rel}`), `u` (answer unit) and `hint`. A skill's `t` is its sharp time in seconds; the goal time is twice that.
