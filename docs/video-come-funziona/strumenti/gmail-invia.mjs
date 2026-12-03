// Scrive una mail dalla casella mittente (Gmail già aperta da Federico nel profilo dedicato) in una scheda di sola composizione.
// Non legge la posta in arrivo. Uso: node gmail-invia.mjs "<oggetto>" "<file del testo>" [allegato ...] [--invia]
// Senza --invia si ferma prima dell'invio e salva solo la schermata della bozza.
import { collega } from './collega.mjs';
import fs from 'node:fs';
const arg = process.argv.slice(2); const invia = arg.includes('--invia');
const [oggetto, fileTesto, ...allegati] = arg.filter((x) => x !== '--invia');
const testo = fs.readFileSync(fileTesto, 'utf8').trim();
const { browser, contesto } = await collega();
const url = 'https://mail.google.com/mail/u/0/?view=cm&fs=1&tf=1&to=' + encodeURIComponent('INNOVALEX@innovalexai.it') + '&su=' + encodeURIComponent(oggetto) + '&body=' + encodeURIComponent(testo);
const p = await contesto.newPage();
await p.goto(url, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(5000);
if (!p.url().includes('mail.google.com')) { console.log('SESSIONE NON VALIDA: la pagina è', p.url().slice(0, 60)); await browser.close(); process.exit(1); }
if (allegati.length) {
  await p.locator('input[type=file][name=Filedata]').first().setInputFiles(allegati);
  for (let i = 0; i < 40; i++) { await p.waitForTimeout(1000); const n = await p.locator('input[name=attach]').count(); if (n >= allegati.length) break; }
  console.log('Allegati caricati:', await p.locator('input[name=attach]').count(), 'su', allegati.length);
}
const mitt = await p.evaluate(() => { const e = document.querySelector('[name=from]'); return e ? (e.tagName + ':' + (e.value || e.innerText || '')).replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+/g, '[indirizzo]').slice(0, 120) : '(campo mittente non visibile)'; });
console.log('Mittente nel modulo:', mitt);
await p.screenshot({ path: '../fase2/schermate/53-prova-bozza-mittente.png' });
if (invia) {
  await p.getByRole('button', { name: /^Invia/ }).first().click(); await p.waitForTimeout(35000); // oltre il tempo di "Annulla invio"
  console.log('Dopo l\'invio:', (await p.locator('body').innerText().catch(() => '')).replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+/g, '[indirizzo]').replace(/\s+/g, ' ').slice(0, 160));
  await p.close().catch(() => {});
} else console.log('Bozza lasciata aperta, non inviata.');
await browser.close();
