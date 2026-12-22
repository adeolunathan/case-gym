/* Makes the cheat sheet PDFs in ../biz/sheets from Case business gym's download preview, so each PDF matches what the preview shows.
   Two styles: clean type (decline.pdf) and handwritten (decline-hand.pdf), plus all.pdf and all-hand.pdf with every sheet.
   Run from the app folder: node tools/make-pdfs.js
   Needs Playwright with Chromium. It loads IBM Plex and Patrick Hand from Google Fonts; without a network the PDFs use fallback fonts. */
const path = require('path'), fs = require('fs');
const {chromium} = require('playwright');
const MAX = 256 * 96 / 25.4; // the 256 mm of height that A4 and US Letter both have room for, in CSS pixels

(async () => {
  const dir = path.join(__dirname, '..'), out = path.join(dir, 'biz', 'sheets');
  fs.mkdirSync(out, {recursive: true});
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('file://' + path.join(dir, 'index.html') + '#biz-sheets'); await page.waitForSelector('.shr');
  const ids = await page.evaluate(() => [...document.querySelectorAll('.shr a.nm')].map(a => a.getAttribute('href').replace('#biz-sheet-', '')));
  await page.emulateMedia({media: 'print', colorScheme: 'light'});
  let bad = 0;
  for (const style of ['clean', 'hand']) {
    for (const id of [...ids, 'all']) {
      await page.evaluate(h => { location.hash = h; }, 'biz-print-' + id);
      await page.waitForSelector('.paper');
      await page.locator(`button[data-act=style][data-v=${style}]`).dispatchEvent('click');
      await page.waitForSelector(style === 'hand' ? '.paper.hand' : '.paper:not(.hand)');
      await page.evaluate(() => document.fonts.ready);
      const fonts = await page.evaluate(f => document.fonts.check(f), style === 'hand' ? '16px "Patrick Hand"' : '16px "IBM Plex Sans"');
      const over = await page.evaluate(max => [...document.querySelectorAll('.paper')].filter(p => p.scrollHeight > p.clientHeight + 1 || p.querySelector('.sheet').offsetHeight > max)
        .map(p => p.querySelector('h1').textContent + ' (' + Math.round(p.querySelector('.sheet').offsetHeight * 25.4 / 96) + ' mm)'), MAX);
      const file = id + (style === 'hand' ? '-hand' : '') + '.pdf';
      await page.pdf({path: path.join(out, file), preferCSSPageSize: true, printBackground: true});
      const pages = (fs.readFileSync(path.join(out, file), 'latin1').match(/\/Type\s*\/Page\b/g) || []).length;
      const want = id === 'all' ? ids.length : 1;
      if (over.length || pages !== want) bad++;
      console.log(file.padEnd(17), String(pages).padStart(2), pages === 1 ? 'page ' : 'pages', over.length ? 'TOO LONG: ' + over.join(', ') : '', fonts ? '' : '(fallback font)');
    }
  }
  await browser.close();
  if (errs.length) { console.log('Page errors:', errs); bad++; }
  console.log(bad ? 'Some sheets need trimming.' : 'Every sheet fits on one page, in both styles.');
  process.exit(bad ? 1 : 0);
})();
