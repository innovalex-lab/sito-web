// Ripresa B2b: seguito di B2 dal pannello già compilato (pratica, scadenza confermata, Sara, inclusione attiva): tariffa, ore, Conferma.
import fs from 'node:fs';
import { collega, pannello } from './collega.mjs';
import { preparaRipresa } from './riprendi.mjs';
const ORE = process.argv[2] || '';
const { browser, contesto } = await collega();
const o = contesto.pages().find((x) => x.url().includes('outlook.cloud.microsoft')); await o.bringToFront();
const r = await preparaRipresa(o, contesto, 'B2b-pannello', { larghezza: 1392, scala: 2 });
const tempi = {}; const t0 = Date.now(); const segna = (n) => { tempi[n] = +((Date.now() - t0) / 1000).toFixed(2); console.log('  ', n, tempi[n]); };
const C = async (loc, opz) => { await loc.scrollIntoViewIfNeeded().catch(() => {}); await r.pausa(350); return r.clic(loc, opz); };
const testo = async (f) => (await f.locator('body').innerText()).replace(/[A-Za-z0-9._%+-]+@gmail\.com/g, '[indirizzo gmail]').replace(/\n+/g, ' ~ ');
try {
  const f = await pannello(o, 15000); if (!f) throw new Error('pannello non trovato');
  const stato = await testo(f); console.log('STATO:', stato.slice(stato.indexOf('Pratica'), stato.indexOf('Pratica') + 60), '|', stato.slice(stato.indexOf('Includi nel riepilogo'), stato.indexOf('Includi nel riepilogo') + 260));
  const inc = f.locator('label:has-text("Includi nel riepilogo attività") input[type=checkbox]').first(); console.log('inclusione attiva:', await inc.isChecked());
  const tariffa = f.locator('select').filter({ has: f.locator('option', { hasText: 'Corrispondenza' }) }).first();
  const valoreTariffa = await tariffa.locator('option', { hasText: 'Corrispondenza' }).first().getAttribute('value');
  await tariffa.scrollIntoViewIfNeeded().catch(() => {}); await o.waitForTimeout(600);
  const c0 = await r.centro(inc.locator('xpath=..')); await r.vai(c0.x + 40, c0.y, 0);
  await r.inizia(); segna('inizio'); await r.pausa(1800);
  await r.sopra(tariffa, { ms: 900 }); await r.pausa(300); await r.onda(); await r.pausa(250);
  await tariffa.selectOption(valoreTariffa); segna('tariffa-scelta'); await r.pausa(2400);
  const ore = f.locator('input[type=number]').first(); const valore = await ore.inputValue().catch(() => '');
  console.log('ORE PROPOSTE:', JSON.stringify(valore));
  if (ORE && valore !== ORE) { await C(ore, { dopo: 700 }); await ore.fill(ORE); segna('ore-scritte'); } else await r.sopra(ore, { ms: 800 });
  await r.pausa(2600);
  fs.writeFileSync('../riprese/B2-pannello-prima-conferma.txt', await testo(f));
  segna('clic-conferma'); await C(f.getByRole('button', { name: 'Conferma', exact: true }).last(), { dopo: 6000 }); segna('confermato');
  fs.writeFileSync('../riprese/B2-pannello-dopo-conferma.txt', await testo(f));
} catch (e) { console.log('ERRORE', e.message.split('\n')[0]); }
fs.writeFileSync('../riprese/B2b-pannello-tempi.json', JSON.stringify(tempi, null, 1));
await r.finisci().catch((e) => console.log('finisci:', e.message)); await r.chiudi();
browser.close().catch(() => {}); setTimeout(() => process.exit(0), 1500);
