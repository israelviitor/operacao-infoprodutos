// Converte cada ../final/<peca>.html em ../final/<peca>.pdf (CSS de impressão do próprio HTML).
// Uso: NODE_PATH=$(npm root -g) node gerar-pdf-pecas.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const pecas = require('./pecas.json');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const x of pecas) {
    const f = path.join(__dirname, '..', 'final', x.slug + '.html');
    await p.goto('file://' + f, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const out = f.replace(/\.html$/, '.pdf');
    await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log(x.slug + '.pdf', Math.round(fs.statSync(out).size / 1024) + ' KB');
  }
  await b.close();
})();
