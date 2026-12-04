// Prepara la lista di Outlook per la ripresa unica (arrivo + pannello) sulla mail delle 18:49.
// Solo stato di lettura e vista: la mail delle 18:49 torna "da leggere", le altre di prova risultano lette, filtro "Da leggere", gruppi vecchi chiusi.
import { collega } from './collega.mjs';
const { browser, contesto } = await collega();
for (const p of contesto.pages()) if (/mail\.google\.com/.test(p.url()) && /Scrivi/.test(await p.title())) { await p.close(); console.log('Chiusa la scheda di composizione rimasta aperta'); }
const o = contesto.pages().find((x) => x.url().includes('outlook.cloud.microsoft')); await o.bringToFront();
const cdp = await contesto.newCDPSession(o);
await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 810, deviceScaleFactor: 1920 / 1440, mobile: false }); await o.waitForTimeout(1500);
const filtro = async (voce) => {
  const attivo = o.locator('button[aria-label="Da leggere"]').first();
  if (await attivo.count()) { if (voce === 'Da leggere') return; await attivo.click(); await o.waitForTimeout(2500); if (!(await o.locator('[role=menu]').count())) return; }
  else { if (voce === 'Tutti') return; await o.locator('button[aria-label^="Filtr"]').first().click(); await o.waitForTimeout(900); }
  await o.locator('[role=menu] [role^=menuitem]', { hasText: voce }).first().click(); await o.waitForTimeout(2500);
};
const riga = (testo, ora) => o.locator('[role=listbox] [role=option]', { hasText: testo }).filter({ hasText: ora }).first();
const chiudiPannello = async () => { const c = o.locator('button[aria-label="Chiudi riquadro dei componenti aggiuntivi"]').first(); if (await c.count()) { await c.click().catch(() => {}); await o.waitForTimeout(800); } };
await chiudiPannello();
await filtro('Tutti');
// le mail di prova già confermate risultano lette (basta aprirle)
for (const [t, h] of [['incarico firmato', '15:09'], ['contratto e fatture', '15:02'], ['Diffida ad adempiere Edilvetta', '14:26']]) { const r = riga(t, h); if (await r.count()) { await r.click(); await o.waitForTimeout(1800); } else console.log('riga non trovata', h); }
// la mail delle 18:49 torna da leggere
const m = riga('Diffida ad adempiere Edilvetta', '18:49'); console.log('riga 18:49:', await m.count());
await m.click({ button: 'right' }); await o.waitForTimeout(1000);
const voce = o.locator('[role=menu] [role^=menuitem]', { hasText: /Segna come da leggere|Segna come non letto/ }).first();
console.log('voce menu:', await voce.count() ? await voce.innerText() : 'NON TROVATA: ' + (await o.locator('[role=menu] [role^=menuitem]').allInnerTexts()).join(' · ').replace(/\s+/g, ' ').slice(0, 300));
if (await voce.count()) await voce.click(); else await o.keyboard.press('Escape');
await o.waitForTimeout(1500);
await filtro('Da leggere');
for (let giro = 0; giro < 14; giro++) {
  const prima = await o.locator('[role=listbox] div[role=button][aria-expanded]').first().getAttribute('aria-label');
  const g = o.locator(`[role=listbox] div[role=button][aria-expanded=true]:not([aria-label="${prima}"])`).first();
  if (!(await g.count())) break; await g.click(); await o.waitForTimeout(800);
}
console.log('LISTA:', (await o.locator('[role=listbox]').first().innerText()).replace(/\n+/g, ' ~ ').slice(0, 500));
await o.screenshot({ path: '../riprese/fermo-outlook-pronto2.png' });
await cdp.send('Emulation.clearDeviceMetricsOverride'); await cdp.detach();
browser.close().catch(() => {}); setTimeout(() => process.exit(0), 1500);
