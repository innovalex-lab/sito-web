// Immagini per Google e per la condivisione, dalle sorgenti del sito. Si rilancia a mano quando cambiano logo, foto o titolo.
// uso: node scripts/immagini-seo.mjs        (tutte)
//      node scripts/immagini-seo.mjs og     (solo l'immagine di condivisione: icone e logo restano come sono)
//   public/og-innovalex.jpg        1200 × 630: foto della prima schermata, titolo, logo su riquadro chiaro
//                                  (non esiste una versione del logo per fondo scuro)
//   public/brand/innovalex-logo.png 1200 px, fondo bianco, per i dati strutturati
//   public/apple-touch-icon.png    180 × 180, fondo trasparente, da scripts/sorgenti/favicon-1024.png
//   public/favicon.ico             16, 32 e 48 px, fondo trasparente, dalla stessa sorgente (il file di Federico, 2045 × 2048,
//                                  portato a 1024 × 1024 con una colonna trasparente)
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, statSync } from 'node:fs';

const radice = new URL('..', import.meta.url);
const dati = (file, tipo) => `data:${tipo};base64,${readFileSync(new URL(file, radice)).toString('base64')}`;
// Dal 16/12/2026 la foto della prima schermata nuova (le 18:30), con lo stesso gradiente della pagina
const foto = dati('public/hero-1830.jpeg', 'image/jpeg');
const logo = dati('public/brand/innovalex-logo.svg', 'image/svg+xml');
const favicon = dati('scripts/sorgenti/favicon-1024.png', 'image/png');
const serif = dati('src/fonts/filo/serif-latino.woff2', 'font/woff2');

const browser = await chromium.launch();
async function scatta(html, w, h, opzioni) {
  const pagina = await browser.newPage({ viewport: { width: w, height: h } });
  await pagina.setContent(`<!doctype html><meta charset="utf-8"><style>*{margin:0;box-sizing:border-box}</style>${html}`);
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

// Stessa velatura blu della prima schermata, più piena a sinistra dove sta il testo
const og = await scatta(
  `<style>
    @font-face { font-family: 'Filo Serif'; font-weight: 380 650; src: url('${serif}') format('woff2'); }
    body { position: relative; width: 1200px; height: 630px; overflow: hidden; background: #141a3d; }
    .foto { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: right center; }
    .velo { position: absolute; inset: 0; background: linear-gradient(90deg, #141a3d 0%, #141a3d 45%, rgba(20, 26, 61, 0.85) 60%, rgba(20, 26, 61, 0) 90%); }
    .logo { position: absolute; left: 72px; top: 64px; padding: 14px 20px; border-radius: 4px; background: #fff; }
    .logo img { display: block; width: 250px; height: auto; }
    h1 { position: absolute; left: 72px; bottom: 72px; width: 620px; font: 600 54px/1.16 'Filo Serif', Georgia, serif; letter-spacing: -0.005em; color: #fff; text-wrap: balance; }
  </style>
  <img class="foto" src="${foto}"><div class="velo"></div><div class="logo"><img src="${logo}"></div>
  <h1>Tu fai solo l’avvocato.<br>Al resto ci pensa<br>INNOVALEX.</h1>`,
  1200,
  630,
  { type: 'jpeg', quality: 84 },
);
salva('public/og-innovalex.jpg', og);
if (process.argv[2] === 'og') {
  await browser.close();
  process.exit(0);
}

salva('public/brand/innovalex-logo.png', await scatta(`<body style="background:#fff"><img src="${logo}" style="display:block;width:1200px;height:366px">`, 1200, 366, { type: 'png' }));

const icona = (lato, fondo) => scatta(`<body style="background:${fondo}"><img src="${favicon}" style="display:block;width:${lato}px;height:${lato}px">`, lato, lato, { type: 'png', omitBackground: true });
salva('public/apple-touch-icon.png', await icona(180, 'transparent'));

// ICO con le immagini PNG dentro (formato accettato da tutti i browser)
const lati = [16, 32, 48];
const png = [];
for (const l of lati) png.push(await icona(l, 'transparent'));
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
  testa.writeUInt32LE(png[i].length, o + 8);
  testa.writeUInt32LE(da, o + 12);
  da += png[i].length;
});
salva('public/favicon.ico', Buffer.concat([testa, ...png]));
await browser.close();
