/* Case business gym: the detailed steps behind each written question in s1.js and s2.js, by question id.
   The drill shows them under the feedback: "See the detailed calculation" for Run the numbers,
   "How to think about it" for the rest. Each entry is {s: steps, c: [label, text]}.
   A step is [lead, working (one line, a list of lines, or ''), why].
   Generated questions build their own steps in gen.js. */
(() => {
  /* Name the situation: what each situation is, and how to tell it from the near misses offered. */
  const SIT = {
    decline: ['Profit has fallen, and the client wants the cause and a fix.', [
      'Cost cutting → a target for lower costs, not a fall to explain',
      'Revenue growth → a search for more sales',
      'Responding to a competitor → starts from a rival’s move'],
      'A fall plus “why?” is profit decline, even when the numbers point at costs.'],
    growth: ['The client wants more sales and asks where to find them.', [
      'Market entry → one named market the client isn’t in yet',
      'New product launch → one named product',
      'Acquisition → one named company to buy'],
      'A target with no route chosen is revenue growth. Once a market, product or company is named, it’s entry, launch or acquisition.'],
    cut: ['The client wants costs down, usually by a set amount.', [
      'Profit decline → asks why profit fell',
      'Big investment decision → a large spend to weigh',
      'Pricing → asks what to charge'],
      'A set target for costs is cost cutting, even when profit is fine.'],
    pricing: ['The client asks what to charge, or whether to change a price.', [
      'Responding to a competitor → starts from a rival’s move',
      'New product launch → whether to launch at all',
      'Profit decline → a fall in profit to explain'],
      'If the only open question is the price, it’s a pricing case.'],
    entry: ['The client is weighing a market it isn’t in yet.', [
      'Revenue growth → a sales target with no market named',
      'New product launch → a new product for customers it already reaches',
      'Acquisition → buying a company, which can be one way in'],
      'New customers and new rivals: entry. A new product for the same customers: launch.'],
    launch: ['The client is weighing a new product for customers it can already reach.', [
      'Market entry → new customers and new rivals',
      'Pricing → only the price is in question',
      'Revenue growth → a sales target with no product named'],
      'Same customers and channels, new product: launch. New customers and rivals: entry.'],
    mna: ['A company is weighing whether to buy another company.', [
      'Private equity → a fund buying to sell in a few years, with nothing to combine',
      'Market entry → a new market, not a company',
      'Big investment decision → capacity or equipment, not a company'],
      'A company buying to combine: acquisition. A fund buying to sell: private equity.'],
    pe: ['A fund buys a company to own for a few years and sell, usually with heavy borrowing.', [
      'Acquisition → a company buying to combine, with synergies',
      'Big investment decision → capacity or equipment',
      'Market entry → a new market'],
      'A fund buying to sell: private equity. A company buying to combine: acquisition.'],
    rival: ['A rival has moved and the client must react.', [
      'Pricing → a price the client sets on its own initiative',
      'Profit decline → a fall in profit to explain',
      'Market entry → the client entering, not a rival'],
      'If the case starts with a rival’s move, it’s a response case.'],
    invest: ['The client is weighing a large spend on capacity or equipment.', [
      'Cost cutting → savings, not a spend',
      'Market entry → a new market',
      'Acquisition → buying a company'],
      'A large spend on capacity or equipment, against an alternative: big investment.']
  };
  const N = (sk, name, cue, why) => ({s: [
    ['Find the question the client is asking.', cue, why],
    ['Match it to a situation.', name, SIT[sk][0]],
    ['Rule out the near misses.', SIT[sk][1], '']],
    c: ['Tell them apart', SIT[sk][2]]});

  self.MORE = {
  /* ---------- The profit equation ---------- */
  pr1: {s: [
    ['Get price from units and revenue.', ['Revenue = units × price', '+5% revenue ≈ +6% units + price change', 'So price changed about −1%'], 'Revenue grew almost as fast as units, so price barely moved.'],
    ['Rule out the revenue stories.', ['Units +6%: no customers lost overall', 'Price about −1%: too small to cut profit 10%', 'Revenue +5%: so mix didn’t shrink it'], 'Every option that blames revenue clashes with a number you already have.'],
    ['Get costs from revenue and profit.', ['Profit = revenue − costs', 'Revenue up and profit down → costs rose faster than revenue'], 'That’s the only way both can be true.'],
    ['Ask which cost.', '', 'Next: fixed or variable, and which line rose (inputs, wages, rent, shipping).']],
    c: ['Rule of thumb', 'Units against revenue tells you price. Revenue against profit tells you costs.']},
  pr2: {s: [
    ['Start at the top of the tree.', 'Profit = revenue − costs', 'A 20% drop has to come from one side or both.'],
    ['Ask the question that splits it in two.', 'Did revenue fall, did costs rise, or both?', 'Whatever the answer, you know which half of the tree to explore next.'],
    ['Park the narrower questions.', ['Costs to cut → a fix before you know the cause', 'Market share, rival prices → only matter if revenue fell'], 'Each is useful later on one branch. Asked first, it can send you down the wrong one.']],
    c: ['Rule of thumb', 'A good first question is useful whatever the answer.']},
  pr3: {s: [
    ['Write revenue as price × volume.', 'Revenue = members × monthly fee', 'Both are flat, so revenue is flat.'],
    ['So the drop is in costs.', ['Profit = revenue − costs', 'Revenue flat and profit −15% → costs rose'], 'With revenue flat, every dollar of the drop is a cost increase.'],
    ['Rule out the revenue stories.', '', 'Members leaving, discounts and fewer sign-ups would all show up in members or the fee, and neither moved.'],
    ['Split the costs.', '', 'Next: fixed (rent, staff, energy) or variable, and which line rose.']],
    c: ['Rule of thumb', 'Price flat and volume flat means revenue is flat, so look only at costs.']},
  pr4: {s: [
    ['Find last year’s margin.', '$10M ÷ $100M = 10%', 'Margin = profit ÷ revenue.'],
    ['Find this year’s margin.', '$12M ÷ $150M = 8%', 'Divide by this year’s revenue, not last year’s.'],
    ['Compare the growth rates.', ['Profit: $10M → $12M = +20%', 'Revenue: $100M → $150M = +50%'], 'Revenue grew faster than profit, so each dollar of sales now earns less.']],
    c: ['Rule of thumb', 'Profit can rise while margin falls. Growth from discounts or low-margin products does exactly that.']},
  pr5: {s: [
    ['Name the driver that moved.', 'Cost per unit +15%, from one supplier’s prices', 'The best fix goes after this cost.'],
    ['Attack the cost itself.', ['Renegotiate the price', 'Find a second supplier', 'Redesign or substitute the input'], 'These work on the cause directly.'],
    ['See how much can be passed on.', 'Test a small price rise', 'If customers accept it, part of the increase is recovered.'],
    ['Reject fixes that treat the symptom.', ['Cut marketing → risks sales', 'Cut headcount → labour isn’t what changed', 'Wait → profit leaks meanwhile'], 'None of them touches the supplier’s price.']],
    c: ['Rule of thumb', 'Fix the driver that moved first, then soften the impact.']},
  pr6: {s: [
    ['Split costs into fixed and variable.', 'Profit = revenue − variable costs − fixed costs', 'Only variable costs grow with sales.'],
    ['With fixed costs flat, profit grows faster.', ['Revenue $100 → $120; variable costs 60% of revenue; fixed costs $30', 'Profit: $100 − $60 − $30 = $10 → $120 − $72 − $30 = $18', 'Revenue +20%, profit +80%'], 'Each extra sale adds its margin while fixed costs stay put.'],
    ['With discounts, profit can grow slower.', '', 'A lower price shrinks the margin on every sale, including the ones it already had.'],
    ['So ask how the growth comes.', '', 'At what price, and do fixed costs stay flat? Then estimate profit from the margin on the extra sales.']],
    c: ['Rule of thumb', 'Extra revenue becomes profit only through its margin.']},

  /* ---------- What drives revenue ---------- */
  rv1: {s: [
    ['Does the pair add up to all of revenue?', 'Price per drink × drinks sold = revenue', 'Every dollar of revenue is in it.'],
    ['Does it overlap?', '', 'No: each dollar comes from one drink at one price, so nothing is counted twice.'],
    ['Throw out pairs that aren’t parts of revenue.', ['Competition → a cause of change', 'Marketing → a cost', 'Coffee vs before noon → overlaps, and misses afternoon food'], '']],
    c: ['Rule of thumb', 'Price × volume is always a clean first split: complete, with no overlaps (MECE).']},
  rv2: {s: [
    ['Write the formula.', 'Ticket revenue = seats flown × load factor × average fare', 'Capacity × how full × price.'],
    ['Keep what’s in the formula.', ['Seats flown ✓', 'Load factor ✓', 'Average fare ✓'], ''],
    ['Move the rest to the cost tree.', ['Jet fuel → a cost', 'Pilots → a cost, and a limit on capacity'], 'They affect profit, not revenue.']],
    c: ['Rule of thumb', 'Wherever there are seats, rooms or machines: revenue = capacity × utilisation × price.']},
  rv3: {s: [
    ['Spot the pattern.', 'Room revenue = rooms available × ? × average nightly rate', 'Capacity and price are there. Utilisation is missing.'],
    ['Fill the gap.', 'Share of rooms filled (occupancy)', 'Rooms available × occupancy = rooms sold.'],
    ['Check the other options.', ['Staff costs → the cost tree', 'Competing hotels → a cause, not a part', 'Room size → not in the formula'], '']],
    c: ['Rule of thumb', 'Capacity × utilisation × price: look for it wherever there are rooms, seats or machines.']},
  rv4: {s: [
    ['Write the retail formula.', 'Revenue = visitors × share who buy × basket size', 'Three factors. Tick off the ones the data rules out.'],
    ['Tick off what’s flat.', ['Visitors: flat', 'Share who buy: flat', 'Prices: unchanged'], ''],
    ['See what’s left.', 'Basket size = items per basket × price per item', 'Prices are flat, so shoppers buy fewer items, or cheaper ones (mix).']],
    c: ['Rule of thumb', 'Break revenue into factors and rule them out one by one. Whatever is left is your lead.']},
  rv5: {s: [
    ['Write revenue as seats × average fare.', 'Revenue = seats filled × average fare', 'Seats are flat, so the average fare fell.'],
    ['Ask why the average fell when no fare changed.', '', 'Because the mix changed: more cheap seats, fewer expensive ones.'],
    ['Name the likely shift.', 'Fewer business-class or long-haul seats', 'Same seats, same price list, lower average.']],
    c: ['Rule of thumb', 'Volume flat and prices flat, but revenue down? It’s mix.']},
  rv6: {s: [
    ['Write subscription revenue growth.', 'Change = new customers − lost customers + change in spend per customer', 'Three parts, each with a different fix.'],
    ['Ask which part moved.', ['Fewer new customers → sales and marketing', 'More leaving → product and service', 'Less from each → pricing and downgrades'], ''],
    ['Park the rest.', ['Engineering team → a cost question', 'Price cuts → a fix before a diagnosis', 'Industry growth → context only'], '']],
    c: ['Rule of thumb', 'For subscriptions, split growth into new, lost and spend per customer before anything else.']},
  rv7: {s: [
    ['Ask how the app earns money.', '', 'It takes a cut of each fare; the driver keeps the rest.'],
    ['Write the formula.', 'Revenue = rides × average fare × take rate', 'The take rate is the share of each fare the app keeps.'],
    ['Rule out the rest.', ['Drivers × hours → supply, not revenue', 'Cars × price → the app sells no cars', 'Monthly fee → most ride apps earn per ride'], '']],
    c: ['Rule of thumb', 'A marketplace’s revenue is its cut of the transactions, not their whole value.']},
  rv8: {s: [
    ['Compare revenue per room, not occupancy.', 'Revenue per room = occupancy × rate', 'It counts every room, sold or empty.'],
    ['Today.', '60% × $200 = $120 per room', ''],
    ['After the cut.', '70% × $160 = $112 per room', ''],
    ['Compare.', '$112 is less than $120', 'More rooms filled, but less revenue: the $40 cut on every room outweighs the extra guests.']],
    c: ['Shortcut', 'At $160, occupancy must reach $120 ÷ $160 = 75% just to match today. 70% falls short.']},

  /* ---------- Fixed and variable costs ---------- */
  co1: {s: [
    ['Divide the cost by the volume.', 'Food cost per meal = food costs ÷ meals', 'Both rose 8%, so cost per meal is unchanged.'],
    ['Read what that means.', '', 'Costs rose only because it served more meals: a variable cost doing what it should.'],
    ['Rule out the other stories.', ['Food prices up 8% → cost per meal would be up 8%', 'More waste → cost per meal would rise', 'Fixed costs → food is a variable cost'], 'Each would show up as a higher cost per meal, and that’s flat.']],
    c: ['Rule of thumb', 'Divide a cost by volume before calling it a problem.']},
  co2: {s: [
    ['Picture each hotel’s $90M of costs.', ['A: almost all fixed', 'B: almost all variable, about 90% of revenue'], 'Same revenue, same profit, different cost behaviour.'],
    ['Take away 10% of demand.', ['Revenue: $100M → $90M at both', 'A’s costs barely fall: still about $90M', 'B’s costs fall 10%: $90M → $81M'], ''],
    ['Compare profit.', ['A: $90M − $90M ≈ $0, nearly all of the $10M gone', 'B: $90M − $81M = $9M, down only $1M'], 'Fixed costs don’t shrink when guests do, so the lost revenue comes straight out of A’s profit.']],
    c: ['Rule of thumb', 'High fixed costs magnify swings in demand, both up and down.']},
  co3: {s: [
    ['Write the ratio.', 'Cost of goods sold % = cost of goods sold ÷ revenue', 'It can rise from either end.'],
    ['Name the two ways it rises.', ['The top goes up: unit costs rose', 'The bottom goes down: prices fell'], 'Either one moves 60% to 66%.'],
    ['Ask the question that separates them.', 'Did our prices fall, or did unit costs rise?', 'Then, if it’s costs: which input?'],
    ['Rule out the rest.', ['Marketing, head office → operating expenses, not cost of goods sold', 'Close the factory → a fix before a diagnosis'], '']],
    c: ['Rule of thumb', 'A cost as a % of revenue can move from the cost or the price. Check both before blaming suppliers.']},
  co4: {s: [
    ['Compare the two % changes.', 'Volume −20%, total costs −5%', 'Costs barely followed volume.'],
    ['Read the cost structure from it.', ['All variable → costs −20%', 'All fixed → costs 0%', '−5% is a quarter of −20% → about a quarter variable, three quarters fixed'], ''],
    ['Work out what happened to cost per unit.', '0.95 ÷ 0.80 ≈ 1.19 → about +19%', 'Fewer units now carry nearly the same costs.']],
    c: ['Rule of thumb', '% change in costs ÷ % change in volume ≈ the variable share of costs.']},
  co5: {s: [
    ['Note the cost structure.', 'Planes, crews, airport slots: fixed', 'A flight costs about the same full or empty.'],
    ['Find the cost of one more passenger.', 'Extra cost ≈ a meal, fees, a little fuel', 'Small, so anything a passenger pays above it is almost all profit.'],
    ['So fill the empty seats.', '65% full → 35% of seats earn nothing', 'Lower fares on quiet flights can fill them, as long as regular customers don’t learn to wait for the discount.'],
    ['Rule out the rest.', ['Higher fares → emptier planes', 'Bigger planes → more empty seats and more fixed cost', 'Fewer crew → set by safety rules, and a small saving'], '']],
    c: ['Rule of thumb', 'When costs are mostly fixed, utilisation is the lever.']},
  co6: {s: [
    ['Ask what disappears if the line closes.', ['Gone: its revenue, its variable costs, its own fixed costs', 'Stays: its share of head-office costs'], ''],
    ['Work out its contribution.', 'Revenue − variable costs − its own fixed costs', 'What it adds toward head office and profit.'],
    ['Decide from the contribution.', ['Positive → closing it lowers total profit', 'Negative → closing it helps'], 'Its share of head office doesn’t vanish; it moves onto the other products.']],
    c: ['Rule of thumb', 'Judge a product, store or route by what disappears if you close it. Allocated overheads stay.']},

  /* ---------- Unit economics and breakeven ---------- */
  un1: {s: [
    ['Find the margin on each box.', '$60 − $64 = −$4', 'Every box loses money before any fixed costs.'],
    ['See what growth does.', 'Twice the boxes → twice the loss on boxes', 'With a negative margin, scale makes it worse.'],
    ['Rule out the other stories.', ['Fixed costs → even at zero, each box loses $4', 'Marketing → it doubled the customers', 'Prices too high → they’re below cost'], ''],
    ['Fix the unit first.', '', 'Raise the price, cut the cost per box, or change the product. Then grow.']],
    c: ['Rule of thumb', 'Check the margin per unit before judging growth. Scale can’t fix a negative margin.']},
  un2: {s: [
    ['Split the $45.', '$25 variable + $20 fixed per unit', 'The $20 is fixed cost spread over today’s volume.'],
    ['Ask which costs the order adds.', 'Only the $25 variable cost', 'The factory has spare capacity, so the fixed costs are paid anyway.'],
    ['Find the contribution per unit.', '$40 − $25 = $15', 'Each unit of the order adds $15 of profit.'],
    ['Check the side effects.', '', 'Will regular customers hear about the $40 price and ask for it too?']],
    c: ['Rule of thumb', 'For a one-off order on spare capacity, compare the price with the extra cost, not the average cost.']},
  un3: {s: [
    ['Separate revenue from profit.', '$50 a month is revenue', 'You need what it costs to serve and to win each customer.'],
    ['Write lifetime value.', ['Lifetime value = monthly margin × months a customer stays', 'Monthly margin = $50 × gross margin %', 'Months = 1 ÷ monthly churn'], ''],
    ['Compare it with the cost to win one.', 'Lifetime value ÷ acquisition cost', 'Only if that’s well above 1 (3× is healthy) are customers “hugely profitable”.']],
    c: ['Rule of thumb', 'Revenue per customer says nothing about profit per customer. You need margin, churn and acquisition cost.']},
  un4: {s: [
    ['Write the breakeven formula.', 'Breakeven = fixed costs ÷ margin per unit', ''],
    ['Hold the fixed costs still.', ['Fixed costs ÷ old margin = 10,000', 'Fixed costs ÷ new margin = 20,000'], 'Same top and double the result, so the bottom halved.'],
    ['Ask what halves a margin.', 'Margin = price − variable cost per unit', 'The price fell, the cost per unit rose, or both.'],
    ['Rule out the rest.', ['Fixed costs → unchanged', 'Demand → not in the formula', 'A higher price → would lower breakeven'], '']],
    c: ['Rule of thumb', 'Breakeven moves inversely with margin: halve the margin and breakeven doubles.']},
  un5: {s: [
    ['Find the monthly margin.', '$100 × 80% = $80', 'Only margin pays back what it cost to win the customer.'],
    ['Find the lifetime margin.', '$80 × 15 months = $1,200', ''],
    ['Compare with the cost to win them.', '$1,200 ÷ $900 ≈ 1.3×', 'Positive, but far short of the 3× healthy businesses aim for.'],
    ['Check the payback time.', '$900 ÷ $80 ≈ 11 months', 'A customer must stay 11 months before they make any money.']],
    c: ['Trap', 'Using revenue gives $100 × 15 = $1,500, which flatters the deal.']},
  un6: {s: [
    ['Find the payback.', '$500K ÷ $100K = 5 years', ''],
    ['Compare it with the machine’s life.', '5 years against 4', 'It wears out a year before it pays for itself.'],
    ['Check the total.', '$100K × 4 years = $400K, less than $500K', 'A $100K loss, before even counting interest.']],
    c: ['Rule of thumb', 'If payback is longer than the asset’s life, the asset destroys value.']},
  un7: {s: [
    ['Split the two questions.', ['Does each unit make money? Yes: a healthy margin', 'Are there enough units to cover fixed costs? No'], ''],
    ['Write the profit equation.', 'Profit = units × margin − fixed costs', 'The margin is fine, so there are too few units or too much fixed cost.'],
    ['Pick the levers.', ['Sell more units', 'Bring the fixed costs down'], 'Either closes the gap.'],
    ['Rule out the rest.', ['Raise prices → the margin isn’t the problem', 'Stop selling → each unit adds contribution', 'Cut variable cost → helps only a little'], '']],
    c: ['Rule of thumb', 'Unit economics asks whether each unit makes money. Scale asks whether there are enough units.']},

  /* ---------- The value chain ---------- */
  ch1: {s: [
    ['Count the buyers.', '4 chains take 80% of sales → about 20% each', 'Losing any one of them would cost a fifth of the business.'],
    ['Ask who has more alternatives.', ['The brand: few other ways to reach shoppers', 'Each chain: many other snack brands to stock'], 'The side with fewer alternatives has less power.'],
    ['Link it to the squeeze.', '', 'So the chains can push for lower prices and bigger promotions every year, and the brand has to accept.']],
    c: ['Rule of thumb', 'Power in a chain comes from concentration, scarcity and switching costs. Ask which side has fewer alternatives.']},
  ch2: {s: [
    ['See the prize.', 'Selling direct keeps the 50% the shops take', 'Less the costs of running a store: shipping, returns, marketing, technology.'],
    ['See who it competes with.', '', 'The shops that still sell most of its range.'],
    ['Name the risk.', 'Shops stock less, promote less, or drop the brand', 'A small online gain could cost a lot of shop volume.'],
    ['Plan to manage it.', ['Exclusive ranges for the shops', 'Matched prices online'], 'Keep key retailers on side while the direct channel grows.']],
    c: ['Rule of thumb', 'Moving forward in the chain captures margin but takes on costs and can upset partners.']},
  ch3: {s: [
    ['Find the margin in dollars.', '$100 − $60 = $40', 'What the retailer keeps on each jacket.'],
    ['Divide by the selling price.', '$40 ÷ $100 = 40%', 'Margin is always a share of the price.'],
    ['Don’t confuse it with markup.', '$40 ÷ $60 = 67%', 'That’s the markup: the same $40, as a share of cost.']],
    c: ['Rule of thumb', 'Margin is on price; markup is on cost. A markup always looks bigger.']},
  ch4: {s: [
    ['Name the move.', 'Making its own batteries = moving back toward suppliers', 'So the questions are about the supplier’s step, not the dealers’.'],
    ['Size the prize.', 'How much margin do battery makers earn on our cars?', 'That’s the most the client could capture.'],
    ['Test whether it could capture it.', '', 'Could it match a specialist on cost, quality and know-how, and afford the investment?'],
    ['Park the rest.', ['Dealers → the other end of the chain', 'Tyres and seats → one decision at a time', 'Customer views → don’t show whether it pays'], '']],
    c: ['Rule of thumb', 'For backward integration, weigh the margin you’d capture against investment, know-how and the risk of being worse than a specialist.']},
  ch5: {s: [
    ['Ask which step is scarce.', ['Making the drug: only the patent holder', 'Selling it: many pharmacies'], ''],
    ['Link scarcity to margin.', '', 'With no rival makers, the drug maker sets the price. Pharmacies compete with each other, which keeps their margins thin.'],
    ['Test it: what if the patent ends?', '', 'Cheap copies arrive, prices fall, and most of that 70% disappears.']],
    c: ['Rule of thumb', 'Margins follow scarcity. Whoever controls the step no one else can do keeps the most.']},
  ch6: {s: [
    ['Find the bottleneck.', 'Not enough chips for the cars people wanted', 'Chips were the scarce step.'],
    ['See what the bottleneck can do.', '', 'Raise prices and choose which customers to serve.'],
    ['See what happens to everyone else.', '', 'Carmakers paid more and built fewer cars, so their profits fell even though demand stayed strong.']],
    c: ['Rule of thumb', 'Whoever controls the scarce step sets the terms for the rest of the chain.']},

  /* ---------- Customers, competitors and market share ---------- */
  mk1: {s: [
    ['Write share as a fraction.', 'Share = client sales ÷ market', 'It rises only if the client grows faster than the market.'],
    ['Compare the growth.', 'Client +8%, market +15%', 'The client grew slower, so its slice shrank.'],
    ['Size it.', 'Share × 1.08 ÷ 1.15 ≈ share × 0.94', 'About 6% of its share gone, e.g. 20% → 18.8%.'],
    ['Ask who took it.', '', 'Which competitors and which segments grew faster?']],
    c: ['Rule of thumb', 'Always benchmark growth against the market.']},
  mk2: {s: [
    ['List what makes price wars painful.', ['Products look the same → buyers switch on price', 'High fixed costs → everyone wants to fill capacity', 'Slow growth → you can only grow by stealing'], ''],
    ['Check each market against the list.', ['Cement: identical, fixed-cost heavy, few players ✓✓✓', 'Restaurants: different menus, fragmented', 'Luxury handbags: brand, not price', 'A new market growing 40%: room for everyone'], ''],
    ['Pick the one that ticks every box.', 'Cement', 'A cut by one player spreads fast, and margins collapse for all.']],
    c: ['Rule of thumb', 'Similar products + high fixed costs + slow growth = the worst price wars.']},
  mk3: {s: [
    ['Remember share loss is rarely even.', '', 'It usually comes from one segment and one rival.'],
    ['Ask the question that finds both.', 'Which customers are we losing, and to whom?', 'It tells you where to look and which competitor to study.'],
    ['Then ask why.', '', 'Price, product, service or sales coverage? That points to the fix.']],
    c: ['Rule of thumb', 'Find the segment and the rival before choosing a response.']},
  mk4: {s: [
    ['Go through the forces one by one.', ['Rivalry: seats on a route look alike → price decides ✓', 'Buyers: compare fares online in seconds ✓', 'Suppliers: few aircraft makers, airports, unions ✓', 'Substitutes: trains, cars, video calls exist ✗', 'Fixed costs: very high, not low ✗'], ''],
    ['Tie each force to a fact.', '', 'A good answer names the two or three forces that matter and the evidence for each.'],
    ['See how they combine.', '', 'High fixed costs make airlines fight to fill seats, and powerful buyers and suppliers squeeze what’s left.']],
    c: ['Rule of thumb', 'Explain an industry’s profits with the few forces that matter most, each linked to a fact.']},
  mk5: {s: [
    ['Find the difference.', '25% − 20% = 5 points', 'The gap between two percentages is in points.'],
    ['Find the relative change.', '5 ÷ 20 = 25%', 'The change as a share of where it started.'],
    ['Say both correctly.', '', '“Share rose 5 points, a 25% increase.”']],
    c: ['Rule of thumb', '“Points” for the difference between two percentages, “%” for the relative change.']},
  mk6: {s: [
    ['Read the market structure.', 'Thousands of small clinics, steady growth', 'Fragmented, local, and nobody has scale.'],
    ['Match structure to strategy.', ['Fragmented → consolidate', 'Concentrated → differentiate or find a niche', 'Fast-growing → invest to win share'], ''],
    ['So roll it up.', 'Buy many clinics, run them as one group', 'Shared purchasing, booking and back office lower costs for all of them.'],
    ['Rule out the rest.', ['One flagship → dental care is local', 'Price war → burns cash in a local market', 'Wait → someone else does it first'], '']],
    c: ['Rule of thumb', 'Fragmented markets reward consolidation.']},
  mk7: {s: [
    ['Ask who is leaving.', 'Which customers switch, and how price-sensitive are they?', 'Most customers say they value service and reliability.'],
    ['Compare two cases.', ['A small price-hunting group leaves → a cut for everyone gives away margin', 'Core customers leave → a response is needed'], ''],
    ['Defend where it matters.', '', 'Target the segment at risk (a lower-priced offer, better terms) instead of cutting price for everyone.']],
    c: ['Rule of thumb', 'Measure a threat by segment before reacting. Don’t cut price for customers who weren’t leaving.']},

  /* ---------- Profit decline ---------- */
  dc1: {s: [
    ['Note what you already know.', ['Revenue fell', 'Costs flat'], 'So the whole drop is on the revenue side.'],
    ['Go one level down.', 'Revenue = price × volume, plus mix', 'Which of the three moved?'],
    ['Find where it’s concentrated.', 'Which stores, regions or categories?', 'A drop is rarely even across the business.'],
    ['Park the rest.', ['Staff pay → costs are flat', 'Close stores → a fix before a cause', 'Five-year strategy → too vague'], '']],
    c: ['Rule of thumb', 'Once you know which half of the tree moved, go one level down and ask where.']},
  dc2: {s: [
    ['Locate the drop.', ['Revenue and volume flat → not revenue', 'Cost per unit +12% → costs'], ''],
    ['Compare with competitors.', 'Rivals report similar cost increases', 'So the cause is shared, not inside the client.'],
    ['Name the shared cause.', 'An input everyone buys: energy, packaging, ingredients', 'Something in the market, not in the client’s factories.'],
    ['Rule out the rest.', ['Less efficient factories → rivals wouldn’t be hit', 'A rival taking customers → volume is flat', 'Discounting → revenue is flat'], '']],
    c: ['Rule of thumb', 'Everyone hit → look for a shared cause. Only the client hit → look inside.']},
  dc3: {s: [
    ['Find the driver.', ['Occupancy steady → volume is fine', 'Room rate −8% → price fell'], ''],
    ['Compare with rivals.', 'Rivals in the same cities kept their rates', 'So the market didn’t force the cut.'],
    ['Conclude it’s the client.', '', 'Customers won’t pay the client what they did: dated rooms, weaker reviews, more bookings through discount sites, or a habit of discounting.'],
    ['Rule out the rest.', ['Fewer travellers → occupancy is steady and rivals are fine', 'Staff costs → the data points to price', 'New hotels → rivals’ rates would have fallen too'], '']],
    c: ['Rule of thumb', 'Only the client’s price fell? Ask why customers won’t pay what they used to.']},
  dc4: {s: [
    ['Start with the profit equation.', ['Revenue: members × average fee ✓', 'Costs: fixed and variable ✓'], 'The two halves of profit.'],
    ['Add the market check.', 'Is the market shrinking, or are rivals taking members? ✓', 'It tells you whether the cause is inside or outside the client.'],
    ['Leave out what isn’t diagnosis.', ['Gyms abroad next year → a future plan', 'A loyalty scheme → a possible fix'], 'Fixes come once you know the cause.']],
    c: ['Rule of thumb', 'Diagnose first: revenue, costs, market. Then fix.']},
  dc5: {s: [
    ['Read the two facts together.', 'Sales +10%, profit down', 'So each sale now earns less.'],
    ['List what makes each sale earn less.', ['Costs rose: per unit, or fixed', 'The mix got worse: more low-margin products or customers'], ''],
    ['Rule out the revenue stories.', ['Lost customers → sales are up', 'Shrinking market → sales are up', 'Too little advertising → sales are growing'], '']],
    c: ['Rule of thumb', 'Revenue up and profit down: check costs and margin mix.']},
  dc6: {s: [
    ['Find where the problem is.', ['30 stores near the discounter: a quarter of shoppers gone', '170 stores: fine'], 'It’s local.'],
    ['Fit the fix to the problem.', '', 'Respond in the 30 areas, not across the chain.'],
    ['Build the local response.', ['Sharpen prices on the items shoppers compare', 'Play up what the discounter lacks: range, fresh food, service', 'Close any store that can’t cover its own costs'], ''],
    ['Rule out the rest.', ['Cut prices in all 200 → gives away margin in 170 healthy stores', 'Do nothing → no sign shoppers will return', 'Our own discount chain → slow, costly, not targeted'], '']],
    c: ['Rule of thumb', 'A local threat calls for a local response.']},
  dc7: {s: [
    ['See what was found.', 'Packaging cost per unit +30%', 'A finding, not yet a cause.'],
    ['Ask why.', ['Did the supplier raise prices?', 'A new, pricier pack design?', 'More waste?', 'Smaller orders, losing bulk discounts?'], ''],
    ['See why it matters.', '', 'Each cause has a different fix: renegotiate, redesign, cut waste, or order in bulk.']],
    c: ['Rule of thumb', 'Keep asking “why?” until you reach something the client can change.']},
  dc8: {s: [
    ['Locate the drop.', ['Costs flat', 'Revenue −10%'], 'The drop is in revenue.'],
    ['Split subscription revenue.', 'Change = new customers − lost customers + change in spend per customer', 'Three parts, each with a different fix.'],
    ['Ask which part moved.', '', 'Losing customers, winning fewer, or getting less from each?'],
    ['Park the rest.', ['Engineers → costs are flat', 'Industry margins → context only', 'Raise prices → a fix before a diagnosis'], '']],
    c: ['Rule of thumb', 'For subscriptions: new customers, lost customers and spend per customer.']},
  dc9: {s: [
    ['Note it’s the whole market.', 'Printing paper demand −5% a year, industry-wide', 'Not the client’s fault, and not something it can reverse.'],
    ['List the moves for a shrinking market.', ['Resize: cut capacity and costs', 'Shift: move to growing segments', 'Exit'], ''],
    ['Pick the fit.', 'Shrink capacity and shift toward packaging grades', 'Packaging is growing, and a paper mill can make it.'],
    ['Rule out fighting the trend.', ['More marketing → can’t reverse the shift', 'Price cuts → a price war in a shrinking market', 'A new printing mill → more capacity where demand falls'], '']],
    c: ['Rule of thumb', 'When the whole market shrinks: resize, move, or exit.']},
  dc10: {s: [
    ['Size each driver.', ['Prices: flat → $0', 'Cost per unit: flat → $0', 'Volume: −2% → small', 'Fixed costs: +$9M'], ''],
    ['Compare with the drop.', '$9M of the $10M', 'Fixed costs explain 90% of it; the volume dip the last $1M.'],
    ['Name the cause.', 'A new factory running a third full', 'Capacity added before the demand to fill it.']],
    c: ['Rule of thumb', 'Size every driver and chase the biggest.']},
  dc11: {s: [
    ['Ask where.', 'Company-wide, or in some units, regions or products?', 'It tells you where to look.'],
    ['Ask whether it’s just the client.', 'Are rivals hit too?', 'If yes, look for a market cause; if not, look inside.'],
    ['Park the rest.', ['Share price → not linked to the cause', 'Headcount → not useful yet', 'What to recommend → that’s your job'], '']],
    c: ['Rule of thumb', 'Two questions save the most time in a decline case: where, and is it just us?']},
  'decline-n0': N('decline', 'Profit decline', '“Earning a third less… sales are flat”', 'Profit fell, and the client wants to know what happened.'),
  'decline-n1': N('decline', 'Profit decline', '“Margins have shrunk… the board wants to know why”', 'A falling margin, and a question of why.'),
  'decline-n2': N('decline', 'Profit decline', '“Not any more. What happened?”', 'Lost profitability, and a question about the cause.'),

  /* ---------- Revenue growth ---------- */
  gr1: {s: [
    ['Pin down the target.', 'How much, by when, and measured how?', '10% in a year and 2× in five years need very different plans.'],
    ['Check it’s really revenue.', 'Revenue or profit?', 'Growth bought with discounts can raise revenue and lower profit.'],
    ['Then find the gap.', 'Target − where the current plan leads = the gap', 'Only then pick options (countries, products, deals) to fill it.']],
    c: ['Rule of thumb', 'Target first, options second.']},
  gr2: {s: [
    ['Compare the target with the market.', '12% target − 3% market growth = 9 points', 'Keeping pace only delivers 3%.'],
    ['List where the 9 points can come from.', ['Taking share from rivals', 'New markets', 'New products'], 'The market won’t carry it.'],
    ['Rule out the rest.', ['Keep pace → only a quarter of the target', 'Cut costs → doesn’t grow revenue', 'Cut prices → one way to take share, and a risky one'], '']],
    c: ['Rule of thumb', 'Target − market growth = what must come from share, new markets or new products.']},
  gr3: {s: [
    ['Rank the options by cost and speed.', ['(b) visits: 5%, year 1, low cost', '(c) product: 7%, year 2, medium cost', '(a) region: 9%, year 3, high cost', '(d) rival: 15% at once, very high price'], ''],
    ['Add the cheap, fast ones first.', '5% + 7% = 12%', 'Not yet 15%.'],
    ['Add the next one.', '12% + 9% = 21%', 'Over the 15% target, with a cushion if one disappoints.'],
    ['Compare with the deal.', '', '(d) closes the gap alone, but at a very high price and with integration risk, while cheaper options are unused.']],
    c: ['Rule of thumb', 'Close the gap with some margin for error, cheapest and safest first.']},
  gr4: {s: [
    ['See where the growth came from.', 'Deep discounts every weekend', 'Every discounted sale earns a thinner margin.'],
    ['Split the discounted sales.', ['Extra sales: a thin margin each', 'Sales it would have made anyway: margin given away'], ''],
    ['Compare.', '', 'The thin margin on the extra sales didn’t make up for the margin given away, so profit fell.'],
    ['Rule out the rest.', ['Discounts lower price, not costs', 'Fixed costs falling → would raise profit', 'A shrinking market → nothing says so'], '']],
    c: ['Rule of thumb', 'Check that growth comes at a margin that adds profit. Discount-led growth often doesn’t.']},
  gr5: {s: [
    ['Write revenue from today’s hotels.', 'Rooms × occupancy × rate + other spend per guest', 'Every lever here works on hotels it already has.'],
    ['Pick the levers in the formula.', ['Fill more rooms → occupancy ✓', 'Raise the rate → price ✓', 'Restaurant, spa, parking → spend per guest ✓'], ''],
    ['Leave out the rest.', ['New cities → growth from new markets', 'Housekeeping costs → a cost lever'], '']],
    c: ['Rule of thumb', 'Existing capacity: fill it, price it, sell more to each guest.']},
  gr6: {s: [
    ['Start from demand.', 'What do our customers buy elsewhere?', 'Growth needs something customers already want.'],
    ['Then test the fit.', 'Can our brand, factories and shops serve it well?', 'Demand the client is well placed to serve.'],
    ['Park the rest.', ['Factory capacity → part of the fit, after demand', 'Cheapest product → cost before demand', 'Buy a competitor → a different route'], '']],
    c: ['Rule of thumb', 'New products: customer demand first, then fit with capabilities and channels.']},
  gr7: {s: [
    ['Size what the market gives.', '4% a year for 3 years ≈ 12%', 'Doubling needs +100%.'],
    ['So most of it must come from share.', '', 'Growth far above the market means taking share or buying it.'],
    ['Read the market structure.', 'Many small independent clinics', 'Fragmented, so there are plenty of clinics to buy.'],
    ['So buy and integrate.', '', 'Acquisitions double the group fastest, and shared booking, purchasing and back office lift revenue per clinic.']],
    c: ['Rule of thumb', 'Target far above market growth → share gain or acquisitions. Fragmented markets make acquisitions practical.']},
  gr8: {s: [
    ['Write the formula.', 'Revenue = customers × visits × spend per visit', '2M × 10 × $8 = $160M.'],
    ['Size each lever on that base.', ['1 extra visit: 2M × 1 × $8 = $16M', '50¢ a visit: 2M × 10 × $0.50 = $10M', '100K customers: 100K × 10 × $8 = $8M', '5% price rise: 5% × $160M = $8M'], ''],
    ['Pick the biggest.', 'One extra visit: +$16M', 'It’s a 10% rise in visits (1 of 10); the price rise is only 5%.']],
    c: ['Shortcut', 'Turn each lever into a % of revenue: +1 visit of 10 = +10%, 50¢ of $8 ≈ +6%, 100K of 2M = +5%.']},
  gr9: {s: [
    ['See what churn costs.', 'A quarter of customers leave each year', 'It must win 25% just to stand still.'],
    ['See what 30% growth really needs.', '25% to replace + 30% growth ≈ 55% new each year', 'Most of the selling effort only refills the bucket.'],
    ['Find the cheaper lever.', '', 'Cutting churn adds growth without the cost of winning new customers.']],
    c: ['Rule of thumb', 'Check retention before celebrating growth.']},
  gr10: {s: [
    ['See the risk of five at once.', '', 'Money and management spread thin, and five chances to fail at the same time.'],
    ['Pick the best one or two.', 'Size × fit', 'Big markets where the client’s product and model fit best.'],
    ['Test, learn, then roll out.', '', 'What works in the first countries makes the next ones cheaper and safer.'],
    ['Rule out the extremes.', ['Never abroad → some markets may be very attractive', 'Biggest country only → size without fit often fails'], '']],
    c: ['Rule of thumb', 'Sequence growth bets: test, learn, then scale.']},
  'growth-n0': N('growth', 'Revenue growth', '“Double revenue in five years. Where should it come from?”', 'A revenue target, with no route chosen yet.'),
  'growth-n1': N('growth', 'Revenue growth', '“How do we keep growing 10% a year?”', 'A growth target beyond a slowing core. Entry or a launch may be part of the answer, but the question is where to grow.'),
  'growth-n2': N('growth', 'Revenue growth', '“Another $200M of sales by 2030”', 'A sales target, with no route chosen yet.'),

  /* ---------- Cost cutting ---------- */
  cc1: {s: [
    ['Ask why now.', '', 'A falling profit, a new owner or a rival’s lower costs: the reason shapes how deep and how fast.'],
    ['Ask by when, and what’s off limits.', '', 'Some costs may be protected: safety, the product, key people.'],
    ['Then map the costs.', '', 'Only once the goal and limits are clear do you look for where to cut.']],
    c: ['Rule of thumb', 'Goal and limits, then the cost map, then the cuts.']},
  cc2: {s: [
    ['Picture two teams.', ['A lean team: already at the benchmark', 'A bloated team: 30% above it'], 'Both lose 10%.'],
    ['See what goes wrong.', '', 'The lean team loses muscle, maybe costs customers value, while the bloated team keeps most of its waste.'],
    ['Cut where the evidence is.', '', 'Compare each cost with benchmarks, cut where it’s high, and protect what drives revenue.']],
    c: ['Rule of thumb', 'Across-the-board cuts are fair, not smart.']},
  cc3: {s: [
    ['Turn each cut into a share of total costs.', '% cut × the line’s share of costs', ''],
    ['Materials.', '5% × 60% = 3% of total costs', ''],
    ['Head office.', '40% × 5% = 2% of total costs', ''],
    ['Compare.', '3% beats 2%', 'A modest cut on a big line beats a deep cut on a small one.']],
    c: ['Rule of thumb', 'Big lines win, even with modest cuts.']},
  cc4: {s: [
    ['Size the gap.', '$55 − $40 = $15 a unit', 'More than a quarter of Plant B’s cost.'],
    ['See why it’s the best evidence.', '', 'Plant A proves $40 is possible, inside the company, for the same unit.'],
    ['Find what A does differently.', ['Process and layout', 'Scale and utilisation', 'Labour rates and staffing', 'Input prices'], 'Then ask whether B can copy it.'],
    ['Park the extreme moves.', '', 'Closing B is premature: the gap may be fixable, or B may serve customers A can’t.']],
    c: ['Rule of thumb', 'The best site shows what’s possible. Internal benchmarks are the most credible savings.']},
  cc5: {s: [
    ['Ask what the cost bought.', 'Store staff → service, stocked shelves, shorter queues', 'They help make the sales.'],
    ['Follow the chain.', 'Fewer staff → worse service → fewer shoppers', 'The saving cut into revenue.'],
    ['Compare the two.', 'Lost margin on lost sales > staff cost saved', 'So profit fell.']],
    c: ['Rule of thumb', 'Check what a cost buys before cutting it.']},
  cc6: {s: [
    ['Split by cost category.', ['Staff ✓', 'Medical supplies and drugs ✓', 'Buildings, equipment and energy ✓'], 'Together they cover every cost once.'],
    ['Check for overlaps.', 'Nurses ⊂ staff', 'A branch inside another branch counts costs twice.'],
    ['Check for levers.', 'Waste cuts across every branch', 'It’s a way to save, not a category of cost: it belongs lower down.']],
    c: ['Rule of thumb', 'Top-level branches cover every cost once, without overlaps. Levers come later.']},
  cc7: {s: [
    ['Size the hosting saving.', '30% × 15% = 4.5% of costs', 'Over half the 8% target, from a price change alone.'],
    ['Find the rest in commissions.', 'Sales is 30% of costs; commissions are above norms', 'Bringing them to the norm closes the remaining 3.5%.'],
    ['Protect the engineers.', '', 'They build the product customers pay for. A 20% cut hits the target but damages what wins customers.'],
    ['Rule out the rest.', ['Close the offices → big one-off costs', 'Cut every line by 8% → ignores the clear savings'], '']],
    c: ['Rule of thumb', 'Use the specific evidence before cutting the capabilities that win customers.']},
  cc8: {s: [
    ['Split cost per loaf.', 'Ingredient cost per loaf = input prices × amount per loaf', ''],
    ['Tick off prices.', 'Flour and butter prices unchanged', 'So the amount per loaf sold must have risen.'],
    ['List what raises the amount.', ['More waste: dough or loaves thrown away', 'Bigger portions', 'A recipe change'], ''],
    ['Rule out the rest.', ['Rent and energy → not ingredients', 'Fewer customers → only matters if more is thrown away'], '']],
    c: ['Rule of thumb', 'Cost per unit = price × amount. If prices are flat, look at the amount.']},
  cc9: {s: [
    ['See what makes branch cuts different.', '', 'Customers notice. A closed branch can cost revenue.'],
    ['Weigh both sides.', ['Saving: the branch’s costs', 'At risk: the revenue of customers who might leave'], ''],
    ['So ask how each branch is used.', 'Visits, accounts, sales; and what happens if it closed?', 'Close or shrink where the saving beats the revenue at risk.']],
    c: ['Rule of thumb', 'For cuts customers notice, test the revenue at risk as well as the saving.']},
  cc10: {s: [
    ['Find what customers value.', 'Fast delivery', 'That’s why they choose the client.'],
    ['Sort the cuts by whether customers see them.', ['Fewer vans and drivers → slower delivery: seen', 'Office leases → unseen', 'Combined purchasing → unseen', 'Fewer reports and meetings → unseen'], ''],
    ['Pick the riskiest.', 'Fewer vans and drivers', 'It cuts into the reason customers come.']],
    c: ['Rule of thumb', 'Protect the costs behind what customers value. Cut where they won’t notice.']},
  'cut-n0': N('cut', 'Cost cutting', '“Costs 15% above our rivals’… close the gap”', 'A cost gap to close.'),
  'cut-n1': N('cut', 'Cost cutting', '“Profit is fine… costs down 10% in 18 months”', 'A cost target. Profit hasn’t fallen, so it isn’t a decline case.'),
  'cut-n2': N('cut', 'Cost cutting', '“Where can we save without hurting service?”', 'A search for savings.'),

  /* ---------- Pricing ---------- */
  pc1: {s: [
    ['Ask the goal.', 'Profit now, share, or a premium position?', 'It decides where in the range to price.'],
    ['Ask what buyers would use instead.', '', 'Their alternative, plus any extra value you add, sets the ceiling.'],
    ['Use cost as the floor.', '', 'Cost tells you the lowest price that makes money, not the right price.']],
    c: ['Rule of thumb', 'Price between the floor (cost) and the ceiling (value to the customer). The goal picks the spot.']},
  pc2: {s: [
    ['Find the margin today.', '$100 − $60 = $40', ''],
    ['Find the margin after the cut.', '$90 − $60 = $30', 'The whole $10 cut comes off the margin.'],
    ['Find the volume that keeps profit flat.', '$40 ÷ $30 = 1.33 → +33%', 'Each unit now earns three quarters as much, so you need a third more units.']],
    c: ['Rule of thumb', 'Volume needed = old margin ÷ new margin − 1.']},
  pc3: {s: [
    ['Ask what customers see.', '', 'Rivals matched within a week, so fares are lower everywhere and nobody has a reason to switch.'],
    ['Ask what happens to volume.', '', 'About the same passengers for each airline: no share won.'],
    ['Ask what happens to margin.', 'Fares −15% on the same volume', 'Every airline earns less.']],
    c: ['Rule of thumb', 'If rivals will match, a price cut only moves money to customers.']},
  pc4: {s: [
    ['Find the savings over the pump’s life.', '$3,000 × 5 years = $15,000', ''],
    ['Add the price of the alternative.', '$10,000 + $15,000 = $25,000', 'Paying more than this is worse than the old pump.'],
    ['Price below the ceiling.', '', 'Leave part of the $15,000 with the customer so switching clearly pays.']],
    c: ['Rule of thumb', 'Value ceiling = price of the alternative + the extra value over its life.']},
  pc5: {s: [
    ['See the two segments.', ['Small firms: $30 is too much', 'Large firms: would pay more for extras'], 'One price is wrong for both.'],
    ['Price to each one’s value.', ['Basic tier, cheaper: wins small firms', 'Premium tier, more features: earns more from large firms'], ''],
    ['Rule out a single price.', ['$20 → gives money away on large firms', '$40 → loses small firms', 'Keep $30 → both problems'], '']],
    c: ['Rule of thumb', 'When segments value a product differently, tiers capture more of each.']},
  pc6: {s: [
    ['Find the revenue change.', '1.08 × 0.98 ≈ 1.06 → about +6%', 'Price up 8%, visits down 2%.'],
    ['Find what happened to costs.', '', 'With 2% fewer cups to make, variable costs fell a little.'],
    ['Put it together.', '', 'Revenue up, costs slightly down, so profit rose. Customers barely reacted to price.']],
    c: ['Rule of thumb', 'When buyers react little to price, a rise goes almost straight to profit.']},
  pc7: {s: [
    ['Name the two unknowns.', ['How many customers could switch?', 'Will rivals follow?'], ''],
    ['See why they decide it.', ['Rivals follow → few switch, the rise sticks', 'Rivals hold → customers move to them'], ''],
    ['Park the rest.', '', 'Revenue at today’s volume assumes no one reacts, and the price five years ago doesn’t say how buyers react now.']],
    c: ['Rule of thumb', 'For a price rise, ask how much volume you lose and whether rivals follow.']},
  pc8: {s: [
    ['Find each product’s margin.', ['Machine: $200 − $180 = $20', 'Pod: 80¢ − 20¢ = 60¢'], 'The pods earn the profit.'],
    ['Count a customer’s pods.', 'e.g. 1,000 pods × 60¢ = $600', 'Far more than the $20 on the machine.'],
    ['So win the customer with the machine.', '', 'Price it near the rival’s, even close to cost, and earn on pods, as long as only its own pods fit.'],
    ['Rule out the rest.', ['Higher machine price → buyers go to the $120 rival', '20¢ pods → gives away the profit', '$120 machine + $2 pods → loses $60 a machine and drives users away'], '']],
    c: ['Rule of thumb', 'Price on the whole customer lifetime. When refills earn the profit, price the device to win the customer.']},
  pc9: {s: [
    ['Read the signals.', ['Sold out in a day', 'Resellers charge twice the price'], 'Buyers will pay far more.'],
    ['See who captured the value.', '', 'The resellers: they earn the gap between the client’s price and what buyers pay.'],
    ['Find the cause.', 'Cost plus 20%', 'It looked at costs, not at what the gadget is worth to buyers.']],
    c: ['Rule of thumb', 'A sell-out and a resale premium mean the price was too low.']},
  pc10: {s: [
    ['Find the margin today.', '$50 − $35 = $15', ''],
    ['Find the margin after the rise.', '$55 − $35 = $20', 'The whole $5 rise goes to margin.'],
    ['Find the volume that earns the same profit.', '$15 ÷ $20 = 75% of today’s volume', 'So it can lose up to 25% before profit falls.']],
    c: ['Rule of thumb', 'Volume you can lose = rise ÷ new margin.']},
  'pricing-n0': N('pricing', 'Pricing', '“What should we charge?”', 'The launch is decided; the open question is the price.'),
  'pricing-n1': N('pricing', 'Pricing', '“Raise our fee from $9 to $12?”', 'A price change to weigh.'),
  'pricing-n2': N('pricing', 'Pricing', '“Should we set a standard price list?”', 'A question about price structure.'),

  /* ---------- Market entry ---------- */
  en1: {s: [
    ['Ask why.', 'Why Brazil, and why now?', 'Growth at home slowing? A customer asking? A rival there? The reason shapes the tests.'],
    ['Ask what success means.', 'Revenue, profit, share, and by when?', 'It sets the bar the market has to clear.'],
    ['Then build the tree.', '', 'Market, ability to win, economics, route. Factories, buying a company and exchange rates come later, inside it.']],
    c: ['Rule of thumb', 'Why and what success means come first. The tree follows.']},
  en2: {s: [
    ['Is the market attractive?', ['Size and growth ✓', 'Competitors and how they’ll react ✓'], ''],
    ['Can we win?', 'An edge customers care about ✓', ''],
    ['Does it pay?', 'Cost to enter and payback ✓', ''],
    ['Leave out the rest.', 'Cutting costs at home → a different question', 'The fourth branch, the route (build, buy, partner), comes once the answer is yes.']],
    c: ['Rule of thumb', 'Market, ability to win, economics, route: four questions, each needed.']},
  en3: {s: [
    ['Test the market.', 'Large, growing 10% a year', 'Attractive.'],
    ['Test the ability to win.', ['3 incumbents hold 85%, with strong brands', 'Customers rarely switch', 'The newcomer has no clear edge'], 'Poor.'],
    ['Combine the two tests.', '', 'Both must pass. An attractive market is no use if the client can’t win share profitably.'],
    ['Rule out the rest.', ['Room for everyone → not when customers won’t switch', 'Lower prices → incumbents can match and outlast', 'Wait → creates no edge'], '']],
    c: ['Rule of thumb', 'Ask “can we win?” as firmly as “is it attractive?”.']},
  en4: {s: [
    ['Find the barrier.', 'A licence takes about 4 years', 'Time, not money, blocks entry.'],
    ['Find the shortcut.', 'Small licensed banks are for sale', 'Buying one brings the licence with it.'],
    ['Compare the routes.', ['Build → 4 years’ delay', 'Partner → may still need a licence, less control', 'Buy → in quickly, with full control'], '']],
    c: ['Rule of thumb', 'When the barrier is time or a licence, buying is often the fastest route.']},
  en5: {s: [
    ['Count the ramp-up.', 'Years 1–2: breakeven, $0', 'Nothing is paid back yet.'],
    ['Count the profit years needed.', '$40M ÷ $10M = 4 years', ''],
    ['Add them up.', '2 + 4 = 6 years', 'Paid back at the end of year 6.']],
    c: ['Rule of thumb', 'Payback starts only when the profit does.']},
  en6: {s: [
    ['Find the key assumption.', '15% share in year one', 'The whole plan rested on it.'],
    ['Test it against reality.', '', 'Newcomers usually build share slowly: customers need reasons to switch, and incumbents fight back.'],
    ['Link it to the losses.', '', 'Costs sized for 15% share, revenue from far less: three years of losses.']],
    c: ['Rule of thumb', 'Test the share assumption against what newcomers usually achieve.']},
  en7: {s: [
    ['Read the leader’s history.', 'Cut prices sharply in every city a rival entered', 'Expect the same here.'],
    ['Plan for it.', ['Enough funding to survive a price war', 'Or a segment the leader serves badly'], ''],
    ['Rule out the rest.', ['It won’t notice → its record says it will', 'Price above it → no edge to justify it', 'Copy it → no reason to switch'], '']],
    c: ['Rule of thumb', 'Plan for the incumbent’s reaction, above all when it has reacted the same way before.']},
  en8: {s: [
    ['See the limit of one method.', '', 'A single top-down number can rest on one bad assumption.'],
    ['Size it from the bottom up.', ['Outlets × sales per outlet', 'or customers × spend per customer'], 'Built from different data.'],
    ['Compare the two.', '', 'If they agree, trust the $2B; if not, find which assumption is off.']],
    c: ['Rule of thumb', 'Cross-check a market size with a second method.']},
  en9: {s: [
    ['Note what’s settled.', ['Market: attractive', 'Product: right'], 'The answer is yes. The route is the open question.'],
    ['Compare the routes.', ['Build: 3 years, full control', 'Buy: fast, costly, integration risk', 'Partner: fast, cheaper, less control'], ''],
    ['Ask about speed and cost.', '', 'Could a partner or a purchase get in faster, and what would it cost?']],
    c: ['Rule of thumb', 'Once the answer is yes, compare build, buy and partner on speed, cost and control.']},
  'entry-n0': N('entry', 'Market entry', '“Selling our cars in India?”', 'A country the client doesn’t sell in yet.'),
  'entry-n1': N('entry', 'Market entry', '“Open clinics in a new country?”', 'A new geography for the client.'),
  'entry-n2': N('entry', 'Market entry', '“Move into home energy storage?”', 'A new market, with new customers and new competitors.'),

  /* ---------- New product launch ---------- */
  la1: {s: [
    ['Ask who would buy it.', '', 'Is there a real need, and how big is it?'],
    ['Ask what they’d stop buying.', ['A rival’s crisps → new profit', 'The client’s own crisps → cannibalisation'], ''],
    ['Park the rest.', '', 'Packaging, equipment and advertising come once demand is clear.']],
    c: ['Rule of thumb', 'Start with the customer: the need, the alternative, and whether they already buy from you.']},
  la2: {s: [
    ['Find the profit on the new phone.', '2M × $100 = $200M', ''],
    ['Find the profit lost on the old model.', '2M × 50% = 1M switchers; 1M × $80 = $80M', 'Their old sales disappear.'],
    ['Net it out.', '$200M − $80M = $120M', 'Switchers still earn $100 on the new phone; only their old $80 is lost.']],
    c: ['Rule of thumb', 'Net gain = new profit − margin lost on switched sales.']},
  la3: {s: [
    ['See what the test measured.', '70% of people who tried it liked it', 'Only people who had already tried it.'],
    ['Walk the funnel.', 'Aware × try × buy again', 'Each step loses people: many never hear of it, most never try it.'],
    ['Find the mistake.', '', 'The forecast treated liking as buying, so it overstated demand fivefold.']],
    c: ['Rule of thumb', 'Forecast through the funnel. Liking scores overstate demand.']},
  la4: {s: [
    ['Set the right comparison.', ['Launch: lose some premium sales to our own cheap version', 'Don’t launch: lose those sales to the rival'], 'Not against today’s sales.'],
    ['Compare.', '', 'If the rival would take those customers anyway, better they go to the client’s product.'],
    ['Rule out the rest.', ['Never cannibalise → ignores the rival', 'Cut the premium price → margin lost on every premium customer', 'Wait → the rival takes the segment first'], '']],
    c: ['Rule of thumb', 'Judge cannibalisation against what happens if you don’t launch.']},
  la5: {s: [
    ['Check the competition.', 'Unique and patented', 'No rivals to race for share.'],
    ['Check what buyers will pay.', 'The hospitals that need it most will pay a lot', ''],
    ['So skim.', '', 'Start high to earn from the buyers who value it most, then lower the price to reach the rest.']],
    c: ['Rule of thumb', 'Skim when the product is unique and highly valued. Price low to win share fast against rivals.']},
  la6: {s: [
    ['See how wide the range is.', '500 to 2,000 meals a day: 4×', 'Too uncertain to bet 100 sites on.'],
    ['Buy information cheaply.', 'Pilot 2–3 sites', 'Real numbers for a fraction of the cost.'],
    ['Rule out the rest.', ['100 sites on the average → a huge bet on a guess', 'Cancel → the upside may be large', 'The highest forecast → optimism, not evidence'], '']],
    c: ['Rule of thumb', 'When the forecast is uncertain, run a pilot.']},
  la7: {s: [
    ['Hear of it.', '8M × 50% = 4M', ''],
    ['Try it.', '4M × 20% = 800K', ''],
    ['Keep buying.', '800K × 40% = 320K', '']],
    c: ['Shortcut', 'Multiply the rates first: 50% × 20% × 40% = 4%, and 4% of 8M = 320K.']},
  la8: {s: [
    ['Note what’s settled.', 'The product is worth launching', 'Now: how to get it to buyers.'],
    ['Ask about the new channels.', ['Gyms', 'Online'], 'Can the client reach them, itself or through partners, and at what cost?'],
    ['Keep what works.', '', 'Supermarkets stay. The new channels are on top.']],
    c: ['Rule of thumb', 'Once the economics pass, plan the channel, price and promotion.']},
  la9: {s: [
    ['Ask where the buyers came from.', '', 'Many switched from the company’s own pricier shampoos.'],
    ['Compare the margins.', '', 'Each switcher now earns the thinner budget margin instead of the premium one.'],
    ['Put it together.', 'Margin lost on switchers > margin from new buyers', 'So total profit fell, even as the budget shampoo beat its forecast.']],
    c: ['Rule of thumb', 'A cheaper product that takes sales from a pricier one can lower profit while beating its own forecast.']},
  'launch-n0': N('launch', 'New product launch', '“A sugar-free version… Should we launch it?”', 'A new product for the customers and shops it already has.'),
  'launch-n1': N('launch', 'New product launch', '“A budgeting app to its existing customers”', 'A new product for customers it already has.'),
  'launch-n2': N('launch', 'New product launch', '“Should we bring it to market?”', 'Whether to launch a new product.'),

  /* ---------- Acquisition ---------- */
  ma1: {s: [
    ['Ask what the deal is for.', ['Growth: new customers or markets', 'Cost: scale savings', 'Capability: technology, people', 'Defence: keep a rival away'], 'Each reason needs different tests.'],
    ['Let the reason set the tests.', '', 'It tells you which synergies to count and which risks matter.'],
    ['Park the rest.', '', 'Price, management and IT systems come later, once you know what the target is worth to the client.']],
    c: ['Rule of thumb', 'Start with the strategic reason for the deal.']},
  ma2: {s: [
    ['Find the value to the client.', '$300M on its own + $60M synergies = $360M', 'The most it should ever pay.'],
    ['Compare with the asking price.', '$380M − $360M = $20M too much', 'The premium is $80M; the synergies only justify $60M.'],
    ['Decide.', '', 'Paying $380M hands the seller all the synergies and $20M more.']],
    c: ['Rule of thumb', 'Most to pay = value on its own + realistic synergies − integration costs.']},
  ma3: {s: [
    ['Read the two facts together.', ['Savings: $30M of $100M', 'The target’s best engineers left'], 'The integration went wrong.'],
    ['Link people to savings.', '', 'Cultures clashed, key people left with their know-how, and combining the teams slowed.'],
    ['Rule out the rest.', '', 'Price, market growth and paying in shares don’t explain missed savings.']],
    c: ['Rule of thumb', 'Plan integration and keeping key people as carefully as the price.']},
  ma4: {s: [
    ['Write the formula.', 'Value ≈ profit × multiple', 'Use the multiple similar companies sell for.'],
    ['Multiply.', '$25M × 8 = $200M', ''],
    ['Sanity-check it.', '$200M ÷ $25M = 8', 'A buyer would earn back the price in about 8 years of profit.']],
    c: ['Shortcut', '× 8 is double three times: $25M → $50M → $100M → $200M.']},
  ma5: {s: [
    ['Count the cost savings.', '$30M a year → count most of it', 'Closing duplicate offices or combining purchasing is in the buyer’s own hands.'],
    ['Turn revenue into profit.', 'e.g. $50M × 20% margin = $10M', 'Revenue adds profit only at its margin.'],
    ['Discount the revenue gains.', '', 'They depend on customers buying more, so count only part of that $10M.']],
    c: ['Rule of thumb', 'Cost synergies are more reliable than revenue synergies.']},
  ma6: {s: [
    ['See who is combining.', 'The two biggest players in the market', 'Together they’d face far less competition.'],
    ['Name the risk.', 'Competition regulators', 'They may block the deal, or force sell-offs that remove much of the value.'],
    ['Check it early.', '', 'Before spending months on a deal that may never close.']],
    c: ['Rule of thumb', 'Large deals between leaders face regulatory risk.']},
  ma7: {s: [
    ['Name what the client needs.', 'Sales reach in Asia', 'The deal is one way to get it.'],
    ['Compare the routes.', ['Buy: $1B, full control', 'Partner: 15% commission, fast, less control', 'Build: slow, full control'], ''],
    ['Weigh cost, speed and control.', '', 'If the distributor gives most of the benefit, $1B of control may not be worth it.']],
    c: ['Rule of thumb', 'Compare an acquisition with building and partnering.']},
  ma8: {s: [
    ['Find who got the gains.', '', 'The 40% premium went to the target’s shareholders on day one.'],
    ['Compare the premium with the synergies.', '', 'The synergies arrived, but were worth less than the premium.'],
    ['Read the share price.', '', 'The buyer’s shareholders paid more than they got back, so its share price fell.']],
    c: ['Rule of thumb', 'A deal can work operationally and still destroy value if the buyer paid too much.']},
  ma9: {s: [
    ['Read what’s under the gap.', ['Cost savings', 'Revenue gains'], 'Both come from combining the two companies.'],
    ['Name the branch.', 'Synergies', 'It covers both, and nothing else does.'],
    ['Check the full tree.', 'The target alone, synergies, price, risks', 'The four questions of any acquisition.']],
    c: ['Rule of thumb', 'An acquisition tree: the target alone, synergies, price and risks.']},
  'mna-n0': N('mna', 'Acquisition', '“A rival is up for sale. Should we buy it?”', 'A company weighing whether to buy another.'),
  'mna-n1': N('mna', 'Acquisition', '“Buy a software firm to add its tools to our products”', 'A company buying for capabilities and synergies.'),
  'mna-n2': N('mna', 'Acquisition', '“Merge with our biggest competitor?”', 'Combining two companies, with regulators as a key risk.'),

  /* ---------- Private equity ---------- */
  pe1: {s: [
    ['Compare how long each owns it.', ['Fund: three to seven years, then sells', 'Company: usually for good'], ''],
    ['Compare how each pays.', ['Fund: mostly debt', 'Company: cash, shares, some debt'], ''],
    ['Compare what each adds.', ['Fund: no business to combine it with, so no synergies', 'Company: synergies'], 'So a fund’s case rests on cash flow, debt, the plan and the exit.']],
    c: ['Rule of thumb', 'A fund buys to sell, borrows heavily, and has no synergies to count.']},
  pe2: {s: [
    ['Find what the fund takes home.', '$500M − $250M = $250M', 'The debt is repaid first.'],
    ['Divide by what it put in.', '$250M ÷ $100M = 2.5×', '']],
    c: ['Rule of thumb', 'Money back = exit value − debt. Divide by the money put in.']},
  pe3: {s: [
    ['See where the value growth comes from.', ['Buy: 8 × earnings', 'Sell: 12 × the same earnings'], 'Earnings are flat, so all the growth is the higher multiple.'],
    ['Size it.', '12 ÷ 8 = 1.5×', 'Buyers would have to pay 50% more for the same earnings.'],
    ['Ask whether the fund controls it.', '', 'No: market conditions set the selling multiple, and they often fall.'],
    ['Rebuild the case.', '', 'Base it on growing earnings and paying down debt. Treat a higher multiple as upside.']],
    c: ['Rule of thumb', 'A plan that only works with a higher exit multiple is a weak plan.']},
  pe4: {s: [
    ['Note the starting point.', 'A market leader with 25% margins', 'Already good; the easy gains may be gone.'],
    ['Ask where extra earnings come from.', ['Growth: new customers, products, markets', 'Margins: costs, pricing', 'Buying smaller rivals'], ''],
    ['Ask who will deliver it.', '', 'A plan needs people who can carry it out.']],
    c: ['Rule of thumb', 'A fund needs a concrete plan to raise earnings, and people to deliver it.']},
  pe5: {s: [
    ['See what debt does.', '', 'Interest is fixed. It must be paid whatever earnings do.'],
    ['Follow the recession.', 'Earnings −30%, interest unchanged', 'The cash left to pay interest shrank until it wasn’t enough.'],
    ['Learn the lesson.', '', 'Test the downside before buying: could it still pay its interest if earnings fell sharply?']],
    c: ['Rule of thumb', 'Debt magnifies a downturn. Check that cash covers interest in a bad year too.']},
  pe6: {s: [
    ['See what’s settled.', ['The company: liked', 'The plan: liked'], 'The way out isn’t.'],
    ['Ask about the exit.', 'Who buys it later, and at what multiple?', 'Another fund, a company, the stock market?'],
    ['See why it matters.', '', 'The fund gets its money back only when it sells.']],
    c: ['Rule of thumb', 'Know the likely buyers before you buy.']},
  pe7: {s: [
    ['See what heavy debt needs.', '', 'Interest and repayments every year, on time.'],
    ['Compare the two cash flows.', ['A: grows 15%, unpredictable', 'B: grows 4%, very steady, loyal customers'], ''],
    ['Pick the one that pays reliably.', 'B', 'Steady cash pays the debt; the plan can add growth. A could miss a payment in a bad year.']],
    c: ['Rule of thumb', 'Debt-heavy buyouts favour steady, predictable cash flow.']},
  pe8: {s: [
    ['Find the price.', '$40M × 9 = $360M', ''],
    ['Find the debt.', '$360M − $150M = $210M', 'Debt is whatever the fund doesn’t put in.'],
    ['Find the debt share.', '$210M ÷ $360M ≈ 58%', 'The fund’s $150M is the other 42%.']],
    c: ['Rule of thumb', 'Price = earnings × multiple. Debt = price − the fund’s money.']},
  pe9: {s: [
    ['Look five years ahead.', 'Diesel cars give way to electric ones', 'Demand for diesel parts falls.'],
    ['Ask who buys it then.', '', 'A buyer in five years will price in a shrinking market, at a lower multiple.'],
    ['So size the decline first.', 'How fast will diesel demand shrink?', 'It may decide the case on its own.']],
    c: ['Rule of thumb', 'Check the market’s long-term direction first: a buyer in five years will.']},
  'pe-n0': N('pe', 'Private equity due diligence', '“Our fund is looking at buying a chain of vet clinics”', 'A fund buying to own for a few years and then sell.'),
  'pe-n1': N('pe', 'Private equity due diligence', '“A buyout firm… return 2.5× its money in five years?”', 'A return target over a holding period.'),
  'pe-n2': N('pe', 'Private equity due diligence', '“We’re an investment firm… a good buy at 9 times earnings?”', 'A financial buyer judging price and return.'),

  /* ---------- Responding to a competitor ---------- */
  cp1: {s: [
    ['Understand the move.', 'Why did they cut, and can they keep it up?', 'Clearing stock, buying share, or lower costs? Each lasts a different time.'],
    ['Size the threat.', 'Who is switching, and how many?', 'A few price-hunters, or core customers?'],
    ['Then pick the response.', '', 'Matching, a cut of 25% and the cost of matching all come after you know the threat.']],
    c: ['Rule of thumb', 'Understand the move, size the threat, then respond.']},
  cp2: {s: [
    ['Find who is switching.', ['A small group of price-hunters: leaving', 'Loyal business customers: staying, they value service'], ''],
    ['Respond where the threat is.', ['Keep the price for most customers', 'Offer price-hunters a cheaper basic option'], ''],
    ['Rule out the rest.', ['Cut for everyone → margin lost on loyal customers', 'Raise prices → pushes more to the rival', 'Never respond → the group may grow; keep watching'], '']],
    c: ['Rule of thumb', 'Respond where the threat is, not everywhere.']},
  cp3: {s: [
    ['Check the two facts.', ['15% below the client for two years', 'Profitable all along'], ''],
    ['Rule out a temporary move.', ['Buying share → it would be losing money', 'Clearing stock → not for two years', 'Running out of money → it’s profitable'], ''],
    ['Conclude.', 'A genuine cost advantage', 'The low prices are here to stay, so the client needs a structural answer: lower costs, or a different edge.']],
    c: ['Rule of thumb', 'Whether the rival can keep it up decides your response.']},
  cp4: {s: [
    ['Price matching.', '$5 × 2M units = $10M', 'The cut applies to every unit it keeps.'],
    ['Price not matching.', '10% × 2M = 200K units lost; 200K × $20 = $4M', 'Lost units cost their margin, not their price.'],
    ['Compare.', '$4M < $10M', 'Not matching costs less.']],
    c: ['Rule of thumb', 'Compare the cut × volume kept with the margin × volume lost.']},
  cp5: {s: [
    ['See where it starts.', 'Small firms the client ignores', 'It builds a base there unopposed.'],
    ['See where it can go.', '', 'Simple and cheap now, but it can improve and move up to the client’s core customers.'],
    ['See why it’s dangerous.', '', 'By the time it reaches them, it has scale, a cheaper model and a product that’s good enough.']],
    c: ['Rule of thumb', 'Watch rivals who serve customers you ignore with a cheaper, simpler model.']},
  cp6: {s: [
    ['See the spiral.', 'Cut → match → cut again', 'Each round lowers margins for both, and neither wins share.'],
    ['Change the ground.', ['Schedule', 'Service', 'Loyalty schemes'], 'Where the client has an edge price can’t erase.'],
    ['Rule out the rest.', ['Cut deeper → escalates the war', 'Leave at once → premature if the route can be profitable', 'Agree prices with the rival → price-fixing, illegal'], '']],
    c: ['Rule of thumb', 'Price wars rarely have winners. Move to ground where you have an edge.']},
  cp7: {s: [
    ['Map the entrant’s likely offer.', 'What will it sell, at what price, to whom?', 'It probably won’t serve every customer equally well.'],
    ['Map the client’s edge.', '', 'Design, showrooms, delivery and assembly, service: what can’t it copy easily?'],
    ['Then respond.', '', 'Defend where the offers overlap, and lean into the edge. Price cuts or a sale come later, if at all.']],
    c: ['Rule of thumb', 'Map the entrant’s offer against your strengths before you respond.']},
  cp8: {s: [
    ['Find the lasting answer.', 'Build the feature: 18 months', 'Customers love it, so the client needs it.'],
    ['Find the short-term answer.', 'Keep at-risk customers until then', 'Offers, service, or other strengths, aimed at those likely to leave.'],
    ['Rule out the rest.', ['Ignore it → customers love it', 'Cut every price → costly and untargeted', 'Sue → no grounds'], '']],
    c: ['Rule of thumb', 'Pair a lasting answer with a short-term one.']},
  cp9: {s: [
    ['See what matching kept.', 'Share held steady', 'Customers stayed.'],
    ['See what it cost.', '', 'A lower margin on every sale, including customers who would never have switched.'],
    ['Put it together.', 'Same volume × thinner margin', 'So profit fell 30%.']],
    c: ['Rule of thumb', 'The goal is profit, not share. Matching is often the most expensive response.']},
  'rival-n0': N('rival', 'Responding to a competitor', '“A rival just cut its prices 20%. Do we match?”', 'A rival’s move to respond to.'),
  'rival-n1': N('rival', 'Responding to a competitor', '“A big online player is entering our market”', 'A rival is coming. The client is defending, not entering.'),
  'rival-n2': N('rival', 'Responding to a competitor', '“A competitor launched a cheaper copy”', 'Responding to a rival’s launch.'),

  /* ---------- Big investment decision ---------- */
  iv1: {s: [
    ['Ask why.', 'What need does it meet, and how sure is the demand?', 'A factory for demand that never comes loses money for years.'],
    ['Ask what else could meet it.', ['Run existing plants harder: extra shifts', 'Outsource', 'Buy capacity'], 'Cheaper routes may exist.'],
    ['Park the rest.', '', 'Where, who builds it and how fast all come once you know it’s needed.']],
    c: ['Rule of thumb', 'Start with the need and the alternatives. Location and design come later.']},
  iv2: {s: [
    ['Find the savings over its life.', '$8M × 5 years = $40M', ''],
    ['Compare with the cost.', '$40M < $50M', 'It loses $10M, before counting interest.'],
    ['Check with payback.', '$50M ÷ $8M = 6.25 years', 'Longer than its 5-year life.']],
    c: ['Rule of thumb', 'Compare the payback with the life of the asset.']},
  iv3: {s: [
    ['Write the formula.', 'Payback = upfront cost ÷ yearly profit', ''],
    ['Divide.', '$60M ÷ $15M = 4 years', ''],
    ['Note the inverse.', '$15M ÷ $60M = 25% a year', 'The yearly return. 1 ÷ 4 years = 25%.']],
    c: ['Rule of thumb', 'Payback and yearly return are inverses: 4 years ↔ 25%.']},
  iv4: {s: [
    ['Read the utilisation.', '45% of capacity', 'More than half the plant stands idle.'],
    ['Link it to the losses.', '', 'Fixed costs sized for 1M units are spread over about 450K, so each unit carries more than twice the fixed cost.'],
    ['Find the cause.', 'Demand fell short of the forecast', 'The plant was built on a number that didn’t come true.']],
    c: ['Rule of thumb', 'Demand is the key assumption in capacity decisions. Test it, and build in phases where you can.']},
  iv5: {s: [
    ['Note what’s unused.', 'One shift a day', 'The plant stands idle for two thirds of the day.'],
    ['Size the need.', '+30% demand', 'A second shift could add far more than that, given staff and maintenance.'],
    ['Compare the cost.', '', 'A second shift costs wages and overheads. A new plant costs $100M upfront.']],
    c: ['Rule of thumb', 'Before buying new capacity, use what you own more fully.']},
  iv6: {s: [
    ['Find the breakeven volume.', '$18M ÷ $15 = 1.2M units', 'Units needed to cover the fixed costs.'],
    ['Divide by capacity.', '1.2M ÷ 2M = 60%', '']],
    c: ['Rule of thumb', 'Breakeven utilisation = (fixed costs ÷ margin per unit) ÷ capacity.']},
  iv7: {s: [
    ['Find the savings over the vans’ life.', '$1.5M × 6 years = $9M', ''],
    ['Compare with the cost.', '$9M < $10M', 'Owning loses $1M against the contractor.'],
    ['Check with payback.', '$10M ÷ $1.5M ≈ 6.7 years', 'Longer than the vans last. Half the fleet has the same maths.']],
    c: ['Rule of thumb', 'Make or buy: the saving over the asset’s life must exceed its cost.']},
  iv8: {s: [
    ['See what the base case assumes.', '', 'Occupancy, room rates and building costs all go to plan.'],
    ['Test the downside on each.', ['Lower occupancy', 'Lower rates', 'Building cost overruns'], 'Recalculate payback under each.'],
    ['Decide on the worst case you’d accept.', '', 'If payback still works when things go wrong, the case is sound.']],
    c: ['Rule of thumb', 'Always test the downside on the assumptions that matter most.']},
  iv9: {s: [
    ['See what payback ignores.', ['How certain the cash is', 'What happens after payback'], 'Both options look equal on payback alone.'],
    ['Compare certainty.', ['A: long-term contracts → steady', 'B: a fashion trend → can fade fast'], ''],
    ['Compare what comes after.', '', 'A’s cash keeps coming after year 5; B’s may stop before then.']],
    c: ['Rule of thumb', 'Payback is a blunt tool. Weigh how certain the cash is and how long it lasts.']},
  'invest-n0': N('invest', 'Big investment decision', '“Should we build a second factory?”', 'A large spend on capacity.'),
  'invest-n1': N('invest', 'Big investment decision', '“Buy 20 new planes, or keep flying the old ones?”', 'A large equipment spend against an alternative.'),
  'invest-n2': N('invest', 'Big investment decision', '“Spend $40M on a bigger warehouse?”', 'A spend on more capacity.'),
  };
})();
