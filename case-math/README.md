# Case math gym

A mental math trainer for consulting case interviews. It runs as one HTML file with no build step: open `index.html`, or serve the folder with `python3 -m http.server`.

## How it trains you

- **23 skills in 5 stages**: fast facts, zeros and scale, division, percentages, and case speed (estimation, per-year conversions, chained market-sizing and breakeven math).
- **Several ways per skill**: each skill teaches five or six named methods (round and fix, count up, halve and double, 10% blocks, fraction shortcuts and so on), each with a one-line example. The home page also shows worked examples solved one way, plus the other ways that reach the same answer, and a "Try one" question whose answer you can reveal. Then come 12-question rounds.
- **Every answer waits for you**: right or wrong, the page shows the method it used, the numbered steps, and up to three other ways to the same answer. Nothing moves on by itself: press Next question or Enter. A second tap within a third of a second is ignored, so a double tap can't skip a solution. A wrong answer comes back later in the same round.
- **The clock is a stopwatch, not a penalty.** Each skill has a goal time (generous) and a sharp time (interview speed, half the goal). The bar fills toward the goal and turns grey past it; being slow never counts against you.
- **Levels** come from your last 20 answers on a skill. *Accurate* means 90% right, and that is what moves you along the path. *Fast* adds a median time within the goal. *Automatic* means 95% right with a median within the sharp time.
- **Interleaving**: rounds mix in a few questions from skills you've already practised.
- **Misses**: questions you get wrong go to a review queue, with their steps. A question clears after two right answers, at any speed.
- **Sprint**: 60 seconds of answering time on mixed questions, with a personal best for each stage. After each answer the solution stays up and the clock stops until you press Next; every question is listed again at the end.
- **Cheat sheet**: fraction-to-percent table, zero rules, percent moves, multiplier shortcuts, rule of 72 and time anchors.

Answers accept K, M and B for zeros (`1.2M`, `450K`), plus a minus sign and decimals. Estimation skills accept anything within the stated tolerance. When a question asks for the answer in K, M or B ("280,000 in M"), the number is read in that unit and its letter is optional: `0.28` and `0.28M` both count. The same amount in a different unit (`280K`) is marked wrong, with a note that it is the right amount in the wrong unit.

## Where progress lives

Progress is saved in browser storage. When the page runs as a claude.ai artifact, it is also saved privately to your account so it follows you across devices.

## Adding questions

Each skill in the `SK` array has:

- `ways`: the methods shown on the home page, as `[name, how, example]`.
- `mk(...)`: builds one question from its numbers and returns `{q, a, m, w, alts, chk}`: the question text, the numeric answer, the name of the method used, its steps (ending at the answer), other ways as `[name, text]` pairs (each must end at the answer), and optional check notes. Optional fields are `tol` (`{abs}` or `{rel}`), `u` (answer unit: `K`, `M` or `B` means the answer is a number of that unit; `%`, ` pts` or ` yrs` are display only) and `hint`.
- `gen()`: picks random numbers and calls `mk`. `exs` lists the arguments for the worked examples.

A skill's `t` is its sharp time in seconds; the goal time is twice that.
