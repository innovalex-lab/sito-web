// Immagini ufficiali per brand, SEO, favicon e condivisione Open Graph.
// Esporta tutti i file raster dai 5 SVG ufficiali in public/brand/ preservando la trasparenza.
// uso: node scripts/immagini-seo.mjs        (tutti gli asset + api/_logo.js)
//      node scripts/immagini-seo.mjs og     (solo og-innovalex.jpg e og-audit.jpg)
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, statSync } from 'node:fs';

const radice = new URL('..', import.meta.url);
const dati = (file, tipo) => `data:${tipo};base64,${readFileSync(new URL(file, radice)).toString('base64')}`;

const fotoHero = dati('public/hero-1830.jpeg', 'image/jpeg');
const fotoAudit = dati('public/audit-mockup.jpeg', 'image/jpeg');
const logoChiaro = dati('public/brand/innovalex-logo.svg', 'image/svg+xml');
const logoScuro = dati('public/brand/innovalex-logo-dark.svg', 'image/svg+xml');
const markChiaro = dati('public/brand/innovalex-mark.svg', 'image/svg+xml');
const markScuro = dati('public/brand/innovalex-mark-dark.svg', 'image/svg+xml');
const faviconSvg = dati('public/brand/favicon.svg', 'image/svg+xml');
const interFont = dati('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', 'font/woff2');

const browser = await chromium.launch();
async function scatta(html, w, h, opzioni) {
  const pagina = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await pagina.setContent(`<!doctype html><meta charset="utf-8"><style>*{margin:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;background:transparent;overflow:hidden}</style>${html}`);
  await pagina.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode()));
  });
  const b = await pagina.screenshot(opzioni);
  await pagina.close();
  return b;
}

const salva = (file, b) => {
  writeFileSync(new URL(file, radice), b);
  console.log(`${file}: ${(statSync(new URL(file, radice)).size / 1024).toFixed(1)} KB`);
};

// 1. Open Graph Home (1200 x 630) — palette Antracite #121214 -> Porpora #610017 + Oro Ambra #D4A037
const ogHome = await scatta(
  `<style>
    @font-face { font-family: 'Inter Variable'; font-weight: 100 900; src: url('${interFont}') format('woff2-variations'); }
    body { position: relative; background: #121214; font-family: 'Inter Variable', system-ui, sans-serif; }
    .foto { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: right center; }
    .velo { position: absolute; inset: 0; background: linear-gradient(105deg, #121214 0%, #260009 34%, rgba(97, 0, 23, 0.90) 54%, rgba(97, 0, 23, 0.30) 74%, rgba(97, 0, 23, 0) 92%); }
    .logo { position: absolute; left: 72px; top: 64px; }
    .logo img { display: block; width: 320px; height: auto; }
    .eyebrow { position: absolute; left: 72px; bottom: 268px; font: 500 16px/1.4 ui-monospace, Menlo, monospace; letter-spacing: 0.14em; text-transform: uppercase; color: #D4A037; }
    h1 { position: absolute; left: 72px; bottom: 72px; width: 640px; font: 600 54px/1.12 'Inter Variable', system-ui, sans-serif; letter-spacing: -0.025em; color: #FAF7F2; }
    h1 .lex { color: #D4A037; }
  </style>
  <img class="foto" src="${fotoHero}">
  <div class="velo"></div>
  <div class="logo"><img src="${logoScuro}"></div>
  <p class="eyebrow">UN UNICO SOFTWARE PER LO STUDIO LEGALE</p>
  <h1>Tu fai solo l’avvocato.<br>Al resto ci pensa<br>INNOVA<span class="lex">LEX</span>.</h1>`,
  1200,
  630,
  { type: 'jpeg', quality: 86 },
);
salva('public/og-innovalex.jpg', ogHome);

// 2. Open Graph /audit (1200 x 630) — palette Antracite -> Porpora + mockup guida stampata
const ogAudit = await scatta(
  `<style>
    @font-face { font-family: 'Inter Variable'; font-weight: 100 900; src: url('${interFont}') format('woff2-variations'); }
    body { position: relative; background: #121214; font-family: 'Inter Variable', system-ui, sans-serif; }
    .foto { position: absolute; top: 0; right: 0; width: 64%; height: 100%; object-fit: cover; object-position: center; }
    .velo { position: absolute; inset: 0; background: linear-gradient(105deg, #121214 0%, #260009 38%, rgba(97, 0, 23, 0.90) 52%, rgba(97, 0, 23, 0.25) 72%, rgba(97, 0, 23, 0) 90%); }
    .logo { position: absolute; left: 72px; top: 64px; }
    .logo img { display: block; width: 290px; height: auto; }
    .eyebrow { position: absolute; left: 72px; bottom: 268px; font: 500 16px/1.4 ui-monospace, Menlo, monospace; letter-spacing: 0.14em; text-transform: uppercase; color: #D4A037; }
    h1 { position: absolute; left: 72px; bottom: 72px; width: 600px; font: 600 48px/1.14 'Inter Variable', system-ui, sans-serif; letter-spacing: -0.025em; color: #FAF7F2; }
    h1 .oro { color: #D4A037; }
  </style>
  <img class="foto" src="${fotoAudit}">
  <div class="velo"></div>
  <div class="logo"><img src="${logoScuro}"></div>
  <p class="eyebrow">GUIDA PRATICA GRATUITA · PDF</p>
  <h1>L’Audit delle 18:30:<br><span class="oro">le 7 attività che ti tengono in studio fino a sera.</span></h1>`,
  1200,
  630,
  { type: 'jpeg', quality: 86 },
);
salva('public/og-audit.jpg', ogAudit);

if (process.argv[2] === 'og') {
  await browser.close();
  process.exit(0);
}

// 3. Loghi PNG ad alta risoluzione con trasparenza (1700 x 280)
const logoPng = await scatta(`<img src="${logoChiaro}" style="display:block;width:1700px;height:280px">`, 1700, 280, { type: 'png', omitBackground: true });
salva('public/brand/innovalex-logo.png', logoPng);

const logoDarkPng = await scatta(`<img src="${logoScuro}" style="display:block;width:1700px;height:280px">`, 1700, 280, { type: 'png', omitBackground: true });
salva('public/brand/innovalex-logo-dark.png', logoDarkPng);

// Aggiorna api/_logo.js per il PDF del calcolatore ROI
const moduloLogo = `// Logo di INNOVALEX (public/brand/innovalex-logo.png, 1700x280, trasparente) per il PDF del calcolo (api/_calcolo.js).\n// Rigenerato automaticamente da scripts/immagini-seo.mjs.\nmodule.exports = '${logoPng.toString('base64')}';\n`;
writeFileSync(new URL('api/_logo.js', radice), moduloLogo);
console.log(`api/_logo.js: ${(statSync(new URL('api/_logo.js', radice)).size / 1024).toFixed(1)} KB`);

// 4. Mark PNG 512 x 512 trasparenti
salva('public/brand/innovalex-mark.png', await scatta(`<img src="${markChiaro}" style="display:block;width:512px;height:512px">`, 512, 512, { type: 'png', omitBackground: true }));
salva('public/brand/innovalex-mark-dark.png', await scatta(`<img src="${markScuro}" style="display:block;width:512px;height:512px">`, 512, 512, { type: 'png', omitBackground: true }));

// 5. Favicon PNG e Apple Touch Icon da public/brand/favicon.svg
const icona = (lato) => scatta(`<img src="${faviconSvg}" style="display:block;width:${lato}px;height:${lato}px">`, lato, lato, { type: 'png', omitBackground: true });
const png32 = await icona(32);
const png180 = await icona(180);
salva('public/brand/favicon-32.png', png32);
salva('public/brand/favicon-180.png', png180);
salva('public/apple-touch-icon.png', png180);

// 6. Multi-size favicon.ico (16, 32, 48 px) da public/brand/favicon.svg
const lati = [16, 32, 48];
const pngIco = [];
for (const l of lati) pngIco.push(l === 32 ? png32 : await icona(l));
const testa = Buffer.alloc(6 + 16 * lati.length);
testa.writeUInt16LE(1, 2);
testa.writeUInt16LE(lati.length, 4);
let da = testa.length;
lati.forEach((l, i) => {
  const o = 6 + 16 * i;
  testa.writeUInt8(l, o);
  testa.writeUInt8(l, o + 1);
  testa.writeUInt16LE(1, o + 4);
  testa.writeUInt16LE(32, o + 6);
  testa.writeUInt32LE(pngIco[i].length, o + 8);
  testa.writeUInt32LE(da, o + 12);
  da += pngIco[i].length;
});
salva('public/favicon.ico', Buffer.concat([testa, ...pngIco]));

await browser.close();
