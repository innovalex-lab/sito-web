// Cerca parole nelle pagine della demo (solo lettura). Uso: node demo-parole.mjs
import { collega } from './collega.mjs';
const parole = ['report', 'automa', 'sollecit', 'riconcilia', '—', '–'];
const pagine = ['#/panoramica/dashboard', '#/posta/pannello?email=em-0010', '#/posta/archivio', '#/crm/contatti/scheda/cli-001', '#/pratiche/lista', '#/pratiche/pipeline', '#/pratiche/scheda/pr-001', '#/economico/attivita?cliente=cli-001', '#/economico/richiesta?cliente=cli-001', '#/economico/richiesta?cliente=cli-001&passo=report', '#/economico/proforma', '#/economico/proforma?apri=ultima', '#/team/valore', '#/team/carichi'];
const { browser, contesto } = await collega();
const d = contesto.pages().find((x) => x.url().startsWith('https://demo.innovalexai.it'));
await d.bringToFront();
for (const p of pagine) {
  await d.goto('https://demo.innovalexai.it/' + p, { waitUntil: 'domcontentloaded' }); await d.waitForTimeout(2600);
  const r = await d.evaluate((parole) => { const out = {}; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const t = w.currentNode.nodeValue.trim(); const e = w.currentNode.parentElement; if (!t || ['SCRIPT', 'STYLE'].includes(e.tagName) || !(e.offsetParent || e.getClientRects().length)) continue; for (const p of parole) if (t.toLowerCase().includes(p)) { const k = e.tagName.toLowerCase() + ' :: ' + t.replace(/\s+/g, ' ').slice(0, 110); out[k] = (out[k] || 0) + 1; } } return Object.entries(out).map(([k, n]) => (n > 1 ? n + '× ' : '') + k); }, parole);
  console.log('\n== ' + p + ' (' + r.length + ')'); r.forEach((x) => console.log('   ' + x));
}
console.log('\nTITOLO SCHEDA:', await d.title());
await browser.close();
