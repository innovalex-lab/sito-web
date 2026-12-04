// Ripresa B2c: stessa mail di B2 (scadenza già confermata lì). Pannello riaperto: pratica, Assegna a Avv. Sara Lombrici,
// "Includi nel riepilogo attività" con tariffa e ore, Conferma finale. In montaggio si usa da "Assegna a" in poi.
import fs from 'node:fs';
import { collega, pannello } from './collega.mjs';
import { preparaRipresa } from './riprendi.mjs';
const ORE = process.argv[2] || '';
const { browser, contesto } = await collega();
const o = contesto.pages().find((x) => x.url().includes('outlook.cloud.microsoft')); await o.bringToFront();
const chiudi = o.locator('button[aria-label="Chiudi riquadro dei componenti aggiuntivi"]').first(); if (await chiudi.count()) { await chiudi.click().catch(() => {}); await o.waitForTimeout(1000); }
const r = await preparaRipresa(o, contesto, 'B2c-pannello', { larghezza: 1392, scala: 2 });
const tempi = {}; const t0 = Date.now(); const segna = (n) => { tempi[n] = +((Date.now() - t0) / 1000).toFixed(2); console.log('  ', n, tempi[n]); };
const C = async (loc, opz) => { await loc.scrollIntoViewIfNeeded().catch(() => {}); await r.pausa(350); return r.clic(loc, opz); };
const testo = async (f) => (await f.locator('body').innerText()).replace(/[A-Za-z0-9._%+-]+@gmail\.com/g, '[indirizzo gmail]').replace(/\n+/g, ' ~ ');
try {
  await r.vai(760, 470, 0); await r.inizia(); segna('inizio'); await r.pausa(1500);
  segna('clic-innovalex'); await r.clic(o.locator('[aria-label^="INNOVALEX - Apri il pannello"]').first(), { dopo: 1000 });
  const f = await pannello(o, 25000); if (!f) throw new Error('pannello non comparso');
  await f.getByRole('button', { name: /Seleziona pratica/ }).first().waitFor({ timeout: 25000 }); await r.pausa(2500); segna('pannello-pronto');
  segna('clic-pratica'); await C(f.getByRole('button', { name: /Seleziona pratica/ }).first(), { dopo: 1800 });
  await C(f.getByText('Rossi Srl c. Edilvetta', { exact: true }).first(), { dopo: 2600 }); segna('pratica-scelta');
  // Assegna a
  const inter = f.locator('input[type=checkbox]').nth(0); let b = await inter.boundingBox();
  segna('clic-assegna'); await C(b && b.width > 6 ? inter : inter.locator('xpath=..'), { dopo: 2400 });
  const sara = f.locator('label:has-text("Avv. Sara Lombrici")').first();
  const saraCasella = sara.locator('input[type=checkbox]'); b = await saraCasella.boundingBox().catch(() => null);
  await C(b && b.width > 6 ? saraCasella : sara, { dopo: 3000 }); segna('sara-scelta');
  // Includi nel riepilogo attività
  const inc = f.locator('label:has-text("Includi nel riepilogo attività")').first();
  const incCasella = inc.locator('input[type=checkbox]'); b = await incCasella.boundingBox().catch(() => null);
  segna('clic-includi'); await C(b && b.width > 6 ? incCasella : inc, { dopo: 2600 });
  const tariffa = f.locator('select').filter({ has: f.locator('option', { hasText: 'Corrispondenza' }) }).first();
  const valoreTariffa = await tariffa.locator('option', { hasText: 'Corrispondenza' }).first().getAttribute('value');
  await tariffa.scrollIntoViewIfNeeded().catch(() => {}); await r.pausa(500);
  await r.sopra(tariffa, { ms: 900 }); await r.pausa(300); await r.onda(); await r.pausa(250);
  await tariffa.selectOption(valoreTariffa); segna('tariffa-scelta'); await r.pausa(2600);
  const ore = f.locator('input[type=number]').first(); const valore = await ore.inputValue().catch(() => '');
  console.log('ORE PROPOSTE:', JSON.stringify(valore));
  if (ORE && valore !== ORE) { await C(ore, { dopo: 700 }); await ore.fill(ORE); segna('ore-scritte'); } else await r.sopra(ore, { ms: 800 });
  await r.pausa(2800);
  fs.writeFileSync('../riprese/B2-pannello-prima-conferma.txt', await testo(f));
  segna('clic-conferma'); await C(f.getByRole('button', { name: 'Conferma', exact: true }).last(), { dopo: 6500 }); segna('confermato');
  fs.writeFileSync('../riprese/B2-pannello-dopo-conferma.txt', await testo(f));
} catch (e) { console.log('ERRORE', e.message.split('\n')[0]); }
fs.writeFileSync('../riprese/B2c-pannello-tempi.json', JSON.stringify(tempi, null, 1));
await r.finisci().catch((e) => console.log('finisci:', e.message)); await r.chiudi();
browser.close().catch(() => {}); setTimeout(() => process.exit(0), 1500);
