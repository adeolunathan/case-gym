# Case math gym

A mental math trainer for consulting case interviews. It runs as one HTML file with no build step: open `index.html`, or serve the folder with `python3 -m http.server`.

## How it trains you

- **23 skills in 5 stages**: fast facts, zeros and scale, division, percentages, and case speed (estimation, per-year conversions, chained market-sizing and breakeven math).
- Each skill has a short method and a worked example, then 12-question timed rounds. A miss shows the fast method and comes back later in the same round.
- **Levels** come from your last 20 answers on a skill. *Accurate* means 90% right. *Fast* adds a median time within 1.5× the target. *Automatic* means 95% right at the target time.
- **Interleaving**: rounds mix in a few questions from skills you've already practised.
- **Misses**: any question you get wrong, or answer at over twice the target time, goes to a review queue. It clears after two on-time correct answers.
- **Sprint**: 60 seconds of mixed questions, with a personal best for each stage.
- **Cheat sheet**: fraction-to-percent table, zero rules, percent moves, multiplier shortcuts, rule of 72 and time anchors.

Answers accept K, M and B for zeros (`1.2M`, `450K`), plus a minus sign and decimals. Estimation skills accept anything within the stated tolerance.

## Where progress lives

Progress is saved in browser storage. When the page runs as a claude.ai artifact, it is also saved privately to your account so it follows you across devices.

## Adding questions

Each skill in the `SK` array has a `gen()` function that returns `{q, a, h}`: the question text, the numeric answer and the fast method. Optional fields are `tol` (`{abs}` or `{rel}`), `u` (answer unit) and `hint`.
