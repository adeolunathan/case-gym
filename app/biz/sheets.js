/* One-page cheat sheets, one per Stage 2 situation. The issue tree comes from the lesson itself.
   Fields: q (the client's question), clarify, ask, rh (recommendation table headings), recs [[when, what]], nums [[name, formula]], traps. */
self.SHEETS = {

decline: {q: 'Profit fell. Why, and how do we get it back?',
 clarify: ['How big is the drop, and over what period?', 'The whole company, or one unit, product or region?', 'Are competitors seeing the same thing?', 'What counts as success: last year’s profit, or a margin target?'],
 ask: ['When did it start, and what changed at that time?', 'Is it revenue or costs, and which driver inside it?', 'Where is it concentrated: product, region, channel, customer?', 'Is it just us, or the whole market?', 'Is it a one-off or a lasting shift?'],
 recs: [
  ['Volume lost to a rival', 'Win back the profitable segment with a better offer. Avoid a blanket price cut.'],
  ['Price or mix down', 'Tighten discounting, push higher-margin products, reprice where the value supports it.'],
  ['Variable costs up', 'Renegotiate or switch suppliers, redesign the product, pass some of it on in price.'],
  ['Fixed costs up', 'Fill the spare capacity, sublet or close what isn’t needed, cut overheads.'],
  ['Market shrinking', 'Cut costs to match, move toward growing segments, or plan an orderly exit.']],
 nums: [['Profit', '(Price − variable cost per unit) × volume − fixed costs'], ['Size each driver', 'Price change × volume; volume change × unit margin; cost change'], ['Margin', 'Profit ÷ revenue, compared with rivals and with last year']],
 traps: ['Cutting costs to fix a revenue problem', 'Stopping at the number: “unit cost rose” still needs a why', 'Ignoring the market: rivals may be down even more', 'Testing every box instead of following the branch that moved']},

growth: {q: 'How do we reach the growth target, and which way first?',
 clarify: ['How much growth, by when? Revenue or profit?', 'How fast does the current plan grow? That gives the gap to close.', 'What’s the budget and appetite for risk? Are acquisitions allowed?', 'Is anything off limits?'],
 ask: ['How fast is the market itself growing?', 'Where is our share low: segments, regions, channels?', 'What else do our customers buy from others?', 'What have rivals done that worked?', 'Which options close the gap fastest, at a good margin?'],
 recs: [
  ['Market growing, our share flat', 'Penetration first: more visits, bigger baskets, better conversion.'],
  ['Strong product, few markets', 'Take it to new regions, customer segments or channels.'],
  ['Loyal customers, narrow range', 'Extend the range into products those customers already buy elsewhere.'],
  ['Gap too big for organic growth', 'Buy or partner for scale or access, with discipline on price.'],
  ['In every case', 'Two or three sized options that together close the gap, quick wins first, risks named.']],
 nums: [['The gap', 'Target growth − growth from the current plan'], ['Size of an option', 'Customers reached × share who buy × spend per customer'], ['Our growth', 'Roughly market growth + growth in our share']],
 traps: ['Listing ideas without sizing them', 'Growth that destroys profit: deep discounts, loss-making customers', 'Jumping to acquisitions before fixing the core', 'Ignoring how fast the market grows on its own']},

cut: {q: 'Where can we take out X% of costs without damaging the business?',
 clarify: ['How much, by when?', 'Why now: a profit drop, a cheaper rival, a downturn?', 'What’s off limits: layoffs, closing sites, quality?'],
 ask: ['What’s the cost breakdown, and which lines grew fastest?', 'How do we compare with rivals, our best site and last year?', 'What drives each cost: volume, headcount, products, sites?', 'Which costs do customers actually value?', 'Is each saving one-off or recurring?'],
 rh: ['Lever', 'How'],
 recs: [
  ['Pay less', 'Renegotiate, pool purchases across sites, switch suppliers, change the specification.'],
  ['Use less', 'Cut waste, scrap and rework; redesign with fewer or cheaper parts.'],
  ['Do it differently', 'Automate, outsource to a specialist, move work to cheaper places, share services.'],
  ['Stop doing it', 'Drop products, sites, reports or customers that cost more than they bring in.'],
  ['The answer', 'A sized list that adds up to the target, quick wins first, with the risks to quality and morale.']],
 nums: [['A saving', 'Cost line × % cut: start with the biggest lines'], ['First-year saving', 'Yearly saving − one-off costs (severance, systems, moves)'], ['Benchmark gap', 'Our cost per unit − the best competitor’s cost per unit']],
 traps: ['Cutting every department by the same %', 'Cutting what customers pay for', 'Chasing small cost lines', 'Forgetting the one-off cost of making the change']},

pricing: {q: 'What price earns the most profit, not the most revenue?',
 clarify: ['What’s the goal: profit, share, filling capacity, keeping a rival out?', 'What is being priced: a new product, a change, a whole price structure?', 'Who are the customers, and do segments differ?'],
 ask: ['What does each unit cost us? That’s the floor.', 'What would customers use instead, and what does it cost them? That sets the ceiling.', 'What do rivals charge, and how will they react?', 'How sensitive are buyers to price?', 'Do segments value it differently?'],
 recs: [
  ['Value well above our price', 'Raise the price toward the value; offer tiers so each segment pays what it’s worth.'],
  ['Price-sensitive buyers, rivals will match', 'Hold the price; compete on value, bundles or service, not cuts.'],
  ['Spare capacity, low variable cost', 'Targeted discounts for off-peak times or new segments, not across the board.'],
  ['New product, eager early buyers', 'Skim: start high, lower the price later.'],
  ['Scale or network effects matter', 'Penetrate: start low to win share fast.']],
 nums: [['Volume rise to offset a cut', 'Cut ÷ (margin − cut). A 10% cut on a 30% margin needs +50%'], ['Volume a rise can lose', 'Rise ÷ (margin + rise). A 10% rise on a 30% margin can lose 25%'], ['The ceiling', 'Cost of the next best option + the value of what we add']],
 traps: ['Cost-plus by default', 'Judging a price change by revenue instead of profit', 'Forgetting that rivals respond', 'One price for every segment']},

entry: {q: 'Should we enter this market, and if so, how?',
 clarify: ['Why this market, and why now?', 'What counts as success: revenue, share, payback?', 'How much can the client invest, and over what time?'],
 ask: ['How big, how fast-growing and how profitable is the market?', 'Who’s there, with what shares, and how will they react?', 'What are the barriers: capital, licences, brand, channels?', 'Why would customers switch to us?', 'What share can we win, and when do we break even?'],
 recs: [
  ['Attractive market, real edge, time to build', 'Enter by building: full control, no purchase premium.'],
  ['Speed matters, good targets for sale', 'Enter by buying, if the price still leaves value.'],
  ['Need local know-how, licences or channels', 'Enter by partnering: joint venture, licence or distributor.'],
  ['Big market, but no edge', 'Don’t enter, or enter a niche where the client can win.'],
  ['In every case', 'A clear yes or no, the route, the conditions that make it work, and the risks.']],
 nums: [['Revenue', 'Market size × our share, ramping up over several years'], ['Breakeven share', 'Fixed costs ÷ unit margin ÷ market volume'], ['Payback', 'Entry investment ÷ yearly profit']],
 traps: ['A big market isn’t enough without an edge', 'Assuming a high share in year one', 'Forgetting how incumbents will react', 'Ignoring the route: often the answer is yes, by partnering']},

launch: {q: 'Will this product make money, and how should we launch it?',
 clarify: ['What is it, and who is it for?', 'Why launch: growth, defence against a rival, using a capability?', 'What’s the goal: revenue, profit or share, and by when?'],
 ask: ['What problem does it solve, and how do buyers solve it now?', 'How many would buy, and at what price? Tested, not guessed.', 'How much of its volume comes from our own products?', 'Can we make it, and sell it through our channels?', 'What will competitors do?'],
 recs: [
  ['Strong need, little cannibalisation', 'Launch, starting with the segment that needs it most.'],
  ['Heavy cannibalisation', 'Launch only if the net profit gain is positive, or a rival would take those sales anyway.'],
  ['Uncertain demand', 'Pilot in one region or channel before a full launch.'],
  ['Eager early buyers, little competition', 'Skim pricing: start high, lower later.'],
  ['Crowded market or network effects', 'Penetration pricing to win share fast.']],
 nums: [['Net new profit', 'New sales × margin − switched sales × the margin they used to earn'], ['Demand', 'Target customers × share who adopt × units each × price'], ['Payback', 'Launch investment ÷ yearly net profit']],
 traps: ['Counting gross sales instead of net', 'Interest isn’t purchase, and one purchase isn’t a habit', 'Forgetting launch costs: marketing, retailer fees, equipment', 'Launching everywhere at once']},

mna: {q: 'Is this company worth more to us than we’d pay for it?',
 clarify: ['Why this deal: growth, capabilities, new markets, cost savings?', 'What’s the price, and how would we pay?', 'What return or strategic aim must it meet?'],
 ask: ['How healthy is the target: market, share, growth, margins?', 'What synergies, and how sure are we? Cost first, then revenue.', 'What will integration cost?', 'What premium are we paying over its value on its own?', 'What could go wrong: culture, key people, regulators, debt?'],
 recs: [
  ['Value + realistic synergies − integration costs > price', 'Buy, with a clear integration plan and owners for each synergy.'],
  ['It only works with revenue synergies', 'Negotiate the price down, or walk away.'],
  ['Good fit, but too expensive', 'Build, partner, or look at a smaller target.'],
  ['Big regulatory or culture risk', 'Make the deal conditional, or walk away.'],
  ['In every case', 'State the value, the price, the synergies counted and the top risks.']],
 nums: [['Value', 'Profit × multiple, e.g. EBITDA × 8'], ['The deal test', 'Value alone + synergies − integration costs − price > 0'], ['Premium', 'Price − market value: the synergies must cover it']],
 traps: ['Paying all the synergies to the seller', 'Believing revenue synergies', 'Forgetting integration costs and culture', 'Skipping the alternatives: build or partner']},

pe: {q: 'Can the fund buy it, grow it and sell it for a strong return?',
 clarify: ['What’s the price, and how much of it is debt?', 'How long will the fund hold it, and what return is the target (e.g. 2.5× in five years)?', 'Does the fund already own anything in this space?'],
 ask: ['Is the market growing and stable?', 'Can the company hold its position and pricing?', 'Is there a clear plan to raise earnings, and who will deliver it?', 'Can its cash flow carry the debt, in a downturn too?', 'Who buys it at the exit, and at what multiple?'],
 recs: [
  ['Return clears the target on earnings growth alone', 'Buy.'],
  ['Return needs a higher exit multiple', 'Buy only at a lower price; treat a higher multiple as a bonus.'],
  ['Cash flow can’t cover the debt in a downturn', 'Use less debt, or walk away.'],
  ['Smaller rivals available to buy', 'Buy and build: add them to grow earnings faster.'],
  ['In every case', 'State the expected multiple of money, the value plan and the exit.']],
 nums: [['Entry price', 'EBITDA × entry multiple = fund’s money + debt'], ['Money back', 'Exit EBITDA × exit multiple − remaining debt'], ['Multiple of money', 'Money back ÷ money in. In five years: 2× ≈ 15% a year, 2.5× ≈ 20%, 3× ≈ 25%']],
 traps: ['Counting on a higher exit multiple', 'Ignoring how debt magnifies losses', 'Counting synergies a fund doesn’t have', 'No clear buyer at the exit']},

rival: {q: 'A rival has made a move. How worried should we be, and what should we do?',
 clarify: ['What exactly did they do, and when?', 'What has happened to us so far: customers, share, prices?', 'Which of our customers and products are exposed?'],
 ask: ['Why did they move: lower costs, buying share, a one-off, a new model?', 'Can they keep it up?', 'Which customers are switching, and how profitable are they?', 'What do customers value besides price?', 'How will the rival react to our response?'],
 rh: ['Response', 'When it’s right'],
 recs: [
  ['Do nothing', 'Few valuable customers at risk, or the rival can’t keep it up.'],
  ['Match', 'Many profitable customers at risk and the rival can sustain it. Costs margin on every customer.'],
  ['Differentiate', 'Customers value service, quality or brand: fight there instead of on price.'],
  ['Target', 'The losses sit in one segment: a deal for those customers only.'],
  ['Counter-attack', 'The stakes are high: hit where the rival makes its money.']],
 nums: [['Cost of matching', 'Price cut × all the volume we keep'], ['Cost of not matching', 'Customers lost × profit per customer'], ['The choice', 'Take the smaller loss, then think about their next move']],
 traps: ['Matching by reflex', 'Under-reacting to a new business model', 'Fighting for share instead of profit', 'Forgetting the rival’s next move']},

invest: {q: 'Is this investment worth the money, compared with the alternatives?',
 clarify: ['How much, and for what?', 'Why now: demand, old equipment, a new opportunity?', 'What’s the decision rule: payback, return, a strategic aim?'],
 ask: ['How sure is the demand: signed contracts or a forecast?', 'What does it cost, all in, and what does it earn each year?', 'How fast will it fill up, and what use do we need to break even?', 'What’s the cheapest way to get the same capacity?', 'What if demand comes in 30% lower?'],
 recs: [
  ['Payback within target, demand solid', 'Invest, with milestones to check progress.'],
  ['Demand uncertain', 'Phase it, lease, or outsource first; build later.'],
  ['A cheaper option meets the need', 'Expand the site, add shifts or outsource instead.'],
  ['Payback rests on one shaky assumption', 'Test that assumption before committing.'],
  ['In every case', 'Give the payback or return, the alternatives, the key assumption and the risks.']],
 nums: [['Payback', 'Upfront cost ÷ yearly profit or savings'], ['Return', 'Yearly profit ÷ upfront cost'], ['Breakeven use', 'Fixed costs ÷ unit margin ÷ capacity']],
 traps: ['Assuming full capacity on day one', 'Ignoring cheaper alternatives such as a second shift', 'A payback longer than the asset’s life', 'Testing only the base case']},

};
