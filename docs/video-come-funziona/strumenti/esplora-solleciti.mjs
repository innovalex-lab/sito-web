// Legge (senza cliccare) le pagine della demo che servono per le riprese dei solleciti e della richiesta documenti.
import { collega } from './collega.mjs';
const BASE = 'https://demo.innovalexai.it';
const { browser, contesto } = await collega();
const d = contesto.pages().find((x) => x.url().startsWith(BASE)); await d.bringToFront();
const cdp = await contesto.newCDPSession(d); await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1392, height: 783, deviceScaleFactor: 1, mobile: false });
const vedi = async (h, nome, n = 1800) => {
  await d.goto(BASE + '/?ripresa=1&solleciti=1' + h); await d.waitForTimeout(3000);
  const t = (await d.locator('main').innerText()).replace(/\n+/g, ' ~ ');
  console.log('\n=== ' + h + ' ===\n' + t.slice(0, n));
  console.log('PULSANTI:', (await d.locator('main button').allInnerTexts()).map((x) => x.trim()).filter(Boolean).slice(0, 40).join(' | '));
  await d.screenshot({ path: '../riprese/esplora-' + nome + '.png' });
};
await vedi('#/panoramica/dashboard', 'dashboard');
await vedi('#/economico/proforma', 'proforma');
await vedi('#/pratiche/scheda/pr-001', 'pratica', 900);
console.log('\nMENU:', (await d.locator('nav, aside').first().innerText()).replace(/\n+/g, ' ~ '));
await cdp.send('Emulation.clearDeviceMetricsOverride'); await cdp.detach();
browser.close().catch(() => {}); setTimeout(() => process.exit(0), 1500);
