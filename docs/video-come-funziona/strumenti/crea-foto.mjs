// Crea dati-prova/IMG_2231.jpg: la "foto" della busta della raccomandata di Edilvetta, appoggiata su una scrivania.
// Dati inventati. Uso: node crea-foto.mjs [AAAA-MM-GG]   (data del timbro; senza argomento: ieri)
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const qui = path.dirname(fileURLToPath(import.meta.url));
const uscita = path.join(qui, '..', 'dati-prova', 'IMG_2231.jpg');
const data = process.argv[2] ? new Date(process.argv[2] + 'T12:00:00') : new Date(Date.now() - 24 * 3600 * 1000);
const g = data.toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '.');
const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>
  html, body { margin: 0; }
  body { width: 1600px; height: 1200px; overflow: hidden; position: relative;
    background: radial-gradient(ellipse at 30% 20%, #8a6a4a 0%, #6b4f36 45%, #4a3524 100%); }
  .venatura { position: absolute; inset: 0; background: repeating-linear-gradient(92deg, rgba(0,0,0,.05) 0 3px, rgba(255,255,255,.03) 3px 9px, rgba(0,0,0,.02) 9px 22px); }
  .busta { position: absolute; left: 190px; top: 250px; width: 1180px; height: 640px; background: linear-gradient(170deg, #f7f4ec, #ebe6d9); transform: rotate(-4deg);
    box-shadow: 18px 26px 50px rgba(0,0,0,.45); font-family: 'Courier New', monospace; color: #26262e; }
  .mitt { position: absolute; left: 60px; top: 50px; font: 600 26px Arial, sans-serif; line-height: 1.35; }
  .mitt small { display: block; font-weight: 400; font-size: 21px; color: #44444e; }
  .etichetta { position: absolute; right: 70px; top: 50px; width: 400px; border: 3px solid #b3261e; color: #b3261e; padding: 14px 18px; font: 700 30px Arial, sans-serif; text-align: center; transform: rotate(1.5deg); }
  .etichetta small { display: block; font: 400 20px 'Courier New', monospace; color: #26262e; margin-top: 8px; letter-spacing: .08em; }
  .barre { height: 54px; margin-top: 10px; background: repeating-linear-gradient(90deg, #1b1b22 0 4px, transparent 4px 7px, #1b1b22 7px 9px, transparent 9px 15px, #1b1b22 15px 21px, transparent 21px 24px); }
  .dest { position: absolute; left: 520px; top: 330px; font-size: 36px; line-height: 1.45; }
  .dest b { font-size: 42px; }
  .timbro { position: absolute; left: 110px; top: 360px; width: 230px; height: 230px; border: 5px solid rgba(25,35,90,.6); border-radius: 50%; transform: rotate(-17deg);
    display: flex; flex-direction: column; align-items: center; justify-content: center; font: 700 26px Arial, sans-serif; color: rgba(25,35,90,.65); line-height: 1.3; }
  .timbro span { font-size: 34px; }
  .luce { position: absolute; inset: 0; background: linear-gradient(115deg, rgba(255,255,255,.16) 0%, rgba(255,255,255,0) 35%, rgba(0,0,0,.22) 100%); }
</style></head><body><div class="venatura"></div>
  <div class="busta">
    <div class="mitt">Edilvetta Costruzioni Spa<small>Via dei Cantieri 18, Roma</small></div>
    <div class="etichetta">RACCOMANDATA A.R.<small>15007 4418 229-6</small><div class="barre"></div></div>
    <div class="timbro">ROMA<span>${g}</span>CONSEGNATA</div>
    <div class="dest">Spett.le<br><b>Rossi Srl</b><br>Via delle Officine 7<br>Roma</div>
  </div><div class="luce"></div></body></html>`;
const browser = await chromium.launch();
const pagina = await browser.newPage({ viewport: { width: 1600, height: 1200 } });
await pagina.setContent(html);
await pagina.screenshot({ path: uscita, type: 'jpeg', quality: 82 });
await browser.close();
console.log('Creato', uscita, 'con timbro del', g);
