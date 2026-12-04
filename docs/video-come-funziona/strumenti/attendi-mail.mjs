// Aspetta che una mail con un certo oggetto compaia nella posta in arrivo di DEV (Evidenziata o Altra). Uso: node attendi-mail.mjs "<oggetto>" [minuti]
import { collega } from './collega.mjs';
const [oggetto, minuti] = process.argv.slice(2);
const { browser, contesto } = await collega();
const o = contesto.pages().find((x) => x.url().includes('outlook.cloud.microsoft')); await o.bringToFront();
let dove = '';
for (let i = 0; i < (+minuti || 4) * 3 && !dove; i++) {
  for (const s of ['Evidenziata', 'Altra']) { await o.getByText(s, { exact: true }).first().click().catch(() => {}); await o.waitForTimeout(2500); const t = await o.locator('[role=listbox]').first().innerText().catch(() => ''); if (t.includes(oggetto)) { dove = s; break; } }
  if (!dove) await o.waitForTimeout(15000);
}
console.log('ARRIVATA IN:', dove || '(non arrivata)', new Date().toLocaleTimeString('it-IT'));
await browser.close();
