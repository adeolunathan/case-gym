/* Makes the one-page cheat sheet PDFs in ../sheets from the app itself, so the PDFs always match the sheets on screen.
   Run from the case-biz folder: node tools/make-pdfs.js
   Needs Playwright with Chromium. It loads IBM Plex from Google Fonts; without a network it falls back to Arial. */
const path = require('path'), fs = require('fs');
const {chromium} = require('playwright');

(async () => {
  const dir = path.join(__dirname, '..'), out = path.join(dir, 'sheets');
  fs.mkdirSync(out, {recursive: true});
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.emulateMedia({media: 'print', colorScheme: 'light'});
  const url = 'file://' + path.join(dir, 'index.html');
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto(url + '#sheets'); await page.waitForSelector('.shr');
  const ids = await page.evaluate(() => [...document.querySelectorAll('.shr a.nm')].map(a => a.getAttribute('href').slice(7)));
  let bad = 0;
  const make = async (hash, file) => {
    await page.evaluate(h => { location.hash = h; }, hash);
    await page.waitForSelector('.sheet');
    await page.evaluate(() => document.fonts.ready);
    /* A sheet is cut to one page in print, so check that nothing is hidden. */
    const over = await page.evaluate(() => [...document.querySelectorAll('.sheet')].filter(s => s.scrollHeight > s.clientHeight + 1).map(s => s.querySelector('h1').textContent + ' (' + Math.round(s.scrollHeight / 3.78) + 'mm)'));
    const fonts = await page.evaluate(() => document.fonts.check('12px "IBM Plex Sans"'));
    await page.pdf({path: path.join(out, file), preferCSSPageSize: true, printBackground: true});
    const pages = (fs.readFileSync(path.join(out, file), 'latin1').match(/\/Type\s*\/Page\b/g) || []).length;
    const want = hash === 'sheets-all' ? ids.length : 1;
    if (over.length || pages !== want) bad++;
    console.log(file.padEnd(12), pages + (pages === 1 ? ' page ' : ' pages'), over.length ? 'TOO LONG: ' + over.join(', ') : '', fonts ? '' : '(fallback font)');
  };
  for (const id of ids) await make('sheet-' + id, id + '.pdf');
  await make('sheets-all', 'all.pdf');
  await browser.close();
  if (errs.length) { console.log('Page errors:', errs); bad++; }
  console.log(bad ? 'Some sheets need trimming.' : 'Every sheet fits on one page.');
  process.exit(bad ? 1 : 0);
})();
