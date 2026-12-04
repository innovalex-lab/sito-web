// Fermo immagine a 1920×1080 di una scheda (emulazione), senza registrare. Uso: node fermo.mjs <outlook|demo> <nome> [pannello]
import { collega, apriPannello } from './collega.mjs';
const [quale, nome, pann] = process.argv.slice(2);
const { browser, contesto } = await collega();
const p = contesto.pages().find((x) => x.url().includes(quale === 'outlook' ? 'outlook.cloud.microsoft' : 'demo.innovalexai.it'));
await p.bringToFront();
const cdp = await contesto.newCDPSession(p);
await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await p.waitForTimeout(2500);
if (pann) { await apriPannello(p); await p.waitForTimeout(3000); }
await p.screenshot({ path: `../riprese/${nome}.png` });
await cdp.send('Emulation.clearDeviceMetricsOverride'); await cdp.detach();
await browser.close();
