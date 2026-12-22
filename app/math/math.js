/* Case math gym workspace: mental math for case interviews. It draws into <main id="mm"> inside <div id="math">,
   and the shell (../shell.js) owns the header, the address and hot reload. Its addresses start with #math-. */
(() => {
const ID = 'math', root = document.getElementById(ID), $ = s => root.querySelector(s);
const main = $('#mm');
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pk = a => a[Math.floor(Math.random() * a.length)];
const clean = n => +(+n).toPrecision(12);
const cm = (n, d = 3) => clean(n).toLocaleString('en-US', {maximumFractionDigits: d});
const big = n => { n = clean(n); const a = Math.abs(n);
  return a >= 1e12 ? cm(n / 1e12) + 'T' : a >= 1e9 ? cm(n / 1e9) + 'B' : a >= 1e6 ? cm(n / 1e6) + 'M' : a >= 1e4 ? cm(n / 1e3) + 'K' : cm(n, 4); };
const both = n => cm(n) === big(n) ? cm(n) : cm(n) + ' = ' + big(n);
const sig = n => +(+n).toPrecision(3);
const pctS = v => Number.isInteger(clean(v * 100)) ? cm(v, 2) : cm(v, 1);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const secs = ms => (ms / 1000).toFixed(1) + ' s';
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const toFrac = x => { let d = 1; while (Math.abs(x * d - Math.round(x * d)) > 1e-9 && d < 1e6) d *= 10; const n = Math.round(x * d), g = gcd(n, d); return [n / g, d / g]; };
const zs = n => n === 1 ? '1 zero' : n + ' zeros';
const ZH = 'Type K, M or B instead of zeros: 1.2M, 450K';

/* Shared explanations */
const pctSteps = (p, b) => { const a = clean(p * b / 100), t = clean(b / 10), o = clean(b / 100);
  if (p === 12.5) return [`12.5% is 1/8, so divide by 8: halve three times.`, `${big(b)} → ${big(b / 2)} → ${big(b / 4)} → ${big(a)}`];
  if (p === 2.5) return [`10% of ${big(b)} is ${big(t)} (move the decimal one place left).`, `2.5% is a quarter of 10%: ${big(t)} ÷ 4 = ${big(a)}`];
  if (p === 0.5) return [`1% of ${big(b)} is ${big(o)} (move the decimal two places left).`, `0.5% is half of 1%: ${big(a)}`];
  if (p < 5 || p === 8) return [`1% of ${big(b)} is ${big(o)} (move the decimal two places left).`, `${p}% is ${p} × 1%: ${p} × ${big(o)} = ${big(a)}`];
  if (p === 50) return [`50% is half: ${big(b)} ÷ 2 = ${big(a)}`];
  if (p === 25) return [`25% is a quarter, so halve twice: ${big(b)} → ${big(b / 2)} → ${big(a)}`];
  if (p === 75) return [`75% is three quarters. A quarter of ${big(b)} is ${big(b / 4)} (halve twice).`, `Three of those: 3 × ${big(b / 4)} = ${big(a)}`];
  const s = [`10% of ${big(b)} is ${big(t)} (move the decimal one place left).`];
  if (p === 5) s.push(`5% is half of 10%: ${big(a)}`);
  else if (p === 10) s.push(`So 10% is ${big(a)}`);
  else if (p % 10) { const k = Math.floor(p / 10); s.push(`${p}% = ${k === 1 ? '10%' : k + ' × 10%'} + 5%, and 5% is half of 10% = ${big(t / 2)}`, `${k === 1 ? big(t) : `${k} × ${big(t)} = ${big(k * t)}`}, plus ${big(t / 2)} = ${big(a)}`); }
  else s.push(`${p}% is ${p / 10} × 10%: ${p / 10} × ${big(t)} = ${big(a)}`);
  return s; };
const fracSteps = (n, d) => { const v = n / d * 100;
  if (n === d) return [`${n}/${d} = 1, which is 100%`];
  if (100 % d === 0) return [`Make the bottom 100: multiply top and bottom by ${100 / d}.`, `${n}/${d} = ${n * 100 / d}/100 = ${pctS(v)}%`];
  const u = 100 / d, ex = Number.isInteger(clean(u * 100)), us = ex ? cm(u, 4) : cm(u, 2);
  if (n === 1) return [`1/${d} = 100 ÷ ${d} = ${ex ? us : '≈ ' + pctS(u)}%. Worth knowing by heart.`];
  return [`Start from the one you know: 1/${d} = ${us}%.`, `${n}/${d} is ${n} of those: ${n} × ${us}% ${ex ? '=' : '≈'} ${pctS(v)}%`]; };

/* ---------- The curriculum ---------- */
const ST = [
  {name: 'Fast facts', intro: 'Every case calculation breaks down into these. If 7 × 8 costs you a second, everything built on it stalls.'},
  {name: 'Zeros and scale', intro: 'Most case math mistakes are a dropped zero. Split the digits from the zeros every time, and name the unit out loud.'},
  {name: 'Division', intro: 'Per customer, per unit, breakeven, payback: cases run on division. Know your fractions cold and most of it becomes lookup.'},
  {name: 'Percentages', intro: 'Margins, shares and growth. Build any percent from 10%, 5% and 1%, and always divide by the starting value.'},
  {name: 'Case speed', intro: 'Messy numbers under time pressure: round smart, chain the steps, keep the units straight.'}
];

const pick3 = (...xs) => xs.filter(Boolean).slice(0, 3);
const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const words = v => { const p = []; for (const [e, nm] of [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand']]) { const k = Math.floor(clean(v / e)); if (k) { p.push(cm(k) + ' ' + nm); v = clean(v - k * e); } } if (v) p.push(cm(v)); return p.join(' '); };
const unitOf = x => x >= 1e9 ? [clean(x / 1e9), 'B', 9] : x >= 1e6 ? [clean(x / 1e6), 'M', 6] : x >= 1e3 ? [clean(x / 1e3), 'K', 3] : [x, '', 0];
const UN = {0: '', 3: 'K', 6: 'M', 9: 'B', 12: 'T', 15: 'thousand T'};
const tidy = (v, U) => `${cm(v)}${U}` === big(v * 10 ** ({'': 0, K: 3, M: 6, B: 9, T: 12}[U])) ? '' : ` = ${big(v * 10 ** ({'': 0, K: 3, M: 6, B: 9, T: 12}[U]))}`;

const SK = [
{id: 'add', st: 0, name: 'Adding', t: 2.5,
 why: 'Summing segments, cost lines and revenue streams without breaking stride.',
 ways: [['Tens, then ones', 'Add the tens of the second number, then its ones.', '47 + 38: 47 + 30 = 77, then + 8 = 85'],
  ['Round and fix', 'Round the second number up to the next ten, add, then take back the extra.', '47 + 38: 47 + 40 = 87, then − 2 = 85'],
  ['Give and take', 'Move a few units from one number to the other so one of them is round.', '47 + 38: move 2 across, 45 + 40 = 85'],
  ['Left to right', 'Add the tens together and the ones together, then combine.', '47 + 38: 40 + 30 = 70 and 7 + 8 = 15, so 85'],
  ['Near doubles', 'When the numbers are close, double the smaller one and add the gap.', '38 + 37: 2 × 37 = 74, then + 1 = 75']],
 exs: [[47, 38]],
 gen() { const a = Math.random() < .3 ? rnd(120, 890) : rnd(12, 89); let b = rnd(12, 89); if (b % 10 === 0) b++; return this.mk(a, b); },
 mk(a, b) { const o = b % 10, t = b - o, r = t + 10, ao = a % 10, s = a + b, A = cm(a), S = cm(s), q = `${A} + ${b}`;
  const split = ['Tens, then ones', `${A} + ${t} = ${cm(a + t)}, then + ${o} = ${S}`];
  const round = o >= 5 && ['Round and fix', `${A} + ${r} = ${cm(a + r)}, then take back ${10 - o}: ${S}`];
  const give = o >= 5 ? ['Give and take', `Move ${10 - o} from ${A} to ${b}: ${cm(a - 10 + o)} + ${r} = ${S}`]
    : ao >= 5 ? ['Give and take', `Move ${10 - ao} from ${b} to ${A}: ${cm(a + 10 - ao)} + ${b - 10 + ao} = ${S}`]
    : ao ? ['Give and take', `Move ${ao} from ${A} to ${b}: ${cm(a - ao)} + ${b + ao} = ${S}`] : null;
  const cols = ao && ['Left to right', `${cm(a - ao)} + ${t} = ${cm(a - ao + t)} and ${ao} + ${o} = ${ao + o}, so ${cm(a - ao + t)} + ${ao + o} = ${S}`];
  const dbl = a < 100 && a !== b && Math.abs(a - b) <= 4 && ['Near doubles', `2 × ${Math.min(a, b)} = ${2 * Math.min(a, b)}, then + ${Math.abs(a - b)} = ${S}`];
  if (o >= 6) return {q, a: s, m: 'Round and fix', w: [`${b} is close to ${r}, so add ${r} instead and fix it after.`, `${A} + ${r} = ${cm(a + r)}`, `You added ${10 - o} too many (${r} − ${b} = ${10 - o}), so take them back: ${cm(a + r)} − ${10 - o} = ${S}`], alts: pick3(dbl, split, give, cols)};
  return {q, a: s, m: 'Tens, then ones', w: [`Split ${b} into ${t} and ${o}.`, `Add the tens first: ${A} + ${t} = ${cm(a + t)}`, `Then the ones: ${cm(a + t)} + ${o} = ${S}`], alts: pick3(dbl, give, cols, round)}; }},

{id: 'sub', st: 0, name: 'Subtracting', t: 2.5,
 why: 'Profit is revenue minus cost, and every gap to a target is a subtraction.',
 ways: [['Round and fix', 'Round the number you take away up to a ten, subtract, then add back the extra.', '83 − 47: 83 − 50 = 33, then + 3 = 36'],
  ['Tens, then ones', 'Take away the tens, then the ones.', '83 − 47: 83 − 40 = 43, then − 7 = 36'],
  ['Count up', 'Count from the smaller number up to the bigger one in easy jumps, the way a cashier makes change.', '47 → 50 is 3, 50 → 83 is 33: 36'],
  ['Same difference', 'Add the same amount to both numbers so the one you take away is round. The gap doesn\'t change.', '83 − 47 = 86 − 50 = 36'],
  ['Nines and ten', 'From 100 or 1,000: take each digit from 9, and the last one from 10.', '1,000 − 347: 6, 5, 3 → 653']],
 exs: [[83, 47], [100, 37]],
 gen() { if (Math.random() < .35) { const k = Math.random() < .4; let x = k ? rnd(110, 890) : rnd(11, 89); if (x % 10 === 0) x++; return this.mk(k ? 1000 : 100, x); }
  const a = Math.random() < .3 ? rnd(150, 980) : rnd(41, 99); let b = rnd(12, Math.min(89, a - 11)); if (b % 10 === 0) b++; return this.mk(a, b); },
 mk(a, b) { const d = a - b, A = cm(a), D = cm(d), q = `${A} − ${b}`;
  if (a === 100 || a === 1000) { const ds = String(b).split('').map(Number), nm = a === 1000 ? ['Hundreds', 'Tens', 'Ones'] : ['Tens', 'Ones'], n1 = b - b % 10 + 10, pts = [b, n1];
   if (a === 1000 && n1 % 100) pts.push(Math.ceil(n1 / 100) * 100); pts.push(a);
   return {q, a: d, m: 'Nines and ten', w: [`Taking away from ${A}: subtract each digit from 9, and the last digit from 10.`, ...ds.map((x, i) => i < ds.length - 1 ? `${nm[i]}: 9 − ${x} = ${9 - x}` : `${nm[i]}: 10 − ${x} = ${10 - x}`), `Read the digits off: ${D}. Check: ${D} + ${b} = ${A}`],
    alts: [['Count up', pts.slice(1).map((p, i) => `${cm(pts[i])} → ${cm(p)} is ${cm(p - pts[i])}`).join('; ') + `. Add the jumps: ${D}`], ['Same difference', `Take 1 off both: ${cm(a - 1)} − ${b - 1} = ${D}, with no borrowing`], ['Round and fix', `${A} − ${n1} = ${cm(a - n1)}, then add back ${n1 - b}: ${D}`]]}; }
  const o = b % 10, t = b - o, r = t + 10;
  const round = ['Round and fix', `${A} − ${r} = ${cm(a - r)}, then add back ${10 - o}: ${D}`];
  const split = ['Tens, then ones', `${A} − ${t} = ${cm(a - t)}, then − ${o} = ${D}`];
  const up = ['Count up', `${b} → ${r} is ${10 - o}; ${r} → ${A} is ${cm(a - r)}. Add the jumps: ${10 - o} + ${cm(a - r)} = ${D}`];
  const same = o >= 5 ? ['Same difference', `Add ${10 - o} to both: ${cm(a + 10 - o)} − ${r} = ${D}`] : ['Same difference', `Take ${o} off both: ${cm(a - o)} − ${t} = ${D}`];
  const chk = `Check: add it back. ${D} + ${b} = ${A}`;
  if (o >= 6) return {q, a: d, m: 'Round and fix', w: [`${b} is close to ${r}, so take away ${r} and fix it after.`, `${A} − ${r} = ${cm(a - r)}`, `You took away ${10 - o} too many (${r} − ${b} = ${10 - o}), so add them back: ${cm(a - r)} + ${10 - o} = ${D}`], alts: [up, same, split], chk};
  return {q, a: d, m: 'Tens, then ones', w: [`Split ${b} into ${t} and ${o}.`, `Take away the tens: ${A} − ${t} = ${cm(a - t)}`, `Then the ones: ${cm(a - t)} − ${o} = ${D}`], alts: pick3(same, up, o === 5 && round), chk}; }},

{id: 'times', st: 0, name: 'Times tables to 12', t: 1.5,
 why: 'Every larger product is built from these. In the end they have to be recall, not calculation.',
 ways: [['Recall', 'The real goal: know the grid to 12 × 12 cold. The other ways are for rebuilding a fact while it is still sinking in.', '7 × 8 = 56 ("5, 6, 7, 8")'],
  ['From × 10', 'Multiply by 10, then take off or add on the difference.', '7 × 8 = 70 − 14 = 56'],
  ['From × 5', 'Half of × 10, then add or take off the rest.', '7 × 6 = 35 + 7 = 42'],
  ['Doubling', '× 4 is double twice, × 8 is double three times, × 6 is × 3 then double, × 12 is × 3 then double twice.', '7 × 8: 14, 28, 56'],
  ['Near squares', 'Neighbours: n × (n + 1) = n² + n. Either side of a middle: (m − 1) × (m + 1) = m² − 1.', '7 × 8 = 49 + 7 = 56; 6 × 8 = 49 − 1 = 48'],
  ['Nines and elevens', '9 × n: the tens digit is n − 1 and the two digits add to 9. 11 × a single digit writes it twice.', '9 × 7 = 63; 11 × 6 = 66']],
 exs: [[7, 8]],
 gen() { const H = [3, 4, 6, 7, 8, 9, 12]; let a, b; if (Math.random() < .7) { a = pk(H); b = pk(H); } else { a = rnd(2, 12); b = rnd(2, 12); } return this.mk(a, b); },
 mk(a, b) { const s = Math.min(a, b), m = Math.max(a, b), p = a * b, P = `${a} × ${b}`; let w, nm;
  if (m === 10) { nm = 'Add a zero'; w = [`× 10: put a zero on the end. ${s} → ${p}`]; }
  else if (m >= 6 && m <= 9) { nm = 'From × 10'; w = [`Start from an easy one: ${s} × 10 = ${s * 10}.`, `${m} is ${10 - m} less than 10, so take away ${s} × ${10 - m} = ${s * (10 - m)}.`, `${s * 10} − ${s * (10 - m)} = ${p}`]; }
  else if (m > 10) { nm = 'From × 10'; w = [`Start from an easy one: ${s} × 10 = ${s * 10}.`, `${m} is 10 + ${m - 10}, so add ${s} × ${m - 10} = ${s * (m - 10)}.`, `${s * 10} + ${s * (m - 10)} = ${p}`]; }
  else if (m === 5) { nm = 'Half of × 10'; w = [`× 5 is half of × 10: ${s} × 10 = ${s * 10}, and half of that is ${p}.`]; }
  else if (m === 4) { nm = 'Doubling'; w = [`× 4 is double, then double again: ${s} → ${2 * s} → ${p}.`]; }
  else if (m === 3) { nm = 'Double plus one'; w = [`× 3 is double plus one more: ${2 * s} + ${s} = ${p}.`]; }
  else { nm = 'Double'; w = [`× 2 is double: ${s} + ${s} = ${p}.`]; }
  const g = m - s, al = [];
  if (g === 1) al.push(['Near squares', `${s} × ${s} = ${s * s}, plus one more ${s}: ${p}`]);
  if (g === 2) al.push(['Near squares', `They sit either side of ${s + 1}: ${s + 1} × ${s + 1} = ${(s + 1) ** 2}, minus 1 = ${p}`]);
  if ((a === 9 || b === 9) && s >= 2 && m <= 10) { const n = a === 9 ? b : a; al.push(['Nines pattern', `9 × ${n}: the tens digit is ${n} − 1 = ${n - 1}, and the two digits add to 9, so the ones digit is ${10 - n}: ${p}`]); }
  if ((a === 11 || b === 11) && s <= 9) al.push(['Elevens', `11 × ${s}: write the digit twice: ${p}`]);
  if (nm !== 'Doubling' && m !== 10) { const f = [8, 4, 6, 12].find(x => a === x || b === x); if (f) { const o = a === f ? b : a; al.push(['Doubling', f === 8 ? `Double ${o} three times: ${2 * o}, ${4 * o}, ${p}` : f === 4 ? `Double ${o} twice: ${2 * o}, ${p}` : f === 6 ? `${o} × 3 = ${3 * o}, then double: ${p}` : `${o} × 3 = ${3 * o}, then double twice: ${6 * o}, ${p}`]); } }
  if (nm !== 'Half of × 10') { const f = [6, 7, 4, 8].find(x => a === x || b === x); if (f) { const o = a === f ? b : a; if (o !== 5 && o !== 10) al.push(['From × 5', `${o} × 5 = ${5 * o} (half of ${10 * o}), ${f > 5 ? 'plus' : 'minus'} ${o} × ${Math.abs(f - 5)} = ${o * Math.abs(f - 5)}: ${p}`]); } }
  return {q: P, a: p, m: nm, w, alts: pick3(...al), chk: `Goal: recall ${P} = ${p} on sight, without rebuilding it.`}; }},

{id: 'by5', st: 0, name: 'Shortcuts: × 5, × 15, × 25, ÷ 5', t: 3,
 why: 'Prices, percentages and unit counts are full of 5s, 15s and 25s. Each one hides an easier move.',
 ways: [['× 5: × 10, then halve', 'Or halve first when the number is even: 68 × 5 = 34 × 10.', '68 × 5 = 680 ÷ 2 = 340'],
  ['× 25: × 100, then ÷ 4', 'Or think in quarters: 36 quarters make $9, so 36 × 25 = 900.', '36 × 25 = 3,600 ÷ 4 = 900'],
  ['× 15: × 10, plus half', 'Or halve, then × 30: 42 × 15 = 21 × 30.', '42 × 15 = 420 + 210 = 630'],
  ['× 125: ÷ 8, then × 1,000', '125 is an eighth of 1,000.', '48 × 125 = 6 × 1,000 = 6,000'],
  ['÷ 5 and ÷ 25: double, then shift', '÷ 5 is × 2, then ÷ 10. ÷ 25 is × 4, then ÷ 100. ÷ 50 is × 2, then ÷ 100.', '340 ÷ 5 = 680 ÷ 10 = 68']],
 exs: [['x25', 36], ['x5', 68]],
 gen() { const t = pk(['x5', 'x25', 'x50', 'd5', 'd25', 'x125', 'x15']);
  return this.mk(t, t === 'x5' || t === 'x50' ? rnd(14, 198) : t === 'x25' ? rnd(12, 96) : t === 'd5' ? rnd(12, 490) : t === 'd25' ? 5 * rnd(6, 180) : t === 'x125' ? 8 * rnd(2, 12) : 2 * rnd(6, 49)); },
 mk(t, x) { let q, a, w, nm; const al = [];
  if (t === 'x5') { a = x * 5; q = `${x} × 5`; nm = '× 10, then halve'; w = [`5 is 10 ÷ 2, so × 5 is the same as × 10, then halve.`, `${x} × 10 = ${cm(x * 10)}`, `Half of ${cm(x * 10)} = ${cm(a)}`];
   if (x % 2 === 0) al.push(['Halve first', `${x} is even, so halve it first: ${x / 2} × 10 = ${cm(a)}`]);
   if (x % 10) al.push(['Split', `${x} = ${x - x % 10} + ${x % 10}: ${cm((x - x % 10) * 5)} + ${(x % 10) * 5} = ${cm(a)}`]); }
  else if (t === 'x25') { a = x * 25; q = `${x} × 25`; nm = '× 100, then ÷ 4'; w = [`25 is 100 ÷ 4, so × 25 is the same as × 100, then ÷ 4.`, `${x} × 100 = ${cm(x * 100)}`, `${cm(x * 100)} ÷ 4: halve to ${cm(x * 50)}, halve again to ${cm(a)}`];
   if (x % 4 === 0) al.push(['÷ 4 first', `${x} ÷ 4 = ${x / 4}, then × 100 = ${cm(a)}`]);
   al.push(['Quarters', `${x} quarters make $${cm(x / 4, 2)}, so ${x} × 25 = ${cm(a)}`]);
   if (x % 4) al.push(['Split', `${x} = ${x - x % 4} + ${x % 4}: ${cm((x - x % 4) * 25)} + ${(x % 4) * 25} = ${cm(a)}`]); }
  else if (t === 'x50') { a = x * 50; q = `${x} × 50`; nm = '× 100, then halve'; w = [`50 is 100 ÷ 2, so × 50 is the same as × 100, then halve.`, `${x} × 100 = ${cm(x * 100)}`, `Half of ${cm(x * 100)} = ${cm(a)}`];
   if (x % 2 === 0) al.push(['Halve first', `${x} is even, so halve it first: ${x / 2} × 100 = ${cm(a)}`]);
   if (x % 10) al.push(['Split', `${x - x % 10} × 50 = ${cm((x - x % 10) * 50)}, plus ${x % 10} × 50 = ${(x % 10) * 50}: ${cm(a)}`]); }
  else if (t === 'd5') { a = x / 5; q = `${x} ÷ 5`; nm = 'Double, then ÷ 10'; w = [`Dividing by 5 is the same as doubling, then dividing by 10 (because 5 = 10 ÷ 2).`, `Double: ${x} × 2 = ${cm(x * 2)}`, `÷ 10 (move the decimal one place left): ${cm(a)}`];
   al.push(['÷ 10 first', `${x} ÷ 10 = ${cm(x / 10)}, then double: ${cm(a)}`]);
   if (x % 5) al.push(['Fives that fit', `${x - x % 5} ÷ 5 = ${(x - x % 5) / 5}, and the ${x % 5} left over is ${x % 5}/5 = ${cm((x % 5) / 5)}: ${cm(a)}`]); }
  else if (t === 'd25') { a = x / 25; q = `${cm(x)} ÷ 25`; nm = '× 4, then ÷ 100'; w = [`Dividing by 25 is the same as × 4, then ÷ 100 (because 25 = 100 ÷ 4).`, `× 4 (double twice): ${cm(x)} → ${cm(x * 2)} → ${cm(x * 4)}`, `÷ 100 (move the decimal two places left): ${cm(a)}`];
   al.push(['÷ 100 first', `${cm(x)} ÷ 100 = ${cm(x / 100)}, then × 4 = ${cm(a)}`]);
   const h = Math.floor(x / 100), r = x % 100; if (h && r) al.push(['Count quarters', `Every 100 holds four 25s: ${h} × 4 = ${4 * h}. Then ${r} ÷ 25 = ${cm(r / 25)}. Together ${cm(a)}`]); }
  else if (t === 'x125') { a = x * 125; q = `${x} × 125`; nm = '÷ 8, then × 1,000'; w = [`125 is 1,000 ÷ 8, so × 125 is the same as ÷ 8, then × 1,000.`, `${x} ÷ 8 = ${x / 8}`, `${x / 8} × 1,000 = ${cm(a)}`];
   al.push(['× 1,000, then halve three times', `${cm(x * 1000)} → ${cm(x * 500)} → ${cm(x * 250)} → ${cm(a)}`]);
   al.push(['Split', `× 125 is × 100 plus × 25: ${cm(x * 100)} + ${cm(x * 25)} = ${cm(a)}`]); }
  else { a = x * 15; q = `${x} × 15`; nm = '× 10, plus half'; w = [`15 is 10 + 5, and × 5 is half of × 10. So take × 10 and add half of it.`, `${x} × 10 = ${cm(x * 10)}`, `Half of ${cm(x * 10)} is ${cm(x * 5)}`, `${cm(x * 10)} + ${cm(x * 5)} = ${cm(a)}`];
   al.push(['Halve, then × 30', `${x} ÷ 2 = ${x / 2}, then × 30 = ${cm(a)}`]);
   al.push(['× 30, then halve', `${x} × 30 = ${cm(x * 30)}, halved = ${cm(a)}`]);
   al.push(['× 3, then × 5', `${x} × 3 = ${x * 3}, then × 5 = ${cm(a)}`]); }
  return {q, a, m: nm, w, alts: pick3(...al)}; }},

{id: 'x1d', st: 0, name: 'Any number × one digit', t: 3,
 why: 'Price × volume with a single-digit price, and the first step of every bigger product.',
 ways: [['Split and add', 'Break the big number into tens and ones, multiply each part, then add.', '47 × 6 = 240 + 42 = 282'],
  ['Round and fix', 'Round up to an easy number, multiply, then take off the extra.', '47 × 6 = 50 × 6 − 3 × 6 = 300 − 18 = 282'],
  ['Doubling', '× 2, × 4 and × 8 are one, two and three doublings. × 6 is × 3 doubled.', '47 × 4: 94, then 188'],
  ['From × 10 or × 5', '× 9 is × 10 minus once. × 5 is × 10 halved. × 7 is × 5 plus × 2.', '47 × 9 = 470 − 47 = 423'],
  ['Halve and double', 'Halve one number and double the other when that makes it rounder.', '45 × 6 = 90 × 3 = 270']],
 exs: [[47, 6]],
 gen() { let a = Math.random() < .25 ? rnd(110, 990) : rnd(13, 98); if (a % 10 === 0) a++; return this.mk(a, rnd(3, 9)); },
 mk(a, b) { const three = a >= 100, o = three ? a % 100 : a % 10, t = a - o, sc = three ? 100 : 10, p = a * b, Pr = cm(p), A = cm(a), ao = a % 10, al = [];
  const w = [`Split ${A} into ${cm(t)} and ${o}.`, `${cm(t)} × ${b}: ${t / sc} × ${b} = ${t / sc * b}, add ${three ? 'two zeros' : 'the zero'} → ${cm(t * b)}`,
    three && o >= 10 ? `${o} × ${b}: ${o - o % 10} × ${b} = ${(o - o % 10) * b}, plus ${o % 10} × ${b} = ${(o % 10) * b} → ${o * b}` : `${o} × ${b} = ${o * b}`, `Add them: ${cm(t * b)} + ${o * b} = ${Pr}`];
  if (ao >= 6) { const r = a - ao + 10; al.push(['Round and fix', `${cm(r)} × ${b} = ${cm(r * b)}, minus ${r - a} × ${b} = ${(r - a) * b}: ${Pr}`]); }
  const T = {9: ['From × 10', `${A} × 10 = ${cm(10 * a)}, minus one ${A}: ${Pr}`], 5: ['Half of × 10', `${A} × 10 = ${cm(10 * a)}, halved: ${Pr}`], 4: ['Doubling', `Double twice: ${cm(2 * a)}, then ${Pr}`], 8: ['Doubling', `Double three times: ${cm(2 * a)}, ${cm(4 * a)}, then ${Pr}`],
   6: ['× 3, then double', `${A} × 3 = ${cm(3 * a)}, doubled: ${Pr}`], 7: ['From × 5', `${A} × 5 = ${cm(5 * a)}, plus ${A} × 2 = ${cm(2 * a)}: ${Pr}`], 3: ['Double plus one', `${cm(2 * a)} + ${A} = ${Pr}`]}[b];
  if (T) al.push(T);
  if (b === 5 && a % 2 === 0) al.push(['Halve and double', `Halve ${A}, double 5: ${cm(a / 2)} × 10 = ${Pr}`]);
  else if (b % 2 === 0 && ao === 5) al.push(['Halve and double', `Double ${A}, halve ${b}: ${cm(2 * a)} × ${b / 2} = ${Pr}`]);
  return {q: `${A} × ${b}`, a: p, m: 'Split and add', w, alts: pick3(...al)}; }},

{id: 'x2d', st: 0, name: 'Two digits × two digits', t: 6,
 why: 'Exact two-digit products come up less than you fear, but having several routes keeps you steady when they do.',
 ways: [['Split one number', 'Break the smaller number into tens and ones, multiply the other by each part, then add.', '23 × 14 = 230 + 92 = 322'],
  ['Round and fix', 'Round one number to a ten, multiply, then take off the extra.', '23 × 19 = 23 × 20 − 23 = 437'],
  ['Area box', 'Split both numbers and multiply all four pairs: tens × tens, tens × ones, ones × tens, ones × ones.', '23 × 14 = 200 + 80 + 30 + 12 = 322'],
  ['Halve and double', 'If one number is even and the other ends in 5, halve one and double the other.', '24 × 15 = 12 × 30 = 360'],
  ['Around a middle', 'Two numbers the same distance from a round middle: middle² minus the distance².', '23 × 17 = 20² − 3² = 400 − 9 = 391'],
  ['Elevens', '× 11: put the sum of the two digits between them, carrying 1 if it passes 9.', '23 × 11: 2, 2 + 3, 3 → 253']],
 exs: [[23, 14], [24, 15]],
 gen() { const r = Math.random(); let a, b;
  if (r < .1) { a = rnd(12, 49); b = 11; }
  else if (r < .2) { do a = 2 * rnd(6, 24); while (a % 10 === 0); b = pk([15, 25]); }
  else if (r < .3) { const m = pk([20, 25, 30]), h = rnd(1, 4); a = m + h; b = m - h; }
  else { a = rnd(12, 49); b = rnd(11, 29); }
  if (a % 10 === 0) a++; if (b % 10 === 0) b++; return this.mk(a, b); },
 mk(a, b) { const o = b % 10, t = b - o, at = a - a % 10, ao = a % 10, p = a * b, Pr = cm(p), al = [];
  const w = [`Split ${b} into ${t} and ${o}, and multiply ${a} by each part.`, t === 10 ? `${a} × 10 = ${a * 10}` : `${a} × ${t}: ${a} × ${t / 10} = ${a * t / 10}, add the zero → ${cm(a * t)}`, `${a} × ${o}: ${at} × ${o} = ${at * o}, ${ao} × ${o} = ${ao * o} → ${a * o}`, `Add: ${cm(a * t)} + ${a * o} = ${Pr}`];
  if (a === 11 || b === 11) { const n = b === 11 ? a : b; if (n < 100) { const d1 = Math.floor(n / 10), d2 = n % 10, s = d1 + d2;
   al.push(['Elevens', s < 10 ? `${n} × 11: put ${d1} + ${d2} = ${s} between the digits: ${Pr}` : `${n} × 11: ${d1} + ${d2} = ${s}, so the 1 carries onto the front digit and ${s - 10} goes in the middle: ${Pr}`]); } }
  if (a % 2 === 0 && o === 5) al.push(['Halve and double', `Halve ${a}, double ${b}: ${a / 2} × ${2 * b} = ${Pr}`]);
  else if (b % 2 === 0 && ao === 5) al.push(['Halve and double', `Halve ${b}, double ${a}: ${2 * a} × ${b / 2} = ${Pr}`]);
  if ((a + b) % 2 === 0 && a !== b) { const m = (a + b) / 2, h = Math.abs(a - b) / 2; if (m % 5 === 0) al.push(['Around a middle', `Both are ${h} from ${m}: ${m}² − ${h}² = ${cm(m * m)} − ${h * h} = ${Pr}`]); }
  if (o >= 7) al.push(['Round and fix', `${a} × ${t + 10} = ${cm(a * (t + 10))}, minus ${a} × ${10 - o} = ${a * (10 - o)}: ${Pr}`]);
  else if (ao >= 7) al.push(['Round and fix', `${at + 10} × ${b} = ${cm((at + 10) * b)}, minus ${10 - ao} × ${b} = ${(10 - ao) * b}: ${Pr}`]);
  al.push(['Area box', `${at} × ${t} = ${cm(at * t)}, ${at} × ${o} = ${at * o}, ${ao} × ${t} = ${ao * t}, ${ao} × ${o} = ${ao * o}. Add all four: ${Pr}`]);
  al.push(['Split the other one', `${b} × ${at} = ${cm(b * at)}, plus ${b} × ${ao} = ${b * ao}: ${Pr}`]);
  return {q: `${a} × ${b}`, a: p, m: 'Split one number', w, alts: pick3(...al)}; }},

{id: 'zmul', st: 1, name: 'Multiplying with zeros', t: 3, hint: ZH,
 why: 'A dropped zero is the most common case-math error. These habits fix it for good.',
 ways: [['Digits and zeros', 'Split each number into digits and zeros. Multiply the digits, add up the zeros, put them back.', '300 × 4,000: 3 × 4 = 12, and 2 + 3 = 5 zeros → 1,200,000'],
  ['Units ladder', 'Write the numbers in K, M or B and multiply the units too: K × K = M, K × M = B, M × M = T.', '40K × 6K = 240M'],
  ['Powers of ten', 'Write each number as digits × 10 to a power, then add the powers.', '3 × 10² × 4 × 10³ = 12 × 10⁵ = 1.2M'],
  ['Name it in threes', 'Every 3 zeros is a step up: K, M, B. Split the zero count into threes.', '12 with 5 zeros = 1,200 with 3 zeros = 1,200K = 1.2M'],
  ['Move zeros across', 'Zeros can move from one number to the other without changing the answer.', '300 × 4,000 = 3 × 400,000 = 1.2M']],
 exs: [[3, 2, 4, 3, false]],
 gen() { const d1 = pk([2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 25]), d2 = pk([2, 3, 4, 5, 6, 7, 8, 9]); let z1 = rnd(1, 4), z2 = rnd(1, 4); while (z1 + z2 < 3) z2++; return this.mk(d1, z1, d2, z2, Math.random() < .5); },
 mk(d1, z1, d2, z2, useBig) { const A = d1 * 10 ** z1, B = d2 * 10 ** z2, ans = A * B, f = useBig ? big : cm;
  const show = (X, d, z) => f(X) === cm(X) ? `${cm(X)} is ${d} with ${zs(z)}` : `${f(X)} = ${cm(X)}, which is ${d} with ${zs(z)}`;
  const w = [`Split off the zeros. ${show(A, d1, z1)}; ${show(B, d2, z2)}.`, `Multiply the digits: ${d1} × ${d2} = ${d1 * d2}`, `Add the zeros: ${z1} + ${z2} = ${z1 + z2}`, `Put them back: ${d1 * d2} followed by ${zs(z1 + z2)} = ${cm(ans)}`];
  if (big(ans) !== cm(ans)) w.push(`Say it in units: ${cm(ans)} = ${big(ans)}`);
  const al = [], [va, ua, ea] = unitOf(A), [vb, ub, eb] = unitOf(B), e = ea + eb;
  if (ua || ub) { const pr = clean(va * vb); al.push(['Units ladder', `${cm(va)}${ua} × ${cm(vb)}${ub}: ${cm(va)} × ${cm(vb)} = ${cm(pr)}, and ${ua && ub ? `${ua} × ${ub} = ${UN[e]}` : `the ${ua || ub} stays`}. So ${cm(pr)}${UN[e]}${tidy(pr, UN[e])}`]); }
  al.push(['Powers of ten', `${d1} × 10${sup(z1)} × ${d2} × 10${sup(z2)} = ${d1 * d2} × 10${sup(z1 + z2)} = ${big(ans)}`]);
  al.push(['Move zeros across', `Put all the zeros on one number: ${d1} × ${cm(d2 * 10 ** (z1 + z2))} = ${cm(ans)}`]);
  return {q: `${f(A)} × ${f(B)}`, a: ans, m: 'Digits and zeros', w, alts: al}; }},

{id: 'zdiv', st: 1, name: 'Dividing with zeros', t: 4, hint: ZH,
 why: 'Revenue per customer, cost per unit, breakeven volume: all of them are big ÷ small.',
 ways: [['Digits and zeros', 'Divide the digits, subtract the zeros, then put the rest back.', '2.4M ÷ 600: 24 ÷ 6 = 4, and 5 − 2 = 3 zeros → 4,000'],
  ['Cancel zeros first', 'Strike the same number of zeros from both, then divide.', '2,400,000 ÷ 600 = 24,000 ÷ 6 = 4,000'],
  ['Units ladder', 'Write both in units and divide the units too: M ÷ K = K, B ÷ M = K, B ÷ K = M.', '1.2B ÷ 4K = 0.3M = 300K'],
  ['Split the divisor', '÷ 600 is ÷ 100, then ÷ 6. Take the easy power of ten off first.', '2.4M ÷ 100 = 24,000; ÷ 6 = 4,000'],
  ['Multiply back', 'Check by multiplying the answer by the divisor. You should get the number you started with.', '4,000 × 600 = 2.4M ✓']],
 exs: [[4, 6, 3, 2, true]],
 gen() { return this.mk(pk([2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 25]), pk([2, 3, 4, 5, 6, 8, 12, 25]), rnd(0, 4), rnd(1, 3), Math.random() < .6); },
 mk(qd, dv, za, zd, useBig) { const P = qd * dv, div = dv * 10 ** zd, ans = qd * 10 ** za, dvd = P * 10 ** (za + zd), f = useBig ? big : cm;
  const show = (X, d, z) => f(X) === cm(X) ? `${cm(X)} is ${d} with ${zs(z)}` : `${f(X)} = ${cm(X)}, which is ${d} with ${zs(z)}`;
  const w = [`Split off the zeros. ${show(dvd, P, za + zd)}; ${show(div, dv, zd)}.`, `Divide the digits: ${P} ÷ ${dv} = ${qd}`, `Subtract the zeros: ${za + zd} − ${zd} = ${za}`,
    za ? `Put them back: ${qd} followed by ${zs(za)} = ${both(ans)}` : `No zeros left over, so the answer is ${qd}`, `Check: ${big(ans)} × ${f(div)} = ${f(dvd)}`];
  const al = [['Cancel zeros first', `Strike ${zs(zd)} from both: ${cm(dvd / 10 ** zd)} ÷ ${dv} = ${cm(ans)}`]];
  const [vD, uD, eD] = unitOf(dvd), [vd, ud, ed] = unitOf(div), val = clean(vD / vd);
  if (ud && uD && eD >= ed && val >= 1 && Number.isInteger(clean(val * 1000))) al.push(['Units ladder', `${cm(vD)}${uD} ÷ ${cm(vd)}${ud}: ${cm(vD)} ÷ ${cm(vd)} = ${cm(val, 3)}, and ${eD === ed ? 'the units cancel' : `${uD} ÷ ${ud} = ${UN[eD - ed]}`}. So ${cm(val, 3)}${UN[eD - ed]}${tidy(val, UN[eD - ed])}`]);
  if (zd >= 1 && dv > 1) al.push(['Split the divisor', `÷ ${cm(div)} is ÷ ${cm(10 ** zd)}, then ÷ ${dv}: ${big(dvd)} ÷ ${cm(10 ** zd)} = ${big(dvd / 10 ** zd)}; ÷ ${dv} = ${big(ans)}`]);
  return {q: `${f(dvd)} ÷ ${f(div)}`, a: ans, m: 'Digits and zeros', w, alts: pick3(...al)}; }},

{id: 'units', st: 1, name: 'Converting K, M and B', t: 2.5,
 why: 'Exhibits mix thousands, millions and billions. Converting on sight keeps you from mixing them.',
 ways: [['Move the decimal 3 places', 'Each step K → M → B is 1,000. To a smaller unit, move right; to a bigger unit, move left.', '1.5B = 1,500M; 450K = 0.45M'],
  ['In words', 'Read the number aloud in parts: a billion is a thousand million, a million is a thousand thousand.', '1.5 billion = 1 billion 500 million = 1,500 million'],
  ['Count the zeros', 'K has 3 zeros, M has 6, B has 9. Write it out and take that many zeros off.', '1.5B = 1,500,000,000; take 6 zeros off → 1,500M'],
  ['Commas mark units', 'Counting commas from the right: the first marks thousands, the second millions, the third billions.', '2,450,000: put the point at the second comma → 2.45M'],
  ['Sanity check', 'A bigger unit means a smaller number. If both look the same size, a step was missed.', '1.5B → M must get 1,000 times bigger: 1,500']],
 exs: [['B', 'M', 1.5, false], ['K', 'M', 450, false]],
 gen() { const [f, to] = pk([['B', 'M'], ['M', 'K'], ['K', 'M'], ['M', 'B'], ['n', 'M'], ['n', 'K'], ['n', 'B']]), E = {K: 3, M: 6, B: 9};
  if (f === 'n') return this.mk(f, to, rnd(11, 999) * 10 ** (to === 'B' ? rnd(6, 8) : to === 'M' ? rnd(3, 6) : rnd(1, 4)));
  return this.mk(f, to, E[f] > E[to] ? (Math.random() < .5 ? rnd(11, 99) / 10 : rnd(101, 999) / 100) : rnd(2, 2400), Math.random() < .3); },
 mk(f, to, v, wd) { const E = {K: 3, M: 6, B: 9}, W = {K: 'thousand', M: 'million', B: 'billion'}, al = []; let a, q, w, chk;
  if (f === 'n') { a = clean(v / 10 ** E[to]); q = `${cm(v)} in ${to}`;
   w = [`1 ${W[to]} is ${cm(10 ** E[to])}: a 1 with ${E[to]} zeros. So divide by that.`, `Move the decimal ${E[to]} places left: ${cm(v)} → ${cm(a, 6)}`, `So ${cm(v)} = ${cm(a, 6)}${to}`];
   if (v >= 10 ** E[to]) al.push(['Commas mark units', `Counting commas from the right, the ${['first', 'second', 'third'][E[to] / 3 - 1]} one marks ${W[to]}s. Put the decimal point there: ${cm(v)} → ${cm(a, 6)}`]);
   if (to === 'B') al.push(['Two steps', `First in millions: ${cm(v / 1e6, 6)}M. Then M → B is ÷ 1,000: ${cm(a, 6)}`]);
   else if (v >= 1000 && v % 10 ** E[to]) al.push(['In words', `${cm(v)} is ${words(v)}, which is ${cm(a, 6)} ${W[to]}`]); }
  else { const full = clean(v * 10 ** E[f]), down = E[f] > E[to]; a = clean(v * 10 ** (E[f] - E[to])); q = wd ? `${cm(v)} ${W[f]} in ${W[to]}s` : `${cm(v)}${f} in ${to}`;
   if (down) { w = [`1 ${W[f]} = 1,000 ${W[to]}s, so going from ${f} to ${to} you multiply by 1,000.`, `${cm(v)} × 1,000 = ${cm(a, 6)} (move the decimal three places right)`, `So ${cm(v)}${f} = ${cm(a, 6)}${to}`];
    al.push(['In words', `${cm(v)} ${W[f]} is ${words(full)}, which is ${cm(a, 6)} ${W[to]}`], ['Count the zeros', `Write it out: ${cm(full)}. A ${W[to]} has ${E[to]} zeros, so take ${E[to]} off: ${cm(a, 6)}`]);
    chk = `Check: going to a smaller unit, the number must get bigger.`; }
   else { w = [`It takes 1,000 ${W[f]}s to make 1 ${W[to]}, so going from ${f} to ${to} you divide by 1,000.`, `${cm(v)} ÷ 1,000 = ${cm(a, 6)} (move the decimal three places left)`, `So ${cm(v)}${f} = ${cm(a, 6)}${to}`];
    al.push(v >= 1000 ? ['In words', `${cm(v)} ${W[f]} is ${words(full)}, which is ${cm(a, 6)} ${W[to]}`] : ['Part of one', `${cm(v)} out of the 1,000 ${W[f]}s in a ${W[to]}: ${cm(v)}/1,000 = ${cm(a, 6)}`],
     ['Count the zeros', `Write it out: ${cm(full)}. A ${W[to]} is ${cm(10 ** E[to])}, so ${cm(full)} ÷ ${cm(10 ** E[to])} = ${cm(a, 6)}`]);
    chk = `Check: going to a bigger unit, the number must get smaller.`; } }
  return {q, a, w, m: f === 'n' ? 'Move the decimal' : 'Move the decimal 3 places', alts: pick3(...al), chk, u: to}; }},

{id: 'smul', st: 1, name: 'Price × big volume', t: 4, hint: ZH,
 why: 'Revenue is price × volume, and the volume is usually in millions.',
 ways: [['Set the unit aside', 'Multiply the plain numbers, put the unit back, and move up a unit if you pass 1,000.', '$25 × 400M: 25 × 400 = 10,000 → 10,000M = 10B'],
  ['Shift up a unit first', 'Rewrite the volume in the next unit up before multiplying.', '400M = 0.4B, so 25 × 0.4B = 10B'],
  ['Price shortcut', 'Use the × 5, × 15, × 25 moves on the volume: × 25 is × 100 ÷ 4.', '400M × 25 = 40,000M ÷ 4 = 10,000M'],
  ['Trade factors', 'Pass a factor from one number to the other to make round numbers.', '25 × 400 = 100 × 100 = 10,000'],
  ['Decimals as tenths', 'For a price like 0.4 or 1.5, multiply by 4 or 15 and take a tenth.', '0.4 × 300M = 4 × 30M = 120M']],
 exs: [[25, 400, 'M']],
 gen() { const a = pk([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2.5, 4, 12, 15, 20, 25, 40, 75, 120, 250]), m = pk([2, 3, 4, 5, 6, 8, 12, 15, 20, 25, 40, 60, 80, 120, 150, 250, 300, 400, 600, 800]);
  let U = pk(['K', 'M', 'B']); if (a >= 40 && U === 'B') U = 'M'; return this.mk(a, m, U); },
 mk(a, m, U) { const f = {K: 1e3, M: 1e6, B: 1e9}[U], ans = clean(a * m * f), am = clean(a * m), q = a >= 4 ? `$${cm(a)} × ${m}${U} units` : `${cm(a)} × ${m}${U}`;
  const dec = !Number.isInteger(a), A = dec ? clean(a * 10) : a, mz = String(m).match(/0*$/)[0].length, mm = m / 10 ** mz;
  let s2 = `${cm(A)} × ${mm} = ${cm(A * mm)}` + (mz ? `, then add ${zs(mz)} from ${m} → ${cm(A * m)}` : '');
  if (dec) s2 = `${cm(a)} has a decimal, so work with ${cm(A)} and divide by 10 at the end. ${s2}, ÷ 10 = ${cm(am)}`;
  const w = [`Set the ${U} aside and multiply the numbers: ${cm(a)} × ${m}.`, s2, `Put the unit back: ${cm(am)}${U}`];
  if (am >= 1000) w.push(`That's more than 1,000${U}, so move up a unit: ${big(ans)}`);
  else if (`${cm(am)}${U}` !== big(ans)) w.push(`Written out: ${cm(am)}${U} = ${cm(ans)}`);
  const al = [], NX = {K: 'M', M: 'B'}, end = tidy(am, U);
  if (m >= 100 && NX[U]) { const p2 = clean(a * m / 1000); al.push(['Shift up a unit first', `${m}${U} = ${cm(m / 1000)}${NX[U]}, so ${cm(a)} × ${cm(m / 1000)} = ${cm(p2)}${NX[U]}${tidy(p2, NX[U])}`]); }
  const S = {25: `× 25 is × 100, then ÷ 4: ${cm(m * 100)} ÷ 4 = ${cm(am)}`, 250: `× 250 is × 1,000, then ÷ 4: ${cm(m * 1000)} ÷ 4 = ${cm(am)}`, 2.5: `× 2.5 is × 10, then ÷ 4: ${cm(m * 10)} ÷ 4 = ${cm(am)}`,
   75: `× 75 is × 100 minus a quarter: ${cm(m * 100)} − ${cm(m * 25)} = ${cm(am)}`, 15: `× 15 is × 10 plus half: ${cm(m * 10)} + ${cm(m * 5)} = ${cm(am)}`, 1.5: `× 1.5 is the number plus half of it: ${cm(m)} + ${cm(m / 2)} = ${cm(am)}`,
   12: `× 12 is × 10 plus × 2: ${cm(m * 10)} + ${cm(m * 2)} = ${cm(am)}`, 120: `× 120 is × 12, then × 10: ${cm(m * 12)} × 10 = ${cm(am)}`, 1.2: `× 1.2 is the number plus a fifth: ${cm(m)} + ${cm(m / 5)} = ${cm(am)}`,
   0.5: `× 0.5 is half: ${cm(am)}`, 0.2: `× 0.2 is ÷ 5: ${cm(m)} ÷ 5 = ${cm(am)}`, 0.4: `× 0.4 is ÷ 5, then × 2: ${m} ÷ 5 = ${cm(m / 5)}, × 2 = ${cm(am)}`, 0.6: `× 0.6 is ÷ 5, then × 3: ${m} ÷ 5 = ${cm(m / 5)}, × 3 = ${cm(am)}`,
   0.8: `× 0.8 is ÷ 5, then × 4: ${m} ÷ 5 = ${cm(m / 5)}, × 4 = ${cm(am)}`, 20: `× 20 is double, then × 10: ${cm(m * 2)} × 10 = ${cm(am)}`, 40: `× 40 is × 4, then × 10: ${cm(m * 4)} × 10 = ${cm(am)}`}[a];
  if (S) al.push(['Price shortcut', S + U + end]);
  const k = [25, 75, 250, 2.5].includes(a) && m % 4 === 0 ? 4 : [15, 1.5, 0.5].includes(a) && m % 2 === 0 ? 2 : [0.2, 0.4, 0.6, 0.8].includes(a) && m % 5 === 0 ? 5 : 0;
  if (k) al.push(['Trade factors', `Pass a ${k} across: ${cm(a * k)} × ${cm(m / k)} = ${cm(am)}${U}${end}`]);
  return {q, a: ans, m: 'Set the unit aside', w, alts: pick3(...al)}; }},

{id: 'divf', st: 2, name: 'Division facts', t: 1.5,
 why: 'Your tables in reverse. Instant recall here is what makes long division painless.',
 ways: [['Think multiplication', 'Read 72 ÷ 8 as "8 times what makes 72?" and answer from the table.', '72 ÷ 8: 8 × 9 = 72, so 9'],
  ['From × 10', 'Start at 10 times the divisor and step back or forward.', '72 ÷ 8: 80 is ten 8s; 72 is one 8 less → 9'],
  ['Halve both', 'If both numbers are even, halve both until it is a fact you know.', '72 ÷ 8 = 36 ÷ 4 = 18 ÷ 2 = 9'],
  ['Split the number', 'Break it into chunks the divisor goes into, and add the answers.', '72 ÷ 8 = (40 + 32) ÷ 8 = 5 + 4 = 9'],
  ['Digit sums', 'A number divides by 3 or 9 exactly when its digits add up to a multiple of 3 or 9. A quick check.', '72: 7 + 2 = 9, so it divides by 9 and by 3']],
 exs: [[8, 9]],
 gen() { return this.mk(rnd(2, 12), rnd(2, 12)); },
 mk(a, b) { const n = a * b, al = [];
  if (a >= 3 && b !== 10) al.push(['From × 10', b < 10 ? `${a} × 10 = ${a * 10}, which is ${a * (10 - b)} too much. That's ${10 - b} × ${a}, so 10 − ${10 - b} = ${b}` : `${a} × 10 = ${a * 10}. The ${n - a * 10} left over is ${b - 10} more ${a}s, so 10 + ${b - 10} = ${b}`]);
  if (a > 2 && a % 2 === 0 && n % 2 === 0) { let x = n, y = a; const ch = [`${x} ÷ ${y}`]; while (y > 2 && y % 2 === 0 && x % 2 === 0) { x /= 2; y /= 2; ch.push(`${x} ÷ ${y}`); } al.push(['Halve both', ch.join(' = ') + ` = ${b}`]); }
  if (b >= 7 && b !== 10) { const c = b > 10 ? 10 : 5; al.push(['Split the number', `${n} = ${a * c} + ${n - a * c}. ${a * c} ÷ ${a} = ${c} and ${n - a * c} ÷ ${a} = ${b - c}, so ${c} + ${b - c} = ${b}`]); }
  const ds = String(n).split('').reduce((s, d) => s + +d, 0);
  return {q: `${n} ÷ ${a}`, a: b, m: 'Think multiplication', w: [`Ask: ${a} times what makes ${n}?`, `${a} × ${b} = ${n}, so ${n} ÷ ${a} = ${b}`], alts: pick3(...al),
   chk: a === 3 || a === 9 ? `Check: the digits of ${n} add to ${ds}, a multiple of ${a}, so it divides evenly.` : null}; }},

{id: 'ddec', st: 2, name: 'Division with decimals', t: 4,
 why: 'Per-unit numbers rarely divide evenly. You need the decimal, fast.',
 ways: [['Whole part plus a fraction', 'Take out as many whole times as fit, then turn the remainder into a fraction you know.', '63 ÷ 12: 5 with 3 left, 3/12 = 1/4 → 5.25'],
  ['Simplify first', 'Divide both numbers by a common factor before you start.', '63 ÷ 12 = 21 ÷ 4 = 5.25'],
  ['Make it ÷ 10 or ÷ 100', '÷ 5 is × 2 ÷ 10; ÷ 25 is × 4 ÷ 100; ÷ 20 is ÷ 2 ÷ 10; ÷ 50 is × 2 ÷ 100.', '37 ÷ 25 = 148 ÷ 100 = 1.48'],
  ['Halve repeatedly', '÷ 4 is halve twice, ÷ 8 is halve three times, ÷ 16 is halve four times.', '45 ÷ 8: 22.5, 11.25, 5.625'],
  ['Two easy steps', 'Split the divisor into factors: ÷ 12 is ÷ 3, then ÷ 4. ÷ 15 is ÷ 3, then ÷ 5.', '63 ÷ 12: 63 ÷ 3 = 21, ÷ 4 = 5.25'],
  ['Know the eighths', '1/8 = 0.125, 3/8 = 0.375, 5/8 = 0.625, 7/8 = 0.875, and 1/16 = 0.0625.', '45 ÷ 8 = 5 with 5 left → 5.625']],
 exs: [[63, 12]],
 gen() { let d, n; if (Math.random() < .7) { d = pk([2, 4, 5, 8, 20, 25, 40, 50, 16]); do n = rnd(d + 1, d * 12); while (n % d === 0); }
  else { d = pk([6, 12, 15]); do n = 3 * rnd(Math.ceil((d + 1) / 3), d * 4); while (n % d === 0); } return this.mk(n, d); },
 mk(n, d) { const k = Math.floor(n / d), r = n - k * d, a = n / d, g = gcd(r, d), p = r / g, qq = d / g, A = cm(a, 4), al = [];
  const U = {2: '0.5', 4: '0.25', 5: '0.2', 8: '0.125', 10: '0.1', 16: '0.0625', 20: '0.05', 25: '0.04', 40: '0.025', 50: '0.02', 3: '0.333', 6: '0.167', 12: '0.0833', 15: '0.0667'}[qq];
  const G = gcd(n, d); if (G > 1) al.push(['Simplify first', `Both divide by ${G}: ${n / G} ÷ ${d / G} = ${A}`]);
  const S = {5: `× 2, then ÷ 10: ${n * 2} ÷ 10 = ${A}`, 25: `× 4, then ÷ 100: ${n * 4} ÷ 100 = ${A}`, 50: `× 2, then ÷ 100: ${n * 2} ÷ 100 = ${A}`, 20: `÷ 2, then ÷ 10: ${cm(n / 2)} ÷ 10 = ${A}`, 40: `÷ 4, then ÷ 10: ${cm(n / 4)} ÷ 10 = ${A}`}[d];
  if (S) al.push(['Make it ÷ 10 or ÷ 100', S]);
  if ([2, 4, 8, 16].includes(d)) { const ch = [cm(n)]; let x = n; for (let y = d; y > 1; y /= 2) { x /= 2; ch.push(cm(x, 4)); } al.push(['Halve repeatedly', ch.join(' → ')]); }
  if ([6, 12, 15].includes(d) && n % 3 === 0) al.push(['Two easy steps', `÷ ${d} is ÷ 3, then ÷ ${d / 3}: ${n} ÷ 3 = ${n / 3}; ÷ ${d / 3} = ${A}`]);
  return {q: `${n} ÷ ${d}`, a, m: 'Whole part plus a fraction', w: [`How many whole ${d}s fit in ${n}? ${d} × ${k} = ${k * d}, so ${k}.`, `Left over: ${n} − ${k * d} = ${r}, which is ${r}/${d}.`,
    (g > 1 ? `Simplify: ${r}/${d} = ${p}/${qq}. ` : '') + (p === 1 ? `1/${qq} = ${U}` : `1/${qq} = ${U}, so ${p}/${qq} = ${p} × ${U} = ${cm(p / qq, 4)}`), `Add: ${k} + ${cm(r / d, 4)} = ${A}`], alts: pick3(...al)}; }},

{id: 'frac', st: 2, name: 'Fractions as percents', t: 2, u: '%', tol: {abs: .05}, hint: 'Answer in %. One decimal is enough.',
 why: 'If you know 3/8 is 37.5%, a lot of division turns into lookup.',
 ways: [['Know the unit fractions', '1/3 = 33.3%, 1/6 = 16.7%, 1/7 = 14.3%, 1/8 = 12.5%, 1/9 = 11.1%, 1/11 = 9.1%, 1/12 = 8.3%, 1/16 = 6.25%.', '1/7 = 14.3%'],
  ['Multiply up', 'Take the unit fraction and multiply by the top number.', '3/8 = 3 × 12.5% = 37.5%'],
  ['Scale to 100', 'If the bottom divides into 100, scale the fraction so the bottom is 100.', '3/20 = 15/100 = 15%'],
  ['Build from pieces', 'Add up fractions you already know.', '5/8 = 1/2 + 1/8 = 50% + 12.5% = 62.5%'],
  ['One minus', 'For fractions close to 1, take the missing piece away from 100%.', '5/6 = 100% − 16.7% = 83.3%'],
  ['Halving chain', 'Halve from 100%: 1/2 = 50%, 1/4 = 25%, 1/8 = 12.5%, 1/16 = 6.25%.', '1/16: 50, 25, 12.5, 6.25%']],
 exs: [[5, 6], [3, 8]],
 gen() { const [n, d] = pk([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [1, 7], [2, 7], [3, 7], [1, 8], [3, 8], [5, 8], [7, 8], [1, 9], [2, 9], [4, 9], [1, 11], [1, 12], [5, 12], [7, 12], [1, 16], [3, 16], [1, 20], [3, 20], [1, 25], [3, 40]]); return this.mk(n, d); },
 mk(n, d) { const v = n / d * 100, V = pctS(v) + '%', al = [], sc = 100 % d === 0;
  if (n === d - 1 && n > 1) al.push(['One minus', `${n}/${d} = 1 − 1/${d} = 100% − ${pctS(100 / d)}% = ${V}`]);
  for (const k of [2, 4, 8]) if (d % k === 0 && n * k > d && n * k !== d) { const rest = n - d / k, g = gcd(rest, d); al.push(['Build from pieces', `${n}/${d} = 1/${k} + ${rest / g}/${d / g} = ${pctS(100 / k)}% + ${pctS(rest / d * 100)}% = ${V}`]); break; }
  if (sc && n > 1) al.push(['Multiply up', `1/${d} = ${pctS(100 / d)}%, and ${n} of those is ${V}`]);
  if (n === 1 && [4, 8, 16].includes(d)) { const ch = []; for (let x = 50; x >= 100 / d; x /= 2) ch.push(pctS(x)); al.push(['Halving chain', `Halve from 100%: ${ch.join(', ')}. So ${V}`]); }
  if (!sc && d <= 16) al.push(['Divide it out', `${n} × 100 ÷ ${d} = ${n * 100} ÷ ${d} ≈ ${V}`]);
  return {q: `${n}/${d} as a %`, a: v, m: sc ? 'Scale to 100' : n === 1 ? 'Know the unit fractions' : 'Multiply up', w: fracSteps(n, d), alts: pick3(...al)}; }},

{id: 'dest', st: 2, name: 'Estimating division', t: 6, tol: {rel: .02}, hint: 'Estimate. Within 2% counts as right.',
 why: 'Messy divisions need a fast, close answer, not an exact one.',
 ways: [['Nearby multiple', 'Find an easy multiple of the divisor near the number, then adjust for the gap.', '340 ÷ 7: 7 × 50 = 350, 10 too many, 10 ÷ 7 ≈ 1.4 → 48.6'],
  ['Round the divisor', 'Divide by a round number near the divisor, then correct by the percent you rounded.', '760 ÷ 19 ≈ 760 ÷ 20 = 38; 20 is 5% too big, so add 5% → 40'],
  ['Use the reciprocal', 'Know 1/6 ≈ 0.167, 1/7 ≈ 0.143, 1/8 = 0.125, 1/9 ≈ 0.111, 1/12 ≈ 0.083, then multiply.', '340 ÷ 7 ≈ 340 × 0.143 ≈ 48.6'],
  ['Simplify first', 'Cancel a common factor or halve both to shrink the problem.', '420 ÷ 16 = 105 ÷ 4 ≈ 26.3'],
  ['Bracket it', 'Find the multiples just below and above. The answer sits between them, nearer the closer one.', '340 ÷ 7: 7 × 48 = 336, 7 × 49 = 343 → about 48.6']],
 exs: [[340, 7]],
 gen() { const b = Math.random() < .6 ? rnd(6, 19) : rnd(21, 89); let a; do a = rnd(100, 999) * (Math.random() < .3 ? 10 : 1); while (a % b === 0 || a / b < 3); return this.mk(a, b); },
 mk(a, b) { const v = a / b, an = v >= 20 ? Math.round(v / 5) * 5 : v >= 5 ? Math.round(v) : Math.round(v * 2) / 2, base = clean(b * an), d = clean(a - base), A = cm(a), s0 = `Find an easy multiple of ${b} near ${A}: ${b} × ${cm(an)} = ${cm(base)}.`, al = [];
  const w = d === 0 ? [s0, `That's exactly ${A}, so the answer is ${cm(an)}`]
    : [s0, `${A} is ${cm(Math.abs(d))} ${d > 0 ? 'more' : 'less'} than that.`, `${cm(Math.abs(d))} ÷ ${b} ≈ ${cm(Math.abs(d / b), 1)}: that's how many ${b}s ${d > 0 ? 'to add' : 'to take off'}.`, `So ${cm(an)} ${d > 0 ? '+' : '−'} ${cm(Math.abs(d / b), 1)} ≈ ${cm(sig(v))}`];
  const R = [5, 10].map(s => Math.round(b / s) * s).find(x => x !== b && x > 0 && Math.abs(x / b - 1) <= .08);
  if (R) { const pc = Math.round((R / b - 1) * 100), est = a / R * (1 + pc / 100); al.push(['Round the divisor', `${A} ÷ ${R} = ${cm(a / R, 2)}. ${R} is about ${Math.abs(pc)}% ${R > b ? 'bigger' : 'smaller'} than ${b}, so the real answer is about ${Math.abs(pc)}% ${R > b ? 'bigger' : 'smaller'}: ≈ ${cm(sig(est))}`]); }
  const RC = {6: .167, 7: .143, 8: .125, 9: .111, 11: .0909, 12: .0833, 15: .0667, 16: .0625}[b];
  if (RC) al.push(['Use the reciprocal', `1/${b} ≈ ${RC}, so ${A} × ${RC} ≈ ${cm(sig(a * RC))}`]);
  const g = gcd(a, b); if (g > 1 && b / g > 1) al.push(['Simplify first', `Both divide by ${g}: ${cm(a / g)} ÷ ${b / g} ≈ ${cm(sig(v))}`]);
  const k = Math.floor(v); al.push(['Bracket it', `${b} × ${cm(k)} = ${cm(b * k)} and ${b} × ${cm(k + 1)} = ${cm(b * (k + 1))}. ${A} is ${cm(a - b * k)} past the first, out of ${b}: ${cm(k)} + ${cm(a - b * k)}/${b} ≈ ${cm(sig(v))}`]);
  return {q: `${A} ÷ ${b}`, a: v, m: 'Nearby multiple', w, alts: pick3(...al), chk: `Check: ${b} × ${cm(sig(v))} ≈ ${cm(b * sig(v), 0)}, close to ${A}`}; }},

{id: 'pof', st: 3, name: 'Percent of a number', t: 3, hint: ZH,
 why: 'Margins, shares, penetration, tax: percent-of is the most common move in a case.',
 ways: [['10%, 5% and 1% blocks', '10% moves the decimal one place left, 5% is half of that, 1% moves it two places. Build any percent from them.', '35% of 80: 3 × 8 + 4 = 28'],
  ['Fraction shortcut', '50% = 1/2, 25% = 1/4, 20% = 1/5, 12.5% = 1/8, 75% = 3/4, 40% = 2/5.', '20% of 340 = 340 ÷ 5 = 68'],
  ['Swap', 'x% of y is the same as y% of x. Pick whichever side is easier.', '8% of 25 = 25% of 8 = 2'],
  ['From a round percent', 'Go up or down from 50%, 25% or 10%: 45% = 50% − 5%, 60% = 50% + 10%.', '45% of 80 = 40 − 4 = 36'],
  ['Multiply, then shift', 'Multiply the two numbers, then move the decimal two places left.', '35% of 80: 35 × 80 = 2,800 → 28']],
 exs: [[35, 80], [8, 25, true]],
 gen() { if (Math.random() < .2) return this.mk(pk([4, 8, 12, 16, 24, 28, 36, 44, 48]), pk([25, 50, 75]), true);
  const p = pk([10, 20, 30, 40, 5, 15, 25, 35, 45, 60, 75, 12.5, 1, 2, 3, 4, 8, 0.5, 2.5]);
  let b = p === 12.5 ? 8 * rnd(3, 40) : p === 2.5 ? 40 * rnd(2, 30) : p === 0.5 ? 200 * rnd(1, 30) : (p < 5 || p === 8) ? 50 * rnd(2, 40) : 20 * rnd(2, 48);
  if (Math.random() < .3) b *= pk([1e3, 1e6]); return this.mk(p, b); },
 mk(p, b, sw) { const a = clean(p * b / 100), B = big(b), Aa = big(a), al = [];
  if (sw) return {q: `${p}% of ${b}`, a, m: 'Swap', w: [`Swap them: ${p}% of ${b} is the same as ${b}% of ${p}, which is easier.`, b === 75 ? `75% is three quarters. A quarter of ${p} is ${p / 4}, × 3 = ${cm(a)}` : `${b}% is ${b === 25 ? 'a quarter' : 'a half'}: ${p} ÷ ${b === 25 ? 4 : 2} = ${cm(a)}`],
   alts: [['1% blocks', `1% of ${b} is ${cm(b / 100)}, and × ${p} = ${cm(a)}`], ['Multiply, then shift', `${p} × ${b} = ${cm(p * b)}, then ÷ 100 = ${cm(a)}`]]};
  const FR = {20: [1, 5], 40: [2, 5], 60: [3, 5], 5: [1, 20], 2.5: [1, 40], 4: [1, 25], 2: [1, 50], 0.5: [1, 200]}[p];
  if (FR) al.push(['Fraction shortcut', `${p}% = ${FR[0]}/${FR[1]}: ${B} ÷ ${FR[1]} = ${big(b / FR[1])}${FR[0] > 1 ? `, × ${FR[0]} = ${Aa}` : ''}`]);
  const SB = {45: [50, -5], 40: [50, -10], 60: [50, 10], 35: [25, 10], 30: [25, 5], 8: [10, -2], 15: [10, 5]}[p];
  if (SB) al.push(['From a round percent', `${p}% = ${SB[0]}% ${SB[1] < 0 ? '−' : '+'} ${Math.abs(SB[1])}%: ${big(b * SB[0] / 100)} ${SB[1] < 0 ? '−' : '+'} ${big(b * Math.abs(SB[1]) / 100)} = ${Aa}`]);
  if ([20, 25, 40, 50, 60, 75, 80].includes(b)) al.push(['Swap', `${p}% of ${b} = ${b}% of ${p} = ${cm(a)}`]);
  al.push(['Multiply, then shift', `${p} × ${B} = ${big(p * b)}, then ÷ 100 = ${Aa}`]);
  if (p >= 5 && p !== 8 && b < 1e4) al.push(['1% blocks', `1% of ${B} is ${big(b / 100)}, and × ${p} = ${Aa}`]);
  const o = {q: `${p}% of ${B}`, a, m: [12.5, 50, 25, 75].includes(p) ? 'Fraction shortcut' : '10%, 5% and 1% blocks', w: pctSteps(p, b)};
  o.alts = pick3(...al.filter(x => x[0] !== o.m)); return o; }},

{id: 'pup', st: 3, name: 'Growing and cutting by a percent', t: 4, hint: ZH,
 why: 'Projecting next year\'s revenue, or a cost after a cut.',
 ways: [['Find the change', 'Work out p% of the number, then add it on or take it off.', '240 up 15%: 15% is 36 → 276'],
  ['One multiplier', '+15% is × 1.15; −35% is × 0.65. One multiplication instead of two steps.', '240 × 1.15 = 276'],
  ['What\'s left', 'A cut of p% leaves (100 − p)%. Find that directly.', '80 cut 35% = 65% of 80 = 52'],
  ['Fraction multiplier', '+25% is × 5/4, +50% is × 3/2, +20% is × 6/5, +12.5% is × 9/8; −25% is × 3/4, −20% is × 4/5.', '120 up 25%: 120 ÷ 4 × 5 = 150'],
  ['Check the direction', 'A rise must land above the start and a cut below. And +50% then −50% does not get you back.', '100 + 50% = 150; 150 − 50% = 75']],
 exs: [[true, 15, 240]],
 gen() { const up = Math.random() < .6, p = pk(up ? [5, 10, 15, 20, 25, 30, 40, 50, 12.5] : [5, 10, 15, 20, 25, 30, 35, 40, 50]); let b = p === 12.5 ? 8 * rnd(3, 40) : 20 * rnd(2, 48); if (Math.random() < .3) b *= pk([1e3, 1e6]); return this.mk(up, p, b); },
 mk(up, p, b) { const d = clean(b * p / 100), a = clean(up ? b + d : b - d), [n, v] = pk(up ? [['Revenue', 'grows'], ['Price', 'rises'], ['Volume', 'grows'], ['Cost', 'rises']] : [['Cost', 'falls'], ['Price', 'is cut'], ['Volume', 'drops'], ['Revenue', 'falls']]);
  const B = big(b), Aa = big(a), mul = cm(1 + (up ? p : -p) / 100, 3), al = [['One multiplier', `${up ? '+' : '−'}${p}% means × ${mul}: ${B} × ${mul} = ${Aa}`]], hp = up ? 100 + p : 100 - p;
  if (!up) { const L = 100 - p, F = {75: [3, 4], 50: [1, 2], 80: [4, 5], 60: [3, 5], 90: [9, 10], 70: [7, 10]}[L];
   al.push(['What\'s left', F ? `A ${p}% cut leaves ${L}% = ${F[0]}/${F[1]}: ${B} ÷ ${F[1]} = ${big(b / F[1])}${F[0] > 1 ? `, × ${F[0]} = ${Aa}` : ''}` : `A ${p}% cut leaves ${L}%. 10% is ${big(b / 10)}, so ${L}% is ${Math.floor(L / 10)} × ${big(b / 10)} + ${big(b / 20)} = ${Aa}`]); }
  else { const F = {25: [5, 4], 50: [3, 2], 12.5: [9, 8], 20: [6, 5], 40: [7, 5]}[p]; if (F) al.push(['Fraction multiplier', `+${p}% is × ${F[0]}/${F[1]}: ${B} ÷ ${F[1]} = ${big(b / F[1])}, × ${F[0]} = ${Aa}`]); }
  al.push(['Multiply, then shift', `The new number is ${cm(hp)}% of the old: ${cm(hp)} × ${B} = ${big(hp * b)}, then ÷ 100 = ${Aa}`]);
  return {q: `${n} of ${B} ${v} ${p}%. New ${n.toLowerCase()}?`, a, m: 'Find the change', w: [`First find ${p}% of ${B}.`, ...pctSteps(p, b), `${up ? 'Add it on' : 'Take it off'}: ${B} ${up ? '+' : '−'} ${big(d)} = ${Aa}`], alts: pick3(...al),
   chk: `Check: a ${up ? 'rise must land above' : 'cut must land below'} ${B}.`}; }},

{id: 'pwhat', st: 3, name: 'What percent is it?', t: 3.5, u: '%', tol: {abs: .06}, hint: 'Answer in %: 25 for 25%',
 why: 'Margin, market share, conversion: part ÷ whole, as a percent.',
 ways: [['Fraction, then simplify', 'Write part over whole, cancel down, and read the percent off.', '45/180 = 1/4 = 25%'],
  ['How many times it fits', 'If the part fits a whole number of times into the whole, the percent is 100 ÷ that.', '180 ÷ 45 = 4 → 100 ÷ 4 = 25%'],
  ['10% benchmark', 'Find 10% of the whole, then see how many of those the part is.', '10% of 180 = 18; 45 is 2.5 of those → 25%'],
  ['1% benchmark', 'Find 1% of the whole and divide the part by it.', '1% of 240 is 2.4; 36 ÷ 2.4 = 15 → 15%'],
  ['Bracket it', 'Compare with 10%, 25% and 50% of the whole first, so you know roughly where the answer sits.', '45 of 180: below 50% (90), above 20% (36)']],
 exs: [[1, 4, 45, 1, 0]],
 gen() { const [n, d] = pk([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8], [1, 10], [3, 10], [7, 10], [1, 20], [3, 20], [7, 20], [9, 20], [1, 3], [2, 3], [1, 6], [1, 25], [2, 25], [3, 25], [6, 25]]);
  return this.mk(n, d, rnd(2, 30), Math.random() < .25 ? pk([1e3, 1e6]) : 1, rnd(0, 2)); },
 mk(n, d, k, sc, f) { const part = n * k * sc, whole = d * k * sc, v = n / d * 100, V = pctS(v) + '%', al = [];
  const q = f === 0 ? `${big(part)} is what % of ${big(whole)}?` : f === 1 ? `Profit ${big(part)} on revenue ${big(whole)}. Margin?` : `Sales of ${big(part)} in a ${big(whole)} market. Share?`;
  const w = [sc > 1 ? `Write it as a fraction and cancel the shared zeros: ${big(part)}/${big(whole)} = ${n * k}/${d * k}` : `Write it as a fraction, part over whole: ${n * k}/${d * k}`, `Simplify: divide top and bottom by ${k} → ${n}/${d}`, ...fracSteps(n, d)];
  if (n === 1) al.push(['How many times it fits', `${big(whole)} ÷ ${big(part)} = ${d}, so the part is 1/${d} = ${V}`]);
  if (Number.isInteger(clean(1000 * n / d))) al.push(['10% benchmark', `10% of ${big(whole)} is ${big(whole / 10)}; ${big(part)} is ${cm(10 * n / d, 2)} of those, so ${V}`]);
  if (100 % d === 0 && Number.isInteger(clean(whole))) al.push(['1% benchmark', `1% of ${big(whole)} is ${big(whole / 100)}; ${big(part)} ÷ ${big(whole / 100)} = ${pctS(v)}, so ${V}`]);
  return {q, a: v, m: 'Fraction, then simplify', w, alts: pick3(...al)}; }},

{id: 'pchg', st: 3, name: 'Percent change', t: 4, u: '%', tol: {abs: .06},
 why: 'Growth and decline, plus the trap interviewers love: percent versus percentage points.',
 ways: [['Change over start', '(new − old) ÷ old. Always divide by where you started.', '80 → 92: 12 ÷ 80 = 15%'],
  ['Ratio minus one', 'Divide new by old. Whatever is above 1 is the growth; whatever is below 1 is the drop.', '92 ÷ 80 = 1.15 → +15%'],
  ['10% benchmark', 'Take 10% of the start and see how many of those the change is.', '10% of 80 is 8; 12 is 1.5 of those → 15%'],
  ['Fraction table', 'Simplify change/start and read the percent off a fraction you know.', '12/80 = 3/20 = 15%'],
  ['Points vs percent', 'A move between two percents is a difference in points, and a different percent change.', 'Margin 12% → 15%: +3 points, but +25%']],
 exs: [['chg', true, 15, 80, 1], ['mg', 12, 1.25]],
 gen() { if (Math.random() < .25) return this.mk(Math.random() < .5 ? 'pts' : 'mg', pk([8, 12, 16, 20, 24, 40]), pk([1.25, 1.5, 0.75]));
  const up = Math.random() < .65, p = pk(up ? [5, 10, 12.5, 15, 20, 25, 30, 40, 50, 60, 75, 100, 2, 4, 8] : [5, 10, 12.5, 15, 20, 25, 30, 40, 50, 60, 75, 2, 4, 8]);
  return this.mk('chg', up, p, p === 12.5 ? 8 * rnd(3, 30) : (p === 2 || p === 4 || p === 8) ? 50 * rnd(2, 20) : 20 * rnd(2, 40), Math.random() < .25 ? pk([1e3, 1e6]) : 1); },
 mk(kd, x, y, b0, sc) {
  if (kd !== 'chg') { const m1 = x, f = y, m2 = m1 * f, dd = Math.abs(m2 - m1), g = Math.abs(f - 1) * 100, gg = gcd(dd, m1);
   if (kd === 'pts') return {q: `Margin moves from ${m1}% to ${m2}%. Change in percentage points?`, a: dd, u: ' pts', m: 'Plain difference', w: [`Percentage points are a plain difference between two percents.`, `${m2} − ${m1} = ${m2 - m1}, so the margin is ${f > 1 ? 'up' : 'down'} ${dd} points.`],
    chk: `Watch out: as a percent change it would be ${dd} ÷ ${m1} = ${cm(g)}%, a different number. Say which one you mean.`};
   return {q: `Margin moves from ${m1}% to ${m2}%. ${f > 1 ? 'Growth' : 'Decline'} in %?`, a: g, m: 'Change over start', w: [`The change in points: ${m2} − ${m1} = ${m2 - m1}.`, `Percent change = change ÷ start: ${dd}/${m1}`, `Simplify: ${dd / gg}/${m1 / gg}`, ...fracSteps(dd / gg, m1 / gg), `So it's ${dd} points, but a ${cm(g)}% ${f > 1 ? 'increase' : 'decrease'}.`],
    alts: [['Ratio minus one', `${m2} ÷ ${m1} = ${f}, so it's a ${cm(g)}% ${f > 1 ? 'rise' : 'fall'}`]]}; }
  const up = x, p = y, b = b0 * sc, d0 = clean(b0 * p / 100), d = clean(d0 * sc), n = clean(up ? b + d : b - d), g = gcd(d0, b0), fn = d0 / g, fd = b0 / g, P = pctS(p) + '%', r = cm(n / b, 4);
  const q = up ? `${pk(['Sales', 'Revenue', 'Users', 'Volume'])} went from ${big(b)} to ${big(n)}. Growth in %?` : `${pk(['Costs', 'Sales', 'Share price', 'Headcount'])} fell from ${big(b)} to ${big(n)}. Decline in %?`;
  const w = [up ? `Find the change: ${big(n)} − ${big(b)} = ${big(d)}` : `Find the drop: ${big(b)} − ${big(n)} = ${big(d)}`, `Divide by where you started, ${big(b)}: ${big(d)}/${big(b)}${sc > 1 ? ` = ${d0}/${b0}` : ''}`];
  if (g > 1) w.push(`Simplify: ${fn}/${fd}`);
  w.push(...fracSteps(fn, fd));
  return {q, a: p, m: 'Change over start', w, alts: [['Ratio minus one', up ? `${big(n)} ÷ ${big(b)} = ${r}; the part above 1 is ${cm(p / 100, 4)}, so ${P}` : `${big(n)} ÷ ${big(b)} = ${r}; 1 − ${r} = ${cm(p / 100, 4)}, so ${P}`],
    ['10% benchmark', `10% of ${big(b)} is ${big(b / 10)}. The change, ${big(d)}, is ${cm(p / 10, 3)} of those, so ${P}`]],
   chk: `Watch out: dividing by the new value (${big(n)}) gives ${pctS(d / n * 100)}%. Always divide by where you started.`}; }},

{id: 'prev', st: 3, name: 'Working backwards', t: 5, hint: ZH,
 why: 'Backing out last year\'s number, the pre-discount price, or revenue from profit.',
 ways: [['Divide by the multiplier', 'Undo +g% by dividing by (1 + g%). Undo a p% cut by dividing by (1 − p%). Never just subtract the percent.', '150 after +25%: 150 ÷ 1.25 = 120'],
  ['Fraction flip', '1.25 is 5/4, so ÷ 1.25 is × 4/5. 0.8 is 4/5, so ÷ 0.8 is × 5/4.', '150 × 4/5 = 120'],
  ['Find 1%', 'The new number is (100 + g)% of the old one. Divide by that to get 1%, then × 100.', '150 is 125% → 1% is 1.2 → 100% is 120'],
  ['Guess and check', 'Try a round number and run it forward.', 'Try 120: 120 + 25% = 150 ✓'],
  ['Revenue from profit', 'Revenue = profit ÷ margin. A 20% margin means revenue is 5 × profit.', '$30 profit at a 20% margin → $150 revenue']],
 exs: [[0, 25, 120]],
 gen() { const t = rnd(0, 2), o = 20 * rnd(2, 40) * (Math.random() < .25 ? 1e3 : 1);
  if (t === 0) return this.mk(0, pk([10, 20, 25, 50, 5, 15, 40]), o);
  if (t === 1) return this.mk(1, pk([10, 20, 25, 40, 50, 30, 75]), o);
  const m = pk([10, 20, 25, 40, 50, 5, 12.5, 8]); return this.mk(2, m, (m === 12.5 ? 8 : m === 8 ? 25 : 20) * rnd(2, 40) * (Math.random() < .4 ? 1e6 : 1)); },
 mk(t, x, o) {
  if (t === 0) { const g = x, n = clean(o * (1 + g / 100)), m = cm(1 + g / 100, 2), [fn, fd] = toFrac(1 + g / 100);
   return {q: `After a ${g}% increase it is ${big(n)}. What was it before?`, a: o, m: 'Divide by the multiplier', w: [`A ${g}% increase multiplies by ${m}. Undo it by dividing by ${m}.`, `${m} is ${fn}/${fd}, so ÷ ${m} means ÷ ${fn}, then × ${fd}.`, `${big(n)} ÷ ${fn} = ${big(n / fn)}; × ${fd} = ${big(o)}`],
    alts: [['Find 1%', `${big(n)} is ${100 + g}% of the original. ${big(n)} ÷ ${100 + g} = ${big(o / 100)} is 1%, so 100% is ${big(o)}`], ['Guess and check', `Try ${big(o)}: ${g}% of it is ${big(o * g / 100)}, and ${big(o)} + ${big(o * g / 100)} = ${big(n)} ✓. So ${big(o)}`]],
    chk: [`Watch out: ${big(n)} − ${g}% = ${big(clean(n * (1 - g / 100)))} is wrong, because the ${g}% was taken on the original, smaller number.`]}; }
  if (t === 1) { const d = x, n = clean(o * (1 - d / 100)), m = cm(1 - d / 100, 2), [fn, fd] = toFrac(1 - d / 100);
   return {q: `After ${d}% off, the price is ${big(n)}. Original price?`, a: o, m: 'Divide by what\'s left', w: [`After ${d}% off you pay ${100 - d}% of the original, so the price is ${m} × the original.`, fn === 1 ? `Undo it by dividing by ${m}. ${m} is 1/${fd}, so that means × ${fd}.` : `Undo it by dividing by ${m}. ${m} is ${fn}/${fd}, so that means ÷ ${fn}, then × ${fd}.`, fn === 1 ? `${big(n)} × ${fd} = ${big(o)}` : `${big(n)} ÷ ${fn} = ${big(n / fn)}; × ${fd} = ${big(o)}`],
    alts: [['Find 1%', `${big(n)} is ${100 - d}% of the original. ${big(n)} ÷ ${100 - d} = ${big(o / 100)} is 1%, so 100% is ${big(o)}`], ['Guess and check', `Try ${big(o)}: ${d}% of it is ${big(o * d / 100)}, and ${big(o)} − ${big(o * d / 100)} = ${big(n)} ✓. So ${big(o)}`]]}; }
  const m = x, rev = o, P = clean(rev * m / 100), [fn, fd] = toFrac(m / 100);
  return {q: `Profit is ${big(P)} at a ${m}% margin. Revenue?`, a: rev, m: 'Revenue from profit', w: [`Margin = profit ÷ revenue, so revenue = profit ÷ margin.`, fn === 1 ? `${m}% is 1/${fd}, so dividing by ${m}% means multiplying by ${fd}.` : `${m}% is ${fn}/${fd}, so dividing by ${m}% means ÷ ${fn}, then × ${fd}.`, fn === 1 ? `${big(P)} × ${fd} = ${big(rev)}` : `${big(P)} ÷ ${fn} = ${big(P / fn)}; × ${fd} = ${big(rev)}`],
   alts: [['Find 1%', `Profit is ${m}% of revenue, so 1% of revenue is ${big(P)} ÷ ${m} = ${big(rev / 100)}, and 100% is ${big(rev)}`], ['Guess and check', `Try ${big(rev)}: ${m}% of it is ${big(P)} ✓. So ${big(rev)}`]]}; }},

{id: 'grow', st: 3, name: 'Growth and compounding', t: 5,
 why: 'Multi-year projections, and "how long until it doubles?"',
 ways: [['Rule of 72', 'Years to double ≈ 72 ÷ the yearly growth rate. Turned around, the rate that doubles in n years ≈ 72 ÷ n.', '8% a year doubles in about 9 years'],
  ['Add plus the cross term', 'Two changes of a% and b% stack to a + b + a × b ÷ 100.', '+10% then +20% = 30 + 2 = 32%'],
  ['Multiply the multipliers', 'Turn each change into a multiplier and multiply them.', '1.1 × 1.2 = 1.32 → +32%'],
  ['Square the multiplier', 'Know 1.05² ≈ 1.10, 1.1² = 1.21, 1.15² ≈ 1.32, 1.2² = 1.44, 1.5² = 2.25.', '2 years at 10%: × 1.21'],
  ['Step by step on 100', 'Start from 100 and apply each change in turn. Whatever is above 100 at the end is the total percent.', '100 → 110 → 132: +32%']],
 exs: [[2, 10, 20], [0, 8]],
 gen() { const t = rnd(0, 3);
  if (t === 0 || t === 1) return this.mk(t, pk([2, 3, 4, 6, 8, 9, 12, 18, 24]));
  if (t === 2) return this.mk(2, pk([10, 20, 25, 50, 5, 30, 40]), pk([10, 20, 25, 50, -10, -20, -25, -50, 5, -5]));
  return this.mk(3, pk([5, 10, 20, 15, 50]), pk([100, 200, 400, 500, 800, 1000, 1200]) * (Math.random() < .4 ? 1e6 : 1)); },
 mk(t, x, y) {
  const halve = () => { const ch = [`72 ÷ ${x}`]; let n = 72, d = x; while (d % 2 === 0 && d > 2) { n /= 2; d /= 2; ch.push(`${n} ÷ ${d}`); } return ch.length > 1 ? [['Halve both', ch.join(' = ') + ` = ${72 / x}`]] : [['Think multiplication', `${x} × what makes 72? ${x} × ${72 / x} = 72, so ${72 / x}`]]; };
  if (t === 0) return {q: `Rule of 72: years to double at ${x}% a year?`, a: 72 / x, u: ' yrs', m: 'Rule of 72', w: [`Rule of 72: years to double ≈ 72 ÷ the yearly growth rate.`, `72 ÷ ${x} = ${72 / x} years`], alts: halve(),
   chk: `Close enough: 70 ÷ ${x} ≈ ${cm(70 / x, 1)} is a touch more exact for small rates. Either is fine in a case.`};
  if (t === 1) return {q: `Rule of 72: growth rate that doubles in ${x} years?`, a: 72 / x, u: '%', m: 'Rule of 72', w: [`Turn the rule around: growth rate ≈ 72 ÷ years to double.`, `72 ÷ ${x} = ${72 / x}% a year`], alts: halve()};
  if (t === 2) { const a = x, b = y, c = clean(a * b / 100), v = clean(a + b + c), mid = 100 + a, pr = cm((1 + a / 100) * (1 + b / 100), 4);
   return {q: `+${a}% then ${b < 0 ? '−' : '+'}${Math.abs(b)}%. Total change in %?`, a: v, u: '%', hint: 'Use − for a net fall', m: 'Add plus the cross term',
    w: [`The second change applies to the already-changed number, so the two don't simply add.`, `Add them: ${a} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${mn(a + b)}`, `The cross term: ${a} × ${b < 0 ? '(−' + Math.abs(b) + ')' : b} ÷ 100 = ${mn(cm(c))}`, `Total: ${mn(a + b)} ${c < 0 ? '−' : '+'} ${cm(Math.abs(c))} = ${mn(cm(v))}%`],
    alts: [['Multiply the multipliers', `${cm(1 + a / 100, 2)} × ${cm(1 + b / 100, 2)} = ${pr}, which is ${mn(cm(v))}%`], ['Step by step on 100', `100 + ${a}% = ${mid}. ${b < 0 ? '−' : '+'}${Math.abs(b)}% of ${mid} is ${cm(Math.abs(mid * b / 100))}, so it ends at ${cm(100 + v)}: ${mn(cm(v))}%`]]}; }
  const g = x, b = y, m = 1 + g / 100, sq = clean(m * m), a = clean(b * sq), inc = clean(b * (sq - 1));
  return {q: `${big(b)} grows ${g}% a year for 2 years. Value?`, a, tol: {rel: .01}, hint: 'Within 1% counts. ' + ZH, m: 'Square the multiplier',
   w: [`Growing ${g}% a year for 2 years multiplies by ${cm(m, 2)} twice: ${cm(m, 2)}².`, `${cm(m, 2)}² = 1 + 2 × ${cm(g / 100, 2)} + ${cm(g / 100, 2)}² = 1 + ${cm(2 * g / 100, 2)} + ${cm((g / 100) ** 2, 4)} = ${cm(sq, 4)}`, `So total growth is ${cm((sq - 1) * 100, 2)}%, which on ${big(b)} is ${big(inc)}`, `${big(b)} + ${big(inc)} = ${big(a)}`],
   alts: [['Year by year', `Year 1: ${big(b)} + ${g}% = ${big(b * m)}. Year 2: ${big(b * m)} + ${g}% = ${big(a)}`], ['Add plus the cross term', `${g}% + ${g}% + ${g} × ${g} ÷ 100 = ${cm((sq - 1) * 100, 2)}%, and ${big(b)} + ${cm((sq - 1) * 100, 2)}% = ${big(a)}`]]}; }},

{id: 'amul', st: 4, name: 'Estimating messy products', t: 6, tol: {rel: .05}, hint: 'Estimate. Within 5% counts as right.',
 why: 'Real exhibit numbers are messy. Round to something easy, then correct for the rounding.',
 ways: [['Round one and correct', 'Round one number to an easy one, multiply, then nudge back by the percent you rounded.', '4.8M × 23%: 5M × 23% = 1.15M, about 4% high → 1.1M'],
  ['Round both, opposite ways', 'Round one up and the other down by about the same percent, so the errors cancel.', '4.8M × 23% ≈ 5M × 22% = 1.1M'],
  ['Split exactly', 'Break one number into round parts and multiply each.', '4.8M × 23% = 4.8M × 20% + 4.8M × 3% = 0.96M + 0.144M'],
  ['Use a fraction', 'A percent near 25%, 20% or 50% is a fraction plus a small fix.', '4.8M × 23%: a quarter is 1.2M, minus 2% (96K) ≈ 1.1M'],
  ['Size first', 'Decide the unit and the number of digits before the digits themselves.', '5M × about a fifth is about 1M, so the answer is 1.1M, not 11M']],
 exs: [[0, 4.8e6, 23]],
 gen() { const m1 = () => { let v; do v = rnd(12, 98); while (v % 5 === 0); return v; }, t = rnd(0, 2);
  if (t === 0) { let B; do B = rnd(11, 49); while (B % 5 === 0); return this.mk(0, clean(m1() / 10 * pk([1e6, 1e9])), B); }
  if (t === 1) return this.mk(1, m1(), clean(m1() / 10 * pk([1e3, 1e6])));
  return this.mk(2, clean(m1() * pk([1e3, 1e6])), m1() / 10); },
 mk(t, A, B) { const near = x => { const s = 10 ** Math.floor(Math.log10(x)) / 2; return clean(Math.round(x / s) * s); }, pct = t === 0, k = pct ? 100 : 1;
  const q = t === 0 ? `${big(A)} × ${B}%` : t === 1 ? `$${A} × ${big(B)} units` : `${big(A)} × ${cm(B)}`;
  const a = clean(A * B / k), rA = near(A), est = clean(rA * B / k), e = Math.round((rA / A - 1) * 100), al = [];
  const fa = x => t === 1 ? '$' + cm(x) : big(x), fb = x => pct ? cm(x) + '%' : t === 1 ? big(x) : cm(x);
  const st = pct ? 5 : t === 1 ? 10 ** Math.floor(Math.log10(B)) / 2 : .5, B2 = clean((rA < A ? Math.ceil(B / st) : Math.floor(B / st)) * st), e2 = clean(rA * B2 / k);
  if (B2 !== B && B2 > 0 && Math.abs(e2 / a - 1) <= .045) al.push(['Round both, opposite ways', `Round ${fa(A)} ${rA > A ? 'up' : 'down'} to ${fa(rA)} and ${fb(B)} ${rA > A ? 'down' : 'up'} to ${fb(B2)}: ${fa(rA)} × ${fb(B2)} ≈ ${big(sig(e2))}`]);
  if (pct) { const F = [[25, 4], [20, 5], [50, 2]].find(([f]) => Math.abs(B - f) <= 3);
   if (F) { const [f, dv] = F, df = Math.abs(f - B); al.push(['Use a fraction', `${B}% is ${f}% ${B < f ? '−' : '+'} ${df}%. ${f}% of ${big(A)} is ${big(A / dv)}, and ${df}% is ${big(A * df / 100)}: ${big(A / dv)} ${B < f ? '−' : '+'} ${big(A * df / 100)} = ${big(a)}`]); }
   const Bt = B - B % 10, Bo = B % 10; al.push(['Split exactly', `1% of ${big(A)} is ${big(A / 100)}. × ${B} is × ${Bt} plus × ${Bo}: ${big(A / 100 * Bt)} + ${big(A / 100 * Bo)} = ${big(a)}`]); }
  else if (t === 1) { const At = A - A % 10, Ao = A % 10; al.push(['Split exactly', `$${A} is ${At} + ${Ao}: ${At} × ${big(B)} = ${big(At * B)}, ${Ao} × ${big(B)} = ${big(Ao * B)}. Together ${big(a)}`]); }
  else { const Bi = Math.floor(B), Bf = clean(B - Bi); al.push(['Split exactly', `${cm(B)} is ${Bi} + ${cm(Bf)}: ${big(A)} × ${Bi} = ${big(A * Bi)}, ${big(A)} × ${cm(Bf)} = ${big(A * Bf)}. Together ${big(a)}`]); }
  return {q, a, m: 'Round one and correct', w: [`Round ${fa(A)} to an easy number: ${fa(rA)}.`, pct ? `${big(rA)} × ${B}%: 1% of ${big(rA)} is ${big(rA / 100)}, × ${B} = ${big(est)}` : `${fa(rA)} × ${fb(B)} = ${big(est)}`,
    `${fa(rA)} is about ${Math.abs(e)}% ${e > 0 ? 'more' : 'less'} than ${fa(A)}, so ${big(est)} is about ${Math.abs(e)}% too ${e > 0 ? 'high' : 'low'}.`, `${e > 0 ? 'Take off' : 'Add'} about ${Math.abs(e)}%: ${big(est)} ${e > 0 ? '−' : '+'} ${big(sig(Math.abs(est * e / 100)))} ≈ ${big(sig(a))}`],
   alts: pick3(...al), chk: `Exact: ${big(a)}. Anything within 5% is a fine answer in a case.`}; }},

{id: 'annual', st: 4, name: 'Per week, per day, per year', t: 4, hint: ZH,
 why: 'Exhibits give per-week, per-day or per-hour numbers. The case wants a year.',
 ways: [['× 52 = × 50 + × 2', 'Or × 13 for a quarter, then × 4.', '$2,000 a week: 100K + 4K = 104K'],
  ['× 12 = × 10 + × 2', 'Or × 3 for a quarter, then × 4.', '45K a month: 450K + 90K = 540K'],
  ['× 365 = × 300 + × 60 + × 5', 'Or × 400 − × 35. Or roughly a third of × 1,000, plus 10%.', '$40 a day: 12,000 + 2,400 + 200 = 14,600'],
  ['Working years', 'About 2,000 working hours (50 weeks × 40 hours) and 250 working days. An hourly rate × 2 is the yearly pay in K.', '$50 an hour ≈ $100K a year'],
  ['÷ 12 in two steps', '÷ 12 is ÷ 3, then ÷ 4, or ÷ 2, then ÷ 6.', '1.2M a year ÷ 3 = 400K; ÷ 4 = 100K a month']],
 exs: [[0, 2000]],
 gen() { const t = rnd(0, 5);
  return this.mk(t, t === 0 ? rnd(2, 90) * pk([10, 100, 1000]) : t === 1 ? rnd(2, 90) * pk([1, 10, 100]) : t === 2 ? rnd(2, 99) * pk([1e3, 1e4, 1e5]) : t === 3 ? rnd(2, 99) * pk([1e3, 1e4]) : t === 4 ? pk([25, 30, 40, 50, 60, 75, 100, 150, 200, 250]) : pk([20, 25, 30, 40, 45, 50, 60, 75, 100, 150])); },
 mk(t, v) { let x, a, q, w, tol, m; const al = [];
  if (t === 0) { x = v; a = x * 52; q = `${big(x)} a week. Per year?`; m = '× 52 = × 50 + × 2'; w = [`There are 52 weeks in a year, and × 52 = × 50 + × 2.`, `× 50 (× 100, then halve): ${big(x * 100)} ÷ 2 = ${big(x * 50)}`, `× 2: ${big(x * 2)}`, `Add: ${big(x * 50)} + ${big(x * 2)} = ${big(a)}`];
   al.push(['A quarter is 13 weeks', `${big(x)} × 13 = ${big(x * 13)} a quarter; × 4 = ${big(a)}`]); }
  else if (t === 1) { x = v; a = x * 365; tol = {rel: .01}; q = `${big(x)} a day. Per year? (within 1%)`; m = '× 365 = × 300 + × 60 + × 5'; w = [`There are 365 days in a year. Split it: × 365 = × 300 + × 60 + × 5.`, `× 300: ${big(x * 300)}`, `× 60: ${big(x * 60)}`, `× 5: ${big(x * 5)}`, `Add: ${big(a)}, or about ${big(sig(a))}`];
   al.push(['× 400 − × 35', `${big(x * 400)} − ${big(x * 35)} = ${big(a)}`], ['× 360 + × 5', `× 360 is × 12 × 30: ${big(x * 12)} × 30 = ${big(x * 360)}; plus ${big(x * 5)} = ${big(a)}`], ['A third of × 1,000, plus 10%', `${big(x * 1000)} ÷ 3 ≈ ${big(sig(x * 1000 / 3))}; plus 10% ≈ ${big(sig(x * 1000 / 3 * 1.1))}`]); }
  else if (t === 2) { x = v; a = x * 12; q = `${big(x)} a month. Per year?`; m = '× 12 = × 10 + × 2'; w = [`There are 12 months in a year, and × 12 = × 10 + × 2.`, `× 10: ${big(x * 10)}`, `× 2: ${big(x * 2)}`, `Add: ${big(x * 10)} + ${big(x * 2)} = ${big(a)}`];
   al.push(['Quarter first', `3 months: ${big(x)} × 3 = ${big(x * 3)} a quarter; × 4 = ${big(a)}`]); }
  else if (t === 3) { a = v; x = a * 12; q = `${big(x)} a year. Per month?`; m = '÷ 12 = ÷ 2, then ÷ 6'; w = [`Per month = per year ÷ 12, and ÷ 12 is ÷ 2, then ÷ 6.`, `${big(x)} ÷ 2 = ${big(x / 2)}`, `${big(x / 2)} ÷ 6 = ${big(a)}`, `Check: ${big(a)} × 12 = ${big(x)}`];
   al.push(['÷ 3, then ÷ 4', `${big(x)} ÷ 3 = ${big(x / 3)} a quarter; ÷ 4 = ${big(a)}`], ['÷ 4, then ÷ 3', `${big(x)} ÷ 4 = ${big(x / 4)}; ÷ 3 = ${big(a)}`]); }
  else if (t === 4) { x = v; a = x * 2000; q = `$${x} an hour, 2,000 working hours a year. Per year?`; m = '× 2, then × 1,000'; w = [`Per year = per hour × hours worked in a year.`, `× 2,000 is × 2, then × 1,000.`, `$${x} × 2 = $${x * 2}; × 1,000 = ${big(a)}`];
   al.push(['Double it, read as K', `Rule of thumb: an hourly rate × 2 is the yearly pay in thousands. $${x} → ${x * 2}K = ${big(a)}`], ['Per day first', `$${x} × 8 hours = $${x * 8} a day; × 250 working days = ${big(a)}`]); }
  else { a = v; x = a * 2000; q = `${big(x)} a year over 2,000 working hours. Per hour?`; m = '÷ 1,000, then ÷ 2'; w = [`Per hour = per year ÷ hours worked.`, `÷ 2,000 is ÷ 1,000, then ÷ 2.`, `${big(x)} ÷ 1,000 = ${cm(x / 1000)}; ÷ 2 = ${cm(a)}`];
   al.push(['Halve the K', `Rule of thumb: yearly pay in K, halved, is the hourly rate. ${big(x)} is ${cm(x / 1000)}K; half of ${cm(x / 1000)} = ${cm(a)}`], ['Per day first', `${big(x)} ÷ 250 working days = $${cm(x / 250)} a day; ÷ 8 hours = $${cm(a)}`]); }
  const o = {q, a, m, w, alts: pick3(...al)}; if (tol) o.tol = tol; return o; }},

{id: 'chain', st: 4, name: 'Chained case math', t: 10, tol: {rel: .01}, hint: ZH,
 why: 'Market sizing, breakeven and profit are just the moves above, done in a row.',
 ways: [['One step at a time', 'Do each operation in order and say the unit every time.', '330M × 40% = 132M; ÷ 5 = 26.4M; × $20 = $528M'],
  ['Combine the fractions first', 'Multiply the percents and "1 in N" parts together before touching the big number.', '40% × 1/5 = 8%; 8% of 330M = 26.4M'],
  ['Reorder for easy pairs', 'Multiplication works in any order. Pair numbers that make round results: 1/5 × $20 = $4.', '132M × $4 = $528M'],
  ['Breakeven = fixed ÷ margin', 'Breakeven units = fixed costs ÷ (price − variable cost per unit).', '$1M fixed, $20 margin a unit → 50K units'],
  ['Sanity check', 'Divide the answer by the population or the market. Is the per-person number believable?', '$528M ÷ 330M people ≈ $1.60 a person a year']],
 exs: [[0, {pop: 330e6, s: 40, N: 5, pr: 20}]],
 gen() { const t = rnd(0, 3);
  if (t === 0) return this.mk(0, {pop: pk([330e6, 60e6, 120e6, 1.4e9, 50e6, 8e9]), s: pk([10, 20, 25, 30, 40, 50, 60]), N: pk([2, 4, 5, 10]), pr: pk([5, 10, 12, 20, 50, 100, 200])});
  if (t === 1) return this.mk(1, {c: pk([2, 4, 5, 8, 10, 12, 15, 20, 25, 40, 50]), v: pk([5, 10, 15, 20, 25, 30, 40, 60]), u: pk([20e3, 30e3, 40e3, 50e3, 60e3, 75e3, 80e3, 100e3, 120e3, 150e3, 200e3, 250e3, 300e3])});
  if (t === 2) return this.mk(2, {u: pk([80e3, 120e3, 250e3, 400e3, 1.5e6, 2e6, 3e6]), p: pk([8, 15, 25, 40, 60, 120, 200]), m: pk([10, 15, 20, 25, 30, 40])});
  let r = 400, c = 50e3, s = 25;
  for (let i = 0; i < 100; i++) { const r1 = pk([150, 300, 400, 600, 800, 1200, 2500, 3600]), c1 = pk([20e3, 50e3, 80e3, 120e3, 200e3, 400e3, 2e6]), s1 = pk([5, 10, 15, 20, 25, 40]); if (!/\.\d{3}/.test(big(clean(r1 * c1 * 100 / s1)))) { r = r1; c = c1; s = s1; break; } }
  return this.mk(3, {r, c, s}); },
 mk(t, o) {
  if (t === 0) { const {pop, s, N, pr} = o, x1 = clean(pop * s / 100), x2 = clean(x1 / N), a = clean(x2 * pr);
   return {q: `${big(pop)} people × ${s}% × 1 in ${N} × $${pr} a year`, a, m: 'One step at a time', w: [`One step at a time, and keep the unit with each number.`, ...pctSteps(s, pop), `1 in ${N} means ÷ ${N}: ${big(x1)} ÷ ${N} = ${big(x2)}`, `× $${pr}: ${big(x2)} × ${pr} = ${big(a)}`],
    alts: [['Combine the fractions first', `${s}% × 1/${N} = ${cm(s / N)}% of people buy. ${cm(s / N)}% of ${big(pop)} = ${big(x2)}; × $${pr} = ${big(a)}`], ['Reorder for easy pairs', `1/${N} × $${pr} = $${cm(pr / N)} for each person in the ${s}%. ${big(x1)} × ${cm(pr / N)} = ${big(a)}`]],
    chk: `Sanity check: that's about $${cm(sig(a / pop))} per person in the population a year. Does that fit the product?`}; }
  if (t === 1) { const {c, v, u} = o, f = u * c, M = f >= 1e6, sc = M ? 1e6 : 1e3, L = M ? 'M' : 'K';
   return {q: `Fixed costs ${big(f)}; price $${c + v}, variable cost $${v} a unit. Breakeven units?`, a: u, m: 'Breakeven = fixed ÷ margin', w: [`Breakeven units = fixed costs ÷ margin per unit.`, `Margin per unit = price − variable cost: $${c + v} − $${v} = $${c}`, `${big(f)} = ${cm(f)}. Divide by ${c}: ${cm(f)} ÷ ${c} = ${cm(u)}`, `So ${big(u)} units`],
    alts: [['Keep the unit', `${cm(f / sc)}${L} ÷ ${c} = ${cm(u / sc, 4)}${L}${tidy(u / sc, L)} units`], ['Guess and check', `Try ${big(u)} units: ${big(u)} × $${c} = ${big(f)}, which covers the fixed costs exactly. So ${big(u)}`]]}; }
  if (t === 2) { const {u, p, m} = o, r = u * p, a = clean(r * m / 100);
   return {q: `${big(u)} units at $${p}, ${m}% profit margin. Profit?`, a, m: 'One step at a time', w: [`Profit = revenue × margin.`, `Revenue: ${big(u)} × $${p} = ${big(r)}`, `Now ${m}% of ${big(r)}.`, ...pctSteps(m, r), `So profit is ${big(a)}`],
    alts: [['Profit per unit first', `${m}% of $${p} = $${cm(p * m / 100)} profit a unit; × ${big(u)} = ${big(a)}`], ['Reorder for easy pairs', `${m}% of ${big(u)} units = ${big(u * m / 100)}; × $${p} = ${big(a)}`]]}; }
  const {r, c, s} = o, mk = clean(r * c * 100 / s), my = clean(mk * s / 100), pc = clean(mk / c);
  return {q: `Market of ${big(mk)} a year; your share is ${s}%; ${big(c)} customers. Revenue per customer?`, a: r, m: 'One step at a time', w: [`Your revenue = market × your share.`, ...pctSteps(s, mk), `Per customer = your revenue ÷ customers: ${big(my)} ÷ ${big(c)}`, `Write both out and cancel zeros: ${cm(my)} ÷ ${cm(c)} = $${cm(r)} per customer`],
   alts: Number.isInteger(clean(pc * 100)) ? [['Per customer first', `The market per customer is ${big(mk)} ÷ ${big(c)} = $${cm(pc, 2)}; your ${s}% of that is $${cm(r)}`]] : [],
   chk: `Check: ${big(c)} customers × $${cm(r)} = ${big(my)}`}; }}
];

const byId = Object.fromEntries(SK.map(s => [s.id, s]));
const goal = id => byId[id].t * 2;
const fill = (sk, q) => { q.s = sk.id; if (!q.tol && sk.tol) q.tol = sk.tol; if (!q.hint && sk.hint) q.hint = sk.hint; if (!q.u && sk.u) q.u = sk.u; if (!q.chk) delete q.chk; return q; };
const newQ = sk => fill(sk, sk.gen());
const exOf = sk => sk.exs.map(x => fill(sk, sk.mk(...x)));
const mn = s => String(s).replace(/^-/, '−');
const UE = {K: 3, M: 6, B: 9};
/* The K, M or B a question wants its answer in, if any. Misses saved before version 4 wrote it as ' M'. */
const unitL = q => { const u = String(q.u || '').trim(); return UE[u] ? u : ''; };
const hintOf = q => { const L = unitL(q); return L ? `Answer in ${L}. The ${L} is optional: 1.5 and 1.5${L} both count.` : q.hint || ''; };
const fmtA = q => { const v = q.tol && q.tol.rel ? sig(q.a) : q.a, L = unitL(q), s = q.u === '%' ? pctS(v) + '%' : L ? cm(v, 6) + L : q.u ? cm(v, 6) + q.u : big(v); return (q.tol && q.tol.rel ? '≈ ' : '') + mn(s); };
/* Read a typed answer. Normally K, M and B scale the number: 1.2M is 1,200,000.
   When the question asks for the answer in K, M or B (L), the number is already in that unit:
   its letter is optional, and any other letter is a different unit, so it does not match. */
const parse = (s, L) => { s = String(s).replace(/−/g, '-').replace(/[,\s$]/g, '').replace(/%$/, '').toLowerCase(); const m = s.match(/^(-?)(\d+\.?\d*|\.\d+)(k|m|bn|b|t)?$/); if (!m) return NaN;
  const n = (m[1] ? -1 : 1) * parseFloat(m[2]), g = m[3] === 'bn' ? 'b' : m[3];
  if (L) return !g || g === L.toLowerCase() ? clean(n) : NaN;
  return clean(n * ({k: 1e3, m: 1e6, b: 1e9, t: 1e12}[g] || 1)); };
/* An answer written in K, M or B when the question wants a different one of them: that letter, and the amount in the unit asked for. */
const otherUnit = (q, s) => { const L = unitL(q), m = String(s).replace(/[,\s]/g, '').match(/^(\d+\.?\d*|\.\d+)([KMB])$/i); if (!L || !m) return null;
  const g = m[2].toUpperCase(); return g === L ? null : {g, x: clean(parseFloat(m[1]) * 10 ** (UE[g] - UE[L]))}; };
const right = (q, x) => { if (isNaN(x)) return false; const t = q.tol || {}, d = Math.abs(x - q.a);
  return t.abs ? d <= t.abs + 1e-9 : t.rel ? d <= t.rel * Math.abs(q.a) + 1e-9 : d <= 1e-9 * Math.max(1, Math.abs(q.a)); };
const wordy = q => q.length > 22 ? 'q3' : q.length > 12 ? 'q2' : '';
const chkHTML = c => (Array.isArray(c) ? c : c ? [c] : []).map(x => `<p class="alt">${esc(x).replace(/^(Check|Watch out|Sanity check|Close enough|Goal|Exact):/, '<b>$1:</b>')}</p>`).join('');
const stepsHTML = (q, lead = 'Method') => { const w = q.w || (q.h ? [q.h] : []), al = q.alts || [];
  return `${q.m ? `<p class="mh">${esc(lead)}: <b>${esc(q.m)}</b></p>` : ''}<ol class="steps">${w.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ol>`
    + (al.length ? `<p class="mh">${al.length === 1 ? 'Another way' : `${al.length === 2 ? 'Two' : 'Three'} other ways`} to get the same answer</p><ol class="ow">${al.map(([n, t]) => `<li><b>${esc(n)}</b><span>${esc(t)}</span></li>`).join('')}</ol>` : '')
    + (q.alt && !al.length ? `<p class="alt"><b>Another way:</b> ${esc(q.alt)}</p>` : '') + chkHTML(q.chk); };

/* ---------- Progress ---------- */
const KEY = 'casemath.v1';
const fresh = () => ({v: 1, updated: 0, sk: {}, n: {}, miss: [], best: {}, days: {}});
let P = fresh();
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) P = Object.assign(fresh(), s); } catch (e) {}
try { localStorage.removeItem('casemath.opt'); } catch (e) {}
const dkey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => dkey(new Date());
const streak = () => { const d = new Date(); let n = 0; if (!((P.days[dkey(d)] || 0) >= 10)) d.setDate(d.getDate() - 1); while ((P.days[dkey(d)] || 0) >= 10) { n++; d.setDate(d.getDate() - 1); } return n; };
const LV = ['Not started', 'Learning', 'Accurate', 'Fast', 'Automatic'];
const stat = id => { const sk = byId[id], a = (P.sk[id] || []).slice(-20), ok = a.filter(x => x > 0).sort((x, y) => x - y), len = a.length, acc = len ? ok.length / len : 0;
  const med = ok.length ? (ok.length % 2 ? ok[(ok.length - 1) / 2] : (ok[ok.length / 2 - 1] + ok[ok.length / 2]) / 2) : null, T = sk.t * 1000;
  let lvl = len ? 1 : 0; if (len >= 10 && acc >= .9) { lvl = 2; if (med <= 2 * T) lvl = 3; if (len >= 20 && acc >= .95 && med <= T) lvl = 4; }
  return {len, acc, med, lvl, n: P.n[id] || 0}; };
const rec = () => [2, 3, 4].map(L => SK.find(s => stat(s.id).lvl < L)).find(Boolean) || null;
const meter = l => `<span class="meter${l === 4 ? ' l4' : ''}" aria-hidden="true">${[1, 2, 3, 4].map(i => `<i class="${i <= l ? 'on' : ''}"></i>`).join('')}</span>`;

let ref = null, writing = false, again = false, qt = 0;
const setSync = t => { const e = document.getElementById('sync'); if (e) e.textContent = t; };
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} GYM.changed(); };
function push() { if (!ref) return; if (writing) { again = true; return; } writing = true;
  Promise.resolve().then(() => ref.set(JSON.parse(JSON.stringify(P)))).then(() => setSync('Saved to your account'), () => setSync('Saved in this browser'))
    .finally(() => { writing = false; if (again) { again = false; push(); } }); }
function save() { P.updated = Date.now(); store(); clearTimeout(qt); qt = setTimeout(push, 1500); }
async function sync() {
  try {
    if (!window.claude || !window.claude.use) return;
    const db = await window.claude.use('db'); if (!db) return;
    const user = await window.claude.use('user'); const id = user && await user.id(); if (!id) return;
    const r = db.doc('data/users/' + id + '/progress');
    const snap = await Promise.race([r.get(), new Promise((_, j) => setTimeout(() => j(new Error('timeout')), 10000))]);
    ref = r;
    if (snap.exists) {
      const d = snap.data();
      if (d && d.v === 1 && (d.updated || 0) > (P.updated || 0)) {
        const L = P; P = Object.assign(fresh(), JSON.parse(JSON.stringify(d)));
        for (const k in L.best) P.best[k] = Math.max(P.best[k] || 0, L.best[k]);
        for (const k in L.days) P.days[k] = Math.max(P.days[k] || 0, L.days[k]);
        store(); if (!R || R.done) render();
      } else if ((P.updated || 0) > ((d && d.updated) || 0)) push();
    } else if (!(snap.metadata && snap.metadata.fromCache) && P.updated > 0) push();
    setSync('Saved to your account');
  } catch (e) { setSync('Saved in this browser'); }
}

function record(q, ok, ms) {
  const arr = P.sk[q.s] || (P.sk[q.s] = []);
  arr.push((ok ? 1 : -1) * Math.max(1, Math.round(ms))); if (arr.length > 30) arr.splice(0, arr.length - 30);
  P.n[q.s] = (P.n[q.s] || 0) + 1;
  const d = today(); P.days[d] = (P.days[d] || 0) + 1;
  const ks = Object.keys(P.days).sort(); while (ks.length > 120) delete P.days[ks.shift()];
  const i = P.miss.findIndex(m => m.q === q.q && m.s === q.s);
  if (ok) { if (i > -1) { P.miss[i].b++; if (P.miss[i].b >= 2) { P.miss.splice(i, 1); if (R) R.cleared = (R.cleared || 0) + 1; } } }
  else if (i > -1) P.miss[i].b = 0;
  else { const m = {s: q.s, q: q.q, a: q.a, w: q.w || (q.h ? [q.h] : []), b: 0}; for (const k of ['m', 'alts', 'chk', 'alt', 'u', 'hint', 'tol']) if (q[k]) m[k] = q[k]; P.miss.push(m); if (P.miss.length > 80) P.miss.shift(); }
  save();
}

/* ---------- Rounds ---------- */
let R = null, sel = null, scope = 'all', raf = 0, guard = 0;
const SCOPES = [{k: 'all', name: 'Everything you\'ve started'}].concat(ST.map((g, i) => ({k: 's' + i, name: g.name})));
const scopeName = k => (SCOPES.find(s => s.k === k) || SCOPES[0]).name;
const started = () => SK.filter(k => (P.sk[k.id] || []).length);
const sprintQ = () => { const pool = R.scope === 'all' ? (started().length ? started() : SK.filter(k => k.st === 0)) : SK.filter(k => 's' + k.st === R.scope); return newQ(pk(pool)); };
const cur = () => R.list[R.i];

function startTrain(id) {
  const sk = byId[id], list = []; for (let i = 0; i < 12; i++) list.push(newQ(sk));
  const others = started().filter(k => k.id !== id);
  if (others.length) {
    const w = others.map(k => 5 - stat(k.id).lvl), tot = w.reduce((a, b) => a + b, 0), slots = [3, 7, 10].slice(0, Math.min(3, others.length + 1));
    for (const pos of slots) { let r = Math.random() * tot, j = 0; while (r > w[j] && j < w.length - 1) { r -= w[j]; j++; } list[pos] = Object.assign(newQ(others[j]), {rv: 1}); }
  }
  P.miss.filter(m => m.s === id).slice(0, 2).forEach((m, j) => { list[[5, 9][j]] = Object.assign({}, m, {mb: 1}); });
  R = {mode: 'train', sid: id, lv0: stat(id).lvl, list, i: 0, res: [], input: ''}; sel = id; begin();
}
function startSprint() { R = {mode: 'sprint', scope, list: [], i: 0, res: [], input: '', end: Date.now() + 60000, score: 0}; R.list.push(sprintQ()); begin(); }
function startReview() {
  const items = P.miss.slice().sort((a, b) => a.b - b.b || Math.random() - .5).slice(0, 12).sort(() => Math.random() - .5);
  if (!items.length) return;
  R = {mode: 'review', list: items.map(m => Object.assign({}, m, {mb: 1})), i: 0, res: [], input: '', cleared: 0}; begin();
}
function begin() { R.t0 = performance.now(); R.fb = null; scrollTo(0, 0); render(); }
function resume() {
  if (R.fb && R.res[R.i]) { const r = R.res[R.i]; R.fbAt = 0; drawPlay(); paintFb(cur(), r.given, r.ms); return; }
  R.fb = null; R.input = ''; if (R.res[R.i]) R.i++;
  if (R.mode === 'sprint') { if (Date.now() >= R.end) return finish(); if (R.i >= R.list.length) R.list.push(sprintQ()); }
  else if (R.i >= R.list.length) return finish();
  R.t0 = performance.now(); render();
}
function quit() { cancelAnimationFrame(raf); R = null; render(); }

function submit(skip) {
  if (!R || R.done) return;
  if (R.fb) { next(); return; }
  if (!skip && !R.input) return;
  const q = cur(), ms = performance.now() - R.t0, given = skip ? '' : R.input, ok = !skip && right(q, parse(given, unitL(q))), fast = ok && ms <= goal(q.s) * 1000;
  record(q, ok, ms);
  R.res[R.i] = {ok, fast, ms, given};
  R.fb = ok ? 'ok' : 'miss'; R.fbAt = performance.now();
  if (R.mode === 'sprint') { if (ok) R.score++; R.paused = Date.now(); }
  if (!ok && R.mode === 'train' && !q.retry) R.list.splice(Math.min(R.i + 4, R.list.length), 0, Object.assign({}, q, {retry: 1, rv: 0}));
  paintFb(q, given, ms);
}
/* Only a press of Next (button or Enter) moves on. Nothing advances on a timer. */
function next() {
  if (!R || R.done || !R.fb) return;
  if (performance.now() - (R.fbAt || 0) < 350) return;
  if (R.paused) { R.end += Date.now() - R.paused; R.paused = 0; }
  R.i++; R.fb = null; R.input = '';
  if (R.mode === 'sprint') { if (Date.now() >= R.end) return finish(); if (R.i >= R.list.length) R.list.push(sprintQ()); }
  else if (R.i >= R.list.length) return finish();
  R.t0 = performance.now(); drawPlay();
}
function finish() {
  cancelAnimationFrame(raf); R.done = true; guard = Date.now() + 700;
  if (R.mode === 'sprint') { R.prev = P.best[R.scope] || 0; if (R.score > R.prev) P.best[R.scope] = R.score; save(); }
  scrollTo(0, 0); render();
}
function press(k) {
  if (!R || R.done) return;
  if (k === 'enter') return submit(false);
  if (k === 'skip') return submit(true);
  if (R.fb) return;
  let s = R.input; const hasU = /[KMB]$/.test(s);
  if (/^\d$/.test(k)) { if (hasU || s.replace(/[-.]/g, '').length >= 12) return; s += k; }
  else if (k === '.') { if (hasU || s.includes('.')) return; s += (s === '' || s === '-') ? '0.' : '.'; }
  else if ('KMB'.includes(k)) { if (hasU || !/\d\.?$/.test(s)) return; s = s.replace(/\.$/, '') + k; }
  else if (k === '-') s = s.startsWith('-') ? s.slice(1) : '-' + s;
  else if (k === 'del') s = s.slice(0, -1);
  R.input = s; paintAns();
}
function paintAns() { const e = $('#av'); if (e) e.textContent = R.input.replace('-', '−'); }
function paintFb(q, given, ms) {
  const a = $('#ans'), f = $('#fb'), G = goal(q.s); if (!a || !f) return;
  a.classList.add(R.fb === 'miss' ? 'no' : 'ok');
  const tt = $('#tt'); if (tt) tt.textContent = secs(ms);
  const ou = R.fb === 'miss' && given ? otherUnit(q, given) : null;
  const head = R.fb === 'miss' ? `<p class="no">${given ? 'Not ' + esc(given.replace('-', '−')) + '.' : 'Skipped.'} The answer is ${esc(fmtA(q))}.</p>`
    + (ou && right(q, ou.x) ? `<p class="small">${esc(given)} is the right amount, but written in ${ou.g}. This question asks for ${unitL(q)}, so convert it: ${esc(fmtA(q))}.</p>` : '') : `<p class="ok">Right · ${secs(ms)} <span class="small muted" style="font-weight:400">goal ${G} s</span></p>`;
  const pg = $('#pg'); if (pg) pg.classList.add('rev');
  const last = R.mode !== 'sprint' && R.i + 1 >= R.list.length;
  f.innerHTML = head + stepsHTML(q, R.fb === 'miss' ? 'How to solve it' : 'One way to solve it') + (R.fb === 'ok' ? '<p class="small muted">Compare these with how you did it. Any of them is fine; use the one that feels fastest.</p>' : '') +
    `<div class="nextbar"><button data-act="next" id="cont">${last ? 'See results' : 'Next question'}</button><span class="small muted">or press Enter${R.mode === 'sprint' ? '. The sprint clock is stopped while you read.' : ''}</span></div>`;
  drawDots();
}
function tick() {
  cancelAnimationFrame(raf); if (!R || R.done) return;
  if (R.mode === 'sprint') { const left = R.end - (R.paused || Date.now()); if (left <= 0 && !R.fb) return finish(); const c = $('#clock'), sl = Math.max(0, Math.ceil(left / 1000)); if (c) c.textContent = Math.floor(sl / 60) + ':' + String(sl % 60).padStart(2, '0'); }
  if (!R.fb) { const el = performance.now() - R.t0, G = goal(cur().s) * 1000, i = $('#tbi'), tt = $('#tt'), tb = $('.tb');
    if (i) i.style.width = Math.min(100, el / G * 100) + '%'; if (tt) tt.textContent = secs(el); if (tb) tb.classList.toggle('past', el > G); }
  raf = requestAnimationFrame(tick);
}

/* ---------- Views ---------- */
const KEYS = [['7'], ['8'], ['9'], ['K', 'u'], ['4'], ['5'], ['6'], ['M', 'u'], ['1'], ['2'], ['3'], ['B', 'u'], ['-', '', '−', 'Minus'], ['0'], ['.'], ['del', '', '⌫', 'Delete'], ['skip', 'sk2', 'Skip'], ['enter', 'ent', 'Enter']];
function drawDots() { const d = $('#dots'); if (!d || R.mode === 'sprint') return;
  d.innerHTML = R.list.map((x, i) => { const r = R.res[i]; return `<i class="${r ? (r.ok ? 'f' : 'x') : i === R.i ? 'c' : ''}"></i>`; }).join(''); }
function drawPlay() {
  const q = cur(), sk = byId[q.s];
  const title = R.mode === 'train' ? byId[R.sid].name : R.mode === 'sprint' ? 'Sprint · ' + scopeName(R.scope) : 'Clearing misses';
  const tag = q.retry ? 'Again: you missed this one earlier' : q.mb ? 'From your misses · ' + sk.name : q.rv ? 'Review · ' + sk.name : R.mode !== 'train' ? sk.name : '';
  main.innerHTML = `<section class="play"><div class="wrap">
    <div class="ptop"><div><b>${esc(title)}</b> <span class="muted">· ${R.mode === 'sprint' ? R.score + ' right' : `${R.i + 1} of ${R.list.length}`}</span></div>
    <div class="row">${R.mode === 'sprint' ? `<span class="clock" id="clock">1:00</span>` : ''}<button class="ghost sm" data-act="quit">Quit</button></div></div>
    <div class="dots" id="dots"></div>
    <div class="pg" id="pg"><div>
      <p class="tag">${esc(tag)}</p>
      <div class="q ${wordy(q.q)}" id="q" aria-live="polite">${esc(q.q)}</div>
      <div class="tb"><div class="tbar"><i id="tbi"></i></div><span id="tt">0.0 s</span><small>goal ${goal(q.s)} s</small></div>
      <div class="ans" id="ans" aria-label="Your answer"><span id="av"></span><span class="caret"></span></div>
      <p class="hint">${esc(hintOf(q))}</p>
      <div class="fb" id="fb" role="status"></div>
    </div><div class="padw">
      <div class="pad">${KEYS.map(([k, c, l, al]) => `<button type="button" class="${c || ''}" data-k="${k}"${al ? ` aria-label="${al}"` : ''}>${l || k}</button>`).join('')}</div>
      <p class="kb">Keyboard: digits, . and − · K, M, B for zeros · Backspace · Enter to answer, Enter again for the next question · Esc to quit</p>
    </div></div></div></section>`;
  if (R.mode === 'sprint') $('#dots').style.display = 'none'; else drawDots();
  paintAns(); tick();
}

function drawHome() {
  const r = rec(); if (!sel || !byId[sel]) sel = (r || SK[0]).id;
  const s = byId[sel], S = stat(s.id), idx = SK.indexOf(s), isRec = r && r.id === s.id, sm = newQ(s);
  const accN = SK.filter(k => stat(k.id).lvl >= 2).length, fastN = SK.filter(k => stat(k.id).lvl >= 3).length, autoN = SK.filter(k => stat(k.id).lvl === 4).length, td = P.days[today()] || 0, stk = streak();
  const title = !r ? 'Every skill is automatic. A daily sprint keeps it that way.' : isRec ? (S.len ? 'Next up: ' : 'Start here: ') + s.name : s.name;
  const rows = sk => { const t = stat(sk.id); return `<div class="sk${sk.id === sel ? ' cur' : ''}"><button class="link" data-act="sel" data-s="${sk.id}">${sk.name}</button>
    <span class="lv">${meter(t.lvl)}<span>${LV[t.lvl]}</span></span><span class="tm">${t.med ? secs(t.med) : '–'} <small>/ ${goal(sk.id)} s</small></span><span class="ac">${t.len ? Math.round(t.acc * 100) + '%' : '–'}</span>
    <button class="ghost sm" data-act="train" data-s="${sk.id}">Train</button></div>`; };
  main.innerHTML = `<section class="hero"><div class="wrap two"><div>
      <p class="kicker">${ST[s.st].name} · skill ${idx + 1} of ${SK.length}</p>
      <h1>${title}</h1>
      <p class="lead">${s.why}</p>
      <h3 style="margin-top:20px">${s.ways.length} ways to do it</h3>
      <ol class="ways">${s.ways.map(([n, h, e]) => `<li><div><b>${esc(n)}</b><span>${esc(h)}</span><code>${esc(e)}</code></div></li>`).join('')}</ol>
      <div class="row"><button data-act="train" data-s="${s.id}">Start a 12-question round</button>${!isRec && r ? `<button class="ghost" data-act="sel" data-s="${r.id}">Back to next up</button>` : ''}</div>
      <p class="small muted" style="margin-top:10px">Press Enter to start. After each answer, right or wrong, the solution and the other ways stay on screen until you press Next question.</p>
      <div class="mini">
        <div><span>Level</span><b>${meter(S.lvl)} <small>${LV[S.lvl]}</small></b></div>
        <div><span>Right, last 20</span><b>${S.len ? Math.round(S.acc * 100) + '%' : '–'}</b></div>
        <div><span>Median time</span><b>${S.med ? secs(S.med) : '–'}</b></div>
        <div><span>Goal · sharp</span><b>${goal(s.id)} s <small>· ${s.t} s</small></b></div>
      </div>
    </div><div class="panel">
      ${exOf(s).map(e => `<div class="ex"><h3>Worked example</h3><div class="exq${e.q.length > 22 ? ' w' : ''}">${esc(e.q)}</div><p class="exa">Answer: <b>${esc(fmtA(e))}</b></p>${stepsHTML(e)}</div>`).join('')}
      <div class="try"><div class="spread"><h3>Try one</h3><button class="ghost sm" data-act="another">Another one</button></div>
        <div class="sample${sm.q.length > 22 ? ' w' : ''}">${esc(sm.q)}</div>
        <details><summary>Show the answer and steps</summary><div class="sample-a">= ${esc(fmtA(sm))}</div>${stepsHTML(sm)}</details>
      </div>
    </div></div></section>
    <section class="band"><div class="wrap"><div class="stats">
      <div class="stat"><b class="hot">${accN}<small style="font-size:18px"> / ${SK.length}</small></b><span>Skills accurate</span></div>
      <div class="stat"><b>${fastN}</b><span>Fast</span></div>
      <div class="stat"><b>${autoN}</b><span>Automatic</span></div>
      <div class="stat"><b>${td}</b><span>Answered today</span></div>
      <div class="stat"><b>${stk}</b><span>Day streak (10+ a day)</span></div>
      <div class="stat"><b class="${P.miss.length ? 'warn' : ''}">${P.miss.length}</b><span>Misses to clear</span></div>
    </div></div></section>
    <section class="band"><div class="wrap">
      <h2>The path: five stages, ${SK.length} skills</h2>
      <p class="muted" style="max-width:76ch">Accuracy moves you along the path; the clock is there to watch. <b>Accurate</b>: 90% right over your last 20 answers, and the path moves you on. <b>Fast</b>: also a median time within the goal. <b>Automatic</b>: 95% right within the sharp time, which is interview speed. Every skill is open if you want to jump ahead, and rounds mix in a few questions from skills you've already practised.</p>
      ${ST.map((g, i) => { const ks = SK.filter(k => k.st === i), dn = ks.filter(k => stat(k.id).lvl >= 2).length;
        return `<div class="stage"><div class="spread"><h3>Stage ${i + 1} · ${g.name}</h3><span class="small muted">${dn} of ${ks.length} accurate</span></div><p class="small muted">${g.intro}</p>
        <div class="sk hd"><span>Skill</span><span>Level</span><span>Median / goal</span><span>Right</span><span></span></div>${ks.map(rows).join('')}</div>`; }).join('')}
    </div></section>
    <section class="band"><div class="wrap spread"><p class="small muted">Progress ${ref ? 'is saved to your account' : 'is saved in this browser'}. Version 4.</p><button class="danger sm" data-act="reset">Reset all progress</button></div></section>`;
}

function resTable(rows) {
  return `<div class="tw"><table class="stack"><thead><tr><th>Question</th><th>You</th><th>Answer</th><th>Time</th><th>Result</th></tr></thead><tbody>${rows.map(([q, r]) => `<tr>
    <td><span class="m" style="font-family:var(--mono)">${esc(q.q)}</span><details${r.ok ? '' : ' open'}><summary>${r.ok ? 'See the steps' : 'How to solve it'}</summary>${stepsHTML(q)}</details></td>
    <td class="m">${r.given ? esc(r.given.replace('-', '−')) : '–'}</td><td class="m">${esc(fmtA(q))}</td><td class="m">${secs(r.ms)}</td>
    <td class="${r.ok ? 'r-f' : 'r-x'}">${r.ok ? 'Right' : r.given ? 'Miss' : 'Skipped'}</td></tr>`).join('')}</tbody></table></div>`;
}
function drawResults() {
  if (R.mode === 'sprint') return drawSprintRes();
  const res = R.res.filter(Boolean), n = res.length, ok = res.filter(r => r.ok).length, inG = res.filter(r => r.fast).length;
  const times = res.filter(r => r.ok).map(r => r.ms).sort((a, b) => a - b), med = times.length ? times[Math.floor((times.length - 1) / 2)] : 0;
  const sid = R.mode === 'train' ? R.sid : null, sk = sid && byId[sid], S = sid && stat(sid), r = rec();
  let title, sub = '';
  if (R.mode === 'review') { title = `${R.cleared || 0} cleared, ${P.miss.length} still to clear.`; sub = 'A miss clears once you get it right twice.'; }
  else { title = ok === n ? `All ${n} right, median ${secs(med)}.` : `${ok} of ${n} right, median ${secs(med)}.`;
    sub = S.lvl > R.lv0 ? `Level up: ${LV[R.lv0]} → ${LV[S.lvl]}.` : S.lvl === 4 ? 'This skill is Automatic. Keep it there with sprints.' : S.len < 10 ? `The level is set from your last 20 answers (${S.len} so far). Keep going.` : S.acc < .9 ? 'Accuracy first. Open the steps on anything you missed below, then go again.' : S.lvl === 2 ? `Accurate, so the path moves you on. Your median is ${secs(S.med)} against a ${goal(sid)} s goal; speed comes with reps.` : `Fast. The next stretch is the ${sk.t} s sharp time for Automatic.`; }
  const nextBtn = sk && r && r.id !== sid ? `<button class="ghost" data-act="train" data-s="${r.id}">Next: ${r.name}</button>` : '';
  main.innerHTML = `<section class="hero"><div class="wrap">
    <p class="kicker">${R.mode === 'review' ? 'Clearing misses' : esc(sk.name)} · round complete</p>
    <h1>${title}</h1><p class="lead">${sub}</p>
    <div class="row" style="margin-top:20px">${R.mode === 'review' ? (P.miss.length ? `<button data-act="review">Review the next batch</button>` : '') : `<button data-act="train" data-s="${sid}">Go again</button>`}${nextBtn}<button class="ghost" data-act="home">Back to the path</button></div>
  </div></section>
  <section class="band"><div class="wrap"><div class="stats">
    <div class="stat"><b class="hot">${n ? Math.round(ok / n * 100) : 0}%</b><span>Right</span></div>
    <div class="stat"><b>${times.length ? secs(med) : '–'}</b><span>Median time${sk ? `, goal ${goal(sid)} s` : ''}</span></div>
    <div class="stat"><b>${inG}</b><span>Right within the goal time</span></div>
    ${S ? `<div class="stat"><b style="display:flex;gap:10px;align-items:center">${meter(S.lvl)}<span style="font:400 18px var(--sans)">${LV[S.lvl]}</span></b><span>Level now</span></div>` : ''}
  </div></div></section>
  <section class="band"><div class="wrap"><h2>Every question, with the steps</h2>${resTable(R.list.map((q, i) => [q, R.res[i]]).filter(x => x[1]))}</div></section>`;
}
function drawSprintRes() {
  const all = R.list.map((q, i) => [q, R.res[i]]).filter(x => x[1]), res = all.map(x => x[1]), times = res.filter(r => r.ok).map(r => r.ms).sort((a, b) => a - b);
  const med = times.length ? times[Math.floor((times.length - 1) / 2)] : 0, best = P.best[R.scope] || 0;
  main.innerHTML = `<section class="hero"><div class="wrap">
    <p class="kicker">Sprint · ${esc(scopeName(R.scope))}</p>
    <h1>${R.score} right in 60 seconds.</h1>
    <p class="lead">${R.score > R.prev ? (R.prev ? `New best. Your old best was ${R.prev}.` : 'First sprint on the board. Now beat it.') : `Your best here is ${best}.`}</p>
    <div class="row" style="margin-top:20px"><button data-act="sprint">Sprint again</button><button class="ghost" data-act="home">Back to the path</button></div>
  </div></section>
  <section class="band"><div class="wrap"><div class="stats">
    <div class="stat"><b class="hot">${R.score}</b><span>Right</span></div>
    <div class="stat"><b>${res.length - R.score}</b><span>Missed</span></div>
    <div class="stat"><b>${times.length ? secs(med) : '–'}</b><span>Median time</span></div>
    <div class="stat"><b>${times.length ? secs(times[0]) : '–'}</b><span>Fastest</span></div>
  </div></div></section>
  ${all.length ? `<section class="band"><div class="wrap"><h2>Every question, with the steps</h2>${resTable(all)}</div></section>` : ''}`;
}

function drawSprint() {
  const vals = SCOPES.map(s => P.best[s.k] || 0), mx = Math.max(1, ...vals);
  main.innerHTML = `<section class="hero"><div class="wrap two"><div>
      <p class="kicker">Sprint</p><h1>Sixty seconds of answering, as many right as you can.</h1>
      <p class="lead">Sixty seconds of answering time on mixed questions. After each answer you get the solution, and the clock stops until you press Next. Misses go to your review queue, and sprint answers count toward each skill's level.</p>
      <h3 style="margin-top:24px">What to draw from</h3>
      <div class="picks">${SCOPES.map(s => `<button class="pick" data-act="scope" data-k="${s.k}" aria-pressed="${s.k === scope}">${esc(s.name)}</button>`).join('')}</div>
      <button data-act="sprint">Start the sprint</button>
      <p class="small muted" style="margin-top:10px">Press Enter to start.</p>
    </div><div class="panel">
      <h3>Your bests</h3>
      <div class="bars">${SCOPES.map((s, i) => `<div class="br"><span>${esc(s.name)}</span><div class="tr"><div class="fl" style="width:${vals[i] / mx * 100}%"></div></div><b>${vals[i] || '–'}</b></div>`).join('')}</div>
      <p class="small muted" style="margin-top:12px">Train each stage to Accurate before sprinting it; the sprint is for speed, the rounds are for learning.</p>
    </div></div></section>`;
}

function drawMisses() {
  const M = P.miss;
  if (!M.length) { main.innerHTML = `<section class="hero"><div class="wrap"><p class="kicker">Misses</p><h1>Nothing to clear.</h1><p class="lead">Any question you get wrong lands here with its steps. It clears once you get it right twice.</p><button data-act="home">Back to the path</button></div></section>`; return; }
  main.innerHTML = `<section class="hero"><div class="wrap">
    <p class="kicker">Misses</p><h1>${M.length} question${M.length > 1 ? 's' : ''} to clear.</h1>
    <p class="lead">These are the exact questions you got wrong, with the steps. Read them, then review: each one clears once you get it right twice.</p>
    <div class="row" style="margin-top:16px"><button data-act="review">Review ${Math.min(12, M.length)} now</button></div>
  </div></section>
  <section class="band"><div class="wrap">${M.map((m, i) => `<div class="mi"><div><div class="meta">${esc(byId[m.s] ? byId[m.s].name : '')} · right ${m.b} of 2 times</div><div class="qq">${esc(m.q)} = ${esc(fmtA(m))}</div></div>
    <button class="ghost sm" data-act="drop" data-i="${i}" aria-label="Remove from misses">Remove</button><div class="wk">${stepsHTML(m)}</div></div>`).join('')}</div></section>`;
}

function drawSheet() {
  const FR = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [1, 6], [5, 6], [1, 7], [2, 7], [1, 8], [3, 8], [5, 8], [7, 8], [1, 9], [1, 11], [1, 12], [1, 16], [1, 20], [1, 25], [1, 40], [1, 50]];
  const li = (a, c) => `<ul class="rl${c ? ' ' + c : ''}">${a.map(([x, y, z]) => `<li><b>${x}</b><span>${y}${z ? `<code>${z}</code>` : ''}</span></li>`).join('')}</ul>`;
  main.innerHTML = `<section class="hero"><div class="wrap"><p class="kicker">Cheat sheet</p><h1>What to know by heart, so you never compute it.</h1>
    <p class="lead">Read it once a day until every line is recall. The drills test all of it.</p></div></section>
  <section class="band"><div class="wrap grid">
    <div class="sec"><h2>Fractions as percents</h2><div class="fr">${FR.map(([n, d]) => `<div><span>${n}/${d}</span><b>${pctS(n / d * 100)}%</b></div>`).join('')}</div></div>
    <div class="sec"><h2>Zeros</h2>${li([['K', 'Thousand: 1,000', '3 zeros'], ['M', 'Million: 1,000,000', '6 zeros'], ['B', 'Billion: 1,000,000,000', '9 zeros'], ['T', 'Trillion', '12 zeros'], ['K × K', 'M', 'thousand × thousand = million'], ['K × M', 'B', 'and M × M = T'], ['B ÷ M', 'K', 'and M ÷ K = K'], ['B ÷ K', 'M', '1B ÷ 1K = 1M'], ['Rule', 'Multiply the digits and add the zeros; divide the digits and subtract the zeros.']], 'm')}</div>
    <div class="sec"><h2>Percent moves</h2>${li([['10%', 'Move the decimal one place left', '10% of 340 = 34'], ['5%', 'Half of 10%', '5% of 340 = 17'], ['1%', 'Move the decimal two places', '1% of 340 = 3.4'], ['Swap', 'x% of y = y% of x', '8% of 25 = 25% of 8 = 2'], ['Change', '(new − old) ÷ old', '80 → 92: 12 ÷ 80 = 15%'], ['Points', 'A plain difference between two percents', '12% → 15% is +3 points, +25%'], ['Reverse', 'Divide by the multiplier', '150 after +25%: 150 ÷ 1.25 = 120'], ['Stacking', 'a + b + a × b ÷ 100', '+10% then +20% = 32%'], ['Revenue', 'Profit ÷ margin', '30 at a 20% margin → 150']])}</div>
    <div class="sec"><h2>Multiplier shortcuts</h2>${li([['× 5', '× 10 ÷ 2'], ['× 25', '× 100 ÷ 4'], ['× 125', '× 1,000 ÷ 8'], ['× 15', '× 10, plus half'], ['× 9', '× 10, minus once'], ['× 11', '× 10, plus once'], ['× 12', '× 10, plus double'], ['÷ 5', '× 2 ÷ 10'], ['÷ 25', '× 4 ÷ 100'], ['× 52', '× 50, plus × 2'], ['× 365', '× 300 + × 60 + × 5']], 'm')}</div>
    <div class="sec"><h2>Growth</h2>${li([['Rule of 72', 'Years to double ≈ 72 ÷ rate', '2% → 36 · 3% → 24 · 4% → 18 · 6% → 12 · 8% → 9 · 9% → 8 · 12% → 6 · 18% → 4 · 24% → 3'], ['Squares', '1.05² ≈ 1.10 · 1.1² = 1.21 · 1.15² ≈ 1.32 · 1.2² = 1.44 · 1.25² ≈ 1.56 · 1.5² = 2.25'], ['Cubes', '1.1³ ≈ 1.33 · 1.2³ ≈ 1.73']])}</div>
    <div class="sec"><h2>Time and scale anchors</h2>${li([['Year', '52 weeks · 12 months · 365 days'], ['Work', 'About 250 working days and 2,000 working hours a year (50 weeks × 40 hours)'], ['Hours', '8,760 in a year · 1,440 minutes in a day'], ['People', 'US about 340M, often rounded to 330M or 300M in cases · world about 8B'], ['Squares', '11² … 25²: 121, 144, 169, 196, 225, 256, 289, 324, 361, 400, 441, 484, 529, 576, 625']])}</div>
    <div class="sec"><h2>Habits that prevent mistakes</h2>${li([['Units', 'Say the unit with every number: "12 million customers", not "12".'], ['Zeros', 'Count the zeros before you say the answer.'], ['Rounding', 'Round one number up and the other down so the errors cancel, and say how far you rounded.'], ['Check', 'Compare with an anchor: is this bigger than the whole market? More than one per person?'], ['Pace', 'Talk through the setup, then compute in silence. Never compute while explaining.']])}</div>
  </div></section>`;
}

const route = () => { const h = GYM.sub(ID); return ['home', 'sprint', 'misses', 'sheet'].includes(h) ? h : 'home'; };
function render() {
  cancelAnimationFrame(raf);
  /* #math-skill-<id> opens the Train page on that skill; the address then settles back to #math-home. */
  const hs = GYM.sub(ID);
  if (hs.startsWith('skill-')) { if (byId[hs.slice(6)]) { sel = hs.slice(6); R = null; } try { history.replaceState(null, '', '#math-home'); } catch (e) { location.replace('#math-home'); } }
  const rt = route();
  if (GYM.on(ID)) {
    document.querySelectorAll('#nav a').forEach(a => a.getAttribute('href') === '#math-' + rt && !(R && !R.done) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const mc = document.getElementById('mc'); if (mc) mc.textContent = P.miss.length || '';
  }
  if (R) return R.done ? drawResults() : drawPlay();
  ({home: drawHome, sprint: drawSprint, misses: drawMisses, sheet: drawSheet})[rt]();
}

/* ---------- Events ---------- */
main.addEventListener('click', e => {
  const k = e.target.closest('[data-k]');
  if (k && k.closest('.pad')) { press(k.dataset.k); return; }
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act;
  if (a === 'train') startTrain(b.dataset.s);
  else if (a === 'sel') { sel = b.dataset.s; R = null; render(); scrollTo({top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); }
  else if (a === 'another') render();
  else if (a === 'quit') quit();
  else if (a === 'next') next();
  else if (a === 'home') { R = null; if (route() !== 'home') location.hash = 'math-home'; else render(); scrollTo(0, 0); }
  else if (a === 'sprint') { if (R && R.mode === 'sprint') scope = R.scope; startSprint(); }
  else if (a === 'scope') { scope = b.dataset.k; render(); }
  else if (a === 'review') startReview();
  else if (a === 'drop') { P.miss.splice(+b.dataset.i, 1); save(); render(); }
  else if (a === 'reset') $('#dlg').showModal();
});
$('#dno').addEventListener('click', () => $('#dlg').close());
$('#dyes').addEventListener('click', () => { P = fresh(); sel = null; save(); $('#dlg').close(); R = null; render(); });
document.getElementById('nav').addEventListener('click', e => { if (!GYM.on(ID)) return; const a = e.target.closest('a'); if (!a) return; if (R) R = null; if (a.getAttribute('href') === '#math-' + route()) { e.preventDefault(); render(); scrollTo(0, 0); } });
addEventListener('hashchange', () => { if (!GYM.on(ID)) return; if (R) R = null; render(); scrollTo(0, 0); });
document.addEventListener('keydown', e => {
  if (!GYM.on(ID) || e.metaKey || e.ctrlKey || e.altKey || $('#dlg').open) return;
  const K = e.key;
  if (R && !R.done) {
    let k = null;
    if (/^\d$/.test(K)) k = K; else if (K === '.') k = '.'; else if (/^[kmb]$/i.test(K)) k = K.toUpperCase(); else if (K === '-' || K === '−') k = '-';
    else if (K === 'Backspace') k = 'del'; else if (K === 'Enter') k = e.repeat ? null : 'enter'; else if (K === 'Escape') { quit(); return; }
    if (K === 'Enter' || k) e.preventDefault();
    if (k) { press(k); const btn = $(`.pad [data-k="${k}"]`); if (btn) { btn.classList.add('hit'); setTimeout(() => btn.classList.remove('hit'), 90); } }
    return;
  }
  if (K !== 'Enter' || e.repeat || Date.now() < guard || (document.activeElement && document.activeElement !== document.body)) return;
  e.preventDefault();
  if (R && R.done) { if (R.mode === 'train') startTrain(R.sid); else if (R.mode === 'sprint') startSprint(); else if (P.miss.length) startReview(); }
  else if (route() === 'home') startTrain(sel || (rec() || SK[0]).id);
  else if (route() === 'sprint') startSprint();
});

/* ---------- Boot: the shell calls start, with this workspace's part of a hot-reload snapshot ---------- */
function start(d) {
  d = d || {};
  if (d.P && d.P.v === 1 && (d.P.updated || 0) >= (P.updated || 0)) P = Object.assign(fresh(), d.P);
  if (d.sel && byId[d.sel]) sel = d.sel;
  if (d.scope) scope = d.scope;
  if (d.R && d.R.list && d.R.list.length && GYM.on(ID)) { R = d.R; resume(); } else render();
  sync();
}
GYM.add({
  id: ID, name: 'Case math gym', short: 'Math',
  what: 'Mental math for cases: zeros, percentages, growth, estimation and chained case math, until each one takes two or three seconds.',
  tabs: [['home', 'Train'], ['sprint', 'Sprint'], ['misses', 'Misses <span id="mc"></span>'], ['sheet', 'Cheat sheet']],
  start,
  /* A link to one skill, for other workspaces (Case business gym's "The math it uses"). */
  skillHref: name => { const s = SK.find(x => x.name === name); return s ? '#math-skill-' + s.id : '#math-home'; },
  snap: () => ({P, R: R && !R.done ? R : null, sel, scope}),
  leave() { cancelAnimationFrame(raf); R = null; },
  summary() {
    const st = SK.map(s => stat(s.id)), started = st.filter(x => x.len).length, fast = st.filter(x => x.lvl >= 3).length, k = streak(), r = rec();
    return {figs: [[started + ' of ' + SK.length, 'Skills started'], [fast, 'Fast or automatic'], [P.miss.length, 'Misses to clear', P.miss.length > 0], [k + (k === 1 ? ' day' : ' days'), 'Streak']],
      next: r ? r.name + ' (' + LV[stat(r.id).lvl] + ')' : ''};
  }
});
})();
