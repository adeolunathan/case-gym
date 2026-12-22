/* Generated drills: fresh numbers every time.
   Each generator returns an item:
   {k: drill name, p: setup text, t: {h: header row, r: rows}, q: question,
    o: [[option, why], ...], a: index of the right option, x: takeaway, keep: keep option order} */
(() => {
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const rf = (a, b) => a + Math.random() * (b - a);
const pk = a => a[Math.floor(Math.random() * a.length)];
const clean = n => +(+n).toPrecision(12);
const sig = (n, s = 2) => { if (!n) return 0; const e = Math.floor(Math.log10(Math.abs(n))) - s + 1, f = 10 ** e; return clean(Math.round(n / f) * f); };
const step = (n, s) => clean(Math.round(n / s) * s);
const fmt = (n, d = 2) => clean(n).toLocaleString('en-US', {maximumFractionDigits: d});
const big = (n, d = 2) => { const a = Math.abs(n), s = n < 0 ? '−' : '';
  return s + (a >= 1e9 ? fmt(a / 1e9, d) + 'B' : a >= 1e6 ? fmt(a / 1e6, d) + 'M' : a >= 1e4 ? fmt(a / 1e3, d) + 'K' : fmt(a, d)); };
const usd = (n, d = 2) => { const a = Math.abs(clean(n)), s = n < 0 ? '−' : '';
  if (a < 1e4 && !Number.isInteger(a)) return s + '$' + a.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  return s + '$' + big(a, d); };
const sgn = n => (n > 0 ? '+' : n < 0 ? '−' : '') + usd(Math.abs(n));
const pct = (x, d = 1) => fmt(x * 100, d) + '%';
const cap = s => s[0].toUpperCase() + s.slice(1);
const low = s => s[0].toLowerCase() + s.slice(1);
const or3 = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1] : a[0];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const distinct = (xs, gap) => xs.every((x, i) => xs.every((y, j) => i === j || Math.abs(x - y) >= gap));
/* Build an item with numeric options: right answer first in `opts`, then wrong ones. The app shuffles them. */
const numItem = (k, p, q, opts, x, t) => ({k, p, q, t, o: opts, a: 0, x});
/* The detailed calculation behind "See the detailed calculation": steps are [lead, working (a line or a list of lines), why],
   and c is a closing [label, text], such as a shortcut or a check. A generator sets DD just before it returns; wrap() attaches it. */
const DS = (s, c) => ({s: s.filter(Boolean), c});
let DD = null;
const wrap = f => o => { DD = null; const it = f(o); if (it && DD) it.d = DD; DD = null; return it; };

/* ---------- Find the driver: profit ---------- */
const BIZ = [
  {n: 'A coffee chain', u: 'cups', u1: 'cup', p: [3.5, 5.5, .1], c: [.38, .5], v: [20e6, 60e6], m: [.08, .15],
   why: {p: ['heavier discounting and loyalty freebies', 'price cuts to match a new rival', 'promotions that taught customers to wait for deals'],
     v: ['a new competitor nearby', 'fewer office workers in city centres', 'long queues at peak times turning people away'],
     c: ['higher coffee bean or milk prices', 'more staff hours per cup served', 'more waste from unsold food'],
     f: ['higher rent on renewed leases', 'new stores that are not yet busy', 'a bigger head office or marketing budget']}},
  {n: 'A budget airline', u: 'passengers', u1: 'passenger', p: [60, 120, 1], c: [.35, .45], v: [10e6, 40e6], m: [.05, .1],
   why: {p: ['a fare war on its busiest routes', 'fewer bag and seat fees per passenger', 'more seats sold in the cheapest fare buckets'],
     v: ['a rival adding flights on the same routes', 'flights cancelled for lack of crew or aircraft', 'weaker demand for holiday travel'],
     c: ['higher jet fuel prices', 'higher airport and air traffic fees', 'more compensation paid for delays'],
     f: ['new aircraft leases', 'higher pilot salaries after a new contract', 'a new base that is not yet full']}},
  {n: 'A bike maker', u: 'bikes', u1: 'bike', p: [400, 900, 10], c: [.5, .62], v: [50e3, 300e3], m: [.08, .14],
   why: {p: ['bigger discounts for dealers', 'price cuts to clear old stock', 'customers trading down to cheaper models'],
     v: ['the slump in bike demand after a boom', 'online brands selling direct', 'parts shortages delaying deliveries'],
     c: ['higher steel and aluminium prices', 'more expensive parts from suppliers', 'higher shipping costs per bike'],
     f: ['a new factory', 'a bigger design team', 'sponsoring a racing team']}},
  {n: 'A cinema chain', u: 'tickets', u1: 'ticket', p: [9, 15, .5], c: [.45, .55], v: [5e6, 30e6], m: [.06, .12],
   why: {p: ['more discount days and membership deals', 'cheaper tickets to fill empty daytime shows', 'fewer premium-screen showings'],
     v: ['a weak line-up of new films', 'more films going straight to streaming', 'a new rival cinema nearby'],
     c: ['studios taking a bigger share of each ticket', 'higher card and booking-app fees per ticket', 'more staff per show'],
     f: ['higher rent on renewed leases', 'a costly refit of screens and seats', 'a bigger head office']}},
  {n: 'A software company', u: 'subscriptions', u1: 'subscription', p: [300, 1200, 10], c: [.12, .25], v: [20e3, 200e3], m: [.12, .22],
   why: {p: ['bigger discounts to close deals', 'customers moving to cheaper plans', 'a price cut to fight a new rival'],
     v: ['more customers cancelling', 'fewer new customers signing up', 'a rival winning the big deals'],
     c: ['higher cloud hosting costs per customer', 'more support staff per customer', 'higher fees to resellers'],
     f: ['a bigger engineering team', 'a new sales office', 'heavier brand advertising']}},
  {n: 'A hotel chain', u: 'room nights', u1: 'room night', p: [90, 220, 1], c: [.25, .35], v: [.5e6, 3e6], m: [.08, .15],
   why: {p: ['cheaper rates to fill rooms', 'more bookings through travel sites that push rates down', 'fewer business travellers paying full rates'],
     v: ['new hotels opening nearby', 'fewer conferences in its cities', 'more travellers choosing home rentals'],
     c: ['higher cleaning and laundry wages', 'higher commission per booking to travel sites', 'more free breakfasts and extras'],
     f: ['higher property taxes', 'renovations and upkeep', 'a new loyalty programme team']}},
  {n: 'A furniture maker', u: 'sofas', u1: 'sofa', p: [600, 1500, 10], c: [.55, .65], v: [20e3, 120e3], m: [.07, .12],
   why: {p: ['deeper sale discounts', 'retailers demanding lower wholesale prices', 'customers trading down to cheaper models'],
     v: ['a housing market slowdown', 'online brands taking customers', 'stock shortages delaying orders'],
     c: ['higher wood and fabric prices', 'higher freight costs per sofa', 'more returns and repairs'],
     f: ['a new factory line', 'higher showroom rent', 'more design staff']}},
  {n: 'A food delivery app', u: 'orders', u1: 'order', p: [6, 10, .1], c: [.55, .68], v: [20e6, 100e6], m: [.05, .1],
   why: {p: ['lower commission rates to keep restaurants', 'more free-delivery promotions', 'smaller average orders'],
     v: ['a rival app paying for promotions', 'customers ordering less as prices rise', 'restaurants leaving the app'],
     c: ['higher courier pay per order', 'longer delivery distances', 'higher card fees'],
     f: ['a bigger tech team', 'expansion into new cities', 'heavier TV advertising']}},
  {n: 'A brewery', u: 'cases', u1: 'case', p: [18, 30, .5], c: [.45, .55], v: [1e6, 8e6], m: [.08, .14],
   why: {p: ['more supermarket promotions', 'retailers squeezing wholesale prices', 'drinkers trading down to cheaper brands'],
     v: ['drinkers switching to craft or alcohol-free drinks', 'losing shelf space at a big retailer', 'a cold, wet summer'],
     c: ['higher barley, hops or can prices', 'higher trucking costs per case', 'more damaged or expired stock'],
     f: ['a new brewhouse', 'bigger sponsorship deals', 'more sales reps']}},
  {n: 'A car wash chain', u: 'washes', u1: 'wash', p: [10, 20, .5], c: [.25, .35], v: [2e6, 10e6], m: [.1, .18],
   why: {p: ['more customers on cheap unlimited plans', 'discounts to match a new rival', 'fewer premium washes sold'],
     v: ['a new car wash nearby', 'a rainy season', 'long waits at weekends'],
     c: ['higher water and energy prices', 'more staff per wash', 'pricier soaps and waxes'],
     f: ['higher site rent', 'new equipment leases', 'a new regional management team']}},
];
const DRV = ['p', 'v', 'c', 'f'];
function driverProfit(o = {}) {
  for (let t = 0; t < 500; t++) {
    const b = pk(BIZ), st = b.p[2], cs = st >= 1 ? st : .05;
    const p1 = step(rf(b.p[0], b.p[1]), st), c1 = step(p1 * rf(b.c[0], b.c[1]), cs), v1 = sig(rf(b.v[0], b.v[1]), 2);
    const F1 = sig((p1 - c1) * v1 - p1 * v1 * rf(b.m[0], b.m[1]), 3);
    const cul = pk(o.only || DRV), ch = {p: 0, v: 0, c: 0, f: 0};
    for (const k of DRV) if (Math.random() < .55) ch[k] = {p: rf(-.02, .02), v: rf(-.04, .05), c: rf(-.03, .03), f: rf(-.04, .04)}[k];
    ch[cul] = {p: -rf(.03, .08), v: -rf(.06, .15), c: rf(.06, .15), f: rf(.08, .2)}[cul];
    const p2 = step(p1 * (1 + ch.p), st), c2 = step(c1 * (1 + ch.c), cs), v2 = sig(v1 * (1 + ch.v), 2), F2 = sig(F1 * (1 + ch.f), 3);
    const P1 = clean(v1 * (p1 - c1) - F1), P2 = clean(v2 * (p2 - c2) - F2);
    const E = {p: clean((p2 - p1) * v2), v: clean((v2 - v1) * (p1 - c1)), c: clean(-(c2 - c1) * v2), f: clean(-(F2 - F1))};
    if (!(P1 > 0 && P2 > 0 && P2 < P1 * .9 && E[cul] < 0)) continue;
    if (Math.max(...DRV.filter(k => k !== cul).map(k => Math.abs(E[k]))) * 2 > Math.abs(E[cul])) continue;
    if (Math.abs(E.p + E.v + E.c + E.f - (P2 - P1)) > 1e-6 * P1) continue;
    const tot = !!o.tot, L = {p: 'Price', v: 'Volume (' + b.u + ' sold)', c: 'Variable cost per ' + b.u1, f: 'Fixed costs'};
    const tb = tot ? {h: ['', 'Last year', 'This year'], r: [['Revenue', usd(p1 * v1), usd(p2 * v2)], [cap(b.u) + ' sold', big(v1), big(v2)],
        ['Variable costs', usd(c1 * v1), usd(c2 * v2)], ['Fixed costs', usd(F1), usd(F2)], ['Profit', usd(P1), usd(P2)]]}
      : {h: ['', 'Last year', 'This year'], r: [['Price per ' + b.u1, usd(p1), usd(p2)], [cap(b.u) + ' sold', big(v1), big(v2)],
        ['Variable cost per ' + b.u1, usd(c1), usd(c2)], ['Fixed costs', usd(F1), usd(F2)], ['Profit', usd(P1), usd(P2)]]};
    const W = {
      p: p2 === p1 ? 'Price was flat, so no effect.' : `Price ${p2 > p1 ? 'up' : 'down'} ${usd(Math.abs(p2 - p1))} × ${big(v2)} ${b.u} = ${sgn(E.p)}.`,
      v: v2 === v1 ? 'Volume was flat, so no effect.' : `${v2 > v1 ? '+' : '−'}${big(Math.abs(v2 - v1))} ${b.u} × ${usd(p1 - c1)} margin on each = ${sgn(E.v)}.`,
      c: c2 === c1 ? `Cost per ${b.u1} was flat, so no effect.` : `Cost per ${b.u1} ${c2 > c1 ? 'up' : 'down'} ${usd(Math.abs(c2 - c1))} × ${big(v2)} ${b.u} = ${sgn(E.c)}.`,
      f: F2 === F1 ? 'Fixed costs were flat, so no effect.' : `Fixed costs ${F2 > F1 ? 'up' : 'down'} ${usd(Math.abs(F2 - F1))}, so ${sgn(E.f)}.`};
    W[cul] += ' The biggest hit.';
    const parts = DRV.filter(k => E[k]).map(k => sgn(E[k])).join(' ');
    const first = tot ? `First turn totals into per-unit numbers: price = revenue ÷ ${b.u} (${usd(p1)} → ${usd(p2)}); variable cost per ${b.u1} = variable costs ÷ ${b.u} (${usd(c1)} → ${usd(c2)}). ` : '';
    DD = DS([
      tot && ['Turn the totals into per-unit numbers.', [`Price = revenue ÷ ${b.u}: ${usd(p1 * v1)} ÷ ${big(v1)} = ${usd(p1)}, then ${usd(p2 * v2)} ÷ ${big(v2)} = ${usd(p2)}`, `Cost per ${b.u1} = variable costs ÷ ${b.u}: ${usd(c1 * v1)} ÷ ${big(v1)} = ${usd(c1)}, then ${usd(c2 * v2)} ÷ ${big(v2)} = ${usd(c2)}`], 'The drivers work per unit, so get price and cost per unit for both years first.'],
      ['Write the profit equation.', `Profit = ${b.u} × (price − cost per ${b.u1}) − fixed costs`, 'Four things can move profit. Size each one in dollars while holding the others still.'],
      ['Price effect.', p2 === p1 ? 'Price was flat: $0' : `(${usd(p2)} − ${usd(p1)}) × ${big(v2)} ${b.u} = ${sgn(E.p)}`, 'A price change applies to every unit sold this year.'],
      ['Volume effect.', v2 === v1 ? 'Volume was flat: $0' : `(${big(v2)} − ${big(v1)}) × ${usd(p1 - c1)} = ${sgn(E.v)}`, `Each ${b.u1} gained or lost is worth last year’s margin on it: ${usd(p1)} − ${usd(c1)} = ${usd(p1 - c1)}.`],
      ['Variable cost effect.', c2 === c1 ? `Cost per ${b.u1} was flat: $0` : `(${usd(c1)} − ${usd(c2)}) × ${big(v2)} ${b.u} = ${sgn(E.c)}`, `A change in cost per ${b.u1} hits every unit sold this year. A rise lowers profit.`],
      ['Fixed cost effect.', F2 === F1 ? 'Fixed costs were flat: $0' : `${usd(F1)} → ${usd(F2)}: ${sgn(E.f)}`, 'Fixed costs come straight off profit, dollar for dollar.'],
      ['Add them up.', DRV.filter(k => E[k]).length > 1 ? `${parts} = ${sgn(P2 - P1)}` : `Only ${low(L[cul])} moved: ${sgn(P2 - P1)}`, `That matches the drop from ${usd(P1)} to ${usd(P2)}, so nothing is missing. The biggest piece is ${low(L[cul])}: that’s the driver.`]],
      ['Rule of thumb', 'Size every driver in dollars, not percent. A small move on a big base can beat a big move on a small one.']);
    return {k: 'Find the driver', t: tb, q: `${b.n}’s profit fell from ${usd(P1)} to ${usd(P2)}. What drove most of the drop?`,
      o: DRV.map(k => [L[k], W[k]]), a: DRV.indexOf(cul), keep: 1,
      x: `${first}Size each driver; together they explain the whole change: ${parts} = ${sgn(P2 - P1)}. ${L[cul]} is the culprit, so the next question is why. Here that could be ${or3(b.why[cul])}.`};
  }
}

/* ---------- Find the driver: price, volume or mix ---------- */
const MIX = [
  {n: 'A coffee chain', u: 'drinks', a: ['Large drinks', 4.8, 5.8, .1], b: ['Small drinks', 3.2, 3.9, .1], v: [20e6, 50e6], s: [.35, .55],
   why: {p: 'menu price cuts or more discount vouchers', v: 'fewer visits, perhaps from a new rival nearby', m: 'customers trading down to small drinks as budgets tighten'}},
  {n: 'An airline', u: 'seats sold', a: ['Business class', 900, 1600, 10], b: ['Economy', 150, 300, 5], v: [2e6, 8e6], s: [.1, .2],
   why: {p: 'a fare war on its main routes', v: 'fewer flights or weaker travel demand', m: 'companies cutting business travel, so fewer business seats'}},
  {n: 'A hotel chain', u: 'room nights', a: ['Suites', 350, 500, 5], b: ['Standard rooms', 120, 180, 1], v: [1e6, 4e6], s: [.15, .3],
   why: {p: 'lower room rates to compete', v: 'new hotels nearby or fewer visitors', m: 'guests choosing standard rooms over suites'}},
  {n: 'A software company', u: 'subscriptions', a: ['Pro plan', 1200, 2400, 50], b: ['Basic plan', 300, 600, 10], v: [40e3, 200e3], s: [.25, .45],
   why: {p: 'bigger discounts to win deals', v: 'more customers cancelling', m: 'customers downgrading to the Basic plan'}},
  {n: 'A bike maker', u: 'bikes', a: ['E-bikes', 1800, 3000, 50], b: ['Regular bikes', 400, 700, 10], v: [100e3, 500e3], s: [.2, .4],
   why: {p: 'dealer discounts to clear stock', v: 'weaker demand for bikes overall', m: 'buyers choosing cheaper regular bikes over e-bikes'}},
  {n: 'A cinema chain', u: 'tickets', a: ['Premium-screen tickets', 18, 24, .5], b: ['Standard tickets', 10, 13, .5], v: [10e6, 40e6], s: [.2, .35],
   why: {p: 'more discount days', v: 'a weak line-up of new films', m: 'fewer big-screen blockbusters, so fewer premium tickets'}},
  {n: 'A car maker', u: 'cars', a: ['SUVs', 40000, 60000, 500], b: ['Small cars', 18000, 25000, 500], v: [200e3, 900e3], s: [.3, .5],
   why: {p: 'bigger dealer incentives', v: 'a weaker car market', m: 'buyers moving from SUVs to small cars as fuel prices rise'}},
  {n: 'A phone maker', u: 'phones', a: ['Flagship phones', 900, 1300, 10], b: ['Budget phones', 200, 350, 5], v: [5e6, 30e6], s: [.25, .45],
   why: {p: 'price cuts to fight rivals', v: 'people keeping their phones longer', m: 'buyers choosing budget phones over flagships'}},
];
function driverRevenue() {
  for (let t = 0; t < 500; t++) {
    const b = pk(MIX), cul = pk(['p', 'v', 'm']);
    const pa1 = step(rf(b.a[1], b.a[2]), b.a[3]), pb1 = step(rf(b.b[1], b.b[2]), b.b[3]);
    const V1 = sig(rf(b.v[0], b.v[1]), 2), s1 = step(rf(b.s[0], b.s[1]), .01);
    let dp = Math.random() < .5 ? 0 : rf(-.015, .015), dv = Math.random() < .5 ? 0 : rf(-.03, .03), ds = Math.random() < .5 ? 0 : rf(-.015, .015);
    if (cul === 'p') dp = -rf(.04, .08); if (cul === 'v') dv = -rf(.07, .14); if (cul === 'm') ds = -rf(.07, .12) * (s1 > .25 ? 1 : .6);
    const pa2 = step(pa1 * (1 + dp), b.a[3]), pb2 = step(pb1 * (1 + dp), b.b[3]), V2 = sig(V1 * (1 + dv), 2), s2 = step(Math.max(.03, s1 + ds), .01);
    const va1 = clean(V1 * s1), vb1 = clean(V1 - va1), va2 = clean(V2 * s2), vb2 = clean(V2 - va2);
    const R1 = pa1 * va1 + pb1 * vb1, R2 = pa2 * va2 + pb2 * vb2, a1 = R1 / V1, a1n = (pa1 * va2 + pb1 * vb2) / V2;
    const E = {p: clean((pa2 - pa1) * va2 + (pb2 - pb1) * vb2), v: clean((V2 - V1) * a1), m: clean(V2 * (a1n - a1))};
    if (!(R2 < R1 * .97 && E[cul] < 0)) continue;
    if (Math.max(...['p', 'v', 'm'].filter(k => k !== cul).map(k => Math.abs(E[k]))) * 2 > Math.abs(E[cul])) continue;
    if (Math.abs(E.p + E.v + E.m - (R2 - R1)) > 1e-6 * R1) continue;
    const L = {p: 'Price', v: 'Volume (total ' + b.u + ')', m: 'Mix (more of the cheaper product)'};
    const W = {
      p: E.p === 0 ? 'Prices were flat, so no effect.' : `Price changes: ${b.a[0].toLowerCase()} ${usd(pa1)} → ${usd(pa2)}, ${b.b[0].toLowerCase()} ${usd(pb1)} → ${usd(pb2)}, on this year’s ${b.u}: ${sgn(E.p)}.`,
      v: V2 === V1 ? `Total ${b.u} were flat, so no effect.` : `Total ${b.u} ${V2 > V1 ? 'up' : 'down'} ${big(Math.abs(V2 - V1))} × last year’s average price ${usd(a1)} = ${sgn(E.v)}.`,
      m: s1 === s2 ? 'The mix did not change.' : `${b.a[0]} went from ${pct(s1, 0)} to ${pct(s2, 0)} of ${b.u}. At last year’s prices that moves the average price from ${usd(a1)} to ${usd(a1n)}: ${usd(a1n - a1)} × ${big(V2)} = ${sgn(E.m)}.`};
    W[cul] += ' The biggest effect.';
    const parts = ['p', 'v', 'm'].filter(k => E[k]).map(k => sgn(E[k])).join(' ');
    DD = DS([
      ['Write the equation.', `Revenue = total ${b.u} × average price`, 'The average price moves for two reasons: list prices (price) and which products people buy (mix). So there are three drivers: volume, price and mix.'],
      ['Find last year’s average price.', `${pct(s1, 0)} × ${usd(pa1)} + ${pct(1 - s1, 0)} × ${usd(pb1)} = ${usd(a1)}`, `${b.a[0]} were ${pct(s1, 0)} of ${b.u} last year and ${low(b.b[0])} the rest, so weight each price by its share.`],
      ['Volume effect.', V2 === V1 ? `Total ${b.u} were flat: $0` : `(${big(V2)} − ${big(V1)}) × ${usd(a1)} = ${sgn(E.v)}`, `${cap(b.u)} gained or lost, each worth last year’s average price.`],
      ['Mix effect.', s1 === s2 ? 'The mix didn’t change: $0' : [`${b.a[0]}: ${pct(s1, 0)} → ${pct(s2, 0)} of ${b.u}`, `Average at last year’s prices: ${pct(s2, 0)} × ${usd(pa1)} + ${pct(1 - s2, 0)} × ${usd(pb1)} = ${usd(a1n)}`, `(${usd(a1n)} − ${usd(a1)}) × ${big(V2)} = ${sgn(E.m)}`], 'Keep last year’s prices and change only who buys what. A shift toward the cheaper product pulls the average price down.'],
      ['Price effect.', E.p === 0 ? 'Prices were flat: $0' : [`${b.a[0]}: (${usd(pa2)} − ${usd(pa1)}) × ${big(va2)} = ${sgn((pa2 - pa1) * va2)}`, `${b.b[0]}: (${usd(pb2)} − ${usd(pb1)}) × ${big(vb2)} = ${sgn((pb2 - pb1) * vb2)}`], 'Each product’s price change, on the units of it sold this year.'],
      ['Add them up.', ['p', 'v', 'm'].filter(k => E[k]).length > 1 ? `${parts} = ${sgn(R2 - R1)}` : `Only ${low(L[cul])} moved: ${sgn(R2 - R1)}`, `The three pieces explain the whole change. The biggest is ${low(L[cul])}: that’s the driver.`]],
      ['Rule of thumb', 'Revenue moved but price and volume didn’t? It’s mix: customers shifted toward cheaper (or pricier) products.']);
    return {k: 'Find the driver', t: {h: ['', 'Last year', 'This year'], r: [
        [b.a[0] + ' sold', big(va1), big(va2)], [b.b[0] + ' sold', big(vb1), big(vb2)],
        [b.a[0] + ': price', usd(pa1), usd(pa2)], [b.b[0] + ': price', usd(pb1), usd(pb2)], ['Revenue', usd(R1), usd(R2)]]},
      q: `${b.n}’s revenue fell from ${usd(R1)} to ${usd(R2)}. What drove it?`,
      o: ['p', 'v', 'm'].map(k => [L[k], W[k]]), a: ['p', 'v', 'm'].indexOf(cul), keep: 1,
      x: `Revenue = units × average price, and the average price moves for two reasons: list prices (price) and which products people buy (mix). Split the change: ${['p', 'v', 'm'].filter(k => E[k]).map(k => sgn(E[k])).join(' ')} = ${sgn(R2 - R1)}. Then ask why: here, likely ${b.why[cul]}.`};
  }
}

/* ---------- Find the driver: which segment ---------- */
const SEG = [
  {n: 'A grocery chain', s: ['North region', 'South region', 'West region'], r: [150e6, 600e6]},
  {n: 'A clothing retailer', s: ['Stores', 'Website', 'Outlet stores'], r: [80e6, 400e6]},
  {n: 'A hotel group', s: ['Luxury hotels', 'Midscale hotels', 'Budget hotels'], r: [100e6, 500e6]},
  {n: 'A packaging maker', s: ['Food makers', 'Drinks makers', 'Online retailers'], r: [60e6, 300e6]},
  {n: 'A restaurant group', s: ['Burger bars', 'Pizza places', 'Cafés'], r: [40e6, 200e6]},
  {n: 'A bank', s: ['Mortgages', 'Credit cards', 'Small-business loans'], r: [200e6, 900e6]},
];
function segment() {
  for (let t = 0; t < 500; t++) {
    const b = pk(SEG), j = rnd(0, 2), kind = pk(['rev', 'cost']);
    const S = b.s.map((name, i) => { const R1 = sig(rf(b.r[0], b.r[1]), 2), C1 = sig(R1 * (1 - rf(.08, .2)), 2);
      let gr = rf(-.04, .04), gc = gr + rf(-.01, .01);
      if (i === j && kind === 'rev') { gr = -rf(.1, .18); gc = -rf(.02, .05); }
      if (i === j && kind === 'cost') { gr = rf(-.02, .02); gc = rf(.06, .12); }
      const R2 = sig(R1 * (1 + gr), 3), C2 = sig(C1 * (1 + gc), 3); return {name, R1, C1, R2, C2, dP: clean((R2 - C2) - (R1 - C1))}; });
    const P1 = S.reduce((a, s) => a + s.R1 - s.C1, 0), P2 = S.reduce((a, s) => a + s.R2 - s.C2, 0), c = S[j];
    if (!(P2 < P1 * .9 && c.dP < 0)) continue;
    if (S.some((s, i) => i !== j && Math.abs(s.dP) * 2.5 > Math.abs(c.dP))) continue;
    if (kind === 'rev' ? !(c.R2 < c.R1 && c.C2 <= c.C1) : !(c.C2 > c.C1 && Math.abs(c.R2 - c.R1) * 2 < c.C2 - c.C1)) continue;
    const line = s => `${s.name}: revenue ${sgn(s.R2 - s.R1)}, costs ${sgn(s.C2 - s.C1)}, so profit ${sgn(s.dP)}.`;
    const others = S.filter((s, i) => i !== j);
    const opts = [[c.name + ': ' + (kind === 'rev' ? 'revenue fell' : 'costs rose'), line(c) + ' The biggest drop by far.'],
      [c.name + ': ' + (kind === 'rev' ? 'costs rose' : 'revenue fell'), kind === 'rev' ? `Right place, wrong cause: ${low(c.name)}’s costs actually fell (${sgn(c.C2 - c.C1)}). Its revenue dropped ${sgn(c.R2 - c.R1)}.` : `Right place, wrong cause: ${low(c.name)}’s revenue barely moved (${sgn(c.R2 - c.R1)}). Its costs rose ${sgn(c.C2 - c.C1)}.`],
      [others[0].name + ': revenue fell', line(others[0])], [others[1].name + ': costs rose', line(others[1])]];
    const rows = []; S.forEach(s => { rows.push([s.name + ': revenue', usd(s.R1), usd(s.R2)], [s.name + ': costs', usd(s.C1), usd(s.C2)]); });
    rows.push(['Total profit', usd(P1), usd(P2)]);
    DD = DS([
      ['Find each piece’s profit change.', S.map(s => `${s.name}: revenue ${sgn(s.R2 - s.R1)}, costs ${sgn(s.C2 - s.C1)} → profit ${sgn(s.dP)}`), 'Profit change = revenue change − cost change, piece by piece. A rise in costs counts against profit.'],
      ['Find the piece that moved.', `${c.name}: ${sgn(c.dP)} of the ${sgn(P2 - P1)} total`, 'The other pieces barely moved, so the problem sits here.'],
      ['Revenue or costs?', `Revenue ${sgn(c.R2 - c.R1)}, costs ${sgn(c.C2 - c.C1)}`, kind === 'rev' ? 'Revenue fell while costs didn’t rise, so revenue is the problem.' : 'Revenue barely moved while costs rose, so costs are the problem.'],
      ['Dig one level down.', '', kind === 'rev' ? 'Next ask: was it price or volume, and which customers?' : 'Next ask: which cost line, and is it per unit or in total?']],
      ['Rule of thumb', 'Cut by piece first (region, product, channel), then split that piece into revenue and costs. Two cuts usually find the problem.']);
    return {k: 'Find the driver', t: {h: ['', 'Last year', 'This year'], r: rows},
      q: `${b.n}’s profit fell from ${usd(P1)} to ${usd(P2)}. Where is the problem?`, o: opts, a: 0,
      x: `Cut the business into pieces and find the one that moved: profit change by piece is ${S.map(s => low(s.name) + ' ' + sgn(s.dP)).join(', ')}. Then ask whether its revenue or its costs did it, and dig one level down: ${kind === 'rev' ? 'price or volume, and which customers' : 'which cost line, and per unit or in total'}.`};
  }
}

/* ---------- Run the numbers: operating leverage ---------- */
const LEV = [
  {n: 'An airline', v: [.38, .45], f: [.45, .52]}, {n: 'A software company', v: [.12, .2], f: [.55, .68]},
  {n: 'A grocery chain', v: [.72, .78], f: [.18, .24]}, {n: 'A restaurant chain', v: [.32, .4], f: [.48, .56]},
  {n: 'A car maker', v: [.66, .72], f: [.2, .26]}, {n: 'A hotel chain', v: [.25, .32], f: [.55, .63]},
  {n: 'A furniture retailer', v: [.55, .62], f: [.28, .36]},
];
function opLev() {
  for (let t = 0; t < 300; t++) {
    const b = pk(LEV), R = sig(rf(200e6, 2e9), 2), V = sig(R * rf(b.v[0], b.v[1]), 2), F = sig(R * rf(b.f[0], b.f[1]), 2), P = R - V - F;
    if (P < R * .03) continue;
    const d = pk([.05, .1, .2]), up = Math.random() < .35, ok = d * (R - V) / P, w1 = d, w2 = d * R / P;
    if (!distinct([ok, w1, w2], .04)) continue;
    const f = x => (up ? '+' : '−') + pct(x, 0);
    const cm = R - V, dc = d * cm, P2 = up ? P + dc : P - dc, lev = cm / P;
    DD = DS([
      ['Find what each sale leaves over.', `${usd(R)} revenue − ${usd(V)} variable costs = ${usd(cm)}`, 'This is the contribution. It pays the fixed costs, and whatever is left is profit.'],
      [`${up ? 'Grow' : 'Shrink'} it with volume.`, `${usd(cm)} × ${pct(d, 0)} = ${usd(dc)} ${up ? 'more' : 'less'}`, `Prices and cost per unit stay the same, so revenue and variable costs both move ${pct(d, 0)}, and so does the contribution.`],
      ['Fixed costs don’t move.', `${usd(P)} ${up ? '+' : '−'} ${usd(dc)} = ${usd(P2)}${P2 < 0 ? ', a loss' : ' profit'}`, `Fixed costs stay at ${usd(F)}, so the whole change lands on profit.`],
      ['Turn it into a percent.', `${usd(dc)} ÷ ${usd(P)} = ${fmt(ok, 2)}, which is ${f(ok)}`, 'Percent change = change ÷ starting profit.']],
      ['Shortcut', `Contribution ÷ profit = ${usd(cm)} ÷ ${usd(P)} = ${fmt(lev, 2)}. Profit moves that many times the volume change: ${pct(d, 0)} × ${fmt(lev, 2)} = ${pct(ok, 0)}.`]);
    return numItem('Run the numbers', `${b.n} has revenue of ${usd(R)}, variable costs of ${usd(V)} and fixed costs of ${usd(F)}, so profit is ${usd(P)}.`,
      `If sales volume ${up ? 'rises' : 'falls'} ${pct(d, 0)} (same prices, same cost per unit), what happens to profit?`,
      [[f(ok), `Revenue and variable costs both move ${pct(d, 0)}, so contribution (${usd(R - V)}) moves ${usd(d * (R - V))}. Fixed costs stay put, so profit moves ${usd(d * (R - V))} ÷ ${usd(P)} = ${f(ok)}.`],
       [f(w1), `That assumes profit moves in line with sales. It doesn’t: fixed costs don’t shrink or grow with volume.`],
       [f(w2), `That moves revenue but forgets that variable costs move ${pct(d, 0)} too.`]],
      `Profit swings more than sales when fixed costs are a big share of costs: that’s operating leverage. Here a ${pct(d, 0)} volume change moves profit ${pct(ok, 0)}. Businesses with heavy fixed costs (airlines, hotels, software) feel volume changes the most.`);
  }
}

/* ---------- Run the numbers: breakeven ---------- */
const UNITB = [
  {n: 'A food truck', u: 'burritos', p: [10, 14], c: [.32, .42], N: [6e3, 15e3], per: 'a year'},
  {n: 'A yoga studio', u: 'class passes', p: [20, 30], c: [.18, .3], N: [5e3, 12e3], per: 'a year'},
  {n: 'A craft brewery', u: 'cases', p: [30, 40], c: [.45, .55], N: [30e3, 90e3], per: 'a year'},
  {n: 'A bakery', u: 'cakes', p: [25, 40], c: [.3, .4], N: [3e3, 9e3], per: 'a year'},
  {n: 'A concert promoter', u: 'tickets', p: [40, 80], c: [.2, .3], N: [4e3, 15e3], per: 'for the show'},
  {n: 'An e-scooter firm', u: 'rides', p: [4, 6], c: [.35, .45], N: [500e3, 1.5e6], per: 'a year'},
  {n: 'A phone-case maker', u: 'cases', p: [15, 30], c: [.2, .35], N: [80e3, 300e3], per: 'a year'},
];
function breakeven() {
  for (let t = 0; t < 300; t++) {
    const b = pk(UNITB), P = rnd(b.p[0], b.p[1]), c = Math.max(1, Math.round(P * rf(b.c[0], b.c[1]))), m = P - c;
    if (m <= 0) continue;
    const N = sig(rf(b.N[0], b.N[1]), 2), F = N * m, kind = pk(['units', 'rev', 'profit']);
    const setup = `${b.n} sells ${b.u} at ${usd(P)} each. Each costs ${usd(c)} to make or serve, and fixed costs are ${usd(F)} ${b.per}.`;
    if (kind === 'units') {
      const w1 = F / P, w2 = F / c; if (!distinct([N, w1, w2], N * .08)) continue;
      DD = DS([
        ['Find the margin on each one.', `${usd(P)} − ${usd(c)} = ${usd(m)}`, `Each one sold leaves ${usd(m)} to put toward the fixed costs.`],
        ['Divide the fixed costs by it.', `${usd(F)} ÷ ${usd(m)} = ${big(N)} ${b.u}`, 'That’s how many margins it takes to cover the fixed costs. Sell fewer and it loses money; sell more and it makes a profit.'],
        ['Check.', `${big(N)} × ${usd(m)} = ${usd(F)}`, 'At breakeven, the total margin exactly covers the fixed costs.']],
        ['Rule of thumb', 'Breakeven = fixed costs ÷ (price − variable cost). Never divide by the price alone.']);
      return numItem('Run the numbers', setup, `How many ${b.u} must it sell to break even?`,
        [[big(N), `Each one leaves ${usd(P)} − ${usd(c)} = ${usd(m)} to cover fixed costs. ${usd(F)} ÷ ${usd(m)} = ${big(N)}.`],
         [big(Math.round(w1)), `That divides by the price and forgets that each ${b.u.replace(/s$/, '')} also has its own cost.`],
         [big(Math.round(w2)), `That divides by the variable cost. Fixed costs are covered by the margin, not the cost.`]],
        `Breakeven volume = fixed costs ÷ contribution margin per unit (price − variable cost). Margin per unit is the number that matters.`);
    }
    if (kind === 'rev') {
      const ok = F / (m / P), w1 = F, w2 = F / (c / P); if (!distinct([ok, w1, w2], ok * .08)) continue;
      DD = DS([
        ['Find the margin on each one.', `${usd(P)} − ${usd(c)} = ${usd(m)}`, `Each one sold leaves ${usd(m)} to put toward the fixed costs.`],
        ['Turn it into a share of revenue.', `${usd(m)} ÷ ${usd(P)} = ${pct(m / P)}`, `Every dollar of revenue leaves ${pct(m / P)} toward the fixed costs.`],
        ['Divide the fixed costs by that share.', `${usd(F)} ÷ ${pct(m / P)} = ${usd(ok)}`, 'The revenue at which that share exactly covers the fixed costs.']],
        ['Check', `Breakeven units × price: ${usd(F)} ÷ ${usd(m)} = ${big(N)} ${b.u}, and ${big(N)} × ${usd(P)} = ${usd(N * P)}. Same answer.`]);
      return numItem('Run the numbers', setup, 'How much revenue does it need to break even?',
        [[usd(ok), `Margin is ${usd(m)} of every ${usd(P)}, or ${pct(m / P)} of revenue. ${usd(F)} ÷ ${pct(m / P)} = ${usd(ok)}. Check: ${big(N)} × ${usd(P)} = ${usd(N * P)}.`],
         [usd(w1), `Revenue equal to fixed costs leaves nothing to pay for the ${b.u} themselves.`],
         [usd(w2), `That divides by the cost share (${pct(c / P)}), not the margin share (${pct(m / P)}).`]],
        `Breakeven revenue = fixed costs ÷ contribution margin %. Same answer as breakeven units × price.`);
    }
    const S = sig(N * rf(.6, 1.6), 2); if (Math.abs(S - N) < N * .1) continue;
    const ok = S * m - F, w1 = S * P - F, w2 = S * m; if (!distinct([ok, w1, w2], Math.max(1, Math.abs(ok) * .1))) continue;
    DD = DS([
      ['Find the margin on each one.', `${usd(P)} − ${usd(c)} = ${usd(m)}`, 'What each one sold leaves after its own cost.'],
      ['Multiply by the number sold.', `${big(S)} × ${usd(m)} = ${usd(S * m)}`, 'The total margin from everything it sold.'],
      ['Take off the fixed costs.', `${usd(S * m)} − ${usd(F)} = ${sgn(ok)}`, ok < 0 ? 'Negative, so it makes a loss.' : 'What’s left is profit.'],
      ['Sanity-check against breakeven.', `${usd(F)} ÷ ${usd(m)} = ${big(N)} ${b.u} to break even`, `It sells ${big(S)}, ${S > N ? 'above breakeven, so a profit makes sense' : 'below breakeven, so a loss makes sense'}.`]],
      ['Shortcut', `Profit = (units sold − breakeven units) × margin: (${big(S)} − ${big(N)}) × ${usd(m)} = ${sgn(ok)}.`]);
    return numItem('Run the numbers', setup, `It sells ${big(S)} ${b.u}. What is its profit?`,
      [[sgn(ok), `${big(S)} × ${usd(m)} margin = ${usd(S * m)}, minus ${usd(F)} fixed = ${sgn(ok)}.${ok < 0 ? ' A loss: it is below breakeven of ' + big(N) + '.' : ''}`],
       [sgn(w1), `That treats all revenue as profit and forgets each ${b.u.replace(/s$/, '')} costs ${usd(c)}.`],
       [sgn(w2), `That forgets the ${usd(F)} of fixed costs.`]],
      `Profit = units × margin per unit − fixed costs. Compare with breakeven (${big(N)} ${b.u}) to sanity-check the sign.`);
  }
}

/* ---------- Run the numbers: customer lifetime value ---------- */
const SUBS = [
  {n: 'A meal-kit company', f: [40, 70], g: [.25, .35]}, {n: 'A streaming service', f: [10, 18], g: [.3, .45]},
  {n: 'A gym chain', f: [30, 60], g: [.5, .65]}, {n: 'A business software firm', f: [50, 200], g: [.75, .85]},
  {n: 'A mobile phone carrier', f: [25, 50], g: [.45, .6]}, {n: 'A pet-food subscription', f: [30, 50], g: [.3, .4]},
];
function ltv() {
  for (let t = 0; t < 300; t++) {
    const b = pk(SUBS), f = rnd(b.f[0], b.f[1]), g = step(rf(b.g[0], b.g[1]), .05), m = clean(f * g), r = pk([.02, .025, .04, .05, .08, .1]);
    const life = 1 / r, L = m * life, Rv = f * life, mode = pk(['trap', 'yes', 'no']);
    const A = sig(mode === 'trap' ? rf(L * 1.15, Rv * .85) : mode === 'yes' ? rf(L * .25, L * .6) : rf(L * 1.2, L * 1.8), 2);
    if (mode === 'trap' && !(A > L * 1.05 && A < Rv * .95)) continue;
    const good = L > A;
    const o = [[good ? `Yes: each customer brings ${usd(L)} of margin against ${usd(A)} to win` : `No: lifetime margin of ${usd(L)} is less than the ${usd(A)} it costs to win a customer`,
        `Monthly margin ${usd(f)} × ${pct(g, 0)} = ${usd(m)}. With ${pct(r)} leaving each month, a customer stays ${fmt(life)} months on average. ${usd(m)} × ${fmt(life)} = ${usd(L)}${good ? `, ${fmt(L / A, 1)}× the cost to win them.` : '.'}`],
      [good ? `No: lifetime margin is less than the ${usd(A)} cost to win a customer` : `Yes: each customer brings more margin than ${usd(A)}`, `The margin over a customer’s life is ${usd(L)}, which is ${good ? 'more' : 'less'} than ${usd(A)}.`]];
    if (Rv > A) o.push([`Yes: lifetime revenue of ${usd(Rv)} is well above ${usd(A)}`, `That uses revenue, not margin. Only the margin (${pct(g, 0)} of each payment) pays back the cost of winning the customer.`]);
    o.push([`No: the first month’s margin of ${usd(m)} is far below ${usd(A)}`, `Customers pay every month. Judge the whole lifetime, not month one.`]);
    DD = DS([
      ['Find the monthly margin.', `${usd(f)} × ${pct(g, 0)} = ${usd(m)}`, 'Only the margin pays back what it cost to win the customer, not the whole fee.'],
      ['Work out how long a customer stays.', `1 ÷ ${pct(r)} = ${fmt(life)} months`, `If ${pct(r)} cancel each month, the average customer stays 1 ÷ churn months.`],
      ['Multiply for the lifetime value.', `${usd(m)} × ${fmt(life)} = ${usd(L)}`, 'Margin each month × months they stay.'],
      ['Compare with the cost to win them.', `${usd(L)} ÷ ${usd(A)} = ${fmt(L / A, 1)}×`, good ? 'Each customer brings back more than they cost to win, so it’s worth it.' : 'Each customer brings back less than they cost to win, so every new one loses money.']],
      ['Rule of thumb', 'Lifetime value = monthly margin ÷ monthly churn. Healthy businesses want it at least 3× the cost to win a customer.']);
    return {k: 'Run the numbers', p: `${b.n} charges ${usd(f)} a month at a ${pct(g, 0)} gross margin. Each month ${pct(r)} of customers cancel. Winning a new customer costs ${usd(A)} in marketing.`,
      q: 'Is it worth paying that to win a customer?', o, a: 0,
      x: `Lifetime value = monthly margin ÷ monthly churn (${usd(m)} ÷ ${pct(r)} = ${usd(L)}). Compare it with the cost to acquire a customer. Healthy businesses aim for lifetime value of at least 3× that cost${good ? (L / A >= 3 ? '; this one clears it.' : '; this one is positive but thin.') : '.'}`};
  }
}

/* ---------- Run the numbers: value chain ---------- */
const CHAIN = [
  {n: 'a bottle of olive oil', s: ['The olive oil maker', 'The importer', 'The supermarket'], d: [12, 20]},
  {n: 'a pair of running shoes', s: ['The factory', 'The shoe brand', 'The sports shop'], d: [100, 160]},
  {n: 'a bag of coffee beans', s: ['The roaster', 'The wholesaler', 'The supermarket'], d: [10, 16]},
  {n: 'a box of painkillers', s: ['The drug maker', 'The wholesaler', 'The pharmacy'], d: [6, 12]},
  {n: 'a bottle of wine', s: ['The winery', 'The distributor', 'The wine shop'], d: [15, 30]},
  {n: 'a sofa', s: ['The factory', 'The furniture brand', 'The store'], d: [800, 1600]},
];
function chainSplit() {
  for (let t = 0; t < 300; t++) {
    const b = pk(CHAIN), d = rnd(b.d[0], b.d[1]), stp = d >= 100 ? 5 : .5, win = rnd(0, 2), top = rf(.24, .38);
    const ms = [0, 1, 2].map(i => i === win ? top : rf(.07, top / 1.3));            // each player's share of the shelf price
    if (ms[0] + ms[1] + ms[2] > .85) continue;
    const c = step(d * (1 - ms[2]), stp), bb = step(c - d * ms[1], stp), a = step(bb - d * ms[0], stp);
    if (!(d > c && c > bb && bb > a && a > 0)) continue;
    const pr = [bb - a, c - bb, d - c].map(clean), mx = Math.max(...pr), j = pr.indexOf(mx);
    if (pr.filter(x => x * 1.2 > mx).length > 1) continue;
    const kind = Math.random() < .5 ? 'most' : 'share', tb = {h: ['Step', 'Price'], r: [[`${b.s[0]}’s cost to make it`, usd(a)], [`${b.s[0]} sells to ${low(b.s[1])} at`, usd(bb)], [`${b.s[1]} sells to ${low(b.s[2])} at`, usd(c)], [`${b.s[2]} sells to shoppers at`, usd(d)]]};
    const p = `Here is how the price of ${b.n} builds up.`;
    if (kind === 'most') DD = DS([
      ['Work out each player’s gap.', [`${b.s[0]}: ${usd(bb)} − ${usd(a)} = ${usd(pr[0])}`, `${b.s[1]}: ${usd(c)} − ${usd(bb)} = ${usd(pr[1])}`, `${b.s[2]}: ${usd(d)} − ${usd(c)} = ${usd(pr[2])}`], 'Each player keeps what it charges minus what it pays.'],
      ['Pick the biggest.', `${b.s[j]}: ${usd(mx)} a unit, ${pct(mx / d, 0)} of the shelf price`, 'These are gross margins: each player still pays its own running costs out of them.']],
      ['Rule of thumb', 'Whoever controls the customer, or the scarce step in the chain, usually keeps the most.']);
    if (kind === 'most') return {k: 'Run the numbers', p, t: tb, q: 'Who makes the most money on each one?', keep: 1,
      o: b.s.map((s, i) => [s, `${usd([bb, c, d][i])} − ${usd([a, bb, c][i])} = ${usd(pr[i])} per unit${i === j ? ', the most.' : '.'}`]), a: j,
      x: `Each player keeps the gap between what it pays and what it charges. Shares of the shelf price: ${b.s.map((s, i) => low(s.replace(/^The /, '')) + ' ' + pct(pr[i] / d, 0)).join(', ')}, and ${pct(a / d, 0)} is the cost to make it. Whoever controls the customer or the scarce step usually keeps the most. These are gross margins: each player still pays its own running costs.`};
    const sh = pr[2] / d, w1 = pr[2] / c, w2 = (d - bb) / d; if (!distinct([sh, w1, w2], .03)) continue;
    DD = DS([
      [`Find what ${low(b.s[2])} keeps.`, `${usd(d)} − ${usd(c)} = ${usd(pr[2])}`, `It buys at ${usd(c)} and sells at ${usd(d)}.`],
      ['Divide by the shelf price.', `${usd(pr[2])} ÷ ${usd(d)} = ${pct(sh, 0)}`, 'A share of the shelf price is always divided by the selling price.']],
      ['Watch the base', `Divide by the buying price instead and you get the markup: ${usd(pr[2])} ÷ ${usd(c)} = ${pct(w1, 0)}. A markup on cost always looks bigger than a margin on price.`]);
    return numItem('Run the numbers', p, `What share of the shelf price does ${low(b.s[2])} keep?`,
      [[pct(sh, 0), `${usd(d)} − ${usd(c)} = ${usd(pr[2])}, and ${usd(pr[2])} ÷ ${usd(d)} = ${pct(sh, 0)}.`],
       [pct(w1, 0), `That divides by what ${low(b.s[2])} pays (${usd(c)}): a markup, not a share of the shelf price.`],
       [pct(w2, 0), `That lumps ${low(b.s[1])}’s margin in with ${low(b.s[2])}’s.`]],
      `Margin share = (selling price − buying price) ÷ selling price. Watch the base: a markup on cost always looks bigger than a margin on price.`, tb);
  }
}

/* ---------- Run the numbers: market share ---------- */
const MKTS = ['pet food', 'electric bikes', 'plant-based milk', 'home insurance', 'running shoes', 'video games', 'frozen pizza', 'cloud storage'];
function share() {
  for (let t = 0; t < 300; t++) {
    const m = pk(MKTS);
    if (Math.random() < .6) {
      const S = rnd(5, 40) / 100, X = rnd(2, 15) / 100, Y = rnd(-5, 20) / 100, ok = S * (1 + Y) / (1 + X), w1 = S + Y - X, w2 = S * (1 + Y);
      if (Math.abs(X - Y) < .02 || !distinct([ok, w1, w2, S], .004) || w1 <= 0) continue;
      const f = x => pct(x);
      DD = DS([
        ['Write share as a fraction.', 'Share = client’s sales ÷ market size', 'So the share moves with the client’s growth, divided by the market’s growth.'],
        ['Grow the top and the bottom.', `${pct(S, 0)} × (1 ${Y >= 0 ? '+' : '−'} ${pct(Math.abs(Y), 0)}) ÷ (1 + ${pct(X, 0)})`, `The client’s sales ${Y >= 0 ? 'grew' : 'fell'} ${pct(Math.abs(Y), 0)}; the market grew ${pct(X, 0)}.`],
        ['Work it out.', `${pct(S, 0)} × ${fmt(1 + Y)} ÷ ${fmt(1 + X)} = ${pct(ok)}`, ok < S ? `It lost share${Y > 0 ? ': its sales grew, but more slowly than the market' : ''}.` : 'It gained share: its sales grew faster than the market.']],
        ['Quick check', 'Grow slower than the market and you lose share, even while sales rise. Grow faster and you gain it.']);
      return numItem('Run the numbers', `Last year your client had ${pct(S, 0)} of the ${m} market. This year the market grew ${pct(X, 0)} and your client’s sales ${Y >= 0 ? 'grew ' + pct(Y, 0) : 'fell ' + pct(-Y, 0)}.`,
        'What is its market share now?',
        [[f(ok), `Share = your sales ÷ market. ${pct(S, 0)} × (1 ${Y >= 0 ? '+' : '−'} ${pct(Math.abs(Y), 0)}) ÷ (1 + ${pct(X, 0)}) = ${f(ok)}. ${ok < S ? 'It lost share' : 'It gained share'}${Y > 0 && ok < S ? ' even though its sales grew.' : '.'}`],
         [f(w1), 'That adds and subtracts growth rates as share points. Growth rates scale the share; they don’t add to it.'],
         [f(w2), 'That grows your client’s sales but forgets the market grew too.'],
         [f(S), Y === X ? 'Right only if both grew at the same rate.' : `Share stays put only when sales grow at the same rate as the market.`]],
        `Growing slower than the market means losing share, even while sales rise. Always compare the client’s growth with the market’s.`);
    }
    const S = pk([.04, .05, .08, .1, .12, .15, .2, .25, .4]), A = sig(rf(20e6, 400e6), 2), ok = A / S, w1 = A * S, w2 = ok * 10;
    DD = DS([
      ['Rearrange share = sales ÷ market.', 'Market = sales ÷ share', 'You know the sales and the share, so solve for the market.'],
      ['Divide.', `${usd(A)} ÷ ${pct(S, 0)} = ${usd(ok)}`, `Dividing by ${pct(S, 0)} is the same as multiplying by ${Math.abs(100 / S - Math.round(100 / S)) < 1e-6 ? '' : 'about '}${fmt(1 / S)}.`],
      ['Check by multiplying back.', `${usd(ok)} × ${pct(S, 0)} = ${usd(A)}`, 'The client’s sales come back, so the answer fits.']],
      ['Rule of thumb', 'The market is always bigger than the client, so dividing by a share must give a bigger number.']);
    return numItem('Run the numbers', `Your client sells ${usd(A)} of ${m} a year, which is ${pct(S, 0)} of the market.`, 'How big is the market?',
      [[usd(ok), `Market = sales ÷ share: ${usd(A)} ÷ ${pct(S, 0)} = ${usd(ok)}.`], [usd(w1), 'That multiplies by the share; divide instead.'],
       [usd(w2), 'A slip of one zero. Sanity check: the client’s sales should be ' + pct(S, 0) + ' of the answer.']],
      `Share = client sales ÷ market size, so market = sales ÷ share. Check the answer by multiplying back.`);
  }
}

/* ---------- Run the numbers: biggest growth lever ---------- */
const GROW = [
  {n: 'A coffee chain', c: 'customers', vis: 'visits', per: 'visit', C: [300e3, 2e6], n1: [20, 60], s: [4, 9]},
  {n: 'A bookshop chain', c: 'customers', vis: 'visits', per: 'visit', C: [200e3, 1e6], n1: [3, 8], s: [15, 30]},
  {n: 'A hair salon chain', c: 'clients', vis: 'appointments', per: 'appointment', C: [50e3, 300e3], n1: [4, 9], s: [35, 70]},
  {n: 'An online grocer', c: 'customers', vis: 'orders', per: 'order', C: [100e3, 800e3], n1: [12, 30], s: [50, 110]},
  {n: 'A cinema chain', c: 'regular visitors', vis: 'visits', per: 'visit', C: [500e3, 3e6], n1: [3, 8], s: [14, 22]},
];
function lever() {
  const want = rnd(0, 3);
  for (let t = 0; t < 500; t++) {
    const b = pk(GROW), C = sig(rf(b.C[0], b.C[1]), 2), n = rnd(b.n1[0], b.n1[1]), s = rnd(b.s[0], b.s[1]), R = C * n * s;
    const x = pk([.05, .08, .1, .15]), k = n >= 15 ? Math.max(1, Math.round(n * rf(.04, .14))) : pk([.1, .2, .25]), d = Math.max(1, Math.round(s * rf(.05, .15))), y = pk([.03, .05, .06, .08]);
    const L = [[`Win ${pct(x, 0)} more ${b.c}`, R * x, `${pct(x, 0)} × ${usd(R)} = ${usd(R * x)}.`],
      [k >= 1 ? `Get each ${b.c.replace(/s$/, '')} to make ${k} more ${k > 1 ? b.vis : b.vis.replace(/s$/, '')} a year` : `Get ${pct(k, 0)} of ${b.c} to make one more ${b.vis.replace(/s$/, '')} a year`, C * k * s,
        k >= 1 ? `${big(C)} × ${k} × ${usd(s)} = ${usd(C * k * s)} (+${pct(k / n)}).` : `${pct(k, 0)} × ${big(C)} × 1 × ${usd(s)} = ${usd(C * k * s)} (+${pct(k / n)}).`],
      [`Add ${usd(d)} to the average ${b.per}`, C * n * d, `${big(C)} × ${n} × ${usd(d)} = ${usd(C * n * d)} (+${pct(d / s)}).`],
      [`Raise prices ${pct(y, 0)} and lose no one`, R * y, `${pct(y, 0)} × ${usd(R)} = ${usd(R * y)}.`]];
    const g = L.map(l => l[1]).sort((a, b) => b - a); if (g[0] < g[1] * 1.15) continue;
    const j = L.findIndex(l => l[1] === g[0]); if (t < 450 && j !== want) continue;
    DD = DS([
      ['Write the revenue equation.', [`Revenue = ${b.c} × ${b.vis} each × spend per ${b.per}`, `${big(C)} × ${n} × ${usd(s)} = ${usd(R)}`], 'Each lever moves one of these three factors (or the price).'],
      ['Turn each lever into a % change.', [`${L[0][0]}: +${pct(x, 0)}`, `${L[1][0]}: +${pct(k / n)}`, `${L[2][0]}: +${pct(d / s)}`, `${L[3][0]}: +${pct(y, 0)}`], 'Revenue is a product, so raising one factor by a % raises revenue by the same %.'],
      ['Size each in dollars.', L.map(l => `${l[0]}: ${usd(l[1])}`), `Each % × ${usd(R)} of revenue.`],
      ['Pick the biggest.', `${L[j][0]}: ${usd(L[j][1])}`, 'Then ask what each lever would cost and how likely it is.']],
      ['Shortcut', 'Step 2 is enough: every lever multiplies the same revenue, so the biggest % change is the biggest lever.']);
    return {k: 'Run the numbers', p: `${b.n} has ${big(C)} ${b.c}. Each makes ${n} ${b.vis} a year and spends ${usd(s)} per ${b.per}, so revenue is ${usd(R)}.`,
      q: 'Which lever adds the most revenue?', o: L.map((l, i) => [l[0], l[2] + (i === j ? ' The biggest.' : '')]), a: j, keep: 1,
      x: `Revenue = ${b.c} × ${b.vis} each × spend per ${b.per}. Turn every lever into a % change of one factor (+${pct(x, 0)}, +${pct(k / n, 0)}, +${pct(d / s, 0)}, +${pct(y, 0)}) and the biggest is obvious. Then ask what each would cost and how likely it is.`};
  }
}

/* ---------- Run the numbers: biggest cost saving ---------- */
const COSTS = [
  {n: 'A restaurant chain', l: [['Food and drink', .3], ['Staff', .32], ['Rent', .12], ['Energy', .05], ['Marketing', .04]]},
  {n: 'An airline', l: [['Fuel', .28], ['Staff', .26], ['Aircraft leases', .12], ['Airport fees', .14], ['Maintenance', .1]]},
  {n: 'A hospital group', l: [['Staff', .55], ['Drugs and supplies', .18], ['Buildings', .1], ['Admin', .08], ['Energy', .03]]},
  {n: 'An online retailer', l: [['Products bought for resale', .6], ['Shipping', .12], ['Warehouse staff', .08], ['Marketing', .08], ['Tech', .05]]},
  {n: 'A factory group', l: [['Materials', .45], ['Factory labour', .2], ['Energy', .08], ['Logistics', .07], ['Overheads', .1]]},
];
const CUTS = {small: [.02, .03, .04, .05], mid: [.08, .1, .12], big: [.2, .25, .3, .4]};
function costCut() {
  for (let t = 0; t < 500; t++) {
    const b = pk(COSTS), T = sig(rf(300e6, 3e9), 2), lines = b.l.map(([n, s]) => [n, sig(T * s, 2)]);
    const picks = shuffle(lines.slice()).slice(0, 4).map(([n, v]) => { const sz = v > T * .2 ? 'small' : v > T * .08 ? pk(['small', 'mid']) : pk(['mid', 'big']), c = pk(CUTS[sz]); return [n, v, c, v * c]; });
    const g = picks.map(p => p[3]).sort((a, b) => b - a); if (g[0] < g[1] * 1.15) continue;
    const j = picks.findIndex(p => p[3] === g[0]);
    const deep = Math.max(...picks.map(q => q[2]));
    DD = DS([
      ['Size each idea: base × % cut.', picks.map(q => `${q[0]}: ${pct(q[2], 0)} × ${usd(q[1])} = ${usd(q[3])}`), 'The saving depends on how big the line is, not just on how deep the cut is.'],
      ['Pick the biggest.', `Cut ${low(picks[j][0])} by ${pct(picks[j][2], 0)}: ${usd(picks[j][3])}`, picks[j][2] < deep ? 'A smaller cut wins because it comes off a much bigger line.' : 'It’s also the deepest cut, on a line big enough to matter.'],
      ['Check it’s realistic.', '', `Before recommending it, ask whether ${low(picks[j][0])} can really be cut ${pct(picks[j][2], 0)}, how fast, and what it would risk.`]],
      ['Rule of thumb', 'Start with the biggest cost lines. A few percent off a line that’s a third of costs beats 30% off a line that’s 5%.']);
    return {k: 'Run the numbers', p: `${b.n} spends ${usd(T)} a year. The main lines are below.`, t: {h: ['Cost line', 'Per year'], r: lines.map(([n, v]) => [n, usd(v)])},
      q: 'Which of these ideas saves the most?', keep: 1,
      o: picks.map((p, i) => [`Cut ${low(p[0])} by ${pct(p[2], 0)}`, `${pct(p[2], 0)} × ${usd(p[1])} = ${usd(p[3])}${i === j ? ', the biggest.' : '.'}`]), a: j,
      x: `Size each idea as base × % cut. A small cut on a big line often beats a big cut on a small one. Then weigh how doable and how risky each is: cutting ${low(picks[j][0])} by ${pct(picks[j][2], 0)} has to be realistic too.`};
  }
}

/* ---------- Run the numbers: price changes and volume ---------- */
const PRICED = [{n: 'A sandwich shop', u: 'sandwiches'}, {n: 'A ski resort', u: 'lift passes'}, {n: 'A software firm', u: 'licences'},
  {n: 'A bike maker', u: 'bikes'}, {n: 'A theme park', u: 'tickets'}, {n: 'A detergent brand', u: 'packs'}];
function priceCut() {
  for (let t = 0; t < 300; t++) {
    const b = pk(PRICED), d = pk([.05, .1, .15, .2]), p = pk([10, 20, 25, 40, 50, 100]), c = p * pk([.5, .6, .7, .75, .8]);
    if (!(c > 0 && c < p)) continue;
    const cm1 = p - c, up = Math.random() < .45, cm2 = up ? p * (1 + d) - c : p * (1 - d) - c; if (cm2 <= 0) continue;
    const ok = up ? 1 - cm1 / cm2 : cm1 / cm2 - 1, w1 = d, w2 = p * d / cm1;
    if (!distinct([ok, w1, w2], .03) || ok > 3) continue;
    const s = `${b.n} sells ${b.u} at ${usd(p)}; each costs ${usd(c)} to make, so the margin is ${usd(cm1)}.`;
    DD = DS([
      ['Find today’s margin on each one.', `${usd(p)} − ${usd(c)} = ${usd(cm1)}`, 'Profit = units × margin, so think in margin, not price.'],
      [`Find the margin after the ${up ? 'rise' : 'cut'}.`, `${usd(up ? p * (1 + d) : p * (1 - d))} − ${usd(c)} = ${usd(cm2)}`, `The cost of each one doesn’t change, so the whole price ${up ? 'rise adds to' : 'cut comes out of'} the margin.`],
      ['Find the volume for the same profit.', up ? `${usd(cm1)} ÷ ${usd(cm2)} = ${pct(cm1 / cm2, 0)} of today’s volume` : `${usd(cm1)} ÷ ${usd(cm2)} = ${fmt(cm1 / cm2)}× today’s volume`, 'Same profit means units × margin stays the same, so units move in proportion to the margin.'],
      [up ? 'Turn it into the volume it can lose.' : 'Turn it into a % rise.', up ? `100% − ${pct(cm1 / cm2, 0)} = ${pct(ok, 0)}` : `${fmt(cm1 / cm2)} − 1 = +${pct(ok, 0)}`, up ? `The ${pct(d, 0)} price rise grows the margin by ${pct(p * d / cm1, 0)} (${usd(p * d)} on top of ${usd(cm1)}), so each sale earns much more and fewer are needed.` : `The ${pct(d, 0)} price cut shrinks the margin by ${pct(p * d / cm1, 0)} (${usd(p * d)} of ${usd(cm1)}), so each sale earns much less and many more are needed.`]],
      ['Rule of thumb', 'Required volume = old margin ÷ new margin. The thinner the margin, the more a price change matters.']);
    return numItem('Run the numbers', s, up ? `If it raises the price ${pct(d, 0)}, how much volume can it lose and still make the same profit?` : `If it cuts the price ${pct(d, 0)}, how much must volume rise to keep the same profit?`,
      [[pct(ok, 0), up ? `New margin ${usd(p * (1 + d))} − ${usd(c)} = ${usd(cm2)}. Same profit needs ${usd(cm1)} ÷ ${usd(cm2)} = ${pct(cm1 / cm2, 0)} of today’s volume, so it can lose ${pct(ok, 0)}.`
          : `New margin ${usd(p * (1 - d))} − ${usd(c)} = ${usd(cm2)}. Same profit needs ${usd(cm1)} ÷ ${usd(cm2)} = ${fmt(cm1 / cm2)}× the volume: +${pct(ok, 0)}.`],
       [pct(w1, 0), 'Volume and price don’t trade one for one. What matters is the margin per unit, which moves by much more than the price.'],
       [pct(w2, 0), `That’s the share of today’s margin that the price change ${up ? 'adds' : 'removes'} (${usd(p * d)} of ${usd(cm1)}), not the volume change needed.`]],
      `Think in margin, not price: required volume = old margin ÷ new margin. ${up ? 'Price rises are powerful when margins are thin.' : 'Price cuts are dangerous when margins are thin: a small cut can need a huge volume gain.'}`);
  }
}

/* ---------- Run the numbers: is a new market worth entering ---------- */
const ENTRY = ['frozen meals in Brazil', 'pet insurance in Canada', 'plant-based milk in Japan', 'electric scooters in Spain', 'home solar panels in Australia', 'online tutoring in India'];
function entryPay() {
  for (let t = 0; t < 300; t++) {
    const M = sig(rf(.5e9, 5e9), 2), s = pk([.05, .08, .1, .12, .15, .2]), m = pk([.08, .1, .12, .15, .2]), P = M * s * m, Y = pk([2, 3, 4, 5, 6, 8]);
    const I = sig(P * Y, 2), y = I / P, N = pk([3, 4, 5]), w1 = I / (M * s), w2 = I / (M * m);
    if (!distinct([y, w1, w2], .6) || Math.abs(y - N) < .5) continue;
    const vd = v => v <= N ? 'inside the target: enter' : 'beyond the target: don’t enter on these numbers';
    DD = DS([
      ['Find the client’s revenue.', `${usd(M)} × ${pct(s, 0)} = ${usd(M * s)} a year`, 'Its slice of the market.'],
      ['Turn it into profit.', `${usd(M * s)} × ${pct(m, 0)} = ${usd(P)} a year`, 'Only profit pays back an investment, not revenue.'],
      ['Divide the entry cost by it.', `${usd(I)} ÷ ${usd(P)} = ${fmt(y, 1)} years`, 'The years of profit it takes to earn back the entry cost.'],
      ['Compare with the target.', `${fmt(y, 1)} years against ${N}`, y <= N ? 'Inside the target, so enter on these numbers.' : 'Beyond the target, so don’t enter on these numbers.']],
      ['Reality check', 'Share takes years to build, so real payback is usually slower than this. Ask how fast the client can reach that share.']);
    return numItem('Run the numbers', `A client could enter the market for ${pk(ENTRY)}, worth ${usd(M)} a year. It expects to win ${pct(s, 0)} share at a ${pct(m, 0)} profit margin. Entry costs ${usd(I)}, and the client wants its money back within ${N} years.`,
      'What does the payback look like?',
      [[`About ${fmt(y, 1)} years, ${vd(y)}`, `Profit a year = ${usd(M)} × ${pct(s, 0)} × ${pct(m, 0)} = ${usd(P)}. ${usd(I)} ÷ ${usd(P)} = ${fmt(y, 1)} years.`],
       [`About ${fmt(w1, 1)} years, ${vd(w1)}`, 'That pays back from revenue. Only profit pays back an investment.'],
       [`About ${fmt(w2, 1)} years, ${vd(w2)}`, `That assumes the client wins the whole market. It expects ${pct(s, 0)}.`]],
      `The prize = market × share × margin. Compare the investment with that profit, and remember share takes years to build, so real payback is usually slower.`);
  }
}

/* ---------- Run the numbers: cannibalisation ---------- */
const LAUNCH = [
  {n: 'A cereal maker', np: 'a cheaper own-brand cereal', old: 'its main cereal'}, {n: 'A carmaker', np: 'a small electric car', old: 'its petrol hatchback'},
  {n: 'An airline', np: 'a no-frills sister airline', old: 'its main airline'}, {n: 'A software firm', np: 'a cheaper “lite” plan', old: 'its standard plan'},
  {n: 'A soft-drink maker', np: 'a sugar-free version', old: 'its classic drink'}, {n: 'A coffee chain', np: 'cheaper drive-through coffee', old: 'a coffee in its regular cafés'},
];
function cannibal() {
  for (let t = 0; t < 300; t++) {
    const b = pk(LAUNCH), S = sig(rf(1e6, 20e6), 2), mn = rnd(2, 12), mo = rnd(mn + 1, mn * 3), c = pk([.2, .3, .4, .5, .6, .7]);
    const ok = S * mn - S * c * mo, w1 = S * mn, w2 = S * (mn - mo), w3 = S * mn * (1 - c);
    if (!distinct([ok, w1, w2, w3], Math.max(Math.abs(ok) * .1, S * .5))) continue;
    DD = DS([
      ['Profit from the new product.', `${big(S)} × ${usd(mn)} = ${usd(S * mn)}`, 'Every unit sold earns the new margin.'],
      ['Profit lost on switchers.', [`${pct(c, 0)} × ${big(S)} = ${big(S * c)} buyers who switch`, `${big(S * c)} × ${usd(mo)} = ${usd(S * c * mo)}`], `They would have bought ${b.old}, so the client loses that product’s margin on each.`],
      ['Net gain.', `${usd(S * mn)} − ${usd(S * c * mo)} = ${sgn(ok)}`, ok < 0 ? 'Negative: the launch loses money overall.' : 'Positive: the launch adds profit even after cannibalisation.']],
      ['Shortcut', `Per unit of the new product: ${usd(mn)} − ${pct(c, 0)} × ${usd(mo)} = ${usd(mn - c * mo)}. × ${big(S)} = ${sgn(ok)}.`]);
    return numItem('Run the numbers', `${b.n} plans to launch ${b.np}, expected to sell ${big(S)} units a year at a ${usd(mn)} margin each. Research says ${pct(c, 0)} of those buyers would otherwise have bought ${b.old}, which earns ${usd(mo)} each.`,
      'How much profit does the launch add each year?',
      [[sgn(ok), `New profit ${big(S)} × ${usd(mn)} = ${usd(S * mn)}. Lost profit ${pct(c, 0)} × ${big(S)} × ${usd(mo)} = ${usd(S * c * mo)}. Net ${sgn(ok)}.${ok < 0 ? ' The launch loses money overall.' : ''}`],
       [sgn(w1), 'That ignores cannibalisation: some buyers simply switch from the old product.'],
       [sgn(w2), `That assumes every buyer switches from ${b.old}. Only ${pct(c, 0)} do.`],
       [sgn(w3), `That counts the switchers as lost at the new margin (${usd(mn)}), but they were earning the old margin (${usd(mo)}).`]],
      `Net gain = new product’s profit − profit lost on customers who switch. When the new product is cheaper and lower-margin, cannibalisation can wipe out the gain.`);
  }
}

/* ---------- Run the numbers: what to pay for an acquisition ---------- */
const TARGETS = ['a regional dairy', 'a software start-up', 'a rival bakery chain', 'a parts supplier', 'a chain of dental clinics', 'a logistics firm'];
function dealPay() {
  for (let t = 0; t < 300; t++) {
    const P = sig(rf(10e6, 80e6), 2), Sy = sig(P * rf(.15, .6), 2), N = pk([5, 6, 8, 10]);
    const ok = N * (P + Sy), w1 = N * P, w2 = N * P + Sy, w3 = P + Sy;
    if (!distinct([ok, w1, w2, w3], ok * .05)) continue;
    DD = DS([
      ['Find the profit the client gets each year.', `${usd(P)} + ${usd(Sy)} synergies = ${usd(P + Sy)}`, 'The synergies exist only for this buyer, and they recur every year.'],
      ['Multiply by the payback period.', `${usd(P + Sy)} × ${N} years = ${usd(ok)}`, `Pay more than this and it takes longer than ${N} years to get the money back.`],
      ['That’s the walk-away price.', '', 'Paying it hands every dollar of synergies to the seller, so aim lower in the negotiation.']],
      ['Rule of thumb', 'Cost synergies (shared offices, buying power) are more reliable than revenue synergies (cross-selling). Discount the second kind.']);
    return numItem('Run the numbers', `A client wants to buy ${pk(TARGETS)} that makes ${usd(P)} profit a year. Combining them would save ${usd(Sy)} a year in shared costs. The client wants its money back within ${N} years.`,
      'What is the most it should pay?',
      [[usd(ok), `Profit to the client = ${usd(P)} + ${usd(Sy)} synergies = ${usd(P + Sy)} a year. × ${N} years = ${usd(ok)}.`],
       [usd(w1), 'That values the target on its own and ignores the synergies this buyer gets.'],
       [usd(w2), 'That counts the synergies once, but they recur every year.'],
       [usd(w3), `That’s one year of profit, not ${N}.`]],
      `Value to this buyer = target’s profit + synergies. That’s the walk-away price; paying it hands all the synergies to the seller, so aim lower. Cost synergies are more reliable than revenue synergies.`);
  }
}

/* ---------- Run the numbers: private equity returns ---------- */
function peMoic() {
  for (let t = 0; t < 300; t++) {
    const E1 = sig(rf(20e6, 80e6), 2), k1 = rnd(6, 12), EV1 = E1 * k1, D1 = sig(EV1 * pk([0, .4, .5, .6]), 2), E2 = sig(E1 * rf(1.2, 1.8), 2), k2 = Math.max(5, k1 + rnd(-2, 1)), D2 = sig(D1 * rf(.4, .9), 2);
    const eq1 = EV1 - D1, eq2 = E2 * k2 - D2; if (eq2 < eq1 * 1.3) continue;
    const ok = eq2 / eq1, w1 = (E2 * k2) / EV1, w2 = E2 / E1, w3 = (E2 * k2 - D1) / eq1, w5 = ok - 1;
    if (!distinct(D1 ? [ok, w1, w2, w3, w5] : [ok, w2, w5], .15)) continue;
    const f = x => x.toFixed(1) + '×';
    const o = [[f(ok), D1 ? `In: ${usd(EV1)} value − ${usd(D1)} debt = ${usd(eq1)} of equity. Out: ${usd(E2)} × ${k2} = ${usd(E2 * k2)} − ${usd(D2)} debt = ${usd(eq2)}. ${usd(eq2)} ÷ ${usd(eq1)} = ${f(ok)}.`
      : `In: ${usd(E1)} × ${k1} = ${usd(EV1)}. Out: ${usd(E2)} × ${k2} = ${usd(eq2)}. ${usd(eq2)} ÷ ${usd(eq1)} = ${f(ok)}.`]];
    if (D1) o.push([f(w1), 'That compares company values and ignores debt. The fund only puts in, and takes out, the equity.']);
    o.push([f(w2), 'That’s only the profit growth. It ignores the change in multiple' + (D1 ? ' and the debt.' : '.')]);
    if (D1) o.push([f(w3), `That forgets the debt paid down from ${usd(D1)} to ${usd(D2)}, which adds to the equity.`]);
    else o.push([f(w5), 'That’s the gain divided by the money put in (a return of ' + pct(w5, 0) + '), not the multiple of money back.']);
    DD = DS([
      ['Equity in.', D1 ? [`Company value = ${usd(E1)} × ${k1} = ${usd(EV1)}`, `${usd(EV1)} − ${usd(D1)} debt = ${usd(eq1)} of the fund’s money`] : `Company value = ${usd(E1)} × ${k1} = ${usd(EV1)}, all of it the fund’s money`, D1 ? 'The fund puts in only the part not paid for with debt.' : 'With no debt, the fund pays the whole price.'],
      ['Equity out.', D2 || D1 ? [`Company value = ${usd(E2)} × ${k2} = ${usd(E2 * k2)}`, `${usd(E2 * k2)} − ${usd(D2)} debt = ${usd(eq2)} back to the fund`] : `Company value = ${usd(E2)} × ${k2} = ${usd(eq2)}, all of it back to the fund`, D1 ? 'At the sale, the remaining debt is paid off first; the fund keeps the rest.' : 'With no debt, the fund keeps the whole sale price.'],
      ['Divide out by in.', `${usd(eq2)} ÷ ${usd(eq1)} = ${f(ok)}`, 'Money multiple = money out ÷ money in.']],
      ['Where the return comes from', `EBITDA grew ${fmt(E2 / E1, 1)}×, the multiple went from ${k1}× to ${k2}×${D1 ? `, and debt fell from ${usd(D1)} to ${usd(D2)}. Debt magnifies all three` : ''}.`]);
    return numItem('Run the numbers', `A fund buys a company with ${usd(E1)} of EBITDA (profit before interest, tax and depreciation) at ${k1}× EBITDA, ${D1 ? `using ${usd(D1)} of debt` : 'using no debt'}. Five years later EBITDA is ${usd(E2)}, it sells at ${k2}×, and ${D1 ? `${usd(D2)} of debt is left` : 'there is still no debt'}.`,
      'What multiple of its money does the fund make?', o,
      `Money multiple = equity out ÷ equity in, where equity = EBITDA × multiple − debt. Returns come from growing EBITDA, selling at a higher multiple and paying down debt; debt magnifies all three.`);
  }
}

/* ---------- Run the numbers: match a rival's price cut? ---------- */
const RIVAL = [{n: 'A budget airline', u: 'seats', p: [60, 80, 100, 120]}, {n: 'A cement maker', u: 'tonnes of cement', p: [80, 100, 120]}, {n: 'A detergent brand', u: 'packs', p: [10, 12, 15, 20]},
  {n: 'A tyre maker', u: 'tyres', p: [60, 80, 100]}, {n: 'A snack brand', u: 'family packs', p: [4, 5, 6, 8]}];
function rivalMatch() {
  const want = rnd(0, 1);
  for (let t = 0; t < 300; t++) {
    const b = pk(RIVAL), p = pk(b.p), c = p * pk([.4, .5, .6, .7]), v = sig(rf(100e3, 5e6), 2), d = pk([.05, .1, .15]), L = pk([.05, .1, .15, .2, .25, .3]);
    const M = v * (p * (1 - d) - c), H = v * (1 - L) * (p - c), now = v * (p - c);
    if (M <= 0 || Math.abs(M - H) < Math.max(M, H) * .06) continue;
    const best = M > H ? 0 : 1; if (t < 250 && best !== want) continue;
    DD = DS([
      ['Profit if it matches.', [`New margin: ${usd(p * (1 - d))} − ${usd(c)} = ${usd(p * (1 - d) - c)}`, `${big(v)} × ${usd(p * (1 - d) - c)} = ${usd(M)}`], 'It keeps every customer but earns less on each.'],
      ['Profit if it holds.', [`${b.u.replace(/^./, x => x.toUpperCase())}: ${big(v)} × (1 − ${pct(L, 0)}) = ${big(v * (1 - L))}`, `${big(v * (1 - L))} × ${usd(p - c)} = ${usd(H)}`], `It keeps its margin but sells ${pct(L, 0)} fewer.`],
      ['Compare.', `${usd(M)} if it matches, ${usd(H)} if it holds`, best === 0 ? 'Matching makes more this year.' : 'Holding makes more this year.']],
      ['Shortcut', `Matching gives up ${pct(p * d / (p - c), 0)} of the margin on every unit; holding gives up ${pct(L, 0)} of the units. The smaller loss wins.`]);
    return {k: 'Run the numbers', p: `${b.n} sells ${big(v)} ${b.u} a year at ${usd(p)}, with a ${usd(p - c)} margin on each (profit ${usd(now)}). A rival cuts its price ${pct(d, 0)}. If the client holds its price, it expects to sell ${pct(L, 0)} fewer.`,
      q: 'For the most profit this year, should it match the cut or hold its price?', keep: 1,
      o: [[`Match the cut: profit ${usd(M)}`, `Keeps all ${big(v)} ${b.u}, but each now earns ${usd(p * (1 - d))} − ${usd(c)} = ${usd(p * (1 - d) - c)}: ${usd(M)}.`],
        [`Hold the price: profit ${usd(H)}`, `Keeps the ${usd(p - c)} margin on ${big(v * (1 - L))} ${b.u}: ${usd(H)}.`]], a: best,
      x: `Matching costs ${pct(d, 0)} of price on every unit (${pct(p * d / (p - c), 0)} of the margin); holding costs ${pct(L, 0)} of units. Compare the two in profit. Then think past this year: will the rival keep cutting, how loyal are customers, and can the client compete on something other than price?`};
  }
}

/* ---------- Run the numbers: build a plant? ---------- */
const PLANTS = [{n: 'A battery maker', u: 'battery packs'}, {n: 'A brewery', u: 'kegs'}, {n: 'A pharma company', u: 'doses'}, {n: 'A packaging maker', u: 'tonnes of boxes'}, {n: 'A bakery group', u: 'loaves'}];
function plant() {
  for (let t = 0; t < 300; t++) {
    const b = pk(PLANTS), K = sig(rf(100e3, 2e6), 2), u = rnd(2, 40), util = pk([.5, .6, .65, .7, .75, .8]), F = sig(K * util * u, 2), BE = F / u, D = sig(K * rf(.45, .95), 2);
    if (Math.abs(D - BE) < K * .05) continue;
    if (Math.random() < .5) {
      const ok = BE / K, w1 = BE / D, w2 = 1 - ok; if (!distinct([ok, w1, w2], .05) || w1 > 2) continue;
      DD = DS([
        ['Find the breakeven volume.', `${usd(F)} ÷ ${usd(u)} = ${big(sig(BE, 3))} ${b.u}`, 'Running costs ÷ margin on each one: how many it must make and sell to cover the plant’s costs.'],
        ['Turn it into a share of capacity.', `${big(sig(BE, 3))} ÷ ${big(K)} = ${pct(ok, 0)}`, 'How full the plant must run to break even.'],
        ['Compare with demand.', `Forecast ${big(D)} = ${pct(D / K, 0)} of capacity`, D > BE ? 'Above breakeven, so it makes money if the forecast holds.' : 'Below breakeven, so the plant would lose money.']],
        ['Rule of thumb', 'Breakeven use above about 80% is risky: a small miss on demand turns profit into loss.']);
      return numItem('Run the numbers', `${b.n} is weighing a new plant that can make ${big(K)} ${b.u} a year. Each sells at a ${usd(u)} margin over its variable cost, and the plant costs ${usd(F)} a year to run.`,
        'What share of capacity must it run at to break even?',
        [[pct(ok, 0), `Breakeven = ${usd(F)} ÷ ${usd(u)} = ${big(sig(BE, 3))} ${b.u}; ÷ ${big(K)} capacity = ${pct(ok, 0)}.`],
         [pct(w1, 0), 'That compares breakeven with a demand forecast, not with capacity.'], [pct(w2, 0), 'That’s the spare capacity at breakeven, not the share needed.']],
        `Breakeven utilisation tells you how full the plant must run. Then compare it with forecast demand (here ${big(D)}, or ${pct(D / K, 0)} of capacity): ${D > BE ? 'above breakeven, so it makes money if the forecast holds' : 'below breakeven, so the plant would lose money'}.`);
    }
    const prof = D * u - F; if (prof <= 0) continue;
    const I = sig(prof * pk([3, 4, 5, 6, 8]), 2), ok = I / prof, w1 = I / (D * u), w2 = I / (K * u - F);
    if (!distinct([ok, w1, w2], .7)) continue;
    const p90 = D * .9 * u - F;
    DD = DS([
      ['Find the profit a year at forecast demand.', [`${big(D)} × ${usd(u)} = ${usd(D * u)} of margin`, `${usd(D * u)} − ${usd(F)} running costs = ${usd(prof)}`], 'Use the forecast demand, not the capacity: the plant can only sell what customers buy.'],
      ['Divide the building cost by it.', `${usd(I)} ÷ ${usd(prof)} = ${fmt(ok, 1)} years`, 'The years of profit it takes to earn back the building cost.']],
      ['Stress test', p90 > 0 ? `If demand came in 10% lower, profit would be ${usd(p90)} a year and payback ${fmt(I / p90, 1)} years.` : 'If demand came in 10% lower, the plant would lose money and never pay back.']);
    return numItem('Run the numbers', `${b.n} could build a plant for ${usd(I)}. It would make up to ${big(K)} ${b.u} a year, but demand is forecast at ${big(D)}. Each earns a ${usd(u)} margin over variable cost, and the plant costs ${usd(F)} a year to run.`,
      'How many years to pay back the building cost?',
      [[`${fmt(ok, 1)} years`, `Profit a year = ${big(D)} × ${usd(u)} − ${usd(F)} = ${usd(prof)}. ${usd(I)} ÷ ${usd(prof)} = ${fmt(ok, 1)} years.`],
       [`${fmt(w1, 1)} years`, 'That forgets the plant’s running costs.'], [`${fmt(w2, 1)} years`, 'That assumes the plant runs full. Demand is the limit, not capacity.']],
      `Payback = investment ÷ yearly profit at the demand you expect, not at full capacity. Then stress-test it: what if demand comes in 10% lower?`);
  }
}

self.GEN = Object.fromEntries(Object.entries({driverProfit, driverRevenue, segment, opLev, breakeven, ltv, chainSplit, share, lever, costCut, priceCut, entryPay, cannibal, dealPay, peMoic, rivalMatch, plant}).map(([k, f]) => [k, wrap(f)]));
self.GH = {usd, big, pct, fmt, sgn, pk, rnd, shuffle};
})();
