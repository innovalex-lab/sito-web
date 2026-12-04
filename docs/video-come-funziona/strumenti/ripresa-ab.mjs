// Ripresa unica in Outlook (scene 1, 2 e 4) sulla mail delle 18:49: apertura, pannello, pratica, assegnazione, scadenza, Conferma.
import fs from 'node:fs';
import { collega, pannello } from './collega.mjs';
import { preparaRipresa } from './riprendi.mjs';
const { browser, contesto } = await collega();
const o = contesto.pages().find((x) => x.url().includes('outlook.cloud.microsoft')); await o.bringToFront();
const r = await preparaRipresa(o, contesto, 'AB-outlook', { larghezza: 1392, scala: 2 });
const tempi = {}; const t0 = Date.now(); const segna = (n) => { tempi[n] = +((Date.now() - t0) / 1000).toFixed(2); console.log('  ', n, tempi[n]); };
const C = async (loc, opz) => { await loc.scrollIntoViewIfNeeded().catch(() => {}); await r.pausa(300); return r.clic(loc, opz); };
const testo = async (f) => (await f.locator('body').innerText()).replace(/[A-Za-z0-9._%+-]+@gmail\.com/g, '[indirizzo gmail]').replace(/\n+/g, ' ~ ');
try {
  await r.vai(820, 520, 0); await r.inizia(); segna('inizio'); await r.pausa(2200);
  segna('clic-mail'); await r.clic(o.locator('[role=listbox] [role=option]', { hasText: 'Diffida ad adempiere Edilvetta' }).first(), { dopo: 3500 });
  await r.muovi(760, 470, 900); await r.pausa(1200);
  segna('clic-innovalex'); await r.clic(o.locator('[aria-label^="INNOVALEX - Apri il pannello"]').first(), { dopo: 1000 });
  const f = await pannello(o, 25000); if (!f) throw new Error('pannello non comparso');
  await f.getByRole('button', { name: /Seleziona pratica/ }).first().waitFor({ timeout: 25000 }); await r.pausa(2500); segna('pannello-pronto');
  segna('clic-pratica'); await C(f.getByRole('button', { name: /Seleziona pratica/ }).first(), { dopo: 1300 });
  await C(f.getByText('Rossi Srl c. Edilvetta', { exact: true }).first(), { dopo: 1800 }); segna('pratica-scelta');
  // Assegna a
  const inter = f.locator('input[type=checkbox]').nth(0); let b = await inter.boundingBox();
  segna('clic-assegna'); await C(b && b.width > 6 ? inter : inter.locator('xpath=..'), { dopo: 1600 });
  const sara = f.locator('label:has-text("Avv. Sara Lombrici")').first();
  const saraCasella = sara.locator('input[type=checkbox]'); b = await saraCasella.boundingBox().catch(() => null);
  await C(b && b.width > 6 ? saraCasella : sara, { dopo: 1800 }); segna('sara-scelta');
  // Scadenza
  segna('clic-scadenze'); await C(f.getByRole('button', { name: /Scadenze rilevate/ }).first(), { dopo: 1800 });
  await f.getByText('il termine per rispondere', { exact: false }).first().scrollIntoViewIfNeeded().catch(() => {});
  await r.sopra(f.getByText('il termine per rispondere', { exact: false }).first(), { ms: 900 }); await r.pausa(2000);
  segna('clic-conferma-scadenza'); await C(f.getByRole('button', { name: 'Conferma', exact: true }).first(), { dopo: 3500 }); segna('scadenza-confermata');
  fs.writeFileSync('../riprese/AB-pannello-dopo-scadenza.txt', await testo(f));
  // Conferma finale
  segna('clic-conferma'); await C(f.getByRole('button', { name: 'Conferma', exact: true }).last(), { dopo: 5000 }); segna('confermato');
  fs.writeFileSync('../riprese/AB-pannello-dopo-conferma.txt', await testo(f));
} catch (e) { console.log('ERRORE', e.message.split('\n')[0]); }
fs.writeFileSync('../riprese/AB-outlook-tempi.json', JSON.stringify(tempi, null, 1));
await r.finisci(); await r.chiudi();
browser.close().catch(() => {}); setTimeout(() => process.exit(0), 1500);
