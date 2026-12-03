// Legge (solo lettura) una serie di pagine della demo e salva testo e schermata di ognuna in fase2/demo-testi/.
// Uso: node demo-leggi.mjs <nome>=<percorso> ...
import { collega } from './collega.mjs';
import fs from 'node:fs';
const { browser, contesto } = await collega();
const d = contesto.pages().find((x) => x.url().startsWith('https://demo.innovalexai.it'));
await d.bringToFront();
fs.mkdirSync('../fase2/demo-testi', { recursive: true });
for (const a of process.argv.slice(2)) {
  const i = a.indexOf('='); const nome = a.slice(0, i); const perc = a.slice(i + 1);
  await d.goto('https://demo.innovalexai.it/' + perc, { waitUntil: 'domcontentloaded' }); await d.waitForTimeout(2800);
  const m = d.locator('main').first();
  const t = (await ((await m.count()) ? m : d.locator('body')).innerText()).replace(/\n{2,}/g, '\n').replace(/\t+/g, ' | ');
  const link = await d.evaluate(() => [...document.querySelectorAll('main a[href]')].map((e) => e.innerText.trim().replace(/\s+/g, ' ').slice(0, 60) + ' → ' + e.getAttribute('href')).filter((x, k, v) => v.indexOf(x) === k).slice(0, 80).join('\n'));
  fs.writeFileSync(`../fase2/demo-testi/${nome}.txt`, d.url() + '\n\n' + t + '\n\n--- COLLEGAMENTI\n' + link + '\n');
  await d.screenshot({ path: `../fase2/demo-testi/${nome}.png`, fullPage: false });
  console.log(nome, '|', d.url().replace('https://demo.innovalexai.it/', ''), '|', t.length, 'caratteri');
}
await browser.close();
