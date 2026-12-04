// Aspetta che il pannello mostri "Scadenze rilevate" sulla mail aperta in Outlook. Riapre il pannello ogni 75 s, poi lo chiude.
import { collega, apriPannello } from './collega.mjs';
const { browser, contesto } = await collega();
const o = contesto.pages().find((x) => x.url().includes('outlook.cloud.microsoft')); await o.bringToFront();
const chiudi = async () => { const c = o.locator('button[aria-label="Chiudi riquadro dei componenti aggiuntivi"]').first(); if (await c.count()) { await c.click().catch(() => {}); await o.waitForTimeout(1000); } };
const max = +(process.argv[2] || 7); let trovata = false;
for (let giro = 0; giro < max && !trovata; giro++) {
  await chiudi();
  const f = await apriPannello(o).catch(() => null); await o.waitForTimeout(5000);
  const t = f ? (await f.locator('body').innerText()).replace(/\n{2,}/g, '\n').replace(/[A-Za-z0-9._%+-]+@gmail\.com/g, '[indirizzo]') : '';
  trovata = /Scadenze rilevate/.test(t);
  console.log(new Date().toLocaleTimeString('it-IT'), 'scadenza:', trovata, '| testa:', t.slice(0, 110).replace(/\n/g, ' ~ '));
  if (trovata) {
    const cb = f.locator('label:has-text("Includi nel riepilogo attività") input[type=checkbox]').first();
    if (!(await cb.isChecked())) { await cb.click({ force: true }); await o.waitForTimeout(1500); }
    const t2 = (await f.locator('body').innerText()).replace(/\n{2,}/g, '\n'); const i = t2.indexOf('Scadenze rilevate');
    console.log('PANNELLO:', t2.slice(i).replace(/\n/g, ' ~ ').slice(0, 1500));
    console.log('ORE:', await f.locator('input[type=number]').first().inputValue().catch(() => '?'));
    if (await cb.isChecked()) await cb.click({ force: true });
  } else await o.waitForTimeout(70000);
}
await chiudi();
browser.close().catch(() => {}); setTimeout(() => process.exit(0), 1500);
