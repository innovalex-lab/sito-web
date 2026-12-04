// Scorre il percorso demo (solo i pulsanti "Passo N", nessuna conferma) e salva una schermata per passo.
import { collega } from './collega.mjs';
const { browser, contesto } = await collega();
const d = contesto.pages().find((x) => x.url().startsWith('https://demo.innovalexai.it'));
await d.bringToFront();
for (let i = 1; i <= 7; i++) {
  await d.waitForTimeout(1500);
  const barra = await d.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => /^Passo \d|Fine|Concludi|Ricomincia/.test(x.innerText.trim())); let n = b; for (let k = 0; k < 4 && n; k++) n = n.parentElement; return n ? n.innerText.replace(/\s+/g, ' ') : '(barra non trovata)'; });
  const h1 = await d.locator('h1').first().innerText().catch(() => '');
  const sotto = await d.locator('h1 + p').first().innerText().catch(() => '');
  console.log(`\n== ${i} | ${d.url().replace('https://demo.innovalexai.it/', '')} | ${h1} | ${sotto}\n   BARRA: ${barra.slice(0, 420)}`);
  await d.screenshot({ path: `../fase2/schermate/32-demo-passo-${i}.png` });
  const avanti = d.getByRole('button', { name: /^Passo \d/ }).last();
  if (!(await avanti.count())) { console.log('   (nessun pulsante per il passo successivo)'); break; }
  await avanti.click();
}
await browser.close();
