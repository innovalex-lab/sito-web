// Solo lettura: su ogni pagina della dashboard DEV elenca i comandi che parlano di utenti, persone, nomi o profilo.
import { collega } from './collega.mjs';
const { browser, contesto } = await collega();
const d = contesto.pages().find((x) => x.url().includes('dashboard.innovalexai.it'));
await d.bringToFront(); await d.keyboard.press('Escape');
const pagine = ['#/panoramica/dashboard', '#/posta/archivio', '#/crm/contatti', '#/crm/lead', '#/pratiche/lista', '#/pratiche/pipeline', '#/pratiche/scheda/prat-001', '#/economico/report', '#/team/valore', '#/team/carichi'];
for (const p of pagine) {
  await d.goto('https://dashboard.innovalexai.it/' + p); await d.waitForTimeout(3000);
  const r = await d.evaluate(() => { const re = /modifica|rinomina|profilo|utent|person|account|impostazion|collaborator|nome/i; return [...new Set([...document.querySelectorAll('button, a[href], [role=button], [role=tab], summary')].filter((e) => e.offsetParent).map((e) => (e.getAttribute('aria-label') || e.title || e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 60)).filter((t) => re.test(t)))]; });
  console.log(p, '→', r.join(' · ') || '(niente)');
}
const alto = await d.evaluate(() => [...document.querySelectorAll('header *')].filter((e) => e.children.length === 0 && e.offsetParent && e.innerText && e.innerText.trim()).map((e) => e.tagName.toLowerCase() + ':' + e.innerText.trim().slice(0, 40)).join(' · '));
console.log('TESTATA →', alto);
await browser.close();
