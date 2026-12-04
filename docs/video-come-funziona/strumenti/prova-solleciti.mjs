// Prova a vuoto (non ripresa) del percorso solleciti e della richiesta documenti nella demo; alla fine ripristina la demo.
import { collega } from './collega.mjs';
const BASE = 'https://demo.innovalexai.it';
const { browser, contesto } = await collega();
const d = contesto.pages().find((x) => x.url().startsWith(BASE)); await d.bringToFront();
const cdp = await contesto.newCDPSession(d); await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1392, height: 783, deviceScaleFactor: 1, mobile: false });
const foto = (n) => d.screenshot({ path: `../riprese/prova-${n}.png` });
const testo = async (sel = 'main') => (await d.locator(sel).first().innerText().catch(() => '(niente)')).replace(/\n+/g, ' ~ ');
const b = (nome) => d.getByRole('button', { name: nome, exact: true });
try {
  await d.goto(BASE + '/?ripresa=1&solleciti=1#/panoramica/dashboard'); await d.waitForTimeout(3000);
  await d.locator('main').getByText('Vedi il sollecito', { exact: true }).first().click({ timeout: 8000 }); await d.waitForTimeout(2500);
  console.log('1 URL', d.url(), '| scroll', await d.evaluate(() => document.querySelector('main').scrollTop));
  await foto('s1'); let t = await testo(); let i = t.indexOf('{scadenza}'); console.log('1 CODA:', t.slice(i, i + 1800));
  console.log('1 FINESTRA:', (await testo('[role=dialog]')).slice(0, 900));
  const invia = d.locator('main').getByText('Invia', { exact: true }); console.log('Invia:', await invia.count());
  await invia.last().scrollIntoViewIfNeeded(); await d.waitForTimeout(700); await foto('s2');
  await invia.last().click({ timeout: 8000 }); await d.waitForTimeout(3000); await foto('s3');
  t = await testo(); i = t.indexOf('{scadenza}'); console.log('3 CODA:', t.slice(i, i + 1200)); console.log('3 FINESTRA:', (await testo('[role=dialog]')).slice(0, 600));
  console.log('3 AVVISI:', (await d.locator('[role=status], [role=alert]').allInnerTexts()).join(' | ').slice(0, 400));
} catch (e) { console.log('ERRORE', e.message.split('\n')[0]); }
await cdp.send('Emulation.clearDeviceMetricsOverride'); await cdp.detach();
browser.close().catch(() => {}); setTimeout(() => process.exit(0), 1500);
