// Disegna le grafiche del montaggio (cornici con il testo di scena, cartello finale) come PNG, con i font e i colori del sito.
// Uso: node grafica.mjs <elenco.json>   Ogni voce: { out, W, H, tipo: 'cornice' | 'fine', card: [x, y, w, h], testo }
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const SITO = path.resolve('../../sito-web-rifacimento');
const u = (p) => 'file://' + encodeURI(path.join(SITO, p));
const FONT = `
@font-face{font-family:'Serif';font-style:normal;font-weight:380 650;src:url('${u('src/fonts/filo/serif-latino.woff2')}') format('woff2')}
@font-face{font-family:'Sans';font-style:normal;font-weight:400 700;src:url('${u('src/fonts/filo/sans-latino.woff2')}') format('woff2')}
html,body{margin:0;background:transparent}`;
const PROFONDO = '#141a3d', ORO = '#d2b072', CREMA = '#f8f3ea', INCHIOSTRO = '#1e2656', TESTO2 = '#454b6b', ORO_SCURO = '#9e7a35';

function cornice({ W, H, card, testo, sub, dove }) {
  if (sub !== undefined) return cornice2({ W, H, card, testo, sub, dove });
  const [x, y, w, h] = card; const r = 16; const q = W === H;
  const buco = `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  const sx = q ? 40 : 80, ty = q ? 838 : 916, fs_ = q ? 60 : 64;
  return `<!doctype html><meta charset="utf-8"><style>${FONT}
  .c{position:relative;width:${W}px;height:${H}px;overflow:hidden}
  svg{position:absolute;left:0;top:0}
  .riga{position:absolute;left:${sx}px;top:${ty}px;width:64px;height:3px;background:${ORO}}
  .t{position:absolute;left:${sx}px;top:${ty + 22}px;font:500 ${fs_}px/1.1 'Serif',Georgia,serif;color:#fff;letter-spacing:-0.012em;white-space:nowrap}
  </style><div class="c"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <path fill-rule="evenodd" fill="${PROFONDO}" d="M0 0H${W}V${H}H0Z ${buco}"/>
  <path fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2" d="${buco}"/></svg>
  ${testo ? `<div class="riga"></div><div class="t">${testo}</div>` : ''}</div>`;
}

// Versione con riga di spiegazione sotto il titolo e, a destra, dove siamo (Outlook, OneDrive, Dashboard).
function cornice2({ W, H, card, testo, sub, dove }) {
  const [x, y, w, h] = card; const r = 16;
  const buco = `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  return `<!doctype html><meta charset="utf-8"><style>${FONT}
  .c{position:relative;width:${W}px;height:${H}px;overflow:hidden}
  svg{position:absolute;left:0;top:0}
  .riga{position:absolute;left:80px;top:878px;width:64px;height:3px;background:${ORO}}
  .t{position:absolute;left:80px;top:896px;font:500 56px/1.1 'Serif',Georgia,serif;color:#fff;letter-spacing:-0.012em;white-space:nowrap}
  .s{position:absolute;left:80px;top:972px;font:400 31px/1.25 'Sans',system-ui,sans-serif;color:#d7daea;white-space:nowrap}
  .d{position:absolute;right:80px;top:912px;font:600 21px/1 'Sans',system-ui,sans-serif;color:${ORO};letter-spacing:.16em;text-transform:uppercase;white-space:nowrap}
  </style><div class="c"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <path fill-rule="evenodd" fill="${PROFONDO}" d="M0 0H${W}V${H}H0Z ${buco}"/>
  <path fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2" d="${buco}"/></svg>
  <div class="riga"></div><div class="t">${testo}</div><div class="s">${sub || ''}</div>${dove ? `<div class="d">${dove}</div>` : ''}</div>`;
}

// Terza versione: una sola frase grande sotto l'inquadratura, con sopra il luogo (Outlook, OneDrive, Dashboard).
function cornice3({ W, H, card, testo, dove }) {
  const [x, y, w, h] = card; const r = 14;
  const buco = `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  return `<!doctype html><meta charset="utf-8"><style>${FONT}
  .c{position:relative;width:${W}px;height:${H}px;overflow:hidden}
  svg{position:absolute;left:0;top:0}
  .d{position:absolute;left:${x}px;top:${y + h + 24}px;font:600 21px/1 'Sans',system-ui,sans-serif;color:${ORO};letter-spacing:.18em;text-transform:uppercase;white-space:nowrap}
  .t{position:absolute;left:${x}px;top:${y + h + 60}px;font:500 54px/1.15 'Sans',system-ui,sans-serif;color:#fff;letter-spacing:-0.012em;white-space:nowrap}
  </style><div class="c"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <path fill-rule="evenodd" fill="${PROFONDO}" d="M0 0H${W}V${H}H0Z ${buco}"/>
  <path fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2" d="${buco}"/></svg>
  <div class="d">${dove || ''}</div><div class="t">${testo}</div></div>`;
}
// Cartello con il titolo di scena, a tutto schermo.
function titolo({ W, H, testo }) {
  return `<!doctype html><meta charset="utf-8"><style>${FONT}
  .c{width:${W}px;height:${H}px;background:${PROFONDO};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px}
  .r{width:72px;height:3px;background:${ORO}}
  .t{font:500 108px/1.08 'Serif',Georgia,serif;color:#fff;letter-spacing:-0.015em;text-align:center;max-width:1560px}
  </style><div class="c"><div class="r"></div><div class="t">${testo}</div></div>`;
}
// Solo la scritta INNOVALEX su fondo crema: il montaggio la fa crescere.
function logo({ W, H }) {
  return `<!doctype html><meta charset="utf-8"><style>
  .c{width:${W}px;height:${H}px;background:${CREMA};display:flex;align-items:center;justify-content:center}
  img{width:${Math.round(W * 0.4)}px;height:auto}
  </style><div class="c"><img src="${u('public/brand/innovalex-logo.svg')}"></div>`;
}

function fine({ W, H }) {
  const q = W === H;
  return `<!doctype html><meta charset="utf-8"><style>${FONT}
  .c{position:relative;width:${W}px;height:${H}px;background:${CREMA};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
  img{width:${q ? 500 : 560}px;height:auto;display:block}
  .a{margin-top:${q ? 64 : 72}px;font:500 ${q ? 58 : 66}px/1.14 'Serif',Georgia,serif;color:${INCHIOSTRO};letter-spacing:-0.014em;max-width:${q ? 900 : 1500}px}
  .riga{margin-top:${q ? 40 : 44}px;width:72px;height:3px;background:${ORO_SCURO}}
  .b{margin-top:${q ? 34 : 36}px;font:500 ${q ? 32 : 34}px/1.3 'Sans',system-ui,sans-serif;color:${TESTO2}}
  </style><div class="c"><img src="${u('public/brand/innovalex-logo.svg')}">
  <div class="a">Tutto lo studio legale${q ? '<br>' : ' '}sotto il tuo controllo.</div><div class="riga"></div>
  <div class="b">Da un clic sulla mail al pagamento.</div></div>`;
}

// ---------- Verticale (reel, 1080×1920) ----------
// Luogo e frase sopra l'inquadratura, allineati in basso al loro spazio, così restano attaccati all'inquadratura.
function corniceV({ W, H, card, testo, dove }) {
  const [x, y, w, h] = card; const r = 22;
  const buco = `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  return `<!doctype html><meta charset="utf-8"><style>${FONT}
  .c{position:relative;width:${W}px;height:${H}px;overflow:hidden}
  svg{position:absolute;left:0;top:0}
  .b{position:absolute;left:${x + 16}px;width:${w - 32}px;top:250px;height:${y - 250 - 34}px;display:flex;flex-direction:column;justify-content:flex-end}
  .d{font:600 28px/1 'Sans',system-ui,sans-serif;color:${ORO};letter-spacing:.18em;text-transform:uppercase;white-space:nowrap}
  .t{margin-top:22px;font:600 64px/1.13 'Sans',system-ui,sans-serif;color:#fff;letter-spacing:-0.014em;text-wrap:balance}
  </style><div class="c"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <path fill-rule="evenodd" fill="${PROFONDO}" d="M0 0H${W}V${H}H0Z ${buco}"/></svg>
  <div class="b"><div class="d">${dove || ''}</div><div class="t">${testo}</div></div></div>`;
}
function titoloV({ W, H, testo }) {
  return `<!doctype html><meta charset="utf-8"><style>${FONT}
  .c{width:${W}px;height:${H}px;background:${PROFONDO};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;padding-bottom:120px;box-sizing:border-box}
  .r{width:84px;height:4px;background:${ORO}}
  .t{font:500 112px/1.08 'Serif',Georgia,serif;color:#fff;letter-spacing:-0.015em;text-align:center;max-width:920px;text-wrap:balance}
  </style><div class="c"><div class="r"></div><div class="t">${testo}</div></div>`;
}
function logoV({ W, H }) {
  return `<!doctype html><meta charset="utf-8"><style>
  .c{width:${W}px;height:${H}px;background:${CREMA};display:flex;align-items:center;justify-content:center}
  img{width:${Math.round(W * 0.56)}px;height:auto}
  </style><div class="c"><img src="${u('public/brand/innovalex-logo.svg')}"></div>`;
}
function fineV({ W, H }) {
  return `<!doctype html><meta charset="utf-8"><style>${FONT}
  .c{position:relative;width:${W}px;height:${H}px;background:${CREMA};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding-bottom:100px;box-sizing:border-box}
  img{width:640px;height:auto;display:block}
  .a{margin-top:84px;font:500 80px/1.12 'Serif',Georgia,serif;color:${INCHIOSTRO};letter-spacing:-0.014em;max-width:900px}
  .riga{margin-top:52px;width:84px;height:4px;background:${ORO_SCURO}}
  .b{margin-top:44px;font:500 40px/1.3 'Sans',system-ui,sans-serif;color:${TESTO2}}
  </style><div class="c"><img src="${u('public/brand/innovalex-logo.svg')}">
  <div class="a">Tutto lo studio legale<br>sotto il tuo controllo.</div><div class="riga"></div>
  <div class="b">Da un clic sulla mail al pagamento.</div></div>`;
}
const VERTICALI = { corniceV, titoloV, logoV, fineV };

const elenco = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const pagina = await browser.newPage({ deviceScaleFactor: 1 });
const tmp = path.resolve(path.dirname(process.argv[2]), '_grafica.html');
for (const g of elenco) {
  await pagina.setViewportSize({ width: g.W, height: g.H });
  if (VERTICALI[g.tipo]) fs.writeFileSync(tmp, VERTICALI[g.tipo](g)); else
  fs.writeFileSync(tmp, g.tipo === 'fine' ? fine(g) : g.tipo === 'titolo' ? titolo(g) : g.tipo === 'logo' ? logo(g) : g.tipo === 'cornice3' ? cornice3(g) : cornice(g));
  await pagina.goto('file://' + encodeURI(tmp)); await pagina.evaluate(() => document.fonts.ready); await pagina.waitForTimeout(150);
  await pagina.screenshot({ path: g.out, omitBackground: !['fine', 'titolo', 'logo', 'fineV', 'titoloV', 'logoV'].includes(g.tipo) });
}
fs.rmSync(tmp, { force: true });
await browser.close();
console.log('grafiche:', elenco.length);
