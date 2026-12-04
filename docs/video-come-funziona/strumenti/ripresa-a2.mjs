// Ripresa A2 (scena 1): lista "Da leggere" vuota, parte la mail di prova, arriva in Outlook, si apre.
// Stesse impostazioni delle riprese buone: finestra vera, 1392 punti, scala 2.
import fs from 'node:fs';
import { collega } from './collega.mjs';
import { preparaRipresa } from './riprendi.mjs';
const OGG = 'Re: Bozza di ricorso per decreto ingiuntivo Edilvetta'; const CHIAVE = 'Bozza di ricorso';
const { browser, contesto } = await collega();
for (const p of contesto.pages()) if (/mail\.google\.com/.test(p.url()) && /Scrivi/.test(await p.title())) await p.close();
const o = contesto.pages().find((x) => x.url().includes('outlook.cloud.microsoft')); await o.bringToFront();
// le mail di prova ancora da leggere si aprono (così risultano lette e il filtro le toglie), poi si ricarica
await o.goto('https://outlook.cloud.microsoft/mail/', { waitUntil: 'domcontentloaded' }).catch(() => {}); await o.waitForTimeout(7000);
for (const h of ['11:02', '18:49']) { const m = o.locator('[role=listbox] [role=option]', { hasText: 'Diffida ad adempiere' }).filter({ hasText: h }).first(); if (await m.count()) { await m.click().catch(() => {}); await o.waitForTimeout(2500); } }
await o.goto('https://outlook.cloud.microsoft/mail/', { waitUntil: 'domcontentloaded' }).catch(() => {}); await o.waitForTimeout(7000);
const r = await preparaRipresa(o, contesto, 'A2-arrivo', { larghezza: 1392, scala: 2 });
const tempi = {}; let t0 = Date.now(); const segna = (n) => { tempi[n] = +((Date.now() - t0) / 1000).toFixed(2); console.log('  ', n, tempi[n]); };
try {
  const chiudi = o.locator('button[aria-label="Chiudi riquadro dei componenti aggiuntivi"]').first(); if (await chiudi.count()) { await chiudi.click().catch(() => {}); await o.waitForTimeout(800); }
  // filtro "Da leggere"
  if (!(await o.locator('button[aria-label="Da leggere"]').count())) {
    await o.locator('button[aria-label^="Filtr"]').first().click(); await o.waitForTimeout(900);
    await o.locator('[role=menu] [role^=menuitem]', { hasText: 'Da leggere' }).first().click(); await o.waitForTimeout(2500);
  }
  // gruppi vecchi chiusi: resta aperto solo "Oggi"
  for (let giro = 0; giro < 16; giro++) { const g = o.locator('[role=listbox] div[role=button][aria-expanded=true]:not([aria-label^="Oggi"])').first(); if (!(await g.count())) break; await g.click().catch(() => {}); await o.waitForTimeout(700); }
  const righe = () => o.locator('[role=listbox] [role=option]', { hasText: CHIAVE }).count();
  const prima = await righe();
  console.log('LISTA PRIMA:', (await o.locator('[role=listbox]').first().innerText().catch(() => '(vuota)')).replace(/\n+/g, ' ~ ').slice(0, 500), '| righe:', prima);
  // bozza nella casella mittente
  const testo = fs.readFileSync('../dati-prova/testo-mail-prova2.txt', 'utf8').trim();
  const g = await contesto.newPage();
  await g.goto('https://mail.google.com/mail/u/0/?view=cm&fs=1&tf=1&to=' + encodeURIComponent('INNOVALEX@innovalexai.it') + '&su=' + encodeURIComponent(OGG) + '&body=' + encodeURIComponent(testo), { waitUntil: 'domcontentloaded' });
  await g.waitForTimeout(5000);
  if (!g.url().includes('mail.google.com')) throw new Error('sessione della casella mittente non valida');
  await g.locator('input[type=file][name=Filedata]').first().setInputFiles(['../dati-prova/scan_0042.pdf', '../dati-prova/CCF_000123.pdf']);
  for (let i = 0; i < 40; i++) { await g.waitForTimeout(1000); if (await g.locator('input[name=attach]').count() >= 2) break; }
  console.log('Allegati:', await g.locator('input[name=attach]').count());
  await g.getByRole('button', { name: /^Invia/ }).first().click(); console.log('INVIATA ALLE', new Date().toLocaleTimeString('it-IT')); await g.waitForTimeout(1500);
  await o.bringToFront(); await o.waitForTimeout(700); await r.cursore(); await r.vai(900, 560, 0);
  t0 = Date.now(); await r.inizia(); segna('inizio');
  let arrivata = false;
  for (let i = 0; i < 300; i++) { await o.waitForTimeout(500); if (await righe() > prima) { arrivata = true; break; } if (i === 80) await g.close().catch(() => {}); }
  segna('arrivata'); console.log('Arrivata:', arrivata);
  if (arrivata) {
    await r.pausa(2600);
    segna('clic-mail'); await r.clic(o.locator('[role=listbox] [role=option]', { hasText: CHIAVE }).first(), { dopo: 4500 });
    await r.muovi(820, 520, 900); await r.pausa(2500); segna('fine');
  }
  await g.close().catch(() => {});
} catch (e) { console.log('ERRORE', e.message.split('\n')[0]); }
fs.writeFileSync('../riprese/A2-arrivo-tempi.json', JSON.stringify(tempi, null, 1));
await r.finisci().catch((e) => console.log('finisci:', e.message)); await r.chiudi();
browser.close().catch(() => {}); setTimeout(() => process.exit(0), 1500);
