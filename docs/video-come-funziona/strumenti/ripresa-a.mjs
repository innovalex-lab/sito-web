// Ripresa A (scena 1): parte la mail di prova, arriva in Outlook, si apre.
import { collega } from './collega.mjs';
import { preparaRipresa } from './riprendi.mjs';
import fs from 'node:fs';
const OGG = 'Diffida ad adempiere Edilvetta';
const { browser, contesto } = await collega();
const o = contesto.pages().find((x) => x.url().includes('outlook.cloud.microsoft'));
const righe = () => o.locator('[role=listbox] [role=option]', { hasText: OGG }).count();
await o.bringToFront(); const prima = await righe();
// 1. invio dalla casella mittente (scheda di sola composizione)
const testo = fs.readFileSync('../dati-prova/testo-mail-prova.txt', 'utf8').trim();
const g = await contesto.newPage();
await g.goto('https://mail.google.com/mail/u/0/?view=cm&fs=1&tf=1&to=' + encodeURIComponent('INNOVALEX@innovalexai.it') + '&su=' + encodeURIComponent(OGG) + '&body=' + encodeURIComponent(testo), { waitUntil: 'domcontentloaded' });
await g.waitForTimeout(5000);
await g.locator('input[type=file][name=Filedata]').first().setInputFiles(['../dati-prova/scan_0042.pdf', '../dati-prova/IMG_2231.jpg']);
for (let i = 0; i < 40; i++) { await g.waitForTimeout(1000); if (await g.locator('input[name=attach]').count() >= 2) break; }
// 2. Outlook in primo piano e registrazione prima che la mail arrivi
await o.bringToFront();
const r = await preparaRipresa(o, contesto, 'A-arrivo');
await r.vai(1180, 640, 0);
await g.bringToFront(); await g.getByRole('button', { name: /^Invia/ }).first().click(); await g.waitForTimeout(1500);
await o.bringToFront(); await o.waitForTimeout(600); await r.cursore();
await r.inizia(); const t0 = Date.now(); console.log('Inviata alle', new Date().toLocaleTimeString('it-IT'));
let arrivata = false;
for (let i = 0; i < 240; i++) { await o.waitForTimeout(1000); if (await righe() > prima) { arrivata = true; break; } if (i === 12) await g.close().catch(() => {}); }
console.log('Arrivata:', arrivata, 'dopo', Math.round((Date.now() - t0) / 1000), 's');
if (arrivata) {
  await r.pausa(1800);
  await r.clic(o.locator('[role=listbox] [role=option]', { hasText: OGG }).first(), { dopo: 3500 });
  await r.muovi(1150, 700, 900); await r.pausa(1500);
}
fs.writeFileSync('../riprese/A-arrivo-tempi.json', JSON.stringify({ attesaArrivo: (Date.now() - t0) / 1000 }));
await r.finisci(); await r.chiudi(); await g.close().catch(() => {});
await o.screenshot({ path: '../riprese/A-arrivo-fine.png' });
await browser.close();
