// Converte html/guia-50-mensagens-pdf.html em ../final/guia-50-mensagens.pdf
// Uso: NODE_PATH=$(npm root -g) node gerar-pdf-guia.js
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'html', 'guia-50-mensagens-pdf.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(__dirname, '..', 'final', 'guia-50-mensagens.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close(); console.log('ok');
})();
