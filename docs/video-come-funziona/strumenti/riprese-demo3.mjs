// Riprese sulla demo in modalità ripresa (?ripresa=1), finestra vera 1392 punti a scala 2, ritmo lento.
// Uso: node riprese-demo3.mjs [archivio] [team] [crm] [attivita] [pipeline] [riepilogo] [ripristina]
// "team" continua dentro la pratica: assegnazione, poi tutto quello che c'è nella scheda.
import fs from 'node:fs';
import { collega } from './collega.mjs';
import { preparaRipresa } from './riprendi.mjs';
const quali = process.argv.slice(2); const fai = (n) => quali.includes(n);
const BASE = 'https://demo.innovalexai.it';
const MAIL = 'Re: Bozza di ricorso per decreto ingiuntivo Edilvetta';
const { browser, contesto } = await collega();
const d = contesto.pages().find((x) => x.url().startsWith(BASE)); await d.bringToFront();
const b = (nome) => d.getByRole('button', { name: nome, exact: true }).first();
const vai = async (h) => { await d.goto(BASE + '/?ripresa=1' + h); await d.waitForTimeout(2800); };
let r; const tempi = {};
const apri = async (nome, x = 760, y = 520) => { r = await preparaRipresa(d, contesto, nome, { larghezza: 1392, scala: 2 }); tempi[nome] = {}; r.t0 = Date.now(); r.nome = nome; await r.vai(x, y, 0); await r.inizia(); };
const segna = (n) => { tempi[r.nome][n] = +((Date.now() - r.t0) / 1000).toFixed(2); };
const chiudi = async () => { await r.finisci().catch((e) => console.log('finisci:', e.message)); await r.chiudi(); fs.writeFileSync('../riprese/demo3-tempi.json', JSON.stringify(tempi, null, 1)); };
// scorre la pagina (l'area che scorre è <main>) fino a portare in alto l'ultimo elemento con quel testo esatto
const scorri = async (testo, margine = 80, ms = 1100) => {
  const ok = await d.evaluate(([t, m]) => { const main = document.querySelector('main'); const els = [...main.querySelectorAll('*')].filter((e) => e.childElementCount === 0 && e.textContent.trim() === t); const e = els[els.length - 1]; if (!e) return false; main.scrollTo({ top: main.scrollTop + e.getBoundingClientRect().top - main.getBoundingClientRect().top - m, behavior: 'smooth' }); return true; }, [testo, margine]);
  if (!ok) console.log('  non trovato per lo scorrimento:', testo); await r.pausa(ms + 400); segna('scorri ' + testo);
};
const su = async () => { await d.evaluate(() => document.querySelector('main').scrollTo({ top: 0, behavior: 'smooth' })); await r.pausa(1200); };
const sopra = async (loc, opz = {}) => { try { await r.sopra(loc, { ms: 900, ...opz }); } catch (e) { console.log('  sopra: elemento non visibile'); } };
const prova = async (nome, f) => { try { await f(); console.log('OK', nome, JSON.stringify(tempi[nome] || {})); } catch (e) { console.log('ERRORE', nome, e.message.split('\n')[0]); if (r) await chiudi().catch(() => {}); } };

async function ripristina() {
  await d.goto(BASE + '/?ripresa=0#/panoramica/dashboard'); await d.waitForTimeout(3000);
  const apriMenu = b('Apri menu'); if (await apriMenu.count()) { await apriMenu.click(); await d.waitForTimeout(700); }
  await b('Ripristina demo').click(); await d.waitForTimeout(1200);
  const conf = d.locator('[role=dialog] button, [role=alertdialog] button').filter({ hasText: /Ripristina/ }).first();
  if (await conf.count()) { await conf.click(); await d.waitForTimeout(1500); }
  await d.waitForTimeout(5000); await vai('#/panoramica/dashboard'); console.log('Demo ripristinata');
}

if (fai('archivio')) await prova('E1-archivio', async () => {
  await vai('#/posta/archivio'); await apri('E1-archivio', 900, 640); await r.pausa(1800);
  const riga = d.locator('main tr', { hasText: MAIL }).first();
  await sopra(riga.getByText(MAIL, { exact: true })); segna('mail'); await r.pausa(2600);
  await sopra(riga.getByText('Avv. Giulia Ferrandi').first()); await r.pausa(1200);
  await sopra(riga.getByText('Inclusa nel riepilogo', { exact: false }).first()); segna('etichette'); await r.pausa(1500);
  await sopra(riga.getByText('Scadenza confermata').first()); await r.pausa(2600);
  await chiudi();
});

if (fai('team')) await prova('E2-team-pratica', async () => {
  await vai('#/team/carichi'); await apri('E2-team-pratica', 820, 560); await r.pausa(1800);
  await sopra(d.getByText('Assegnazioni, 30 giorni').first(), { dy: 34 }); segna('contatore'); await r.pausa(2200);
  await scorri('Ultime assegnazioni', 70);
  const collegamento = d.locator('main a', { hasText: 'Rossi Srl c. Edilvetta' }).first();
  await sopra(collegamento, { dx: -150 }); segna('assegnazione'); await r.pausa(3000);
  await r.clic(collegamento, { dopo: 3200 }); segna('dentro la pratica'); await r.pausa(1500);
  await sopra(d.getByText('Avv. Sara Lombrici', { exact: false }).first(), { dy: 4 }); await r.pausa(2400);
  await scorri('Checklist', 70); await sopra(d.getByText('Deposito del ricorso in Tribunale').first()); await r.pausa(2800);
  await scorri('Cronologia', 70); await sopra(d.getByText('Email inclusa nel riepilogo attività', { exact: false }).first()); await r.pausa(1800);
  await sopra(d.getByText('Assegnata a Avv. Sara Lombrici').first()); await r.pausa(1400);
  await sopra(d.getByText('Email collegata alla pratica').first()); await r.pausa(2400);
  await scorri('Ore e valore', 70); await sopra(d.getByText('1.742,20 €').last()); await r.pausa(2600);
  await scorri('Scadenze', 70); await sopra(d.getByText('Confermata', { exact: false }).last()); await r.pausa(2800);
  await scorri('Documenti dal cliente', 70); await sopra(d.getByText('DDT firmati.pdf').last()); await r.pausa(2400);
  await scorri('Collaboratori', 70); await sopra(d.getByText('Cartella di lavoro', { exact: true }).last()); await r.pausa(3000);
  await chiudi();
});

if (fai('crm')) await prova('E3-crm', async () => {
  await vai('#/crm/contatti/scheda/cli-001'); await apri('E3-crm', 820, 560); await r.pausa(2400);
  await scorri('Pratiche', 70); await r.pausa(600);
  await scorri('Email recenti', 70); await sopra(d.getByText(MAIL, { exact: true }).first()); await r.pausa(3200);
  await chiudi();
});

if (fai('attivita')) await prova('E4-attivita', async () => {
  await vai('#/economico/attivita'); await apri('E4-attivita', 820, 560); await r.pausa(2200);
  await scorri('Conferma tutte le ore stimate', 40);
  await sopra(d.getByText(MAIL, { exact: true }).first()); segna('mail'); await r.pausa(2400);
  await sopra(d.locator('main tr', { hasText: MAIL }).first().getByText('25,20 €').first()); await r.pausa(2800);
  await chiudi();
});

if (fai('pipeline')) await prova('E5-pipeline', async () => {
  await vai('#/pratiche/pipeline'); await apri('E5-pipeline', 820, 640); await r.pausa(2000);
  const carta = d.locator('article[draggable]', { hasText: 'Rossi Srl c. Edilvetta' }).first();
  await sopra(carta, { dy: -20 }); await r.pausa(1500);
  await r.clic(carta.locator('button').last(), { dopo: 3000 }); segna('fase cambiata');
  await r.clic(b('Avvisa il cliente'), { dopo: 2600 }); segna('avviso aperto');
  await sopra(d.locator('[role=dialog] textarea').first()); await r.pausa(3000);
  await r.clic(d.locator('[role=dialog]').getByRole('button', { name: 'Invia', exact: true }), { dopo: 3500 }); segna('avviso inviato');
  await chiudi();
});

if (fai('riepilogo')) await prova('E6-riepilogo', async () => {
  await vai('#/economico/richiesta?cliente=cli-001'); await apri('E6-riepilogo', 820, 620); await r.pausa(2200);
  await sopra(d.getByText(MAIL, { exact: true }).first()); segna('stima'); await r.pausa(2600);
  await sopra(d.getByText('25,20 €').last()); await r.pausa(1600);
  await r.clic(b('Accetta tutto'), { dopo: 3500 }); segna('stime confermate');
  await sopra(d.getByText(MAIL, { exact: false }).last()); await r.pausa(2400);
  await sopra(d.getByText('2.210,51 €').first()); segna('totale'); await r.pausa(2600);
  await r.clic(b('Conferma e invia'), { dopo: 3500 }); segna('inviato');
  await r.clic(d.locator('main').getByText('Apri la proforma', { exact: true }).first(), { dopo: 3200 }); segna('proforma');
  await r.clic(b('Fattura inviata'), { dopo: 1800 });
  await r.clic(b('Segna “Fattura inviata”'), { dopo: 3500 }); segna('fattura inviata');
  await r.clic(b('Pagata'), { dopo: 1800 });
  await r.clic(b('Segna “Pagata”'), { dopo: 4000 }); segna('pagata');
  await chiudi();
});

const stampa = async (et, sel = 'main', da = '', n = 700) => { const t = (await d.locator(sel).first().innerText().catch(() => '(niente)')).replace(/\n+/g, ' ~ '); const i = da ? Math.max(0, t.indexOf(da)) : 0; console.log('  [' + et + ']', t.slice(i, i + n)); };

// Solleciti: dalla dashboard al sollecito pronto, invio con un clic, poi Pagata e lo scaduto torna a zero.
if (fai('solleciti')) await prova('F1-solleciti', async () => {
  await d.goto(BASE + '/?ripresa=1&solleciti=1#/panoramica/dashboard'); await d.waitForTimeout(3000);
  await apri('F1-solleciti', 760, 300); await r.pausa(2200);
  await sopra(d.locator('main').getByText('Scaduto 3.000,00 €', { exact: false }).last()); segna('scaduto'); await r.pausa(2600);
  await r.clic(d.locator('main').getByText('Vedi il sollecito', { exact: true }).first(), { dopo: 3000 }); segna('sollecito pronto');
  await sopra(d.locator('main').getByText('Sollecito pronto per Rossi Srl', { exact: false }).first(), { dx: -120 }); await r.pausa(1500);
  await sopra(d.locator('main').getByText('Salvo errore, non risulta', { exact: false }).first(), { dx: -200 }); await r.pausa(2600);
  await r.clic(d.locator('main').getByText('Invia sollecito', { exact: true }).first(), { dopo: 4000 }); segna('sollecito inviato');
  await stampa('dopo invio', 'main', 'Solleciti', 900); await stampa('finestra', '[role=dialog]');
  await r.pausa(1500); await su(); segna('in alto');
  await r.clic(b('Pagata'), { dopo: 1800 }); await stampa('finestra pagata', '[role=dialog]');
  await r.clic(b('Segna “Pagata”'), { dopo: 4500 }); segna('pagata');
  await stampa('dopo pagata', 'main', 'Dal lavoro', 700);
  await chiudi();
});

// Richiesta documenti al cliente, dalla scheda della pratica.
if (fai('documenti')) await prova('F2-documenti', async () => {
  await vai('#/pratiche/scheda/pr-001'); await apri('F2-documenti', 820, 620); await r.pausa(2400);
  await r.clic(b('Richiedi documenti').first(), { dopo: 2600 }); segna('finestra aperta');
  const dlg = d.locator('[role=dialog]').first();
  const elenco = dlg.locator('textarea').last();
  await r.clic(elenco, { dopo: 600 }); segna('clic elenco');
  await elenco.pressSequentially('Visura camerale aggiornata', { delay: 55 }); await d.keyboard.press('Enter');
  await elenco.pressSequentially('Estratto conto del cliente Edilvetta', { delay: 55 }); segna('elenco scritto'); await r.pausa(1800);
  const invia = dlg.getByRole('button', { name: 'Invia', exact: true });
  await invia.scrollIntoViewIfNeeded(); await r.pausa(900); segna('in fondo');
  await stampa('finestra prima', '[role=dialog]', 'Documenti da chiedere', 700);
  await r.clic(invia, { dopo: 4000 }); segna('richiesta inviata');
  await stampa('finestra dopo', '[role=dialog]'); await r.pausa(1500);
  await chiudi();
});

if (fai('ripristina')) await ripristina();
browser.close().catch(() => {}); setTimeout(() => process.exit(0), 1500);
