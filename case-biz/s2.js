/* Stage 2: the classic case situations. Same fields as s1.js. */
{
const S2 = [

/* ---------------------------------------------------------------- */
{id: 'decline', st: 1, name: 'Profit decline', short: 'Profit is falling: find which driver moved, where, and why',
 one: 'The most common case of all. Profit fell, and the client wants to know why and what to do. Split the drop into its drivers, find where it’s concentrated, then find the cause behind the number before recommending anything.',
 L: [
  {h: 'The client’s real question is why, and what to do about it', nav: 'The question', p: [
   'A profit decline case asks two things: what caused the drop, and how to get profit back. The first half is diagnosis, and that’s where most of the marks are.',
   'Clarify before you build anything: how big is the drop, and over what period? Is it the whole company or one part? Are competitors seeing the same? What does success look like: last year’s profit, or a margin target?']},
  {h: 'Start with the profit tree, then check the market', nav: 'The tree', tree: `Why did profit fall?
  Revenue
    Price
    Volume
    Mix
  Costs
    Variable cost per unit
    Fixed costs
  Market
    Is the market shrinking?
    Are rivals hit too?`,
   p: 'The first two branches find which number moved. The market branch tells you whether the cause is inside the client or across the industry, which changes the fix.'},
  {h: 'Problems are concentrated, so segment before you dig', nav: 'Segment first', p: [
   'A 10% profit drop is rarely 10% everywhere. Usually one product, one region, one channel or one customer group is down sharply while the rest is fine.',
   'Split by whatever the business is organised around and find the piece that moved. Then run the profit tree on that piece only.']},
  {h: 'Most declines come from a short list of causes', nav: 'Usual causes', list: [
   ['A new or cheaper competitor', 'Lost volume, or price cuts to hold on to customers.'],
   ['Customers trading down', 'Same volume, cheaper mix.'],
   ['Input costs up', 'Materials, energy, wages or freight raise the variable cost per unit.'],
   ['A lost big customer or contract', 'A sudden volume drop in one segment.'],
   ['Capacity added ahead of demand', 'Fixed costs rose before the sales arrived.'],
   ['A shrinking market or a substitute', 'Everyone’s volume falls, as with printed newspapers.'],
   ['Internal slippage', 'Rising waste, discounts creeping up, an overhead that grew unnoticed.']]},
  {h: 'Five questions find the cause fast', nav: 'Questions to ask', list: [
   ['When did it start?', 'Then: what changed at that time? A rival, a price change, a new contract.'],
   ['Revenue or costs?', 'Then which driver within it.'],
   ['Where is it concentrated?', 'Product, region, channel, customer.'],
   ['Is it just us?', 'If competitors are down too, look at the market; if not, look inside.'],
   ['One-off or lasting?', 'A one-off hit, like a product recall, needs a different answer from a lasting shift.']]},
  {h: 'The recommendation fixes the cause, now and for the long term', nav: 'Recommendations', p: 'Give the quick fix and the lasting one, size each, and name the risks.', list: [
   ['Volume lost to a rival', 'Win back customers where it pays: target the segment and improve the offer. Avoid a blanket price cut.'],
   ['Price or mix down', 'Tighten discounting, push higher-margin products, reprice where the value supports it.'],
   ['Variable costs up', 'Renegotiate or switch suppliers, redesign the product, pass some of it on through price.'],
   ['Fixed costs up', 'Fill the capacity, sublet or close what isn’t needed, cut overheads.'],
   ['Market shrinking', 'Cut costs to match, move toward growing segments, or plan an orderly exit.']]},
  {h: 'Traps', nav: 'Traps', list: [
   ['Cutting costs to fix a revenue problem', 'Profit recovers on paper while the business keeps shrinking.'],
   ['Stopping at the number', '“Variable cost per unit rose” is a finding, not a cause. Ask why.'],
   ['Ignoring the market', 'If every competitor is down more, the client may be doing well.'],
   ['Walking the whole tree', 'Follow the branch that moved. Don’t test every box.']]},
 ],
 ways: [
  ['Profit tree, top down', 'Revenue or costs, then the driver, then the cause behind it.', 'Costs up → variable cost per unit up → packaging prices doubled.'],
  ['Segment first', 'Find the product, region or channel that moved, then run the tree on it.', 'Profit down $8M: frozen foods −$9M, everything else +$1M.'],
  ['Inside vs outside', 'Compare with competitors and the market to see whether the cause is the client’s own.', 'Rivals’ margins flat while the client’s fell: look inside.'],
  ['Timeline', 'Find when the drop started and what changed then.', 'Margins fell from March, when a new distributor contract began.'],
  ['Size each driver', 'Put a dollar figure on each driver so you chase the biggest.', 'Price −$1M, volume −$6M, costs −$1M: chase volume.']],
 ex: [{p: 'A regional bus company’s profit fell from $30M to $18M. Revenue is flat at $200M, and so are fares and passenger numbers. Fuel costs rose from $40M to $48M and maintenance from $20M to $24M. Everything else is unchanged.',
   s: ['Revenue is flat, so the whole $12M drop is in costs.', 'Fuel +$8M and maintenance +$4M: together the whole $12M.',
    'Passengers and routes are flat, so this isn’t volume: the cost of running each bus rose.',
    'Why? Fuel: higher diesel prices, or an older, thirstier fleet. Maintenance: an ageing fleet. An ageing fleet would explain both.',
    'Check competitors: if other bus firms saw similar fuel rises, it’s diesel prices; if not, it’s the fleet.'],
   a: 'A cost problem: two-thirds fuel, one-third maintenance. If the fleet is ageing, the case points to replacing the oldest buses; if it’s diesel prices, look at fuel contracts and fares.'}],
 gym: ['Percent change', 'Chained case math', 'Multiplying with zeros'],
 items: [
  {id: 'dc1', k: 'Best next question', p: 'A retailer’s profit fell 15% this year. You’ve confirmed that revenue fell and costs are flat.', q: 'What do you ask next?',
   o: [['Was it price, volume or mix, and in which stores?', 'Right. It splits the revenue drop into drivers and finds where it’s concentrated.'],
    ['How much do we pay store staff compared with rivals?', 'Costs are flat, so they aren’t the cause.'],
    ['Should we close the weakest stores to protect profit?', 'A solution before you know the cause.'],
    ['What is the CEO’s strategy for the next five years?', 'Too vague to locate the problem.']], a: 0,
   x: 'Once you know which half of the tree moved, go one level down (price, volume, mix) and segment (where).'},
  {id: 'dc2', k: 'Root cause', p: 'A frozen-food maker’s profit fell. Revenue and volume are flat, and its cost per unit rose 12%. Competitors report similar cost increases.', q: 'What’s the most likely cause?',
   o: [['A rise in an input cost that hit the whole industry', 'Right. Competitors are hit too, which points to the market (energy, packaging), not the client.'],
    ['The client’s factories have become less efficient', 'Then competitors wouldn’t see the same rise.'],
    ['A rival has been taking the client’s customers', 'Volume is flat.'],
    ['Heavier discounting to keep supermarket shelf space', 'Revenue and volume are both flat, so the price didn’t move.']], a: 0,
   x: 'Compare with competitors. If everyone is hit, look for a shared cause (input prices, regulation, demand); if only the client is, look inside.'},
  {id: 'dc3', k: 'Root cause', p: 'A hotel chain’s profit fell 20%. Its occupancy is steady, but its average room rate fell 8%. Rival hotels in the same cities kept their rates.', q: 'What’s the most likely story?',
   o: [['Something specific to the client, like dated rooms', 'Right. Only the client’s rate fell, so the cause is the client’s: it has been discounting or lost its premium position.'],
    ['Fewer travellers are visiting those cities this year', 'Occupancy is steady and rivals are unaffected.'],
    ['Higher staff costs across all the chain’s hotels', 'The data points to the room rate, a revenue driver.'],
    ['Too many new hotels opening across the market', 'Then rivals’ rates would have fallen too.']], a: 0,
   x: 'When only the client’s price fell, ask why customers won’t pay what they did: product quality, reviews, channel mix or discounting habits.'},
  {id: 'dc4', k: 'Build the tree', p: 'A gym chain’s profit fell.', q: 'Which belong near the top of your tree? Pick all that apply.',
   o: [['Revenue: members × average monthly fee', 'Right. One half of the profit tree.'], ['Costs: fixed (rent, equipment) and variable (towels, energy per visit)', 'Right. The other half.'],
    ['Market: is the gym market shrinking, or are rivals taking members?', 'Right. Tells you whether the cause is inside or outside.'],
    ['The chain’s plans to open gyms abroad next year', 'A future plan, not a cause of this year’s drop.'], ['A loyalty scheme for members', 'That’s a possible fix, not part of the diagnosis.']], a: [0, 1, 2],
   x: 'Diagnosis first: revenue, costs, market. Fixes come once you know the cause.'},
  {id: 'dc5', k: 'Root cause', p: 'A client says: “Our sales are up 10%, but we’re making less money than last year.”', q: 'Where does that point first?',
   o: [['Costs, or a shift to lower-margin sales', 'Right. Sales up and profit down means each sale earns less: costs rose or the mix got worse.'],
    ['Lost customers moving to cheaper competitors', 'Sales are up 10%.'],
    ['A shrinking market dragging down every player', 'Sales are up 10%.'],
    ['Too little advertising to keep sales growing', 'Nothing points to it, and sales are growing.']], a: 0,
   x: 'Revenue up and profit down: check costs (per unit and fixed) and margin mix (which products and customers grew).'},
  {id: 'dc6', k: 'The recommendation', p: 'Profit fell because a discount chain opened near 30 of the client’s 200 supermarkets and took a quarter of their shoppers. The other 170 stores are fine.', q: 'What’s the best recommendation?',
   o: [['Fight back store by store in the 30 affected areas', 'Right. Sharpen prices on the items shoppers compare, play up what the discounter lacks, and close any store that can’t cover its own costs.'],
    ['Cut prices 10% in all 200 stores to stop shoppers switching', 'It gives away margin in 170 stores that are fine.'],
    ['Do nothing: shoppers will drift back once the novelty fades', 'No evidence they will.'],
    ['Open a discount chain of our own to compete head-on', 'Big, slow and costly, and it doesn’t target the 30 stores.']], a: 0,
   x: 'Fit the fix to where the problem is. A local threat calls for a local response.'},
  {id: 'dc7', k: 'Root cause', p: 'An analyst finds that profit fell because packaging cost per unit rose 30%, and stops there.', q: 'What’s missing?',
   o: [['The reason packaging costs per unit went up', 'Right. Supplier prices, a new pack design, more waste or smaller orders: the number is a finding, and the cause is what you can act on.'],
    ['Nothing: the cause of the profit drop has been found', 'A higher cost per unit is a symptom. Different causes need different fixes.'],
    ['A look at revenue, in case sales also fell', 'Revenue has already been checked; the drop is in costs.'],
    ['A comparison with the share prices of the client’s rivals', 'Not relevant to the cause.']], a: 0,
   x: 'Keep asking “why?” until you reach something the client can change.'},
  {id: 'dc8', k: 'Best next question', p: 'A software firm’s profit fell. Its costs are flat, and its revenue fell 10%.', q: 'Which question gets to the cause fastest?',
   o: [['Losing customers, winning fewer, or less from each?', 'Right. The three parts of subscription revenue, each with a different fix.'],
    ['How many engineers do we employ, and has that grown?', 'Costs are flat, so that’s not where the drop is.'],
    ['What is the average margin for software firms like us?', 'Context, but it doesn’t locate the drop.'],
    ['Should we raise prices to make up the lost revenue?', 'A solution before a diagnosis.']], a: 0,
   x: 'For subscriptions, split revenue change into new customers, lost customers and spend per customer.'},
  {id: 'dc9', k: 'The recommendation', p: 'A paper mill’s profit keeps falling because demand for printing paper drops about 5% a year across the whole industry.', q: 'What’s the strongest answer?',
   o: [['Shrink capacity and shift toward packaging grades', 'Right. Cut capacity and costs to match demand, and shift toward growing products like packaging.'],
    ['Spend more on marketing to win back printing demand', 'Marketing can’t reverse an industry-wide shift.'],
    ['Cut prices to take share from other paper mills', 'A price war in a shrinking market hurts everyone.'],
    ['Build a newer, more efficient mill for printing paper', 'More capacity in a shrinking market.']], a: 0,
   x: 'When the whole market is shrinking, the fix is to resize, move to growing segments, or exit. Fighting the trend rarely works.'},
  {id: 'dc10', k: 'Root cause', p: 'A car-parts maker’s profit fell $10M. Volume fell 2%, prices and cost per unit were flat, and fixed costs rose $9M after it opened a new factory that runs a third full.', q: 'What’s the main cause?',
   o: [['Fixed costs from the new, mostly empty factory', 'Right. Fixed costs rose $9M ahead of the volume to fill it: $9M of the $10M drop.'],
    ['Lower prices to win business from rival parts makers', 'Prices were flat.'],
    ['Lost volume as car production slowed down', 'A 2% drop is small next to $9M of new fixed costs.'],
    ['Higher prices for steel and other raw materials', 'Cost per unit was flat.']], a: 0,
   x: 'Size each driver and chase the biggest. Capacity added before demand shows up as a fixed-cost problem.'},
  {id: 'dc11', k: 'Best next question', p: 'The client says: “Profit is down 12% this year.”', q: 'Which clarifying question is most useful before you build a tree?',
   o: [['Is it company-wide, and are our rivals hit too?', 'Right. It tells you where to look and whether the cause is inside or outside.'],
    ['How has our share price moved since the drop began?', 'Not linked to the cause.'],
    ['How many people do we employ, and in which teams?', 'Not yet useful.'],
    ['What would you like us to recommend at the end?', 'The client wants you to find out.']], a: 0,
   x: 'Two clarifying questions save the most time in a decline case: where, and is it just us?'},
 ],
 sorts: [{q: 'Is this cause inside the client, or across the market?', b: ['Inside the client', 'Across the market'], f: [
  ['Every airline’s fuel bill rose 30%', 1, 'All airlines face it: a market-wide cause.'],
  ['The client’s new billing system sent wrong invoices', 0, 'Only the client has this problem.'],
  ['A recession cut spending at restaurants', 1, 'Hits the whole restaurant market.'],
  ['The client’s top salesperson left with three big accounts', 0, 'Specific to the client.'],
  ['A new law capped fees for all banks', 1, 'Applies to every bank.'],
  ['The client’s factory had a two-month outage', 0, 'The client’s own operations.'],
  ['Streaming cut DVD sales for every studio', 1, 'A substitute hitting the whole market.'],
  ['The client raised prices while rivals held theirs', 0, 'The client’s own decision.']]}],
 g: [['driverProfit', {tot: 1}, 2], ['segment', {}, 2]]},

/* ---------------------------------------------------------------- */
{id: 'growth', st: 1, name: 'Revenue growth', short: 'How to grow: today’s customers, new customers, new products or acquisitions',
 one: 'The client wants more revenue, often a set amount by a set date. List the ways to grow, size each, and pick the few that reach the goal at acceptable cost and risk.',
 L: [
  {h: 'The client’s real question: how do we reach the target, and which way first?', nav: 'The question', p: [
   'A growth case is a choice among options. Pin down the target (how much, by when), whether it’s revenue or profit growth, and any limits: budget, appetite for risk, things the client won’t do.',
   'Then find the gap. If the current plan delivers 4% a year and the target is 10%, you need to find 6 more points a year.']},
  {h: 'Growth comes from four places', nav: 'The tree', tree: `Grow revenue
  Today’s customers
    Buy more often
    Spend more each time
    Pay higher prices
  New customers
    New segments
    New regions
    New channels
  New products
    Extensions of the range
    Neighbouring products
  Deals
    Buy a company
    Partner for access`,
   p: 'Work from the core outward. The nearer an option is to today’s business, the cheaper and safer it usually is.'},
  {h: 'The Ansoff grid ranks options by risk', nav: 'Ansoff grid', p: 'Ansoff is a common name for this two-by-two grid of products and markets.', list: [
   ['Market penetration', 'Today’s products to today’s customers: more share, more frequency. Lowest risk.'],
   ['Market development', 'Today’s products to new customers, regions or channels.'],
   ['Product development', 'New products for today’s customers.'],
   ['Diversification', 'New products for new customers. Highest risk; often done by acquisition.']]},
  {h: 'Judge every option on the same five tests', nav: 'Ranking options', list: [
   ['Size', 'How much revenue, and does it close the gap?'],
   ['Cost and margin', 'Growth bought at a loss isn’t worth having.'],
   ['Time', 'How soon does the revenue arrive?'],
   ['Risk', 'How sure are we it works, and what if it doesn’t?'],
   ['Fit', 'Does the client have the skills, brand and channels to win?']]},
  {h: 'Questions worth asking', nav: 'Questions to ask', list: [
   ['How fast is the market growing?', 'If it grows 3% and the target is 15%, the client must take share or move into new markets.'],
   ['Where is the client under-represented?', 'Segments, regions or channels where its share is low.'],
   ['What else do customers buy from others?', 'Neighbouring products that fit the brand.'],
   ['What have rivals done that worked?', 'Proven routes are cheaper to follow.'],
   ['What can the client afford?', 'Budget and risk appetite decide whether deals are on the table.']]},
  {h: 'A good recommendation is a short, sized portfolio', nav: 'Recommendations', p: [
   'Pick two or three options that together close the gap, with numbers: “More frequent visits add about 4 points and the new region about 5, so we reach 10% by year three.” Lead with quick wins, then the bigger bets.',
   'Name the risks (cannibalisation, execution, competitor reaction) and the next step to test each option.']},
  {h: 'Traps', nav: 'Traps', list: [
   ['Listing options without sizing them', 'Ten unsized ideas are worth less than two sized ones.'],
   ['Growth that destroys profit', 'Deep discounts or loss-making customers raise revenue and lower profit.'],
   ['Jumping to acquisitions', 'They’re expensive and risky. Check the core first.'],
   ['Ignoring the market’s own growth', 'Riding a fast market isn’t a strategy, and a slow market makes the target harder.']]},
 ],
 ways: [
  ['Close the gap', 'Target minus what the current plan delivers; fill the gap with sized options.', 'Target $150M, the plan reaches $130M: find $20M.'],
  ['Core outward', 'Use up the options with today’s customers and products before new ones.', 'Raise visit frequency before opening abroad.'],
  ['Customers × frequency × spend', 'Grow one factor and size it.', '+1 visit a year on 1M customers spending $20 a visit = +$20M.'],
  ['Ansoff grid', 'Sort options by how new the product and the market are; newer is riskier.', 'Selling insurance to a bank’s current customers: product development.'],
  ['Score the options', 'Size, cost, time, risk and fit for each, then choose.', 'Online channel: big and quick, but needs new skills.']],
 ex: [{p: 'A sandwich chain has 100 shops, each with $1M of revenue, and wants to grow revenue 20% in two years. Options: (a) open 10 new shops at $1M each; (b) a breakfast menu, adding $120K a shop; (c) delivery, adding $50K a shop.',
   s: ['Target: 20% of $100M = $20M more.', 'New shops: 10 × $1M = $10M.', 'Breakfast: 100 × $120K = $12M.', 'Delivery: 100 × $50K = $5M.',
    'Breakfast + new shops = $22M: enough. Breakfast + delivery = $17M: not quite.'],
   a: 'Breakfast first (the biggest, uses the shops it already has, cheap to test), plus 10 new shops: about $22M together. Check that breakfast brings new spending rather than shifting lunch customers.'}],
 gym: ['Growth and compounding', 'Percent of a number', 'Price × big volume'],
 items: [
  {id: 'gr1', k: 'Best next question', p: 'A client says: “We want to grow revenue.”', q: 'What do you ask first?',
   o: [['How much, by when, and revenue or profit?', 'Right. The target and the measure shape every option.'],
    ['Which new country should we enter first?', 'That jumps to one option before you know the target.'],
    ['Is there a competitor we could buy to grow faster?', 'Same problem: an option before the goal.'],
    ['How many products do we sell, and which sell best?', 'Useful later; the target comes first.']], a: 0,
   x: 'Pin down the target and the limits first. Then find the gap between the target and where the current plan leads.'},
  {id: 'gr2', k: 'Root cause', p: 'A client’s market grows 3% a year. Its target is 12% a year.', q: 'What does that tell you?',
   o: [['It must take share or go beyond its market', 'Right. The market gives only 3%; the other 9 points must come from share, new markets or new products.'],
    ['The target is easy if it simply keeps pace with the market', 'Keeping pace gives 3%, a quarter of the target.'],
    ['It should cut costs to free up money for growth', 'Cutting costs doesn’t grow revenue on its own.'],
    ['It must cut prices to win customers from rivals', 'One way to take share, but risky, and not the only way.']], a: 0,
   x: 'Compare the target with the market’s growth. The difference tells you how much must come from share gains, new markets or new products.'},
  {id: 'gr3', k: 'The recommendation', p: 'A client needs 15% more revenue in three years. Options: (a) a new region worth 9%, reached in year 3, high cost; (b) more frequent visits worth 5% in year 1, low cost; (c) a new product worth 7% in year 2, medium cost; (d) buying a rival worth 15% at once, at a very high price.', q: 'Which plan is strongest?',
   o: [['(b) and (c) first, then (a) by year 3', 'Right. Cheaper, lower-risk options first; together all three reach about 21%, a cushion if one disappoints.'],
    ['Only (d): it closes the whole gap at once', 'It does, but at a very high price and with integration risk, and it skips cheaper options.'],
    ['Only (a): it’s the biggest option without a deal', '9% doesn’t close the gap, and it’s the slowest and costliest.'],
    ['All four at once, to be sure of hitting the target', 'Spreads money and management thin and overshoots the target.']], a: 0,
   x: 'Build a portfolio that closes the gap with some margin for error, cheapest and safest first.'},
  {id: 'gr4', k: 'Root cause', p: 'A retailer grew revenue 25% by running deep discounts every weekend. Profit fell.', q: 'What happened?',
   o: [['The discounted sales earned too little margin', 'Right. Margins on the extra sales were too thin to make up for discounting sales it would have made anyway.'],
    ['Discounts lowered its costs, which pulled profit down', 'Discounts lower the price, not costs.'],
    ['Its fixed costs fell while sales were growing', 'That would raise profit.'],
    ['The market shrank while the client grew', 'Nothing says the market shrank, and it wouldn’t explain lower profit on higher sales.']], a: 0,
   x: 'Check that growth comes at a margin that adds profit. Discount-led growth often doesn’t.'},
  {id: 'gr5', k: 'Build the tree', p: 'A hotel chain wants more revenue from the hotels it already has.', q: 'Which levers belong in that branch? Pick all that apply.',
   o: [['Fill more rooms', 'Right. Occupancy.'], ['Raise the average room rate', 'Right. Price.'], ['Sell more to each guest: restaurant, spa, parking', 'Right. Spend per guest.'],
    ['Build hotels in new cities', 'That’s growth from new markets, not from today’s hotels.'], ['Cut housekeeping costs', 'A cost lever, not a revenue lever.']], a: [0, 1, 2],
   x: 'Revenue from existing capacity = rooms × occupancy × rate + other spend per guest.'},
  {id: 'gr6', k: 'Best next question', p: 'A snack maker wants growth from new products.', q: 'What do you ask first?',
   o: [['What do our customers buy elsewhere that fits us?', 'Right. It finds demand the client is well placed to serve with its brand, factories and shops.'],
    ['How many factories do we have, and how full are they?', 'Part of the fit question, but demand comes first.'],
    ['What is the cheapest new product we could make?', 'Cost before demand.'],
    ['Should we buy a competitor with a wider range?', 'A different route to growth.']], a: 0,
   x: 'For new products, start from customer demand, then test fit with the client’s capabilities and channels.'},
  {id: 'gr7', k: 'The recommendation', p: 'A dental-clinic group must double its revenue in three years. Its market grows 4% a year and is made up of many small independent clinics.', q: 'Which route is most realistic?',
   o: [['Buy up independent clinics and integrate them', 'Right. A fragmented market makes acquisitions the fastest way to double, while lifting revenue per clinic.'],
    ['Rely on market growth and steady price rises', '4% a year gives about 12% in three years, far from double.'],
    ['Double prices across all the group’s clinics', 'Patients would leave.'],
    ['Open one large flagship clinic in the capital', 'Far too small to double the group.']], a: 0,
   x: 'When the target is far above market growth, the route is share gain or acquisitions. Fragmented markets make acquisitions practical.'},
  {id: 'gr8', k: 'Run the numbers', p: 'A café chain has 2M customers who visit 10 times a year and spend $8 a visit: $160M of revenue.', q: 'Which adds the most revenue?',
   o: [['One extra visit a year per customer', 'Right. 2M × 1 × $8 = +$16M.'], ['50¢ more per visit', '2M × 10 × $0.50 = +$10M.'],
    ['100,000 new customers', '100K × 10 × $8 = +$8M.'], ['A 5% price rise with no loss of visits', '5% × $160M = +$8M.']], a: 0,
   x: 'Size each lever on the same base. Then weigh cost and risk: price rises can lose visits; new customers cost money to win.'},
  {id: 'gr9', k: 'Root cause', p: 'A software company grows revenue 30% a year, but a quarter of its customers cancel each year.', q: 'What’s the risk?',
   o: [['High churn makes each point of growth costly', 'Right. It must replace a quarter of its customers each year before growing at all; keeping customers is cheaper growth.'],
    ['None: 30% a year is excellent growth', 'It ignores how much selling just replaces lost customers.'],
    ['Its prices are too low for the value it offers', 'Nothing points to that.'],
    ['It has more customers than its team can support', 'Not a risk shown here.']], a: 0,
   x: 'Check retention before celebrating growth. Cutting churn is often the cheapest growth lever.'},
  {id: 'gr10', k: 'The recommendation', p: 'A client wants to grow by entering five new countries at once.', q: 'What’s the best advice?',
   o: [['Prove it in one or two countries first', 'Right. Pick the countries with the best size and fit, learn, then roll out.'],
    ['Go for all five at once to grow as fast as possible', 'It spreads money and management thin and multiplies the risk.'],
    ['Never expand abroad; grow only at home', 'Too absolute: some markets may be very attractive.'],
    ['Enter only the biggest country, whatever the fit', 'Size without fit often fails.']], a: 0,
   x: 'Sequence growth bets: test, learn, then scale.'},
 ],
 sorts: [{q: 'Which kind of growth is this?', b: ['Same products, same customers', 'Same products, new customers', 'New products, same customers', 'New products, new customers'], f: [
  ['A bank sells home insurance to its current-account customers', 2, 'A new product for customers it already has: product development.'],
  ['A coffee chain opens shops in a new country', 1, 'Same coffee, new customers: market development.'],
  ['A gym runs a referral offer to sign up more local members', 0, 'More of the same service to the same market: market penetration.'],
  ['A toy maker opens a chain of hotels', 3, 'New product, new customers: diversification.'],
  ['A cereal brand starts selling in petrol-station shops', 1, 'A new channel reaches new buyers: market development.'],
  ['A software firm adds a payroll tool for its accounting customers', 2, 'New product, same customers: product development.'],
  ['A pizza chain’s loyalty scheme gets customers to order more often', 0, 'Same products, same customers, more often: market penetration.'],
  ['A drinks maker sells to schools and offices for the first time', 1, 'Same drinks, new customer groups: market development.'],
  ['A phone maker launches a bank', 3, 'New product in a new market: diversification.'],
  ['A cinema sells more snacks to its film-goers', 0, 'Same products, same customers: market penetration.']]}],
 g: [['lever', {}, 2]]},

/* ---------------------------------------------------------------- */
{id: 'cut', st: 1, name: 'Cost cutting', short: 'Cut costs without hurting the business: where the money goes and which levers work',
 one: 'The client needs costs down, often by a set percentage. Map where the money goes, focus on the big lines, use the right lever for each, and protect what customers pay for.',
 L: [
  {h: 'The client’s real question: where can we take out X% without damaging the business?', nav: 'The question', p: [
   'Clarify the target (how much, by when), why now (a profit drop, a rival with lower costs, a downturn) and what’s off limits (layoffs, closing sites, quality).',
   'Then map the costs before suggesting cuts: you can’t rank what you haven’t sized.']},
  {h: 'Map the costs by where the money goes', nav: 'The tree', tree: `Cut costs
  Cost of goods sold
    Materials and parts
    Direct labour
    Factory overhead
  Operating expenses
    Sales and marketing
    Head office and admin
    IT and property`,
   p: 'Size each line as a share of total costs, then start with the biggest. A 5% saving on a line that is half of costs beats a 50% saving on a line that is 2%.'},
  {h: 'Four levers work on almost any cost', nav: 'The levers', list: [
   ['Pay less', 'Renegotiate, combine purchases across sites for volume discounts, switch suppliers, change the specification.'],
   ['Use less', 'Cut waste, scrap and rework; redesign the product to use fewer or cheaper parts.'],
   ['Do it differently', 'Automate, outsource to a specialist, move work to cheaper locations, share services across units.'],
   ['Stop doing it', 'Drop low-value products, reports, sites or customers that cost more than they bring in.']]},
  {h: 'Benchmarks show where the fat is', nav: 'Benchmarks', p: [
   'Compare each line, as a % of revenue or per unit, with competitors, with the client’s best site and with its own past. A line far above the benchmark is the first place to look.',
   'Internal benchmarks are often the most persuasive: if the best plant makes a unit for $40 and the worst for $55, the gap is proven achievable.']},
  {h: 'Questions worth asking', nav: 'Questions to ask', list: [
   ['What’s the cost breakdown?', 'Which lines are biggest, and which have grown fastest?'],
   ['How do we compare?', 'With competitors, our best site, last year.'],
   ['What drives each cost?', 'Volume, headcount, number of products, number of sites.'],
   ['What do customers value?', 'Protect the costs that win sales.'],
   ['One-off or lasting?', 'A recurring saving is worth far more than a one-off.']]},
  {h: 'A good recommendation is a sized list of savings, with risks', nav: 'Recommendations', p: [
   'Show where the target comes from: “Purchasing 3%, fewer product variants 2%, shared back office 1%: 6% in total.” Separate quick wins (renegotiation) from slower structural moves (closing a site).',
   'Name what could go wrong: quality, morale, customer service, and the one-off cost of making the change.']},
  {h: 'Traps', nav: 'Traps', list: [
   ['Cutting across the board', 'Every department −10% punishes lean teams and spares the waste.'],
   ['Cutting what customers pay for', 'Slashing service or quality can lose more revenue than it saves.'],
   ['Chasing small lines', 'A big cut on a tiny line barely moves total costs.'],
   ['Ignoring the one-off cost', 'Severance, moving costs and new systems eat into the first year’s saving.']]},
 ],
 ways: [
  ['Biggest lines first', 'Rank costs by size and start at the top.', 'Materials are 55% of costs: a 5% saving there is 2.75% of the total.'],
  ['Benchmark', 'Compare each line with rivals, the best internal site, or the past.', 'Plant A spends $12 a unit on labour, Plant B $9.'],
  ['Pay less, use less, do it differently, stop', 'Run each big line through the four levers.', 'Packaging: renegotiate (pay less), lighter boxes (use less).'],
  ['Follow the cost driver', 'Find what makes the cost go up, and attack that.', 'Warehouse costs track the number of product variants: cut variants.'],
  ['Zero-based', 'Ask what each activity would cost if you built it from scratch today.', 'Do we need eight regional offices, or three?']],
 ex: [{p: 'A furniture maker must cut total costs of $200M by 5%, which is $10M. Costs: materials $90M, factory labour $50M, logistics $20M, sales and marketing $25M, head office $15M. Ideas: renegotiate wood and fabric (−6% of materials), automate sanding (−10% of labour), cut head office by 30%.',
   s: ['Materials: 6% × $90M = $5.4M.', 'Labour: 10% × $50M = $5M.', 'Head office: 30% × $15M = $4.5M, but a 30% cut is aggressive.', 'Materials + labour = $10.4M: hits the target without touching head office.'],
   a: 'Lead with materials and automation ($10.4M), and keep head office as a backup, because a 30% cut is hard to make stick. Risks: the upfront cost of automation, and keeping quality steady with cheaper fabric.'}],
 gym: ['Percent of a number', 'What percent is it?', 'Adding'],
 items: [
  {id: 'cc1', k: 'Best next question', p: 'The CEO says: “Cut costs by 10%.”', q: 'What do you ask first?',
   o: [['Why now, by when, and what’s off limits?', 'Right. Goal and limits first, then the map of costs.'],
    ['Shall we lay off 10% of staff across the business?', 'A solution before you know where the costs are.'],
    ['Who are our main competitors in each market?', 'Useful later, for benchmarks.'],
    ['What was our revenue last year, and the year before?', 'Context, but it doesn’t locate the costs.']], a: 0,
   x: 'Understand the target and the limits, then map the costs. Cuts come last.'},
  {id: 'cc2', k: 'The recommendation', p: 'A manager proposes cutting every department’s budget by 10%.', q: 'What’s the main problem with that?',
   o: [['It cuts lean and wasteful teams by the same amount', 'Right. It treats lean and bloated teams alike, and may cut costs customers value.'],
    ['Nothing: it shares the pain fairly across the business', 'Fair isn’t the same as smart.'],
    ['10% is always too deep a cut for one year', 'It may be the right total; the problem is how it’s spread.'],
    ['It will take too long to agree with every department', 'Speed isn’t the main issue.']], a: 0,
   x: 'Cut where costs are high against benchmarks, and protect what drives revenue.'},
  {id: 'cc3', k: 'Run the numbers', p: 'Materials are 60% of a factory’s costs; head office is 5%.', q: 'Which saves more: 5% off materials, or 40% off head office?',
   o: [['5% off the materials bill', 'Right. 5% × 60% = 3% of total costs; 40% × 5% = 2%.'],
    ['40% off head office', 'A big cut on a small line: only 2% of the total.'],
    ['They save about the same', '3% against 2%.'],
    ['Can’t tell without knowing revenue', 'You can, as shares of total cost.']], a: 0,
   x: 'Multiply the % cut by the line’s share of costs. Big lines win even with modest cuts.'},
  {id: 'cc4', k: 'Best next question', p: 'Plant A makes a unit for $40. Plant B makes the same unit for $55.', q: 'What’s the best next step?',
   o: [['Find out what Plant A does differently', 'Right. An internal gap is proven achievable: find out whether Plant B can copy it.'],
    ['Close Plant B and move its work to Plant A', 'Premature: the gap might be fixable, or B may serve customers A can’t.'],
    ['Charge more for the units Plant B makes', 'Customers pay the same for the same unit.'],
    ['Ignore it: plants always differ a little', 'A $15 gap is the most credible saving you have.']], a: 0,
   x: 'Internal benchmarks are the most persuasive evidence for savings: the best site shows what’s possible.'},
  {id: 'cc5', k: 'Root cause', p: 'A retailer cut store staff by 20% to save costs. Six months later, profit is lower than before.', q: 'What most likely happened?',
   o: [['Sales fell by more than the staff cut saved', 'Right. Service and stocked shelves suffered, and customers went elsewhere.'],
    ['Staff costs rose again as stores hired temps', 'Nothing says so; the cut saved money.'],
    ['The cut was too small to make a difference', 'Profit fell, so a bigger cut would likely have hurt more.'],
    ['Rents rose across the chain at the same time', 'Nothing suggests it.']], a: 0,
   x: 'Check what a cost buys before cutting it. Store staff drive sales.'},
  {id: 'cc6', k: 'Build the tree', p: 'You’re looking for savings in a hospital’s costs.', q: 'Which are sound top-level branches? Pick all that apply.',
   o: [['Staff', 'Right. Usually the largest cost.'], ['Medical supplies and drugs', 'Right. A distinct cost category.'], ['Buildings, equipment and energy', 'Right. The rest of the cost base.'],
    ['Nurses', 'Nurses are part of staff, so this overlaps.'], ['Waste', 'Waste is a lever that cuts across every branch, not a category of cost.']], a: [0, 1, 2],
   x: 'Top-level branches should cover every cost once, without overlaps. Levers like waste come later.'},
  {id: 'cc7', k: 'The recommendation', p: 'A software firm’s costs: engineers 45%, sales 30%, cloud hosting 15%, offices 10%. It must cut 8%. Hosting costs could fall 30% by committing to capacity in advance, and its sales commissions are above industry norms.', q: 'Which plan is best?',
   o: [['Cut hosting and commission costs, and spare the engineers', 'Right. Hosting saves 4.5% of costs and commissions come down to industry norms, while the engineers who build the product are protected.'],
    ['Cut the engineering team by 20% to hit the target in one move', 'That saves 9% but damages the product.'],
    ['Close the offices and move everyone to working from home', 'A big one-off cost, and staff still need places to work.'],
    ['Cut every cost line by 8% so each team shares the work', 'Across the board: it ignores where the clear savings are.']], a: 0,
   x: 'Use the specific evidence (hosting price, commissions above norms) before cutting the capabilities that win customers.'},
  {id: 'cc8', k: 'Root cause', p: 'A bakery’s ingredient cost per loaf rose 15%, but flour and butter prices didn’t change.', q: 'Where do you look?',
   o: [['Waste, portion sizes and recipes', 'Right. Same prices but more cost per loaf means more ingredients per loaf sold: waste, bigger portions or recipe changes.'],
    ['Supplier prices for flour and butter', 'They didn’t change.'],
    ['Rent and energy at the bakery', 'Neither is an ingredient cost.'],
    ['Fewer customers coming in each day', 'Fewer sales don’t change ingredients per loaf, unless more are thrown away.']], a: 0,
   x: 'Cost per unit = price of inputs × amount of inputs per unit. If prices are flat, look at the amount.'},
  {id: 'cc9', k: 'Best next question', p: 'A bank wants to cut branch costs.', q: 'Which question matters most?',
   o: [['How is each branch used, and what if it closed?', 'Right. It weighs the saving against the customers you might lose.'],
    ['How many cash machines does each branch have?', 'A detail.'],
    ['Can we cut every branch’s staff by the same amount?', 'Across the board again.'],
    ['When were the branches built, and who owns them?', 'Not what decides the saving.']], a: 0,
   x: 'For cuts that customers notice, test the revenue at risk as well as the saving.'},
  {id: 'cc10', k: 'The recommendation', p: 'A distributor must cut costs. Customers say they choose it for fast delivery.', q: 'Which cut is riskiest?',
   o: [['Fewer delivery vans and drivers', 'Right, it’s the riskiest: it hits the reason customers choose the client.'],
    ['Renegotiating office leases', 'Customers never see it.'], ['Combining purchasing across regions', 'Invisible to customers.'],
    ['Fewer internal reports and meetings', 'No effect on customers.']], a: 0,
   x: 'Protect the costs behind what customers value. Cut where they won’t notice.'},
 ],
 sorts: [{q: 'Which lever is this?', b: ['Pay less', 'Use less', 'Do it differently', 'Stop doing it'], f: [
  ['Combine three sites’ packaging orders to win a volume discount', 0, 'Same packaging, lower price.'],
  ['Redesign a chair to use two fewer screws', 1, 'Fewer parts per unit.'],
  ['Move payroll for all units into one shared centre', 2, 'Same work done a different way.'],
  ['Drop 300 slow-selling product variants', 3, 'Stops an activity that costs more than it earns.'],
  ['Switch to a cheaper grade of steel that meets the same standard', 0, 'Same need, lower price per tonne.'],
  ['Cut scrap on the production line from 8% to 3%', 1, 'Less material wasted per good unit.'],
  ['Use robots for welding', 2, 'Automation: the same task done differently.'],
  ['Close a loss-making regional office', 3, 'Stops doing it altogether.'],
  ['Renegotiate the office lease at renewal', 0, 'Same space, lower price.'],
  ['Turn warehouse heating down at night', 1, 'Less energy used.'],
  ['Outsource IT support to a specialist', 2, 'Done by someone else, more cheaply.'],
  ['Stop printing monthly reports nobody reads', 3, 'Stops a low-value activity.']]}],
 g: [['costCut', {}, 2]]},

/* ---------------------------------------------------------------- */
{id: 'pricing', st: 1, name: 'Pricing', short: 'Set or change a price: the cost floor, competitor reference and value ceiling',
 one: 'Pricing cases ask what to charge for something new, or whether to change a price. The price sits between a floor (cost) and a ceiling (value to the customer); competitors show where buyers will compare.',
 L: [
  {h: 'The client’s real question: what price earns the most profit, not the most revenue?', nav: 'The question', p: [
   'Clarify the goal first. Most clients want profit, but some want share, to fill capacity, or to keep a rival out. The right price depends on which.',
   'Then pin down what is being priced: a new product, a change to an existing price, or a whole price structure.']},
  {h: 'Every price sits between a floor and a ceiling', nav: 'The tree', tree: `Set the price
  Cost: the floor
    Variable cost per unit
    Fixed costs to recover
  Competitors: the reference
    Prices of similar products
    How they will react
  Value: the ceiling
    The customer’s next best option
    The extra value we offer`,
   p: 'Below the floor every sale loses money. Above the ceiling customers walk. The decision is about where to sit in between.'},
  {h: 'Value-based pricing starts from the customer’s next best option', nav: 'Value-based', p: [
   'Ask what the customer would do without your product and what that costs them. Add the value of what makes yours better (time saved, lower running costs, more output), then keep part of that value for the customer so switching is worth it.',
   'Example: a machine part lasts twice as long as the $100 part customers buy now, and each replacement costs $200 of downtime. Over the same period the old route costs 2 × ($100 + $200) = $600. Yours costs its price plus one $200 downtime, so customers break even at $400. Price below that, say $300, so switching pays.']},
  {h: 'Every price change trades margin against volume', nav: 'Changing a price', list: [
   ['A price cut', 'Volume must rise enough to make up the margin lost on every unit. A 10% cut on a 30% margin needs 50% more volume to break even.'],
   ['A price rise', 'With thin margins, volume can fall a long way before profit drops. A 10% rise on a 30% margin breaks even even if volume falls 25%.'],
   ['Price sensitivity', 'Necessities, no substitutes and small purchases mean buyers react less; luxuries, many substitutes and big purchases mean they react more.'],
   ['Competitor reaction', 'A cut that rivals match wins no volume and lowers everyone’s margin.']]},
  {h: 'The price structure matters as much as the price level', nav: 'Structure', list: [
   ['Tiers', 'Good, better and best options let customers pay what it’s worth to them.'],
   ['Bundles', 'Combine products to raise the total sale, such as phone, broadband and TV.'],
   ['Subscription or pay per use', 'A flat monthly fee, or a charge for each use.'],
   ['Discounts', 'For volume, early payment or promotions. Watch they don’t become permanent.'],
   ['Razor and blades', 'A cheap device with profitable refills: printers and ink, coffee machines and pods.']]},
  {h: 'Questions worth asking', nav: 'Questions to ask', list: [
   ['What’s the goal?', 'Profit, share, filling capacity or keeping rivals out.'],
   ['What does each unit cost us?', 'The floor.'],
   ['What would customers use instead, and what does it cost them?', 'The ceiling.'],
   ['What do rivals charge, and how will they react?', 'The reference point, and the risk.'],
   ['Do segments value it differently?', 'Then consider tiers or prices by segment.']]},
  {h: 'Traps', nav: 'Traps', list: [
   ['Cost-plus by default', 'Pricing at cost + 20% ignores what customers would pay.'],
   ['Judging by revenue', 'A cut can raise revenue and still lower profit.'],
   ['Forgetting that rivals respond', 'Assume they’ll match a cut that hurts them.'],
   ['One price for everyone', 'Segments often value the product very differently.']]},
 ],
 ways: [
  ['Floor, reference, ceiling', 'Find cost, competitor price and customer value; price in the gap.', 'Cost $20, rivals $45, value to customer $70: price around $50–55.'],
  ['Next best alternative', 'Price against what the customer would do instead, plus the extra value.', 'Saves a plumber 2 hours at $60 an hour: worth up to $120 more than the old tool.'],
  ['Breakeven volume', 'For a price change, find the volume change that keeps profit flat.', 'A 10% cut on a 40% margin: volume must rise 10 ÷ 30 = 33%.'],
  ['Segment', 'Charge differently for customers who value it differently.', 'Business travellers and holidaymakers on the same flight.'],
  ['War-game the reaction', 'Ask what rivals will do, and price with that in mind.', 'If rivals match, a cut wins nothing.']],
 ex: [{p: 'A gym charges $50 a month and has 2,000 members. Each member costs $10 a month to serve. A rival opens nearby, and the manager wants to cut the price to $40 to keep members. How many members would the gym need to keep profit flat?',
   s: ['Margin now: $50 − $10 = $40 a member; × 2,000 = $80,000 a month.', 'At $40 the margin is $30 a member.',
    'Members needed: $80,000 ÷ $30 ≈ 2,667: a third more than today.', 'So the cut only works if it adds about 667 members, not just keeps the 2,000.'],
   a: 'Cutting to $40 only pays if membership grows by a third. To keep members, target the ones at risk (a loyalty offer, a cheaper off-peak tier) instead of cutting the price for everyone.'}],
 gym: ['Percent change', 'Working backwards', 'Dividing with zeros', 'Fractions as percents'],
 items: [
  {id: 'pc1', k: 'Best next question', p: 'A client asks: “What price should we charge for our new product?”', q: 'What do you ask first?',
   o: [['What’s the goal, and what would buyers use instead?', 'Right. The goal sets the target; the alternative sets the ceiling.'],
    ['What does it cost us to make each unit?', 'Needed, but it gives only the floor.'],
    ['Should we price it at cost plus 20%, like our others?', 'Cost-plus ignores value to the customer.'],
    ['How big is the marketing budget for the launch?', 'Not what sets the price.']], a: 0,
   x: 'Start with the goal and the customer’s alternative. Cost is the floor, not the answer.'},
  {id: 'pc2', k: 'Run the numbers', p: 'A product sells for $100 with a $60 variable cost. The client is weighing a 10% price cut.', q: 'How much must volume rise to keep profit flat?',
   o: [['+33%', 'Right. The margin falls from $40 to $30, so volume must rise by 40 ÷ 30 = 1.33×.'], ['+10%', 'That ignores the thinner margin on every unit.'],
    ['+25%', 'That divides the $10 cut by the old $40 margin. Divide by the new $30 margin instead.'], ['+50%', 'That would be right on a 30% margin, not 40%.']], a: 0,
   x: 'Volume needed = old margin ÷ new margin − 1. Thin margins make cuts very expensive.'},
  {id: 'pc3', k: 'Root cause', p: 'An airline cut fares 15% to win passengers. Rivals matched within a week.', q: 'What’s the likely result?',
   o: [['Same passengers, lower fares, less profit', 'Right. A matched cut wins no share and lowers every airline’s margin.'],
    ['More passengers for the airline that cut first', 'Rivals matched, so there’s no reason to switch.'],
    ['Higher profit all round from fuller planes', 'Lower fares on similar volume mean less profit.'],
    ['Rivals lose share to the airline that moved first', 'They matched.']], a: 0,
   x: 'Before cutting, ask whether rivals will match. If they will, the cut only moves money to customers.'},
  {id: 'pc4', k: 'Run the numbers', p: 'A new industrial pump uses $3,000 less electricity a year than the $10,000 pump customers buy now. Both last 5 years.', q: 'Roughly what’s the most a customer should pay?',
   o: [['About $25,000 over the pump’s five-year life', 'Right. The $10,000 they pay now plus $15,000 of savings over five years. That’s the ceiling; price below it so switching pays.'],
    ['$10,000, the same as the pump they use now', 'That ignores $15,000 of savings.'],
    ['$13,000: the old price plus one year of savings', 'The savings last five years.'],
    ['$40,000: four times the price of the old pump', 'Nothing supports that.']], a: 0,
   x: 'Value ceiling = price of the alternative + the extra value over its life. Then keep part of that for the customer.'},
  {id: 'pc5', k: 'The recommendation', p: 'A software firm sells one plan at $30 a month. Small firms say it’s too expensive; large firms say they’d pay more for extra features.', q: 'What’s the best move?',
   o: [['Add a basic tier and a premium tier', 'Right. A basic plan for small firms and a premium plan with extra features for large ones: each pays what it’s worth to them.'],
    ['Cut the price to $20 for everyone', 'Gives away money from large firms willing to pay more.'],
    ['Raise the price to $40 for everyone', 'Loses small firms.'],
    ['Keep one simple price for all customers', 'Leaves money and customers on the table.']], a: 0,
   x: 'When segments value a product differently, a single price is almost always wrong. Tiers capture more of each segment.'},
  {id: 'pc6', k: 'Root cause', p: 'A coffee chain raised prices 8%. Visits fell 2%, and profit rose.', q: 'Why did profit rise?',
   o: [['Its customers aren’t very sensitive to price', 'Right. The extra margin on each cup outweighed the few lost visits; revenue rose about 6%.'],
    ['Its costs went up, which pushed profit higher', 'Higher costs lower profit.'],
    ['More customers came in after the rise', 'Visits fell.'],
    ['Revenue fell, but costs fell faster', 'Revenue rose: 1.08 × 0.98 ≈ 1.06.']], a: 0,
   x: 'When buyers react little to price, a rise drops almost straight to profit.'},
  {id: 'pc7', k: 'Best next question', p: 'A manufacturer wants to raise prices 5%.', q: 'What do you ask first?',
   o: [['Who could switch, and will rivals follow?', 'Right. The reaction decides whether the rise adds profit.'],
    ['How much revenue will we gain at today’s volume?', 'That assumes no customer reacts.'],
    ['Should we raise it 10% instead, to be safe?', 'Premature.'],
    ['What did we charge five years ago, and why?', 'History matters less than how buyers react now.']], a: 0,
   x: 'For a price rise, the key unknowns are how much volume you lose and whether rivals follow.'},
  {id: 'pc8', k: 'The recommendation', p: 'A coffee-machine maker sells machines at $200 that cost $180 to make, and pods at 80¢ that cost 20¢. A rival sells machines at $120.', q: 'What’s the strongest pricing move?',
   o: [['Sell machines cheaply and profit on the pods', 'Right. Cut the machine price, even close to cost, and earn the profit on pods, as long as only its own pods fit.'],
    ['Raise the machine price to signal better quality', 'That loses buyers to the cheaper rival.'],
    ['Cut pod prices to 20¢ to win customers', 'Gives away the main source of profit.'],
    ['Machines at $120 and pods at $2 to make up the loss', '$120 loses $60 a machine, and $2 pods could drive customers away.']], a: 0,
   x: 'Look at the whole customer lifetime, not one product. Where refills earn the profit, the device can be priced to win the customer.'},
  {id: 'pc9', k: 'Root cause', p: 'A client priced a new gadget at cost plus 20%. It sold out in a day, and resellers are selling it at twice the price.', q: 'What does this tell you?',
   o: [['Its price was far below what buyers would pay', 'Right. Resellers are capturing the value the client left on the table.'],
    ['The price was right: it sold out in a day', 'Selling out at half the resale price means it was under-priced.'],
    ['The client’s costs are too high for the product', 'Not related.'],
    ['Demand is weak, so resellers will soon cut prices', 'The opposite: demand is strong.']], a: 0,
   x: 'Cost-plus ignores value. A sell-out and a resale premium are signs the price was too low.'},
  {id: 'pc10', k: 'Run the numbers', p: 'A product sells for $50 with a $35 variable cost. The client plans a 10% price rise.', q: 'How much volume can it lose before profit falls?',
   o: [['Up to 25%', 'Right. The margin rises from $15 to $20, so 15 ÷ 20 = 75% of the volume earns the same profit.'], ['10%', 'That’s the size of the rise, not the volume it can lose.'],
    ['33%', 'That divides the $5 rise by the old $15 margin; divide by the new $20 margin.'], ['50%', 'Nothing supports that.']], a: 0,
   x: 'Volume you can lose = rise ÷ (old margin + rise). Thin margins make rises attractive.'},
 ],
 sorts: [{q: 'Will buyers be more or less sensitive to price here?', b: ['More sensitive', 'Less sensitive'], f: [
  ['Petrol at stations along the same road', 0, 'Identical product, easy to compare: very sensitive.'],
  ['A life-saving drug with no alternative', 1, 'No substitute: little sensitivity.'],
  ['A family choosing between two similar airlines for a holiday', 0, 'Similar products, comparison sites, a big spend.'],
  ['Salt', 1, 'A tiny share of the budget.'],
  ['A business traveller booking a flight for tomorrow', 1, 'Must travel, and the company pays.'],
  ['A new car', 0, 'A big purchase with many options.'],
  ['A spare part needed to restart a stopped factory line', 1, 'Every hour of downtime costs far more than the part.'],
  ['Bottled water with five brands side by side on the shelf', 0, 'Easy to compare, easy to switch.'],
  ['Software a company’s whole workflow runs on', 1, 'Switching is costly and risky.'],
  ['A takeaway pizza when three shops deliver to you', 0, 'Close substitutes one tap away.']]}],
 g: [['priceCut', {}, 2]]},

/* ---------------------------------------------------------------- */
{id: 'entry', st: 1, name: 'Market entry', short: 'Should we enter this market, and if so how: build, buy or partner?',
 one: 'The client is weighing a new market: a new country, a new customer group or a new industry. Answer two questions: is the market attractive, and can the client win in it profitably? Then decide how to get in.',
 L: [
  {h: 'The client’s real question: should we enter, and how?', nav: 'The question', p: [
   'Clarify why the client wants to enter (growth, following a customer, using spare capacity), what success looks like (revenue, share, payback) and how much it can invest.',
   'A good answer is a clear yes or no, with the entry route, the conditions that make it work, and the risks.']},
  {h: 'Four branches: the market, the client’s edge, the money, the route', nav: 'The tree', tree: `Should we enter?
  The market
    Size and growth
    Profitability
    Competitors and shares
    Barriers to entry
  Our ability to win
    What customers value
    Our edge
    What we lack
  The economics
    Investment needed
    Expected share and margin
    Breakeven and payback
  How to enter
    Build our own
    Buy a player
    Partner`,
   p: 'Answer each branch with numbers where you can. A market can be attractive and still be wrong for this client.'},
  {h: 'Three ways in, each with a trade-off', nav: 'Build, buy, partner', p: 'Choose by how fast the client needs to be in, how much it can spend, how much local know-how it needs and how much control matters.', list: [
   ['Build', 'Full control and no purchase premium, but slow, and the client must learn the market itself.'],
   ['Buy', 'Fast, with customers, brand and licences from day one, but expensive and hard to integrate.'],
   ['Partner (joint venture, licensing, distributor)', 'Cheap, quick access to local know-how, but shared profits and less control.']]},
  {h: 'Barriers decide how hard it is to get in', nav: 'Barriers', list: [
   ['Capital', 'Plants, networks and fleets cost a lot before the first sale.'],
   ['Regulation and licences', 'Banking, telecoms, healthcare, airlines.'],
   ['Brand and loyalty', 'It’s hard to win buyers from trusted names.'],
   ['Scale', 'Incumbents’ lower unit costs make it hard for a small newcomer to compete.'],
   ['Access to channels', 'Shelf space, distributors, app stores.'],
   ['Incumbents’ reaction', 'Expect price cuts and lobbying when you arrive.']]},
  {h: 'Questions worth asking', nav: 'Questions to ask', list: [
   ['Why this market, why now?', 'What changed to make it attractive?'],
   ['How big, how fast, how profitable?', 'And which segments?'],
   ['Who’s there, and how will they react?', 'Shares, strengths, likely response.'],
   ['Why would customers switch to us?', 'Our edge, in their terms.'],
   ['What share can we realistically win, and when do we break even?', 'And how much is at risk if it fails?']]},
  {h: 'Traps', nav: 'Traps', list: [
   ['A big market isn’t enough', 'Without an edge, the client is one more player in a crowded field.'],
   ['Optimistic share', 'Winning 20% of a market in year one is rare. Ramp it up over years.'],
   ['Forgetting the incumbents', 'They will cut prices or lock in customers when you arrive.'],
   ['Ignoring the route', 'The right answer is often yes, but by partnering.']]},
 ],
 ways: [
  ['Market, ability, economics, route', 'The four-branch tree above.', 'Big, growing market; the client has the brand but no local distribution; payback 4 years; partner with a distributor.'],
  ['Size it two ways', 'Top-down from population, bottom-up from outlets or customers, then compare.', '50M people × 20% users × $100 = $1B; check against 5,000 shops × $200K.'],
  ['Ramp up the share', 'Small in year 1, growing toward a steady share; find breakeven from that.', '2% → 5% → 8% share over three years.'],
  ['Payback', 'Upfront investment ÷ yearly profit once established.', '$60M ÷ $15M a year = 4 years.'],
  ['Compare build, buy, partner', 'Speed, cost, control and know-how for each.', 'Licences take 3 years to get: buy a licensed player.']],
 ex: [{p: 'A coffee chain is weighing a city of 5M people. About 40% of adults buy coffee out, an average of 3 times a week at $4. The client thinks it could win 5% of that spending. Opening 50 shops would cost $25M; each shop would have $300K of fixed costs a year and keep 60% of its sales after ingredients and cups.',
   s: ['Adults: say 4M of the 5M. Coffee buyers: 40% × 4M = 1.6M.', 'Market: 1.6M × 3 a week × 52 weeks × $4 ≈ $1B a year.',
    'Client at 5%: about $50M, so $1M a shop.', 'Profit per shop: 60% × $1M − $300K = $300K; 50 shops = $15M a year.', 'Payback: $25M ÷ $15M ≈ 1.7 years once at full share.'],
   a: 'Attractive on these numbers, but the 5% share is the whole case: test it with a few shops before opening 50, and expect local chains to fight back.'}],
 gym: ['Estimating messy products', 'Per week, per day, per year', 'Dividing with zeros', 'Percent of a number'],
 items: [
  {id: 'en1', k: 'Best next question', p: 'A client asks: “Should we enter the Brazilian pet-food market?”', q: 'What do you ask first?',
   o: [['Why Brazil, why now, and what is success?', 'Right. The reason and the goal set the tests.'],
    ['How many factories do we already have in Brazil?', 'It may have none; the decision comes first.'],
    ['Which Brazilian pet-food company should we buy?', 'Chooses the route before deciding whether to enter.'],
    ['How will the exchange rate move over five years?', 'A detail, and hard to predict.']], a: 0,
   x: 'Start with why and what success means. The tree follows from that.'},
  {id: 'en2', k: 'Build the tree', p: 'You’re building a market-entry tree.', q: 'Which belong in it? Pick all that apply.',
   o: [['How big the market is and how fast it’s growing', 'Right. Market attractiveness.'], ['Who the competitors are and how they’ll react', 'Right. Also market attractiveness.'],
    ['Whether we have an edge customers care about', 'Right. Our ability to win.'], ['What it costs to enter and when it pays back', 'Right. The economics.'],
    ['How we cut costs in our home market', 'A different question.']], a: [0, 1, 2, 3],
   x: 'Market, ability to win, economics, and route: four questions, each needed.'},
  {id: 'en3', k: 'Root cause', p: 'A market is large and growing 10% a year, but three incumbents hold 85% of it with strong brands, and customers rarely switch.', q: 'What’s the right read for a newcomer with no clear edge?',
   o: [['Attractive market, poor prospects for us', 'Right. Without an edge, a newcomer won’t win share profitably: attractiveness and the ability to win are separate tests.'],
    ['Enter: a big, growing market has room for everyone', 'Size isn’t enough when customers won’t switch.'],
    ['Enter with lower prices to tempt customers away', 'Incumbents can match and outlast a newcomer.'],
    ['Wait until growth slows and the leaders relax', 'That doesn’t create an edge.']], a: 0,
   x: 'Ask “can we win?” as firmly as “is it attractive?”.'},
  {id: 'en4', k: 'The recommendation', p: 'A bank wants to enter a country where new banking licences take about four years to get. Several small licensed banks are for sale.', q: 'What’s the best route?',
   o: [['Buy a small bank that already has a licence', 'Right. The licence is the barrier; buying gets around it quickly.'],
    ['Apply for a licence and build its own bank', 'Four years of delay.'],
    ['Partner with a supermarket to sell its accounts', 'It may still need a licence, and gets less control.'],
    ['Don’t enter: the licence rules are too strict', 'Buying a licensed bank gets around them.']], a: 0,
   x: 'When a barrier is time or a licence, buying is often the fastest route.'},
  {id: 'en5', k: 'Run the numbers', p: 'Entering a market costs $40M upfront. The client expects to break even in years 1 and 2, then earn $10M a year.', q: 'When does it pay back?',
   o: [['About 6 years after entry', 'Right. Nothing in years 1–2, then $10M a year for 4 years.'], ['4 years', 'That forgets the two years of breaking even.'],
    ['2 years', 'Nothing supports that.'], ['Never', 'It pays back by year 6.']], a: 0,
   x: 'Count the ramp-up years. Payback starts only when the profit does.'},
  {id: 'en6', k: 'Root cause', p: 'A retailer entered a new country and lost money for three years. Its plan assumed 15% market share in year one.', q: 'What most likely went wrong?',
   o: [['Its share forecast was far too optimistic', 'Right. Newcomers usually build share slowly; the plan rested on a number that rarely happens.'],
    ['The market was too big to compete in', 'A big market isn’t a cause of losses.'],
    ['Its costs were lower than its rivals’', 'That would help, not hurt.'],
    ['It entered too slowly and missed the boom', 'Nothing suggests it.']], a: 0,
   x: 'Test the share assumption against what newcomers usually achieve. It’s the number most entry plans get wrong.'},
  {id: 'en7', k: 'The recommendation', p: 'A food-delivery start-up plans to enter a city where the leader has 70% share and has cut prices sharply in every city a rival entered.', q: 'What must the plan allow for?',
   o: [['A price war from the leader as soon as it arrives', 'Right. The leader’s history says it will fight: plan enough funding to survive, or a segment the leader serves badly.'],
    ['Nothing: the leader won’t notice a small newcomer', 'Its record says otherwise.'],
    ['Charging more than the leader to look premium', 'Without an edge, nobody would switch.'],
    ['Copying the leader’s app and prices exactly', 'Gives customers no reason to switch.']], a: 0,
   x: 'Plan for the incumbent’s reaction, especially when it has reacted the same way before.'},
  {id: 'en8', k: 'Best next question', p: 'You’ve sized a market at $2B from the top down.', q: 'What’s the best cross-check?',
   o: [['Size it again from the bottom up and compare', 'Right. Outlets × sales each, or customers × spend: two methods that agree give confidence.'],
    ['Ask the client whether the number feels right', 'A feeling isn’t evidence.'],
    ['Double it to allow for a margin of error', 'That isn’t a check.'],
    ['Compare it with the size of the global market', 'The wrong scope.']], a: 0,
   x: 'Cross-check market sizes with a second method.'},
  {id: 'en9', k: 'Best next question', p: 'The market is attractive and the client has the right product, but building its own operation would take three years.', q: 'What do you ask next?',
   o: [['Could a partner or a purchase get us in faster?', 'Right. The route is now the open question, and its cost.'],
    ['How big is the market, and how fast is it growing?', 'Already answered.'],
    ['Should we enter a second market at the same time?', 'Spreads the effort before the first entry works.'],
    ['What is our market share at home?', 'Not the gap.']], a: 0,
   x: 'Once the answer is yes, compare build, buy and partner on speed, cost and control.'},
 ],
 sorts: [{q: 'Which route fits best?', b: ['Build our own', 'Buy a local player', 'Partner with a local player'], f: [
  ['Speed matters most, and a good target is for sale', 1, 'Buying is fastest.'],
  ['Local rules require a local co-owner', 2, 'A joint venture meets the rule.'],
  ['Control and the brand matter most, and time isn’t pressing', 0, 'Building keeps full control.'],
  ['The client lacks local know-how and wants to limit its investment', 2, 'A partner brings know-how and shares the cost.'],
  ['Licences are scarce and existing players hold them', 1, 'Buy a licence holder.'],
  ['The client’s edge is a unique store format it wants to run its own way', 0, 'Build to protect the format.'],
  ['A local firm has distribution; the client has the product', 2, 'Each brings half: partner.'],
  ['Targets are overpriced and the market is young, so there’s time to grow', 0, 'Build rather than overpay.']]}],
 g: [['entryPay', {}, 2]]},

/* ---------------------------------------------------------------- */
{id: 'launch', st: 1, name: 'New product launch', short: 'Should we launch it: demand, economics, cannibalisation and go-to-market',
 one: 'The client wants to launch a new product or service. Test that customers want it, that it makes money after the sales it takes from the client’s own products, that the client can make and sell it, and how to launch.',
 L: [
  {h: 'The client’s real question: will this product make money, and how do we launch it?', nav: 'The question', p: [
   'Clarify what the product is, who it’s for, why the client wants it (growth, defence against a rival, using a capability) and the goal: revenue, profit or share.',
   'Launch cases overlap with market entry, but the focus is the product: does it meet a need, at a price that works, without eating the client’s own sales?']},
  {h: 'Four branches: customers, competition, economics, ability', nav: 'The tree', tree: `Should we launch?
  Customers
    The need it meets
    Who would buy, how many
    What they’d pay
  Competition
    Existing alternatives
    Likely reactions
  Economics
    Price and unit cost
    Launch investment
    Sales taken from our products
    Payback
  Ability and launch
    Can we make it?
    Channels to sell it
    Pricing and promotion`,
   p: 'The economics branch decides most launch cases. Count only the extra profit: new sales minus what the client loses on the products customers switch away from.'},
  {h: 'Cannibalisation: count the net gain, not the gross sales', nav: 'Cannibalisation', p: [
   'If 40% of a new drink’s buyers would otherwise have bought the client’s old drink, those sales aren’t new. Net extra profit = the new product’s profit − the margin lost on switched sales.',
   'Cannibalisation isn’t always bad: if a rival would take those customers anyway, losing them to your own product is better.']},
  {h: 'Go-to-market: who, where, at what price, and how they’ll hear', nav: 'Go-to-market', list: [
   ['Target customer', 'The segment that needs it most and will try it first.'],
   ['Channel', 'Existing channels are cheaper; new products sometimes need new ones.'],
   ['Launch price', 'Skim (start high, for eager early buyers) or penetrate (start low, to win share fast).'],
   ['Promotion', 'How customers find out: sales force, advertising, retailers, word of mouth.'],
   ['Pilot', 'Test in one region or channel before a full launch.']]},
  {h: 'Questions worth asking', nav: 'Questions to ask', list: [
   ['What problem does it solve, and for whom?', 'And how do they solve it now?'],
   ['How many would buy, and at what price?', 'Tested with customers, not guessed.'],
   ['How much of the volume comes from our own products?', 'The cannibalisation rate.'],
   ['Can we make and sell it?', 'Plant, skills, channels.'],
   ['What will competitors do?', 'Copy it, cut prices, or ignore it.']]},
  {h: 'Traps', nav: 'Traps', list: [
   ['Counting gross sales', 'Sales taken from your own products aren’t new profit.'],
   ['Assuming everyone who likes it will buy it', 'Interest isn’t purchase, and a first purchase isn’t a habit.'],
   ['Ignoring launch costs', 'Marketing, retailer fees and new equipment come before the revenue.'],
   ['Launching everywhere at once', 'A pilot reduces the risk and sharpens the forecast.']]},
 ],
 ways: [
  ['Customers, competition, economics, ability', 'The four-branch tree.', 'The need is real, rivals are slow, payback is 2 years, existing channels fit.'],
  ['Net of cannibalisation', 'New profit minus the margin lost on switched sales.', '1M units × $2 margin, 30% switching from a product with a $3 margin: $2M − $0.9M = $1.1M.'],
  ['Funnel the demand', 'Market × aware × try × buy again.', '10M households × 40% aware × 20% try × 50% buy again = 400K regular buyers.'],
  ['Payback', 'Launch investment ÷ net yearly profit.', '$5M ÷ $1.1M ≈ 4.5 years.'],
  ['Pilot first', 'Test in one region, measure, then roll out.', 'Launch in two cities; roll out if repeat purchase passes 40%.']],
 ex: [{p: 'A yogurt maker wants to launch a high-protein yogurt. It expects to sell 10M pots a year at a $0.50 margin a pot. Research says 30% of buyers would otherwise have bought its regular yogurt, which earns $0.40 a pot. The launch costs $3M in marketing and equipment.',
   s: ['Profit on the new yogurt: 10M × $0.50 = $5M.', 'Switched sales: 30% × 10M = 3M pots of regular yogurt × $0.40 = $1.2M lost.', 'Net extra profit: $5M − $1.2M = $3.8M a year.', 'Payback: $3M ÷ $3.8M ≈ 0.8 years.'],
   a: 'Launch, but pilot first to test the 10M-pot forecast. Even with 30% of sales switching over, net profit is $3.8M a year and the launch pays back in under a year.'}],
 gym: ['Percent of a number', 'Price × big volume', 'Estimating messy products'],
 items: [
  {id: 'la1', k: 'Best next question', p: 'A snack company wants to launch vegetable crisps.', q: 'What do you ask first?',
   o: [['Who would buy it, and what would they stop buying?', 'Right. Demand, and whether those sales come from rivals or from the client’s own crisps.'],
    ['What should the bag look like on the shelf?', 'A launch detail.'],
    ['How much new equipment would we need to buy?', 'Needed later, once demand is clear.'],
    ['Which TV channels should carry the advertising?', 'Go-to-market before you know it’s worth launching.']], a: 0,
   x: 'Start with the customer: the need, the alternative, and whether they’re already buying from you.'},
  {id: 'la2', k: 'Run the numbers', p: 'A new phone would sell 2M units at a $100 margin. Half its buyers would otherwise have bought the client’s older model, which earns $80.', q: 'What’s the net extra profit?',
   o: [['$120M', 'Right. $200M − 1M switched × $80 = $120M.'], ['$200M', 'That ignores the sales taken from the older model.'],
    ['$100M', 'That halves the new profit, but switchers still earn $100 each; only their old $80 is lost.'], ['$40M', 'That assumes every buyer would have bought the old model.']], a: 0,
   x: 'Net gain = new profit − margin lost on switched sales.'},
  {id: 'la3', k: 'Root cause', p: 'A product tested well: 70% of people who tried it liked it. A year after launch, sales are a fifth of the forecast.', q: 'What most likely went wrong?',
   o: [['Liking a product isn’t the same as buying it', 'Right. The forecast assumed far more people would try it and buy again; each step of the funnel loses people.'],
    ['The product was poor and buyers didn’t return', '70% of people who tried it liked it.'],
    ['Too much advertising put buyers off', 'Advertising raises awareness and sales.'],
    ['The price was too low to be taken seriously', 'Nothing suggests it, and a low price usually raises sales.']], a: 0,
   x: 'Forecast through the funnel: aware × try × buy again. Liking scores overstate demand.'},
  {id: 'la4', k: 'The recommendation', p: 'A rival is about to launch a cheaper version of the client’s best-selling product. The client could launch its own cheaper version first, taking sales from its premium product.', q: 'What’s the best view?',
   o: [['Launching first may still be the right call', 'Right. If the rival would take those customers anyway, better to lose them to its own product.'],
    ['Never launch something that takes sales from our own range', 'This ignores the rival.'],
    ['Cut the premium product’s price to match the rival', 'Gives away margin on every premium customer.'],
    ['Wait to see how the rival’s product sells first', 'The rival takes the segment first.']], a: 0,
   x: 'Judge cannibalisation against what happens if you don’t launch, not against today’s sales.'},
  {id: 'la5', k: 'The recommendation', p: 'A medical-device firm is launching a unique, patented device. The hospitals that need it most will pay a lot.', q: 'Which launch price strategy fits?',
   o: [['Start high and lower the price later', 'Right. Skimming: no alternatives, and the first buyers value it most.'],
    ['Start low to grab share before rivals arrive', 'The patent keeps rivals out.'],
    ['Price it at cost to help hospitals', 'Throws away the value of the patent.'],
    ['Give units away free to get doctors using it', 'Nothing needs winning over with free units.']], a: 0,
   x: 'Skim when the product is unique and buyers value it highly; penetrate when share must be won quickly against rivals.'},
  {id: 'la6', k: 'The recommendation', p: 'Forecasts for a new restaurant format range from 500 to 2,000 meals a day per site.', q: 'What’s the best next step?',
   o: [['Pilot two or three sites before deciding', 'Right. The range is too wide to bet on; measure before rolling out.'],
    ['Open 100 sites using the average forecast', 'A huge bet on a very uncertain number.'],
    ['Cancel the format: it’s too uncertain', 'The upside might be large.'],
    ['Plan around the highest forecast', 'That’s optimism, not evidence.']], a: 0,
   x: 'When the forecast is uncertain, buy information cheaply with a pilot.'},
  {id: 'la7', k: 'Run the numbers', p: '8M households. 50% will hear of the product, 20% of those will try it, and 40% of those who try it will keep buying.', q: 'How many regular buyers?',
   o: [['320K', 'Right. 8M × 50% × 20% × 40%.'], ['800K', 'That stops at the people who try it.'],
    ['1.6M', 'That skips the trial step.'], ['3.2M', 'That uses only the last step: 8M × 40%.']], a: 0,
   x: 'Multiply through every step of the funnel.'},
  {id: 'la8', k: 'Best next question', p: 'The product is worth launching. The client sells only through supermarkets, but the product suits gyms and online sales.', q: 'What do you ask next?',
   o: [['Can we reach those channels, and at what cost?', 'Right. Ourselves or through partners: the go-to-market question.'],
    ['Is the product really worth launching after all?', 'Already answered.'],
    ['Should we launch at a lower price than planned?', 'Not the open question.'],
    ['Should we stop selling through supermarkets?', 'No reason to drop a channel that works.']], a: 0,
   x: 'Once the product passes the economics, plan the channel, price and promotion.'},
  {id: 'la9', k: 'Root cause', p: 'A new budget shampoo sold more than forecast, but the company’s total profit fell.', q: 'What’s the likely reason?',
   o: [['Buyers switched to it from pricier shampoos', 'Right. Each buyer who switched from a pricier shampoo cost the company margin.'],
    ['The sales forecast was too low to plan around', 'It sold more than forecast, which helps.'],
    ['The cost of making the older shampoos rose', 'Nothing suggests it.'],
    ['The shampoo market shrank that year', 'Nothing suggests it.']], a: 0,
   x: 'A cheaper product that takes sales from a pricier one can lower profit even while it beats its own forecast.'},
 ],
 sorts: [{q: 'Which launch price strategy fits?', b: ['Start high (skim)', 'Start low (penetrate)'], f: [
  ['A patented device that hospitals urgently need', 0, 'Unique and highly valued: skim.'],
  ['A new energy drink entering a crowded shelf', 1, 'Rivals everywhere: win trial and share with a low price.'],
  ['A games console where profit comes from games sold later', 1, 'Build the base cheaply, earn on games.'],
  ['A luxury watch from a famous brand', 0, 'A high price is part of the appeal.'],
  ['A streaming service fighting for subscribers against three big rivals', 1, 'Share matters; low entry price.'],
  ['The first phone with a new kind of folding screen', 0, 'Early buyers will pay a lot; lower the price later.'],
  ['A cheap supermarket own-brand coffee', 1, 'Competes on price from day one.'],
  ['A new drug with no competitors for several years', 0, 'No alternatives: skim.']]}],
 g: [['cannibal', {}, 2]]},

/* ---------------------------------------------------------------- */
{id: 'mna', st: 1, name: 'Acquisitions', short: 'Should we buy this company: value on its own, synergies, price and risks',
 one: 'The client wants to buy a company. A deal makes sense only if the target is worth more in the client’s hands than the price: its value on its own plus realistic synergies, minus the costs and risks of combining.',
 L: [
  {h: 'The client’s real question: is this company worth more to us than we’d pay?', nav: 'The question', p: [
   'Clarify why the client wants the deal: growth, new capabilities, new markets, cost savings, removing a competitor. The reason decides what to test.',
   'Then three numbers: what the target is worth on its own, what the synergies add, and what it would cost to buy.']},
  {h: 'Four branches: the target, synergies, price, risks', nav: 'The tree', tree: `Should we buy it?
  The target alone
    Its market
    Its position and results
    Its finances
  Synergies
    Cost savings
    Revenue gains
    One-off costs
  Price
    Valuation
    Premium over market value
  Risks
    Integration and culture
    Regulators
    Key people and customers`,
   p: 'Also ask about alternatives: could the client build or partner for less?'},
  {h: 'Synergies justify a premium, and they’re usually overestimated', nav: 'Synergies', list: [
   ['Cost synergies', 'Combine head offices, purchasing, plants, sales forces. More reliable: largely within the buyer’s control.'],
   ['Revenue synergies', 'Sell each other’s products to each other’s customers; enter new markets. Less reliable: they depend on customers.'],
   ['One-off costs', 'Severance, systems, rebranding. They eat into the first years’ gains.'],
   ['The test', 'Value on its own + realistic synergies − integration costs must be more than the price.']]},
  {h: 'Value companies with simple multiples in a case', nav: 'Valuation', p: [
   'The quick way is profit × a multiple. If similar companies sell for 10 times their yearly profit, a company earning $50M is worth about $500M.',
   'The multiple reflects growth and risk: fast-growing, steady businesses get higher multiples. A buyer usually pays a premium over market value, and the synergies must justify it.']},
  {h: 'Questions worth asking', nav: 'Questions to ask', list: [
   ['Why this deal?', 'The strategic reason.'],
   ['How healthy is the target?', 'Market, share, growth, margins, customers.'],
   ['What synergies, and how sure are we of them?', 'Cost first, then revenue.'],
   ['What’s the price, and what premium is that?', 'Compared with value and synergies.'],
   ['What could go wrong?', 'Culture, key people, regulators, debt.']]},
  {h: 'Traps', nav: 'Traps', list: [
   ['Paying all the synergies to the seller', 'If the premium equals the synergies, the buyer gains nothing for the risk.'],
   ['Believing revenue synergies', 'Discount them heavily.'],
   ['Forgetting integration costs and culture', 'Many deals fail in the integration.'],
   ['Skipping the alternatives', 'Building or partnering may be cheaper.']]},
 ],
 ways: [
  ['Alone, synergies, price, risks', 'The four-branch tree.', 'Target worth $400M alone with $80M of synergies, asking $450M: worth it if the synergies hold.'],
  ['Value with a multiple', 'Profit × the multiple from similar deals.', '$30M profit × 12 = $360M.'],
  ['Discount the synergies', 'Count cost synergies in full and revenue synergies at a heavy discount.', '$50M of cost synergies + $40M of revenue synergies at half = $70M.'],
  ['Deal payback', 'Price ÷ the extra profit it brings each year.', '$600M ÷ $60M = 10 years.'],
  ['Compare with alternatives', 'Build or partner instead, and compare cost and speed.', 'Building a sales force takes 3 years; buying gets one now.']],
 ex: [{p: 'A packaging company could buy a rival earning $40M a year for $520M. Similar companies sell for about 11 times profit. Combining the two would save $15M a year in purchasing and plant costs, at a one-off cost of $20M.',
   s: ['Target alone: $40M × 11 = $440M.', 'Premium asked: $520M − $440M = $80M.', 'Synergies: $15M a year × 11 = $165M of value, minus the $20M one-off = $145M.',
    'Value to the client: $440M + $145M = $585M, against a $520M price.'],
   a: 'Worth doing at $520M if the $15M of savings is solid. The client keeps about $65M of the synergy value; any price above about $585M hands it all to the seller.'}],
 gym: ['Multiplying with zeros', 'Dividing with zeros', 'Adding'],
 items: [
  {id: 'ma1', k: 'Best next question', p: 'A client asks: “Should we buy Company X?”', q: 'What do you ask first?',
   o: [['What do we want this deal to achieve?', 'Right. The reason decides what to test.'],
    ['What price should we offer the owners?', 'Too early: you don’t know what it’s worth to you yet.'],
    ['Who runs Company X, and will they stay?', 'Matters later.'],
    ['How will we combine the two IT systems?', 'An integration detail for much later.']], a: 0,
   x: 'Start with the strategic reason. It tells you which synergies and risks matter.'},
  {id: 'ma2', k: 'The recommendation', p: 'A target is worth $300M on its own, and realistic synergies are worth $60M. The seller asks $380M.', q: 'Should the client pay $380M?',
   o: [['No: it’s only worth $360M to the client', 'Right. $300M on its own + $60M of synergies = $360M; $380M is $20M too much.'],
    ['Yes: the synergies justify paying a premium', 'Only up to $60M; this premium is $80M.'],
    ['Yes: $380M is close enough to its value', 'Paying above value destroys money.'],
    ['It can’t be decided without the target’s accounts', 'The numbers given decide it.']], a: 0,
   x: 'The most to pay = value on its own + realistic synergies − integration costs. Above that, the seller takes all the gain and more.'},
  {id: 'ma3', k: 'Root cause', p: 'Two years after a merger, $30M of a promised $100M of savings has come through, and many of the target’s best engineers have left.', q: 'What most likely went wrong?',
   o: [['The integration: cultures clashed and people left', 'Right. Cultures clashed and key people left, taking know-how and slowing the savings.'],
    ['The price was too low to keep the sellers motivated', 'Price doesn’t explain missed savings.'],
    ['The market grew faster than anyone expected', 'Not a cause of missed savings.'],
    ['The buyer paid in shares instead of cash', 'How it paid doesn’t explain missed savings.']], a: 0,
   x: 'Plan integration and keeping key people as carefully as the price.'},
  {id: 'ma4', k: 'Run the numbers', p: 'A target earns $25M a year. Similar companies sell for 8 times profit.', q: 'What is it worth on its own?',
   o: [['$200M', 'Right. $25M × 8.'], ['$33M', 'That adds 8 instead of multiplying.'], ['$3.1M', 'That divides instead of multiplying.'], ['$250M', 'That uses 10 times, not 8.']], a: 0,
   x: 'Value ≈ profit × multiple. Use the multiple from similar companies.'},
  {id: 'ma5', k: 'The recommendation', p: 'A deal promises $30M a year of cost savings and $50M a year of extra revenue from selling each other’s products.', q: 'How should you count these?',
   o: [['Count cost savings, discount the revenue', 'Right. Count most of the cost savings; discount the revenue heavily, and turn it into profit at its margin.'],
    ['Count all $80M a year as extra profit', 'Revenue isn’t profit, and it’s less certain.'],
    ['Ignore both until the deal has closed', 'Too cautious: cost savings are often real.'],
    ['Count only the revenue gains, which last longer', 'The revenue gains are the least certain part.']], a: 0,
   x: 'Cost synergies are more reliable than revenue synergies, and revenue only adds profit at its margin.'},
  {id: 'ma6', k: 'Best next question', p: 'A deal looks good on the numbers. The two companies are the biggest in their market.', q: 'What must you check?',
   o: [['Whether competition regulators would block it', 'Right. Combining the top two players draws competition scrutiny, and may force sell-offs.'],
    ['Whether their head offices are close together', 'A minor detail.'],
    ['Whether either company has a famous brand', 'Not the main risk.'],
    ['Whether their financial years end in the same month', 'An accounting detail.']], a: 0,
   x: 'Large deals between leaders face regulatory risk. Check it early.'},
  {id: 'ma7', k: 'The recommendation', p: 'A client wants a target for its sales network in Asia, priced at $1B. A distributor offers to sell the client’s products there for a 15% commission.', q: 'What should you weigh?',
   o: [['Whether partnering gives most of it for less', 'Right. Weigh the cost, speed and control of each route: the distributor may give most of the benefit for far less money.'],
    ['Always buy: owning the network gives full control', 'At $1B, control is expensive.'],
    ['Always partner: it’s cheaper than buying', 'Partnering gives less control and shares the margin.'],
    ['Neither: build a sales team in Asia from scratch', 'Possible, but slow; it shouldn’t rule out the cheaper partner.']], a: 0,
   x: 'An acquisition is one way to get a capability. Compare it with building and partnering.'},
  {id: 'ma8', k: 'Root cause', p: 'A buyer paid a 40% premium over the target’s market value. The synergies arrived as planned, yet the buyer’s share price fell.', q: 'Why?',
   o: [['The buyer paid too much for the gains', 'Right. The premium was more than the synergies were worth, so the seller’s shareholders got the gains.'],
    ['The synergies didn’t arrive as promised', 'They arrived as planned.'],
    ['The whole stock market fell that year', 'Nothing suggests it.'],
    ['The target was bought too cheaply', 'The opposite.']], a: 0,
   x: 'A deal can work operationally and still destroy value if the buyer pays too much.'},
  {id: 'ma9', k: 'Build the tree', tree: `Should we buy it?
  The target alone
    Market
    Results
  ?
    Cost savings
    Revenue gains
  Price
    Valuation
    Premium
  Risks
    Integration
    Regulators`, q: 'What should the missing branch be?',
   o: [['Synergies', 'Right. Cost savings and revenue gains from combining.'], ['Competitors', 'They belong under the target’s market.'],
    ['Marketing', 'Too narrow, and the branch includes cost savings.'], ['Revenue', 'The branch also holds cost savings, so revenue is too narrow.']], a: 0,
   x: 'An acquisition tree: the target alone, synergies, price and risks.'},
 ],
 sorts: [{q: 'Cost synergy or revenue synergy?', b: ['Cost synergy', 'Revenue synergy'], f: [
  ['Close one of the two head offices', 0, 'Removes duplicate cost.'],
  ['Sell the target’s products to the buyer’s customers', 1, 'More sales.'],
  ['Combine purchasing to win bigger discounts', 0, 'Lower cost of inputs.'],
  ['Use the buyer’s distributors to take the target’s products abroad', 1, 'New sales in new markets.'],
  ['Merge two sales teams that call on the same customers', 0, 'Removes duplicate cost.'],
  ['Bundle both companies’ products into one package', 1, 'Bigger sales per customer.'],
  ['Close the less efficient of two factories', 0, 'Removes duplicate capacity.'],
  ['Raise prices now there’s one fewer competitor', 1, 'More revenue, and a reason regulators may object.']]}],
 g: [['dealPay', {}, 2]]},

/* ---------------------------------------------------------------- */
{id: 'pe', st: 1, name: 'Private equity due diligence', short: 'Should the fund buy this company, and can it hit its target return in five years?',
 one: 'A private equity fund asks whether to buy a company, usually with a lot of debt, run it for about five years and sell it. Test the market, the company, the plan to raise its value, and whether the return clears the fund’s target.',
 L: [
  {h: 'The fund’s real question: can we buy it, grow it and sell it for a strong return?', nav: 'The question', p: [
   'A fund is different from a company buyer: it usually has no business to combine the target with, holds it for three to seven years, borrows heavily to pay for it, and needs a clear way to sell it.',
   'Clarify the price, how much debt, the holding period and the target return, often stated as a multiple of the money put in, such as 2.5× in five years.']},
  {h: 'Four branches: market, company, value plan, return', nav: 'The tree', tree: `Should the fund buy it?
  The market
    Size and growth
    Profitability and trends
  The company
    Share and position
    Customers and margins
    Management team
  Value creation
    Revenue growth
    Margin improvement
    Buying smaller rivals
  The return
    Price and debt
    Exit value and buyers
    Return against target`,
   p: 'Each branch is a question the fund needs to answer yes to.'},
  {h: 'A fund makes money in three ways', nav: 'Where returns come from', list: [
   ['Grow earnings', 'Higher sales and better margins raise profit, usually measured as EBITDA (earnings before interest, tax, depreciation and amortisation).'],
   ['Sell at a higher multiple', 'Selling at 10× earnings after buying at 8× raises the value even with flat earnings. Don’t count on it.'],
   ['Pay down debt', 'The company’s cash repays the borrowing, so more of the sale price belongs to the fund.']]},
  {h: 'The return maths is simple', nav: 'Return maths', list: [
   ['Entry price', 'Earnings × entry multiple, paid with the fund’s money plus debt.'],
   ['Exit value', 'Future earnings × exit multiple.'],
   ['Fund’s money back', 'Exit value − remaining debt.'],
   ['Multiple of money (MOIC)', 'Money back ÷ money put in. 2.5× in five years is roughly 20% a year.']]},
  {h: 'Questions worth asking', nav: 'Questions to ask', list: [
   ['Is the market growing and stable?', 'Steady cash flow supports the debt.'],
   ['Can the company hold its position?', 'Share, customers, pricing power.'],
   ['Is there a clear plan to raise earnings?', 'And who will deliver it?'],
   ['Can it carry the debt?', 'Cash flow against interest, in a downturn too.'],
   ['Who will buy it in five years, and at what multiple?', 'Another fund, a company in the industry, or a stock-market listing.']]},
  {h: 'Traps', nav: 'Traps', list: [
   ['Assuming the multiple rises', 'Build the case on earnings growth; treat a higher multiple as a bonus.'],
   ['Ignoring the debt', 'Heavy debt magnifies losses as well as gains.'],
   ['Thinking like a company buyer', 'A fund usually has no synergies to count.'],
   ['No exit plan', 'A great company with no buyer is a poor investment.']]},
 ],
 ways: [
  ['Market, company, plan, return', 'The four-branch tree.', 'A growing market; a leader with weak margins; a plan to lift margins 4 points; a 2.8× return.'],
  ['Build the return', 'Exit earnings × multiple − debt, ÷ the fund’s money.', '$60M × 9 − $200M = $340M; ÷ $150M ≈ 2.3×.'],
  ['Split the three engines', 'How much comes from earnings growth, a higher multiple, and debt paydown.', 'Most of the gain from margins, none from the multiple.'],
  ['Stress the debt', 'Can cash still cover interest if earnings fall 20%?', 'Interest $20M; cash flow falls from $45M to $36M: still covered.'],
  ['Find the exit', 'Name likely buyers and the multiple they pay.', 'Two larger rivals have bought similar firms at 9–10×.']],
 ex: [{p: 'A fund can buy a company earning $50M (EBITDA) at 8 times earnings: $400M, paid with $160M of the fund’s money and $240M of debt. Its plan lifts earnings to $75M in five years, and the company’s cash pays the debt down to $140M. It expects to sell at 8 times again.',
   s: ['Exit value: $75M × 8 = $600M.', 'The fund gets $600M − $140M of debt = $460M.', 'Multiple of money: $460M ÷ $160M ≈ 2.9×.',
    'Where it came from: earnings growth adds $200M of value and debt paydown $100M; the multiple adds nothing.'],
   a: 'About 2.9× in five years, above a typical 2.5× target, built on earnings growth and debt paydown rather than a higher multiple. The question is whether the plan to raise earnings 50% is believable.'}],
 gym: ['Growth and compounding', 'Multiplying with zeros', 'Dividing with zeros', 'Percent change'],
 items: [
  {id: 'pe1', k: 'Name the situation', q: 'How is a private equity buyer usually different from a company buying a rival?',
   o: [['It sells in a few years and borrows heavily', 'Right. It also usually has no business to combine the target with, so there are no synergies to count.'],
    ['It never borrows to pay for a company', 'The opposite: debt is central.'],
    ['It always merges the target with one of its other companies', 'It sometimes adds smaller firms, but usually doesn’t merge it into another business.'],
    ['It keeps the companies it buys for decades', 'Most funds sell within three to seven years.']], a: 0,
   x: 'Private equity cases focus on cash flow, debt, the value-creation plan and the exit, not synergies.'},
  {id: 'pe2', k: 'Run the numbers', p: 'A fund puts in $100M. Five years later it sells the company for $500M and repays $250M of debt.', q: 'What multiple of its money does it get?',
   o: [['2.5×', 'Right. ($500M − $250M) ÷ $100M.'], ['5×', 'That forgets to repay the debt.'], ['4×', 'That subtracts the fund’s own money, not the debt.'],
    ['1.5×', 'That counts only the gain over the money put in.']], a: 0,
   x: 'Money back = exit value − remaining debt. Divide by the money the fund put in.'},
  {id: 'pe3', k: 'The recommendation', p: 'A fund’s model reaches its 2.5× target only if it sells at 12 times earnings after buying at 8 times. Earnings are expected to stay flat.', q: 'What’s your view?',
   o: [['Weak: it rests on the exit multiple', 'Right. With flat earnings, the whole return depends on a higher selling multiple, which the fund can’t control.'],
    ['Strong: the model hits the 2.5× target', 'Only if buyers pay 50% more for the same earnings.'],
    ['Strong: selling multiples tend to rise over time', 'They often fall.'],
    ['Fine: only the entry price really matters', 'The exit price matters just as much.']], a: 0,
   x: 'Build the case on earnings growth and debt paydown; treat a higher exit multiple as upside, not the plan.'},
  {id: 'pe4', k: 'Best next question', p: 'A fund is looking at a market-leading company with 25% margins.', q: 'What do you ask first about the plan?',
   o: [['Where will extra earnings come from?', 'Right. Growth, margins or buying smaller rivals, and who will deliver it: the value-creation plan.'],
    ['What did the founder pay for the business?', 'Irrelevant to future returns.'],
    ['How many offices does it run, and where?', 'A detail.'],
    ['Could the fund keep it forever?', 'Funds need to sell.']], a: 0,
   x: 'The fund needs a concrete plan to raise earnings, and people who can deliver it.'},
  {id: 'pe5', k: 'Root cause', p: 'A fund bought a company with very high debt. A recession cut its earnings 30%, and it couldn’t pay its interest.', q: 'What’s the lesson?',
   o: [['Too much debt magnifies a downturn', 'Right. Check that cash covers interest in a downturn too.'],
    ['Never use debt to buy a company', 'Debt raises returns; the issue is how much.'],
    ['Recessions rarely hit company earnings', 'They clearly did here.'],
    ['The fund should have paid less for it', 'Price isn’t the problem here; the debt is.']], a: 0,
   x: 'Test the downside: can the company pay its interest if earnings fall sharply?'},
  {id: 'pe6', k: 'Best next question', p: 'The fund likes the company and the plan.', q: 'What else must be clear before investing?',
   o: [['Who will buy it later, and at what multiple', 'Right. The exit is where the fund gets its money back.'],
    ['Whether the fund could hold it indefinitely', 'Funds need to sell.'],
    ['How and when the company was founded', 'History doesn’t affect the exit.'],
    ['Whether staff will welcome the new owners', 'Matters for the plan, but the exit is the missing piece.']], a: 0,
   x: 'Know the likely buyers before you buy.'},
  {id: 'pe7', k: 'The recommendation', p: 'Target A grows 15% a year with unpredictable cash flow. Target B grows 4% a year with very steady cash flow and loyal customers.', q: 'Which suits a buyout funded mostly with debt?',
   o: [['B, because its cash is steady and predictable', 'Right. Steady cash reliably pays interest and debt, and the plan can add growth.'],
    ['A: faster growth always gives a better return', 'Unpredictable cash plus heavy debt risks default.'],
    ['Neither suits a buyout with heavy debt', 'B fits the model well.'],
    ['Both equally, since both are profitable', 'Cash-flow stability matters a lot with debt.']], a: 0,
   x: 'Heavily indebted buyouts favour steady, predictable cash flow.'},
  {id: 'pe8', k: 'Run the numbers', p: 'A company earns $40M. A fund buys it at 9 times earnings, with $150M of its own money and the rest in debt.', q: 'What’s the price, and how much is debt?',
   o: [['$360M, about 58% debt', 'Right. $40M × 9 = $360M; debt = $210M, or 58%.'], ['$360M, about 42% debt', '42% is the fund’s share.'],
    ['$400M, about 63% debt', 'That uses 10 times earnings.'], ['$210M, all debt', '$210M is the debt, not the price.']], a: 0,
   x: 'Price = earnings × multiple. Debt = price − the fund’s money.'},
  {id: 'pe9', k: 'Best next question', p: 'A fund is looking at a company that makes parts for diesel cars.', q: 'What’s the first question?',
   o: [['How fast will diesel demand shrink?', 'Right. As electric cars spread, demand for diesel parts falls; that may decide the exit and the case.'],
    ['What margin does it earn on each part?', 'Important, but the market risk comes first.'],
    ['How many factories does it run?', 'A detail.'],
    ['Who is the CEO, and how long have they been there?', 'Matters later.']], a: 0,
   x: 'Check the market’s long-term direction first: a buyer in five years will.'},
 ],
 sorts: [{q: 'Which source of return is this?', b: ['Earnings growth', 'Higher exit multiple', 'Debt paydown'], f: [
  ['Opening 30 new locations raises earnings 40%', 0, 'More earnings.'],
  ['Buyers pay 11× after the fund bought at 9×', 1, 'A higher multiple on the same earnings.'],
  ['The company’s cash repays $100M of loans', 2, 'Less debt, so more of the sale price goes to the fund.'],
  ['A purchasing programme lifts margins 3 points', 0, 'More earnings.'],
  ['The sector becomes fashionable and valuations rise', 1, 'Multiple expansion, outside the fund’s control.'],
  ['Five years of steady cash cut debt from $300M to $150M', 2, 'Debt paydown.'],
  ['The fund buys three small rivals and folds them in', 0, 'Adds earnings.']]}],
 g: [['peMoic', {}, 2]]},

/* ---------------------------------------------------------------- */
{id: 'rival', st: 1, name: 'Responding to a competitor', short: 'A rival cut prices, launched or entered: understand it, size the threat, choose a response',
 one: 'A competitor has moved: cut prices, launched a product, or entered the market. Before reacting, understand what they did and why, measure the damage, then pick the response that protects profit, not just share.',
 L: [
  {h: 'The client’s real question: how worried should we be, and what should we do?', nav: 'The question', p: [
   'Clarify exactly what the rival did and when, and what has happened to the client so far: lost customers, lost share, lower prices?',
   'Then answer in order: understand the move, measure the threat, choose a response.']},
  {h: 'Move, threat, options, choice', nav: 'The tree', tree: `How do we respond?
  The move
    What they did
    Why they did it
    Can they keep it up?
  The threat
    Customers at risk
    Profit at stake
  Our options
    Do nothing
    Match
    Differentiate
    Target the at-risk customers
  The choice
    Economics of each option
    Their likely counter-move`},
  {h: 'Understand why they moved before you react', nav: 'Why they moved', list: [
   ['Lower costs?', 'A rival with genuinely lower costs can keep low prices for years.'],
   ['Buying share?', 'Subsidised prices may not last, especially if the rival is losing money.'],
   ['Clearing stock, or a one-off?', 'Often best ignored.'],
   ['A new technology or model?', 'A lasting threat that may need a new offer, not a price cut.']]},
  {h: 'Five responses, from cheapest to boldest', nav: 'The options', list: [
   ['Do nothing', 'Right if few valuable customers are at risk, or the rival can’t last.'],
   ['Match', 'Stops the share loss but cuts margin on every customer, including loyal ones.'],
   ['Differentiate', 'Compete on service, quality, convenience or brand instead of price.'],
   ['Target', 'A cheaper offer or a loyalty deal only for the customers most at risk.'],
   ['Counter-attack', 'Hit the rival where it makes its money. Costly; only when the stakes are high.']]},
  {h: 'Compare the cost of responding with the cost of not responding', nav: 'Do the maths', p: [
   'Matching a price cut costs the cut × all the volume you keep. Not matching costs the margin on the customers you lose. Pick the smaller loss, then think about what the rival does next.',
   'Example: matching a $2 cut on 1M units costs $2M; not matching loses 100K units × $8 margin = $800K. Not matching is cheaper, unless the losses grow.']},
  {h: 'Questions worth asking', nav: 'Questions to ask', list: [
   ['What exactly changed, and when?', 'Price, product, entry, marketing.'],
   ['Which of our customers are switching?', 'And how profitable are they?'],
   ['Can the rival keep it up?', 'Its costs, its funding.'],
   ['What do customers value besides price?', 'The ground to fight on.'],
   ['How will the rival react to our response?', 'Avoid starting a price war.']]},
  {h: 'Traps', nav: 'Traps', list: [
   ['Matching by reflex', 'A price cut for every customer to save a few.'],
   ['Under-reacting to a new model', 'A different way of serving customers can start in a niche and take over the market.'],
   ['Fighting for share instead of profit', 'Winning a price war can still leave everyone worse off.'],
   ['Forgetting the rival’s next move', 'Your response invites one.']]},
 ],
 ways: [
  ['Move, threat, options, choice', 'The tree above.', 'Rival cut prices 15%; 10% of our customers at risk; target them with a loyalty price.'],
  ['Match or not', 'Cost of matching against the margin on customers lost.', 'Matching costs $3M; losing customers costs $1M: don’t match.'],
  ['Segment the threat', 'Find which customers actually switch.', 'Price-hunters leave; business accounts stay.'],
  ['Fight on your ground', 'Respond with what customers value and the rival lacks.', 'Faster delivery and better service, not a lower price.'],
  ['War-game', 'Think two moves ahead: their response to your response.', 'If we cut, they cut again, and both lose.']],
 ex: [{p: 'A rival cut its price for printer paper by 10%. The client sells 5M boxes a year at $30, with a $10 margin a box. If it doesn’t match, it expects to lose 8% of its volume. If it matches, it keeps all its volume.',
   s: ['Match: the margin falls $3 to $7 a box. Profit: 5M × $7 = $35M, down $15M.', 'Don’t match: it loses 400K boxes. Profit: 4.6M × $10 = $46M, down $4M.',
    'Not matching costs $4M; matching costs $15M.', 'Matching only wins if not matching would lose more than 30% of volume: (5M − 1.5M) × $10 = $35M.'],
   a: 'Don’t match across the board. Protect the biggest accounts with targeted terms and watch whether the loss grows; matching only pays if losses would pass about 30% of volume.'}],
 gym: ['Percent change', 'Price × big volume', 'Percent of a number'],
 items: [
  {id: 'cp1', k: 'Best next question', p: 'A rival has just cut prices 20%.', q: 'What do you ask first?',
   o: [['Why did they do it, and who is switching?', 'Right. Understand the move (and whether they can keep it up) and the threat before choosing a response.'],
    ['Should we cut our prices by 25% to stay ahead?', 'A reflex response before you know the threat.'],
    ['How much would it cost us to match the cut?', 'Needed later; first understand the threat.'],
    ['Can we take them to court over the price cut?', 'There are no grounds for that.']], a: 0,
   x: 'Understand the move, then size the threat, then pick the response.'},
  {id: 'cp2', k: 'The recommendation', p: 'A rival cut prices. So far only a small group of price-hunting customers has switched; the client’s loyal business customers value its service.', q: 'What’s the best response?',
   o: [['Hold price; target the price-hunters', 'Right. Keep the price for most customers and offer price-hunters a cheaper basic option.'],
    ['Cut prices for everyone to stop any more switching', 'Gives away margin on loyal customers who weren’t leaving.'],
    ['Raise prices to signal better quality', 'Could push more customers to the rival.'],
    ['Do nothing, and never respond to price cuts', 'The switching group may grow; keep watching it.']], a: 0,
   x: 'Respond where the threat is, not everywhere.'},
  {id: 'cp3', k: 'Root cause', p: 'A rival has priced 15% below the client for two years, and its accounts show it’s profitable.', q: 'What does this suggest?',
   o: [['It probably has genuinely lower costs', 'Right. Two profitable years at lower prices means a genuine cost advantage: the low prices are here to stay.'],
    ['It’s buying share and will raise prices soon', 'It’s been profitable for two years.'],
    ['It’s clearing old stock at a discount', 'Not for two years.'],
    ['It’s about to run out of money', 'It’s profitable.']], a: 0,
   x: 'Whether the rival can keep it up decides your response: a lasting cost gap needs a structural answer.'},
  {id: 'cp4', k: 'Run the numbers', p: 'The client sells 2M units at $50 with a $20 margin. A rival cut its price $5. Matching keeps all the volume; not matching loses 10% of it.', q: 'Which costs less?',
   o: [['Not matching: $4M against $10M', 'Right. Matching: $5 × 2M = $10M. Not matching: 200K × $20 = $4M.'],
    ['Matching, because it keeps every customer', 'Keeping them costs $10M.'],
    ['They cost about the same', '$4M against $10M.'],
    ['Matching: $4M against $10M', 'The numbers are the wrong way round.']], a: 0,
   x: 'Compare the cut × volume kept with the margin × volume lost.'},
  {id: 'cp5', k: 'Root cause', p: 'A start-up sells a simpler, cheaper version of the client’s software to small firms the client ignores. The client’s leaders see no threat.', q: 'What’s the risk?',
   o: [['It may move up to the client’s core', 'Right. It can improve and move up to the client’s core customers from a base it built unopposed.'],
    ['None: small firms aren’t profitable customers', 'They can be a stepping stone.'],
    ['None: it will always stay small and cheap', 'Many such rivals grow up-market.'],
    ['Only a price risk in the small-firm segment', 'It’s a business-model risk too.']], a: 0,
   x: 'Watch rivals who serve customers you ignore with a cheaper, simpler model.'},
  {id: 'cp6', k: 'The recommendation', p: 'Two airlines dominate a route. One cut fares 20%, the other matched, and the first cut again.', q: 'What’s the best way out?',
   o: [['Compete on service, not just on fare', 'Right. Compete on schedule, service and loyalty, and avoid signalling more cuts.'],
    ['Cut fares again, deeper, to win the war', 'Escalates the price war.'],
    ['Leave the route at once', 'Premature if the route can be profitable.'],
    ['Agree prices with the rival airline', 'That’s price-fixing, which is illegal.']], a: 0,
   x: 'Price wars rarely have winners. Shift to ground where you have an edge, and never coordinate prices with a rival.'},
  {id: 'cp7', k: 'Best next question', p: 'A big online retailer has announced it will start selling furniture, the client’s market.', q: 'What do you ask first?',
   o: [['What will it offer, and where’s our edge?', 'Right. Which customers it will target, and where the client has an edge it can’t easily copy.'],
    ['Should we cut prices now, before it arrives?', 'A cut before you know the threat.'],
    ['How many warehouses do we run today?', 'A detail.'],
    ['Should we sell the company while it’s worth more?', 'Premature.']], a: 0,
   x: 'Map the entrant’s likely offer against your strengths before you respond.'},
  {id: 'cp8', k: 'The recommendation', p: 'A rival launched a product with a feature customers love. The client can build it in 18 months.', q: 'What’s the best response in the meantime?',
   o: [['Build it, and protect at-risk customers', 'Right. Start building the feature and keep at-risk customers with offers, service or other strengths until it’s ready.'],
    ['Ignore it: customers will forget the feature', 'Customers love the feature.'],
    ['Cut prices on everything until it’s built', 'Costly and untargeted.'],
    ['Take the rival to court over the feature', 'No grounds are given.']], a: 0,
   x: 'Pair a lasting answer (build the feature) with a short-term one (keep at-risk customers).'},
  {id: 'cp9', k: 'Root cause', p: 'The client matched a rival’s price cut. Its share held steady, but its profit fell 30%.', q: 'What happened?',
   o: [['It gave up margin on every sale', 'Right. Matching kept customers but lowered the margin on every sale, including those who would never have switched.'],
    ['It lost share to the rival anyway', 'Share held.'],
    ['Its costs rose at the same time', 'Nothing suggests it.'],
    ['The rival raised its prices again', 'The rival cut prices.']], a: 0,
   x: 'Holding share is not the goal; profit is. Matching is often the most expensive response.'},
 ],
 sorts: [{q: 'Which response fits best?', b: ['Do nothing', 'Target the at-risk customers', 'Differentiate', 'Match'], f: [
  ['A rival runs a one-week clearance sale', 0, 'A one-off. Don’t react.'],
  ['Only students are switching to a rival’s cheaper plan', 1, 'A student offer answers it without cutting prices for everyone.'],
  ['Customers say the client’s service is better but the rival is cheaper', 2, 'Play up the service and make its value visible.'],
  ['A small rival cuts prices but can only serve 2% of the market', 0, 'Too small to matter.'],
  ['A cement rival undercuts, and losing 30% of volume would idle a costly plant', 3, 'Identical product, high fixed costs, big losses if you don’t match.'],
  ['Families are switching to a rival’s new budget range', 1, 'Offer families a budget option.'],
  ['A rival launches a cheaper copy of a premium product whose buyers care about quality and brand', 2, 'Stress the quality and brand.'],
  ['Identical fuel at the station across the road is now 10 cents cheaper', 3, 'Drivers choose on price alone when the products are identical.']]}],
 g: [['rivalMatch', {}, 2]]},

/* ---------------------------------------------------------------- */
{id: 'invest', st: 1, name: 'Big investment decisions', short: 'Build a plant, buy equipment, add capacity: demand, payback, alternatives, risks',
 one: 'The client is weighing a big spend: a new plant, a fleet, a new system. The decision rests on whether the demand is there, whether it pays back in time, whether there’s a cheaper way, and what could go wrong.',
 L: [
  {h: 'The client’s real question: is this worth the money, compared with the alternatives?', nav: 'The question', p: [
   'Clarify the investment (how much, for what), why now (demand outgrowing capacity, old equipment, a new opportunity) and the decision rule: a payback target, a return target or a strategic aim.',
   'A good answer gives the payback or return, the alternatives considered, the key assumption, and the risks.']},
  {h: 'Four branches: demand, economics, alternatives, risks', nav: 'The tree', tree: `Should we invest?
  Demand
    Will we need the capacity?
    For how long?
  Economics
    Upfront cost
    Yearly profit or savings
    Payback and return
    Breakeven utilisation
  Alternatives
    Expand what we have
    Outsource or lease
    Do nothing
  Risks
    Demand falls short
    Cost overruns and delays
    Technology changes`},
  {h: 'Payback and return are the decision numbers', nav: 'The numbers', list: [
   ['Payback period', 'Upfront cost ÷ yearly profit or savings. Simple, but it ignores what happens after payback and when the money arrives.'],
   ['Return on investment', 'Yearly profit ÷ upfront cost. $2M a year on $10M is 20%.'],
   ['Net present value (NPV)', 'All future cash, discounted back to today, minus the cost. Positive means it creates value. Cases rarely need more than the idea.'],
   ['Breakeven utilisation', 'The share of capacity that must be used to cover fixed costs. Lower is safer.']]},
  {h: 'Always compare with the alternatives', nav: 'Alternatives', list: [
   ['Expand the existing site', 'Often cheaper and faster than a new one.'],
   ['Run more shifts', 'Uses existing equipment for longer before buying more.'],
   ['Outsource', 'Pay a contractor per unit: no upfront cost, but a higher cost per unit and less control.'],
   ['Lease instead of buying', 'Lower upfront cost and more flexibility.'],
   ['Do nothing', 'The baseline: what does it cost to turn demand away?']]},
  {h: 'Questions worth asking', nav: 'Questions to ask', list: [
   ['How sure is the demand?', 'Signed contracts, or a forecast?'],
   ['What does it cost, all in?', 'Building, equipment, start-up, stock.'],
   ['How fast will it fill up?', 'The ramp-up to full use.'],
   ['What’s the cheapest way to get the same capacity?', 'Shifts, outsourcing, leasing.'],
   ['What if demand comes in 30% lower?', 'The downside case.']]},
  {h: 'Traps', nav: 'Traps', list: [
   ['Assuming full capacity on day one', 'Plants ramp up over years.'],
   ['Ignoring the alternatives', 'A second shift may add 40% more output for little money.'],
   ['Payback longer than the asset’s life', 'It never pays back.'],
   ['Only the base case', 'Test what happens if demand or costs miss.']]},
 ],
 ways: [
  ['Demand, economics, alternatives, risks', 'The four-branch tree.', 'Demand is contracted; payback is 4 years; outsourcing costs more per unit; the main risk is a delay.'],
  ['Payback', 'Upfront cost ÷ yearly profit.', '$80M ÷ $16M = 5 years.'],
  ['Breakeven utilisation', 'Fixed costs ÷ margin per unit ÷ capacity.', '$12M ÷ $20 = 600K units out of 1M capacity: 60%.'],
  ['Make or buy', 'Own plant: upfront cost and lower unit cost. Outsource: no upfront cost, higher unit cost.', 'The plant saves $5 a unit on 2M units = $10M a year for $50M: 5 years.'],
  ['Downside test', 'Re-run the numbers with lower demand or higher costs.', 'With 30% less demand, payback goes from 4 years to 7.']],
 ex: [{p: 'A drinks maker is out of capacity. A new bottling line costs $30M, can fill 50M bottles a year, would earn a $0.20 margin a bottle, and adds $2M a year of fixed costs. Demand for the extra bottles is forecast at 40M a year. Or a contractor could bottle them, leaving the client a $0.12 margin a bottle, with nothing upfront.',
   s: ['Own line: 40M × $0.20 − $2M = $6M a year. Payback: $30M ÷ $6M = 5 years.', 'Contractor: 40M × $0.12 = $4.8M a year, with no investment.',
    'The line earns $1.2M a year more than the contractor, for $30M: that extra takes 25 years to pay back.', 'Breakeven utilisation of the line: $2M ÷ $0.20 = 10M bottles, 20% of capacity.'],
   a: 'Use the contractor: owning earns only $1.2M a year more for $30M upfront. Build only if demand will outgrow the contractor or its price is likely to rise.'}],
 gym: ['Dividing with zeros', 'Per week, per day, per year', 'Chained case math', 'What percent is it?'],
 items: [
  {id: 'iv1', k: 'Best next question', p: 'A client wants to build a $200M factory.', q: 'What do you ask first?',
   o: [['Why do we need it, and what are the alternatives?', 'Right. The need (and how sure the demand is) and the alternatives decide whether to build at all.'],
    ['Where should we build the new factory?', 'Too early.'],
    ['Which construction firm should we hire?', 'A detail for much later.'],
    ['How quickly could it be built and running?', 'Matters, but only once you know you need it.']], a: 0,
   x: 'Start with the need and the alternatives. Location and design come later.'},
  {id: 'iv2', k: 'The recommendation', p: 'A $50M machine would save $8M a year and last 5 years.', q: 'Is it worth it?',
   o: [['No: it saves $40M over its life', 'Right. That’s less than its $50M cost; payback (6.25 years) is longer than its 5-year life.'],
    ['Yes: $8M a year is a 16% return', 'It doesn’t earn back its cost within its life.'],
    ['Yes: it pays back in about six years', 'The machine only lasts five.'],
    ['Only if interest rates are low', 'Even at zero interest it loses $10M.']], a: 0,
   x: 'Compare the payback with the life of the asset.'},
  {id: 'iv3', k: 'Run the numbers', p: 'A $60M plant adds $15M of profit a year.', q: 'What’s the payback period?',
   o: [['4 years', 'Right. $60M ÷ $15M.'], ['0.25 years', 'That divides the wrong way.'], ['25%', 'That’s the yearly return, $15M ÷ $60M, not the payback.'],
    ['15 years', 'That mistakes the yearly profit for a number of years.']], a: 0,
   x: 'Payback = upfront cost ÷ yearly profit. The inverse is the yearly return.'},
  {id: 'iv4', k: 'Root cause', p: 'A plant was built for forecast demand of 1M units a year. Three years on, it runs at 45% of capacity and loses money.', q: 'What went wrong?',
   o: [['Demand fell short of the forecast', 'Right. Fixed costs are spread over too few units.'],
    ['The plant was built too small', 'It’s more than half empty.'],
    ['Its workers are too slow to keep up', 'The problem is a lack of orders, not output speed.'],
    ['Its variable costs are too low', 'That would help.']], a: 0,
   x: 'Demand is the key assumption in capacity decisions. Test it, and phase the build where possible.'},
  {id: 'iv5', k: 'Best next question', p: 'A factory runs one shift a day at full capacity. Demand is 30% above capacity, and a new plant would cost $100M.', q: 'What do you check before building?',
   o: [['Whether a second shift could cover it', 'Right. It may meet the extra demand for far less money than a new plant.'],
    ['Where the new plant should be built', 'Premature.'],
    ['Whether demand will double in ten years', 'Useful, but a second shift may meet today’s need.'],
    ['Nothing more: demand is clearly there', 'That skips the alternatives.']], a: 0,
   x: 'Before new capacity, use the capacity you already own more fully.'},
  {id: 'iv6', k: 'Run the numbers', p: 'A plant can make 2M units a year. Fixed costs are $18M a year, and each unit earns a $15 margin.', q: 'What share of capacity must it use to break even?',
   o: [['60%', 'Right. $18M ÷ $15 = 1.2M units, or 60% of 2M.'], ['40%', 'That’s the spare capacity at breakeven.'],
    ['83%', 'That divides $15 by $18, the wrong way round.'], ['120%', 'That compares 1.2M units with 1M, not 2M.']], a: 0,
   x: 'Breakeven utilisation = (fixed costs ÷ margin per unit) ÷ capacity.'},
  {id: 'iv7', k: 'The recommendation', p: 'Owning a fleet of delivery vans costs $10M upfront and saves $1.5M a year against a delivery contractor. The vans last 6 years.', q: 'What’s the best decision?',
   o: [['Keep the contractor and skip the vans', 'Right. The vans save $9M over their life, less than the $10M they cost; payback is 6.7 years on a 6-year asset.'],
    ['Buy the vans: they save $1.5M a year', 'Not enough to cover the $10M.'],
    ['Buy: they pay back in about 6.7 years', 'That’s longer than the vans last.'],
    ['Buy half the fleet to test it', 'The same maths applies to half.']], a: 0,
   x: 'Make or buy: the saving over the asset’s life must exceed its cost.'},
  {id: 'iv8', k: 'Best next question', p: 'The base case for a new hotel shows a 4-year payback.', q: 'What should you test next?',
   o: [['The downside: lower occupancy, rates or overruns', 'Right. Test payback if occupancy or rates come in lower, or building costs overrun.'],
    ['Whether the hotel could be bigger', 'Scale before risk.'],
    ['Whether to build a second hotel too', 'Doubling the bet before testing it.'],
    ['Which brand should run the hotel', 'Matters, but the risk test comes first.']], a: 0,
   x: 'Always test the downside on the assumptions that matter most.'},
  {id: 'iv9', k: 'The recommendation', p: 'Two options both pay back in 5 years. A is a plant for a product sold on long-term contracts. B is equipment for a product riding a fashion trend.', q: 'Which is better?',
   o: [['A, the plant with long-term contracts', 'Right. Its cash is far more certain, and it keeps coming after payback.'],
    ['B: trends grow fast and pay back quickly', 'And fade fast.'],
    ['They’re equal: the payback is the same', 'Payback ignores risk and what happens afterwards.'],
    ['Neither: 5 years is too long a payback', 'A looks sound.']], a: 0,
   x: 'Payback is a blunt tool. Weigh how certain the cash is and how long it lasts.'},
 ],
 sorts: [{q: 'Does this make the investment safer or riskier?', b: ['Safer', 'Riskier'], f: [
  ['Customers have signed 5-year contracts for the output', 0, 'Demand is locked in.'],
  ['The technology could be overtaken within 3 years', 1, 'The asset may become obsolete before it pays back.'],
  ['Breakeven needs only 35% of capacity', 0, 'A big cushion if demand disappoints.'],
  ['Payback is 9 years on equipment that lasts 10', 1, 'Almost no margin for error.'],
  ['The equipment can be resold or used for other products', 0, 'Limits the loss if plans change.'],
  ['All the demand comes from a single customer', 1, 'Lose that customer and the plant is idle.'],
  ['It can be built in phases, adding capacity as demand grows', 0, 'Spends only as demand proves out.'],
  ['The building cost is estimated from an early sketch', 1, 'Early estimates tend to overrun.']]}],
 g: [['plant', {}, 2]]},
];

/* Name the situation: client statements, with the situations they are most often confused with. */
const D = {
  decline: ['Profit decline', 'profit has fallen and the client wants the cause and a fix'],
  growth: ['Revenue growth', 'the client wants more sales and asks where to find them'],
  cut: ['Cost cutting', 'the client wants costs down, usually by a set amount'],
  pricing: ['Pricing', 'the client asks what to charge, or whether to change a price'],
  entry: ['Market entry', 'the client is weighing a market it isn’t in yet'],
  launch: ['New product launch', 'the client is weighing a new product for customers it can already reach'],
  mna: ['Acquisition', 'a company is weighing whether to buy another company'],
  pe: ['Private equity due diligence', 'an investment fund is weighing whether to buy a company to sell later'],
  rival: ['Responding to a competitor', 'a rival has moved and the client must react'],
  invest: ['Big investment decision', 'the client is weighing a large spend on capacity or equipment'],
};
const NEAR = {decline: ['cut', 'growth', 'rival'], growth: ['entry', 'launch', 'mna'], cut: ['decline', 'invest', 'pricing'], pricing: ['rival', 'launch', 'decline'],
  entry: ['growth', 'launch', 'mna'], launch: ['entry', 'pricing', 'growth'], mna: ['pe', 'entry', 'invest'], pe: ['mna', 'invest', 'entry'],
  rival: ['pricing', 'decline', 'entry'], invest: ['cut', 'entry', 'mna']};
const NS = {
  decline: [['“Sales are flat, but we’re earning a third less than two years ago.”', 'Profit has fallen and the client wants to know why. Flat sales point toward costs, but it’s still a profit decline case.'],
    ['“Our margins have shrunk three years running, and the board wants to know why.”', 'A falling margin and a question of why: profit decline.'],
    ['“We used to be the most profitable chain in the region. Not any more. What happened?”', 'The client wants the cause of lost profitability: profit decline.']],
  growth: [['“We want to double revenue in five years. Where should it come from?”', 'A revenue target and a question of where to find it: revenue growth.'],
    ['“Our core market is maturing. How do we keep growing 10% a year?”', 'Growth beyond a slowing core: revenue growth. Entry or launch might be among the answers.'],
    ['“The board wants another $200M of sales by 2030.”', 'A sales target: revenue growth.']],
  cut: [['“Our costs are 15% above our rivals’. We need to close the gap.”', 'A cost gap to close: cost cutting.'],
    ['“Profit is fine, but our new owners want costs down 10% in 18 months.”', 'Profit hasn’t fallen, so it isn’t a decline case: it’s a cost target.'],
    ['“Head office has grown fast. Where can we save without hurting service?”', 'Finding savings: cost cutting.']],
  pricing: [['“We’re launching a new insulin pen. What should we charge?”', 'The decision to launch is made; the question is the price.'],
    ['“Should we raise our subscription fee from $9 to $12?”', 'A price change: pricing.'],
    ['“Every business customer pays a different price. Should we set a standard price list?”', 'Price structure: pricing.']],
  entry: [['“Should we start selling our cars in India?”', 'A market the client isn’t in yet: market entry.'],
    ['“A hospital group wants to know whether to open clinics in a new country.”', 'A new geography: market entry.'],
    ['“We make car batteries. Should we move into home energy storage?”', 'A new market with new customers and competitors: market entry. A launch is a new product for customers the client already reaches.']],
  launch: [['“We’ve developed a sugar-free version of our best-selling soda. Should we launch it?”', 'A new product for existing customers and channels: launch.'],
    ['“Our bank wants to offer a budgeting app to its existing customers. Is it worth it?”', 'A new product for customers it already has: launch.'],
    ['“Our engineers built a coffee machine that brews in 20 seconds. Should we bring it to market?”', 'Whether to launch a new product: launch.']],
  mna: [['“A rival is up for sale. Should we buy it?”', 'A company weighing whether to buy another: acquisition.'],
    ['“We could buy a software firm to add its tools to our products. Is it worth $800M?”', 'A company buying for capabilities and synergies: acquisition.'],
    ['“Should we merge with our biggest competitor?”', 'Combining two companies: acquisition, with regulators as a key risk.']],
  pe: [['“Our fund is looking at buying a chain of vet clinics. Should we?”', 'A fund buying to own for a few years and sell: private equity.'],
    ['“A buyout firm wants to know whether this company can return 2.5× its money in five years.”', 'A return target over a holding period: private equity.'],
    ['“We’re an investment firm. Is this packaging company a good buy at 9 times earnings?”', 'A financial buyer: private equity.']],
  rival: [['“A rival just cut its prices 20%. Do we match?”', 'A rival’s move to respond to.'],
    ['“A big online player is entering our market next year. How do we prepare?”', 'An entrant is coming: the client is defending, not entering.'],
    ['“A competitor launched a cheaper copy of our best product. What should we do?”', 'Responding to a rival’s launch.']],
  invest: [['“Should we build a second factory?”', 'A large capacity investment.'],
    ['“Do we buy 20 new planes, or keep flying the old ones for five more years?”', 'A large equipment spend against an alternative.'],
    ['“Our warehouse is full. Should we spend $40M on a bigger one?”', 'Capacity investment.']],
};
for (const s of S2) {
  s.items = s.items || [];
  NS[s.id].forEach(([fact, x], i) => {
    const ids = [s.id, ...NEAR[s.id]];
    s.items.push({id: `${s.id}-n${i}`, k: 'Name the situation', fact, q: 'What kind of case is this?',
      o: ids.map((k, j) => [D[k][0], j ? `${D[k][0]} is when ${D[k][1]}. That isn’t the question here.` : `Right. ${x}`]), a: 0,
      x: `Name the situation out loud before you draw anything: it tells you which tree to use. ${D[s.id][0]}: ${D[s.id][1]}.`});
  });
}
(self.SKILLS = self.SKILLS || []).push(...S2);
}
