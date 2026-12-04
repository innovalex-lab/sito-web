// Prepara Outlook per le riprese: tiene aperto solo il gruppo "Oggi" della lista e chiude il pannello. Solo aspetto della vista.
import { collega } from './collega.mjs';
const { browser, contesto } = await collega();
const o = contesto.pages().find((x) => x.url().includes('outlook.cloud.microsoft')); await o.bringToFront();
const cdp = await contesto.newCDPSession(o);
await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false }); await o.waitForTimeout(2000);
for (let giro = 0; giro < 12; giro++) {
  const g = o.locator('[role=listbox] div[role=button][aria-expanded=true]:not([aria-label="Oggi"])').first();
  if (!(await g.count())) break;
  console.log('Chiudo gruppo', await g.getAttribute('aria-label')); await g.click(); await o.waitForTimeout(900);
}
const chiudi = o.locator('button[aria-label="Chiudi riquadro dei componenti aggiuntivi"]').first();
if (await chiudi.count()) { await chiudi.click().catch(() => {}); await o.waitForTimeout(1200); console.log('Pannello chiuso'); }
await o.screenshot({ path: '../riprese/fermo-outlook-pronto.png' });
await cdp.send('Emulation.clearDeviceMetricsOverride'); await cdp.detach(); await browser.close();
