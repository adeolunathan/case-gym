# Case gym

Training for consulting case interviews, in one app with a workspace for each skill. There is no build step: open `index.html`, or serve this folder with `python3 -m http.server`.

## How it's organised

- **The picker.** The first visit opens a page with one panel per workspace: what it trains, your progress (skills started, misses to clear, streak and so on), what to do next, and an Open button.
- **Workspaces.** Case math gym and Case business gym, each with its own tabs, drills and saved progress. Their addresses start with `#math-` and `#biz-` (`#math-sprint`, `#biz-sheet-pe`). The picker is `#gym`.
- **Getting back.** Case gym, at the top left on every screen, returns to the picker. Next time, the app opens the workspace you used last on this device.
- **Old addresses.** Addresses from Case math gym on its own (`#home`, `#sprint`, `#misses`, `#sheet`) open the same pages in the math workspace.
- **On a phone** the header has two rows: Case gym, the workspace name and Claude's controls, then the workspace's tabs.

## Where progress lives

Progress is saved in browser storage on the device. When the page runs as a claude.ai artifact, it is also saved privately to your account, so it follows you across devices. Each workspace keeps its own record:

| Workspace | Browser storage key | Account record |
|---|---|---|
| Case math gym | `casemath.v1` | `data/users/<id>/progress` |
| Case business gym | `casebiz.v1` | `data/users/<id>/biz` |

The app also remembers the last workspace (`casegym.ws`) and the cheat sheet style you picked (`casebiz.sheetstyle`).

## Files

- `index.html`: the page. It holds the header, the picker and one area per workspace, then loads the scripts.
- `shell.css`, `shell.js`: the look shared by every workspace, the header, the picker, switching between workspaces, and hot reload.
- `math/math.js`, `math/math.css`: Case math gym.
- `biz/app.js`, `biz/biz.css`: Case business gym's logic and look (print styles included).
- `biz/s1.js`, `biz/s2.js`: its Stage 1 and Stage 2 skills. `biz/gen.js`: its generated questions, with their detailed steps. `biz/more.js`: the detailed steps for the written questions. `biz/cards.js`: flashcards. `biz/sheets.js`: cheat sheets. `biz/sheets/`: the PDFs.
- `tools/make-pdfs.js`: remakes the cheat sheet PDFs from the download preview.

## Adding a workspace

1. In `index.html`, add `<div class="ws" id="<id>" hidden><main id="..."></main></div>` and the workspace's scripts before the final `GYM.boot()`.
2. Scope its styles under `#<id>`, so they can't change another workspace.
3. In its script, look things up inside its own area, and call `GYM.add` with:
   - `id`, `name`, `short` (the label in the header) and `what` (one line for the picker)
   - `tabs`: `[[route, label]]`. The shell puts them in the header as `#<id>-<route>`.
   - `start(snapshot)`: load saved progress, draw, and start syncing.
   - `snap()`: the state to keep across a hot reload.
   - `leave()`: stop timers and end any drill when you switch away.
   - `summary()`: `{figs: [[value, label, warn?]], next}` for its picker panel.
   - Anything else another workspace may need. Case math gym adds `skillHref(name)`, which Case business gym reaches through `GYM.get('math')`.
4. Read the current address with `GYM.sub(id)`. Check `GYM.on(id)` before reacting to keys or address changes. Call `GYM.changed()` after saving, so the picker stays current.

## Case math gym

A mental math trainer: the calculations a case needs, done in two or three seconds without a calculator.

### How it trains you

- **23 skills in 5 stages**: fast facts, zeros and scale, division, percentages, and case speed (estimation, per-year conversions, chained market-sizing and breakeven math).
- **Several ways per skill**: each skill teaches five or six named methods (round and fix, count up, halve and double, 10% blocks, fraction shortcuts and so on), each with a one-line example. The home page also shows worked examples solved one way, plus the other ways that reach the same answer, and a "Try one" question whose answer you can reveal. Then come 12-question rounds.
- **Every answer waits for you**: right or wrong, the page shows the method it used, the numbered steps, and up to three other ways to the same answer. Nothing moves on by itself: press Next question or Enter. A second tap within a third of a second is ignored, so a double tap can't skip a solution. A wrong answer comes back later in the same round.
- **The clock is a stopwatch, not a penalty.** Each skill has a goal time (generous) and a sharp time (interview speed, half the goal). The bar fills toward the goal and turns grey past it; being slow never counts against you.
- **Levels** come from your last 20 answers on a skill. *Accurate* means 90% right, and that is what moves you along the path. *Fast* adds a median time within the goal. *Automatic* means 95% right with a median within the sharp time.
- **Interleaving**: rounds mix in a few questions from skills you've already practised.
- **Misses**: questions you get wrong go to a review queue, with their steps. A question clears after two right answers, at any speed.
- **Sprint**: 60 seconds of answering time on mixed questions, with a personal best for each stage. After each answer the solution stays up and the clock stops until you press Next; every question is listed again at the end.
- **Cheat sheet**: fraction-to-percent table, zero rules, percent moves, multiplier shortcuts, rule of 72 and time anchors.

`#math-skill-<id>` opens the Train page on that skill, then the address settles back to `#math-home`. Case business gym's lessons use it to link each skill under "The math it uses".

Answers accept K, M and B for zeros (`1.2M`, `450K`), plus a minus sign and decimals. Estimation skills accept anything within the stated tolerance. When a question asks for the answer in K, M or B ("280,000 in M"), the number is read in that unit and its letter is optional: `0.28` and `0.28M` both count. The same amount in a different unit (`280K`) is marked wrong, with a note that it is the right amount in the wrong unit.

### Adding questions

Each skill in the `SK` array in `math/math.js` has:

- `ways`: the methods shown on the home page, as `[name, how, example]`.
- `mk(...)`: builds one question from its numbers and returns `{q, a, m, w, alts, chk}`: the question text, the numeric answer, the name of the method used, its steps (ending at the answer), other ways as `[name, text]` pairs (each must end at the answer), and optional check notes. Optional fields are `tol` (`{abs}` or `{rel}`), `u` (answer unit: `K`, `M` or `B` means the answer is a number of that unit; `%`, ` pts` or ` yrs` are display only) and `hint`.
- `gen()`: picks random numbers and calls `mk`. `exs` lists the arguments for the worked examples.

A skill's `t` is its sharp time in seconds; the goal time is twice that.

## Case business gym

A trainer for the business situations tested in consulting case interviews.

### What it covers

Pass 1 has **16 skills in 2 stages**.

- **Stage 1, how a business makes money:** the profit equation, what drives revenue, fixed and variable costs (and where they sit on a P&L), unit economics and breakeven, the value chain, and customers, competitors and market share.
- **Stage 2, the classic case situations:** profit decline, revenue growth, cost cutting, pricing, market entry, new product launch, acquisitions, private equity due diligence, responding to a competitor, and big investment decisions.

Pass 2 (planned) adds industry primers and business judgment. Ideas parked for later are in `../JOURNAL.md`.

### How it trains you

- **A lesson for every skill**, written as action-titled sections like a consulting deck. Each lesson has:
  - the client's real question
  - an issue tree
  - the usual causes
  - questions worth asking
  - what good recommendations look like
  - traps
  - five ways to attack it, each with an example
  - a worked example
  - the Case math gym skills it uses
- **Drills in rounds of 10.** Question types:
  - Find the driver
  - Run the numbers
  - Sort it
  - Name the situation
  - Build the tree
  - Best next question
  - Root cause
  - The recommendation
- **Generated questions.** "Find the driver" and "Run the numbers" questions come from `biz/gen.js` with new numbers every time. They cover:
  - profit and revenue bridges
  - segment splits
  - operating leverage
  - breakeven and lifetime value
  - value-chain splits
  - market share
  - growth levers
  - cost cuts and price changes
  - entry payback
  - cannibalisation
  - deal value
  - private equity returns
  - matching a rival
  - plant payback
- **Every option explains itself.** Right or wrong, the page marks your answer and the right one, shows why each option is right or wrong, and adds a takeaway. Nothing moves on by itself: press Next question or Enter. A second tap within a third of a second is ignored. A wrong answer comes back later in the same round.
- **Detailed steps, right or wrong.** Under the reasons, a button opens the full working:
  - **See the detailed calculation** on "Run the numbers" and "Find the driver" questions: numbered steps, each with its working and why, ending with a shortcut or a trap to avoid.
  - **How to think about it** on every other question: the logic in three or four steps, ending with a rule of thumb. "Name the situation" questions show how to tell the situation from the near misses.

  The panel starts closed on each question and stays open across a hot reload.
- **Levels** come from your last 20 answers on a skill:
  - **Learning:** once you've opened the lesson or started.
  - **Accurate:** 90% right over 10 or more.
  - **Fast:** accurate, with a typical answer inside the goal time. The goal grows with how much there is to read: 10 to 45 seconds.
  - **Automatic:** 95% right over 20 or more, in well under the goal time.
- **Interleaving:** rounds mix in two questions from skills you've already started.
- **Misses** are kept until you get each one right twice.
- **Sprint:** three minutes of mixed questions from the skills you've started, or from one stage. The clock stops while you read each explanation.
- **Flashcards:** 148 cards in 5 decks:
  - business terms (49), such as EBITDA, churn, take rate and multiple
  - revenue equations for 29 types of business, from airlines and hotels to marketplaces and banks
  - cost structures for 21 types of business, and what each means in a case
  - formulas (30): breakeven, payback, lifetime value, CAGR, multiples, price-change maths
  - frameworks (19), each with when to use it

  You say the answer, flip the card, and mark Knew it or Not yet. A card counts as known after two Knew its in a row. Not yet cards come back later in the same session and first in the next one. Each deck also has a page listing every card.
- **Cheat sheets:** one page for each of the 10 situations. Each has:
  - the client's question
  - the issue tree, taken from the lesson
  - what to clarify, and the questions that find the answer
  - typical recommendations
  - the numbers to have ready
  - traps

  In the app a sheet reads in plain type. Download PDF opens a preview of the printed page, where you pick one of two styles:
  - **Clean type:** the same layout as the app.
  - **Handwritten:** written like a student's cheat sheet, in black, blue and red pen, with dashed dividers, boxed formulas and starred traps.

  Each fits on one A4 or US Letter page. `biz/sheets/` has each sheet in both styles (`decline.pdf`, `decline-hand.pdf`), and `all.pdf` and `all-hand.pdf` have all ten.

### Adding content

Skills live in `biz/s1.js` (Stage 1) and `biz/s2.js` (Stage 2). Each skill has these fields:

- `id`, `st` (stage), `name`, `short` (the line on the path), `one` (the lesson's lead)
- `L`: lesson sections, each `{h, nav?, p | tree | list | tbl}`. A `tree` is indented text: the first line is the root, two spaces per level, and `?` marks a gap.
- `ways`: `[name, how, example]`
- `ex`: worked examples `{p, t?, s: [steps], a}`
- `gym`: Case math gym skill names
- `items`: written questions `{id, k, p?, t?, tree?, fact?, q, o: [[option, why]], a, x}`. Set `a` to an array for "pick all that apply". Start the right option's `why` with "Right."
- `sorts`: quick sorting drills `{q, b: [buckets], f: [[fact, bucket, why]]}`
- `g`: generators from `biz/gen.js` as `[name, options, weight]`

Every written question needs its detailed steps in `biz/more.js`, under its id: `{s: [[lead, working, why]], c: [label, text]}`. The working is one line, a list of lines, or `''`. `c` is the closing tip, such as `['Rule of thumb', '…']` or `['Shortcut', '…']`. "Name the situation" questions use `N(skill, situation, cue, why)`, which adds the near misses for that skill. Generated questions build their own steps in `biz/gen.js`: set `DD = DS([steps], [label, text])` before the generator returns, and the wrapper attaches it as the question's `d`.

Before shipping new content, check it: every option needs a reason, every written question needs its steps, ids must be unique, and the right answer shouldn't stand out by its length.

Flashcards live in `biz/cards.js`. Each deck is `{id, name, short, prompt, cards}`, and each card is `[front, back, note?]`. A card's saved progress is keyed by its deck and its front, so renaming a front resets that card. Keep fronts unique within a deck.

Cheat sheets live in `biz/sheets.js`, one per Stage 2 skill: `{q, clarify, ask, rh?, recs: [[when, what]], nums: [[name, formula]], traps}`. The tree comes from the skill's lesson. After changing a sheet, run `node tools/make-pdfs.js` from the `app` folder. It needs Playwright with Chromium, remakes every PDF in both styles, and reports any sheet that no longer fits on one page. The handwritten style uses the Patrick Hand font from Google Fonts.

All lesson and question text is original, written from standard case-interview knowledge.
