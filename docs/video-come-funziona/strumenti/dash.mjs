// Piccoli comandi per esplorare la dashboard: node dash.mjs <nome schermata> <azione>...
// Azioni: clic:<testo>  | testo | bottoni | vai:<percorso> | attesa:<ms> | cerca:<parola> (dove compare una parola nella pagina)
import { collega } from './collega.mjs';
const [nome, ...azioni] = process.argv.slice(2);
const { browser, contesto } = await collega();
let d = contesto.pages().find((x) => x.url().includes('dashboard.innovalexai.it'));
if (!d) { d = await contesto.newPage(); await d.goto('https://dashboard.innovalexai.it/', { waitUntil: 'domcontentloaded' }); await d.waitForTimeout(5000); }
await d.bringToFront();
for (const a of azioni) {
  const [tipo, ...resto] = a.split(':'); const arg = resto.join(':');
  try {
    if (tipo === 'clic') { await d.getByText(arg, { exact: true }).first().click({ timeout: 8000 }); await d.waitForTimeout(1800); }
    else if (tipo === 'clicn') { const [n, t] = arg.split('|'); await d.getByText(t, { exact: true }).nth(+n).click({ timeout: 8000 }); await d.waitForTimeout(1800); }
    else if (tipo === 'ruolo') { const [r, t] = arg.split('|'); await d.getByRole(r, { name: t }).first().click({ timeout: 8000 }); await d.waitForTimeout(1800); }
    else if (tipo === 'vai') { await d.goto('https://dashboard.innovalexai.it' + arg); await d.waitForTimeout(3000); }
    else if (tipo === 'attesa') await d.waitForTimeout(+arg);
    else if (tipo === 'esc') { await d.keyboard.press('Escape'); await d.waitForTimeout(600); }
    else if (tipo === 'testo') console.log((await d.locator('body').innerText()).replace(/\n{2,}/g, '\n').slice(0, +arg || 3500));
    else if (tipo === 'modale') { const m = d.locator('[role=dialog], dialog, [aria-modal=true]').last(); console.log('MODALE:\n' + (await m.innerText()).replace(/\n{2,}/g, '\n').slice(0, +arg || 3000)); console.log(await m.evaluate((r) => [...r.querySelectorAll('button, input, select, textarea')].filter((e) => e.offsetParent).map((e) => e.tagName.toLowerCase() + (e.type && e.tagName !== 'BUTTON' ? ':' + e.type : '') + ' ' + JSON.stringify((e.getAttribute('aria-label') || e.placeholder || e.name || e.id || e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 45)) + (e.value && e.tagName !== 'BUTTON' ? '=' + e.value.slice(0, 30) : '')).join(' · '))); }
    else if (tipo === 'scrivi') { const [et, v] = arg.split('|'); const m = d.locator('[role=dialog], dialog, [aria-modal=true]').last(); const c = (await m.count()) ? m : d; await c.getByLabel(et).first().fill(v); await d.waitForTimeout(400); }
    else if (tipo === 'scegli') { const [et, v] = arg.split('|'); const m = d.locator('[role=dialog], dialog, [aria-modal=true]').last(); const c = (await m.count()) ? m : d; await c.getByLabel(et).first().selectOption({ label: v }); await d.waitForTimeout(400); }
    else if (tipo === 'cerca') { const r = await d.evaluate((p) => { const out = []; const vis = (e) => !!(e && (e.offsetParent || e.getClientRects().length)); const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const t = w.currentNode.nodeValue.trim(); const e = w.currentNode.parentElement; if (t.toLowerCase().includes(p) && !['SCRIPT', 'STYLE'].includes(e.tagName)) out.push((vis(e) ? '' : '(nascosto) ') + e.tagName.toLowerCase() + ' :: ' + t.replace(/\s+/g, ' ').slice(0, 170)); } for (const e of document.querySelectorAll('[aria-label],[title],[placeholder],[alt]')) for (const a of ['aria-label', 'title', 'placeholder', 'alt']) { const v = e.getAttribute(a); if (v && v.toLowerCase().includes(p)) out.push((vis(e) ? '' : '(nascosto) ') + e.tagName.toLowerCase() + '[' + a + '] :: ' + v.slice(0, 170)); } return [...new Set(out)]; }, (arg || 'report').toLowerCase()); console.log('CERCA ' + (arg || 'report') + ' (' + r.length + '):'); r.forEach((x) => console.log('   ' + x)); }
    else if (tipo === 'corpo') { const m = d.locator('main').first(); console.log('CORPO:\n' + (await ((await m.count()) ? m : d.locator('body')).innerText()).replace(/\n{2,}/g, '\n').replace(/\t+/g, ' | ').slice(0, +arg || 2500)); }
    else if (tipo === 'url') console.log('URL', d.url().split('?')[0], d.url().includes('?') ? '(con parametri)' : '');
    else if (tipo === 'bottoni') console.log(await d.evaluate(() => [...document.querySelectorAll('button, a[href], [role=tab], [role=button], input, select, textarea')].filter((e) => e.offsetParent).map((e) => e.tagName.toLowerCase() + (e.type && e.tagName !== 'BUTTON' ? ':' + e.type : '') + ' ' + JSON.stringify((e.getAttribute('aria-label') || e.placeholder || e.innerText || e.name || '').trim().replace(/\s+/g, ' ').slice(0, 45))).join(' · ')));
  } catch (e) { console.log('ERRORE', a, e.message.split('\n')[0].slice(0, 120)); }
}
if (nome && nome !== '-') await d.screenshot({ path: `../fase2/schermate/${nome}.png` });
await browser.close();
