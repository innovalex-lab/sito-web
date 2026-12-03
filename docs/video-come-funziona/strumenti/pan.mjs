// Comandi per Outlook web (casella DEV) e per il pannello INNOVALEX, tutti in un solo collegamento.
// Uso: node pan.mjs <nome schermata | -> <azione>...
// Azioni su Outlook: mail:<testo dell'oggetto> | otesto[:n] | attesa:<ms> | foto:<nome>
// Azioni sul pannello: apri | testo[:n] | controlli | clic:<testo> | clicn:<n>|<testo> | ruolo:<ruolo>|<nome> | css:<selettore> | scrivi:<selettore>|<valore> | scegli:<selettore>|<etichetta> | esc | html:<selettore>
import { collega, apriPannello } from './collega.mjs';
const [nome, ...azioni] = process.argv.slice(2);
const { browser, contesto } = await collega();
const o = contesto.pages().find((x) => x.url().includes('outlook.cloud.microsoft'));
await o.bringToFront();
let f = null;
const serve = async () => { if (!f) f = await apriPannello(o); if (!f) throw new Error('pannello non trovato'); return f; };
for (const a of azioni) {
  const [tipo, ...resto] = a.split(':'); const arg = resto.join(':');
  try {
    if (tipo === 'mail') { await o.locator('[role=option]', { hasText: arg }).first().click({ timeout: 10000 }); await o.waitForTimeout(2500); f = null; }
    else if (tipo === 'otesto') console.log('OUTLOOK:\n' + (await o.locator('[role=listbox]').first().innerText().catch(() => '')).replace(/\n{2,}/g, '\n').slice(0, +arg || 1500));
    else if (tipo === 'attesa') await o.waitForTimeout(+arg);
    else if (tipo === 'foto') await o.screenshot({ path: `../fase2/schermate/${arg}.png` });
    else if (tipo === 'apri') { await serve(); await o.waitForTimeout(1500); }
    else if (tipo === 'testo') console.log('PANNELLO:\n' + (await (await serve()).locator('body').innerText()).replace(/\n{2,}/g, '\n').slice(0, +arg || 3000));
    else if (tipo === 'controlli') console.log('CONTROLLI: ' + await (await serve()).evaluate(() => [...document.querySelectorAll('button, a[href], input, select, textarea, [role=button], [role=switch], [role=checkbox]')].filter((e) => e.offsetParent).map((e) => e.tagName.toLowerCase() + (e.type && e.tagName !== 'BUTTON' ? ':' + e.type : '') + (e.id ? '#' + e.id : '') + ' ' + JSON.stringify((e.getAttribute('aria-label') || e.placeholder || e.innerText || e.name || '').trim().replace(/\s+/g, ' ').slice(0, 40)) + (e.tagName !== 'BUTTON' && e.value ? '=' + String(e.value).slice(0, 30) : '') + (e.checked ? ' [x]' : '')).join(' · ')));
    else if (tipo === 'clic') { await (await serve()).getByText(arg, { exact: true }).first().click({ timeout: 8000 }); await o.waitForTimeout(1500); }
    else if (tipo === 'clicn') { const [n, t] = arg.split('|'); await (await serve()).getByText(t, { exact: true }).nth(+n).click({ timeout: 8000 }); await o.waitForTimeout(1500); }
    else if (tipo === 'ruolo') { const [r, t] = arg.split('|'); await (await serve()).getByRole(r, { name: t }).first().click({ timeout: 8000 }); await o.waitForTimeout(1500); }
    else if (tipo === 'css') { await (await serve()).locator(arg).first().click({ timeout: 8000 }); await o.waitForTimeout(1500); }
    else if (tipo === 'scrivi') { const [sel, v] = arg.split('|'); await (await serve()).locator(sel).first().fill(v); await o.waitForTimeout(500); }
    else if (tipo === 'scegli') { const [sel, v] = arg.split('|'); await (await serve()).locator(sel).first().selectOption({ label: v }); await o.waitForTimeout(500); }
    else if (tipo === 'esc') { await o.keyboard.press('Escape'); await o.waitForTimeout(500); }
    else if (tipo === 'html') console.log('HTML: ' + (await (await serve()).locator(arg).first().evaluate((e) => e.outerHTML)).replace(/\s+/g, ' ').slice(0, 2500));
  } catch (e) { console.log('ERRORE', a, e.message.split('\n')[0].slice(0, 160)); }
}
if (nome && nome !== '-') await o.screenshot({ path: `../fase2/schermate/${nome}.png` });
await browser.close();
