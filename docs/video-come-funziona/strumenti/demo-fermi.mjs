// Fermi immagine 1920×1080 di alcune pagine della demo + controlli della riga Rossi Srl. Non clicca niente.
import { collega } from './collega.mjs';
const { browser, contesto } = await collega();
const d = contesto.pages().find((x) => x.url().startsWith('https://demo.innovalexai.it')); await d.bringToFront();
const cdp = await contesto.newCDPSession(d);
await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
for (const [nome, via] of [['pratica', '/#/pratiche/scheda/pr-001'], ['pipeline', '/#/pratiche/pipeline'], ['proforma', '/#/economico/proforma'], ['attivita', '/#/economico/attivita?cliente=cli-001']]) {
  await d.goto('https://demo.innovalexai.it' + via); await d.waitForTimeout(2500);
  await d.screenshot({ path: `../riprese/fermo-demo-${nome}.png` });
  if (nome === 'proforma') {
    const riga = d.locator('tr', { hasText: 'PF-2026/022' }).first();
    console.log('RIGA 022:', (await riga.innerText()).replace(/\s+/g, ' ').slice(0, 300), '| controlli:', await riga.evaluate((e) => [...e.querySelectorAll('button,a,select')].map((b) => b.tagName + ':' + b.innerText.trim()).join(' · ')));
  }
  if (nome === 'pratica') console.log('PRATICA controlli:', await d.evaluate(() => [...document.querySelectorAll('main button, main select, main a[href]')].filter((e) => e.offsetParent).map((b) => b.tagName + ':' + (b.innerText || b.value || '').trim().slice(0, 40)).join(' · ')).then((s) => s.slice(0, 1500)));
}
await cdp.send('Emulation.clearDeviceMetricsOverride'); await cdp.detach(); await browser.close();
