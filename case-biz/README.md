# Case business gym

A trainer for the business situations tested in consulting case interviews. It is the companion to Case math gym (`../case-math`) and stays a separate app until the two are combined. There is no build step: open `index.html`, or serve the folder with `python3 -m http.server`.

## What it covers

Pass 1 has **16 skills in 2 stages**.

- **Stage 1, how a business makes money:** the profit equation, what drives revenue, fixed and variable costs (and where they sit on a P&L), unit economics and breakeven, the value chain, and customers, competitors and market share.
- **Stage 2, the classic case situations:** profit decline, revenue growth, cost cutting, pricing, market entry, new product launch, acquisitions, private equity due diligence, responding to a competitor, and big investment decisions.

Pass 2 (planned) adds industry primers and business judgment.

## How it trains you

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
- **Generated questions.** "Find the driver" and "Run the numbers" questions come from `gen.js` with new numbers every time. They cover:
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
- **Levels** come from your last 20 answers on a skill:
  - **Learning:** once you've opened the lesson or started.
  - **Accurate:** 90% right over 10 or more.
  - **Fast:** accurate, with a typical answer inside the goal time. The goal grows with how much there is to read: 10 to 45 seconds.
  - **Automatic:** 95% right over 20 or more, in well under the goal time.
- **Interleaving:** rounds mix in two questions from skills you've already started.
- **Misses** are kept until you get each one right twice.
- **Sprint:** three minutes of mixed questions from the skills you've started, or from one stage. The clock stops while you read each explanation.

## Where progress lives

Progress is saved in browser storage. When the page runs as a claude.ai artifact, it is also saved privately to your account. It uses the same storage path as Case math gym, under its own key, so the two can be merged later.

## Adding content

Skills live in `s1.js` (Stage 1) and `s2.js` (Stage 2). Each skill has these fields:

- `id`, `st` (stage), `name`, `short` (the line on the path), `one` (the lesson's lead)
- `L`: lesson sections, each `{h, nav?, p | tree | list | tbl}`. A `tree` is indented text: the first line is the root, two spaces per level, and `?` marks a gap.
- `ways`: `[name, how, example]`
- `ex`: worked examples `{p, t?, s: [steps], a}`
- `gym`: Case math gym skill names
- `items`: written questions `{id, k, p?, t?, tree?, fact?, q, o: [[option, why]], a, x}`. Set `a` to an array for "pick all that apply". Start the right option's `why` with "Right."
- `sorts`: quick sorting drills `{q, b: [buckets], f: [[fact, bucket, why]]}`
- `g`: generators from `gen.js` as `[name, options, weight]`

Before shipping new content, check it: every option needs a reason, ids must be unique, and the right answer shouldn't stand out by its length.

All lesson and question text is original, written from standard case-interview knowledge.
