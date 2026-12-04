// Comandi per la schermata di demo (demo.innovalexai.it): node demo.mjs <nome schermata | -> <azione>...
// Azioni: apri | vai:<percorso> | clic:<testo> | clicn:<n>|<testo> | ruolo:<ruolo>|<nome> | attesa:<ms> | esc | testo[:n] | bottoni | cerca:<parola> | url | giu:<px>
import { collega } from './collega.mjs';
const BASE = 'https://demo.innovalexai.it';
const [nome, ...azioni] = process.argv.slice(2);
const { browser, contesto } = await collega();
let d = contesto.pages().find((x) => x.url().startsWith(BASE));
if (!d) { d = await contesto.newPage(); await d.goto(BASE + '/', { waitUntil: 'domcontentloaded' }); await d.waitForTimeout(3500); }
await d.bringToFront();
const cdpF = await contesto.newCDPSession(d); await cdpF.send('Emulation.setDeviceMetricsOverride', { width: +(process.env.LARG || 1920), height: Math.round(+(process.env.LARG || 1920) * 9 / 16), deviceScaleFactor: 1920 / +(process.env.LARG || 1920), mobile: false });
for (const a of azioni) {
  const [tipo, ...resto] = a.split(':'); const arg = resto.join(':');
  try {
    if (tipo === 'apri') { await d.goto(BASE + '/', { waitUntil: 'domcontentloaded' }); await d.waitForTimeout(3500); }
    else if (tipo === 'vai') { await d.goto(BASE + arg, { waitUntil: 'domcontentloaded' }); await d.waitForTimeout(3000); }
    else if (tipo === 'clic') { await d.getByText(arg, { exact: true }).first().click({ timeout: 8000 }); await d.waitForTimeout(1800); }
    else if (tipo === 'clicn') { const [n, t] = arg.split('|'); await d.getByText(t, { exact: true }).nth(+n).click({ timeout: 8000 }); await d.waitForTimeout(1800); }
    else if (tipo === 'ruolo') { const [r, t] = arg.split('|'); await d.getByRole(r, { name: t, exact: true }).first().click({ timeout: 8000 }); await d.waitForTimeout(1800); }
    else if (tipo === 'foto') await d.screenshot({ path: `../riprese/fermo-${arg}.png`, scale: 'device' });
    else if (tipo === 'main') console.log('MAIN:\n' + (await d.locator('main').innerText()).replace(/\n{2,}/g, '\n').replace(/\t+/g, ' | ').slice(0, 2500) + '\nBOTTONI: ' + await d.evaluate(() => [...document.querySelectorAll('main button, main select, main a[href], [role=dialog] button')].filter((e) => e.offsetParent).map((b) => (b.innerText || b.getAttribute('aria-label') || '').trim().slice(0, 40)).join(' · ')));
    else if (tipo === 'attesa') await d.waitForTimeout(+arg);
    else if (tipo === 'esc') { await d.keyboard.press('Escape'); await d.waitForTimeout(600); }
    else if (tipo === 'giu') { await d.mouse.wheel(0, +arg || 600); await d.waitForTimeout(700); }
    else if (tipo === 'url') console.log('URL', d.url(), '|', await d.title());
    else if (tipo === 'testo') console.log('TESTO:\n' + (await d.locator('body').innerText()).replace(/\n{2,}/g, '\n').replace(/\t+/g, ' | ').slice(0, +arg || 3500));
    else if (tipo === 'bottoni') console.log('CONTROLLI: ' + await d.evaluate(() => [...document.querySelectorAll('button, a[href], [role=tab], [role=button], input, select, textarea')].filter((e) => e.offsetParent).map((e) => e.tagName.toLowerCase() + (e.type && e.tagName !== 'BUTTON' ? ':' + e.type : '') + ' ' + JSON.stringify((e.getAttribute('aria-label') || e.placeholder || e.innerText || e.name || '').trim().replace(/\s+/g, ' ').slice(0, 45)) + (e.tagName === 'A' ? '→' + e.getAttribute('href').slice(0, 50) : '')).join(' · ')));
    else if (tipo === 'cerca') { const r = await d.evaluate((p) => { const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const t = w.currentNode.nodeValue.trim(); const e = w.currentNode.parentElement; if (t.toLowerCase().includes(p) && !['SCRIPT', 'STYLE'].includes(e.tagName)) out.push((e.offsetParent ? '' : '(nascosto) ') + e.tagName.toLowerCase() + ' :: ' + t.replace(/\s+/g, ' ').slice(0, 170)); } return [...new Set(out)]; }, arg.toLowerCase()); console.log('CERCA ' + arg + ' (' + r.length + '):'); r.forEach((x) => console.log('   ' + x)); }
    else if (tipo === 'riquadri') console.log('RIQUADRI: ' + d.frames().map((f) => f.url().slice(0, 90)).join(' · '));
  } catch (e) { console.log('ERRORE', a, e.message.split('\n')[0].slice(0, 140)); }
}
if (nome && nome !== '-') await d.screenshot({ path: `../fase2/schermate/${nome}.png` });
await cdpF.send('Emulation.clearDeviceMetricsOverride').catch(() => {}); await cdpF.detach().catch(() => {});
await browser.close();
