// Riprese sulla demo (scene 5 e 6). Prima e dopo: "Ripristina demo". Uso: node riprese-demo.mjs [d5] [d6]
import { collega } from './collega.mjs';
import { preparaRipresa } from './riprendi.mjs';
const quali = process.argv.slice(2); const fai = (n) => !quali.length || quali.includes(n);
const BASE = 'https://demo.innovalexai.it';
const { browser, contesto } = await collega();
const d = contesto.pages().find((x) => x.url().startsWith(BASE)); await d.bringToFront();
const b = (nome) => d.getByRole('button', { name: nome, exact: true }).first();
async function menu(aperto) { const x = b(aperto ? 'Apri menu' : 'Chiudi menu'); if (await x.count()) { await x.click(); await d.waitForTimeout(700); } }
async function ripristina() {
  await d.goto(BASE + '/#/panoramica/dashboard'); await d.waitForTimeout(1500); await menu(true);
  await b('Ripristina demo').click(); await d.waitForTimeout(1200);
  const conf = d.locator('[role=dialog] button, [role=alertdialog] button').filter({ hasText: /Ripristina/ }).first();
  if (await conf.count()) { await conf.click(); await d.waitForTimeout(1500); }
  await menu(false); await d.waitForTimeout(6000); console.log('Demo ripristinata');
}
await ripristina();
if (fai('d5')) {
  await d.goto(BASE + '/#/pratiche/scheda/pr-001'); await d.waitForTimeout(2500);
  let r = await preparaRipresa(d, contesto, 'D5a-pratica', { larghezza: 1360 });
  await r.vai(520, 560, 0); await r.inizia(); await r.pausa(900);
  await r.sopra(d.getByText('Avv. Sara Lombrici', { exact: false }).first(), { dy: 6 }); await r.pausa(1800);
  await r.finisci(); await r.chiudi();
  await d.goto(BASE + '/#/pratiche/pipeline'); await d.waitForTimeout(2500);
  r = await preparaRipresa(d, contesto, 'D5b-pipeline', { larghezza: 1600 });
  await r.vai(900, 760, 0); await r.inizia(); await r.pausa(1000);
  const carta = d.locator('article[draggable]', { hasText: 'Rossi Srl c. Edilvetta' }).first();
  await r.clic(carta.locator('button').last(), { dopo: 2200 });
  await r.clic(b('Avvisa il cliente'), { dopo: 2000 });
  await r.sopra(d.locator('[role=dialog] textarea').first(), { ms: 900 }); await r.pausa(1800);
  await r.clic(d.locator('[role=dialog]').getByRole('button', { name: 'Invia', exact: true }), { dopo: 2500 });
  await r.finisci(); await r.chiudi();
}
if (fai('d6')) {
  await d.goto(BASE + '/#/economico/richiesta?cliente=cli-001'); await d.waitForTimeout(2500);
  await b('Accetta tutto').click(); await d.waitForTimeout(8000); // l'avviso in basso deve sparire prima di registrare
  let r = await preparaRipresa(d, contesto, 'D6a-riepilogo', { larghezza: 1500 });
  await r.vai(420, 700, 0); await r.inizia(); await r.pausa(1000);
  await r.sopra(d.getByText('680,00 €').first(), { ms: 1100 }); await r.pausa(700);
  await r.sopra(d.getByText('2.201,37 €').first(), { ms: 1100 }); await r.pausa(900);
  await r.clic(b('Conferma e invia'), { dopo: 2600 });
  await r.clic(d.locator('main').getByText('Apri la proforma', { exact: true }).first(), { dopo: 2200 });
  await r.finisci(); await r.chiudi();
  await d.waitForTimeout(7000);
  r = await preparaRipresa(d, contesto, 'D6b-incasso', { larghezza: 1200 });
  await r.vai(560, 470, 0); await r.inizia(); await r.pausa(1200);
  await r.clic(b('Fattura inviata'), { dopo: 1300 });
  await r.clic(b('Segna “Fattura inviata”'), { dopo: 2800 });
  await r.clic(b('Pagata'), { dopo: 1300 });
  await r.clic(b('Segna “Pagata”'), { dopo: 3200 });
  await r.finisci(); await r.chiudi();
}
await ripristina();
await browser.close();
