// Confronto dei testi [=] con il sito attuale (index.html sul ramo main, letto con git show, senza checkout).
// uso: node scripts/verifica-uguali.mjs http://localhost:4329/   (oppure importa confrontaUguali nei test)
//
// Due fonti di testi [=]:
//   1. il piano (docs/PIANO-STORYLINE.md): le frasi tra virgolette sulle righe marcate [=], e sulle voci
//      rientrate sotto una riga [=] (per esempio le descrizioni dei tre sistemi nel calcolatore);
//   2. la pagina costruita: ogni elemento con l'attributo data-uguale.
// Per ognuna si controlla che ogni frase sia nel testo visibile di main. Per le frasi del piano si controlla
// anche che siano nella pagina (dalla sessione 2 anche quelle del form della diagnosi).
//
// Testi cambiati per decisione di Federico (dal 25/11/2026). Erano [=] e ora sono diversi da main apposta:
// non sono errori e lo script li elenca a parte.
//   - nel piano hanno la data della decisione al posto di [=] e il testo di main tra parentesi:
//       [25/11] Pulsante finale: "Prenota l'analisi gratuita" (era "Prenota la Diagnosi Operativa").
//   - nella pagina hanno data-modificato="25/11" al posto di data-uguale.
// Per ognuno si controlla che il testo nuovo sia nella pagina, che il testo di prima fosse davvero quello
// di main e che nella pagina non sia rimasto. Un elemento data-modificato deve avere la sua riga nel piano.
//
// Il confronto ignora gli spazi, le virgolette, gli apostrofi e la punteggiatura (. , : ; ! ?): conta che
// le parole e i numeri siano gli stessi e nello stesso ordine. Le differenze si elencano, non si correggono.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const radice = new URL('..', import.meta.url);

export const normalizza = (t) =>
  t
    .normalize('NFC')
    .replace(/[\s  ]+/g, '')
    .replace(/["'“”‘’«»`]/g, '')
    .replace(/[.,:;!?]/g, '');

const entita = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', egrave: 'è', eacute: 'é', agrave: 'à', ograve: 'ò', ugrave: 'ù', igrave: 'ì', Egrave: 'È', euro: '€', times: '×', middot: '·', hellip: '…' };

// Testo di main: via script, stili e svg, poi i tag diventano spazi.
export function testoMain() {
  const html = execFileSync('git', ['show', 'sito-pre-rifacimento:index.html'], { cwd: radice, encoding: 'utf8', maxBuffer: 2e7 });
  return html
    .replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) =>
      e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : (entita[e] ?? m),
    );
}

// Frasi [=] del piano, con la sezione da cui vengono.
export function frasiPiano() {
  const righe = readFileSync(new URL('docs/PIANO-STORYLINE.md', radice), 'utf8').split('\n');
  const frasi = [];
  let sezione = '';
  let genitoreUguale = false;
  for (const [n, riga] of righe.entries()) {
    if (riga.startsWith('#')) sezione = riga.replace(/^#+\s*/, '');
    const rientrata = /^\s{2,}-/.test(riga);
    const marcata = /\[=\]/.test(riga.split('"')[0]);
    if (!rientrata) genitoreUguale = marcata;
    if (!(marcata || (rientrata && genitoreUguale))) continue;
    // Solo il primo blocco di citazioni: il resto della riga è commento del piano
    for (const m of riga.matchAll(/"([^"]+)"/g)) {
      for (const f of m[1].split(/(?<=[.!?])\s+/)) if (normalizza(f)) frasi.push({ riga: n + 1, sezione, frase: f });
    }
  }
  return frasi;
}

const inFrasi = (t) => t.split(/(?<=[.!?])\s+/).filter((f) => normalizza(f));

// Testi del piano cambiati per decisione: la riga comincia con la data tra parentesi quadre, per esempio [25/11].
export function modifichePiano() {
  const righe = readFileSync(new URL('docs/PIANO-STORYLINE.md', radice), 'utf8').split('\n');
  const modifiche = [];
  let sezione = '';
  for (const [n, riga] of righe.entries()) {
    if (riga.startsWith('#')) sezione = riga.replace(/^#+\s*/, '');
    const data = riga.split('"')[0].match(/\[(\d{1,2}\/\d{1,2}(?:-b)?)\]/)?.[1];
    const ora = riga.match(/"([^"]+)"/)?.[1];
    if (!data || !ora) continue;
    // (era [≈] "...") vuol dire che il testo di prima era già una correzione del piano, non il testo di main
    const prima = riga.match(/\(era (\[≈\] )?"([^"]+)"/);
    modifiche.push({ riga: n + 1, sezione, data, ora, era: prima?.[2] ?? '', eraCorretto: Boolean(prima?.[1]) });
  }
  return modifiche;
}

// Etichette aggiunte (dal 28/11, sessione 5): nel piano sono righe [+] "Etichetta sopra il titolo (dal 28/11) ...: "Testo"",
// nella pagina hanno data-aggiunto="28/11". Sono testi nuovi: non si confrontano con main, si elencano a parte.
// Ogni etichetta della pagina deve avere la sua riga nel piano, e viceversa.
export function aggiuntePiano() {
  const righe = readFileSync(new URL('docs/PIANO-STORYLINE.md', radice), 'utf8').split('\n');
  const aggiunte = [];
  for (const [n, riga] of righe.entries()) {
    const m = riga.match(/\[\+\] Etichetta sopra il titolo \(dal (\d{1,2}\/\d{1,2}(?:-b)?)\)[^"]*"([^"]+)"/);
    if (m) aggiunte.push({ riga: n + 1, data: m[1], testo: m[2] });
  }
  return aggiunte;
}

// Etichette tolte (dal 28/11, sessione 7): nel piano sono righe [-28/11] Etichetta tolta ...: "Testo", con (era [=])
// se il testo era quello di main. Nella pagina non c'è più nessuna etichetta con quel testo.
// Voci tolte (dal 29/11, sessione 8): righe [-29/11] Voce tolta ...: "Nome" "Testo". Nome e testo non sono più nella pagina.
// Testi tolti (dal 29/11, sessione 11): righe [-29/11] Testo tolto ...: "Frase" "Frase". Si controllano come le voci.
export function toltePiano() {
  const righe = readFileSync(new URL('docs/PIANO-STORYLINE.md', radice), 'utf8').split('\n');
  const tolte = [];
  for (const [n, riga] of righe.entries()) {
    const m = riga.match(/\[-(\d{1,2}\/\d{1,2}(?:-b)?)\] (Etichetta|Voce|Testo) tolt[ao][^"]*"([^"]+)"(.*)$/);
    if (m) tolte.push({ riga: n + 1, data: m[1], tipo: m[2] === 'Etichetta' ? 'etichetta' : 'voce', testo: m[3], altri: [...m[4].matchAll(/"([^"]+)"/g)].map((x) => x[1]), daMain: /\(era \[=\]\)/.test(m[4]) });
  }
  return tolte;
}

// Testi nuovi con la data della decisione (dal 29/11, sessione 8): righe [+29/11] con uno o più testi tra virgolette.
// Ogni frase è nella pagina e non è in main; ogni elemento data-aggiunto="29/11" della pagina ha la sua riga.
export function nuoviPiano() {
  const righe = readFileSync(new URL('docs/PIANO-STORYLINE.md', radice), 'utf8').split('\n');
  const nuovi = [];
  for (const [n, riga] of righe.entries()) {
    const data = riga.split('"')[0].match(/\[\+(\d{1,2}\/\d{1,2}(?:-b)?)\]/)?.[1];
    if (data) for (const m of riga.matchAll(/"([^"]+)"/g)) nuovi.push({ riga: n + 1, data, testo: m[1] });
  }
  return nuovi;
}

export function confrontaUguali({ uguali, modificati = [], aggiunti = [], etichette = [], testoPagina }) {
  const main = normalizza(testoMain());
  const pagina = normalizza(testoPagina);
  const differenze = [];
  const modifiche = modifichePiano();
  for (const m of modifiche) {
    const dove = `piano riga ${m.riga} (${m.sezione}), cambiato il ${m.data}`;
    if (!m.era) differenze.push(`${dove}: manca il testo di prima tra parentesi, (era "...")`);
    const nuove = inFrasi(m.ora).map(normalizza);
    for (const f of inFrasi(m.ora)) if (!pagina.includes(normalizza(f))) differenze.push(`${dove}: manca nella pagina: "${f}"`);
    for (const f of inFrasi(m.era)) {
      const n = normalizza(f);
      if (!m.eraCorretto && !main.includes(n)) differenze.push(`${dove}: il testo di prima non è quello di main: "${f}"`);
      if (!nuove.includes(n) && pagina.includes(n)) differenze.push(`${dove}: il testo di prima è ancora nella pagina: "${f}"`);
    }
  }
  for (const e of modificati) {
    for (const f of inFrasi(e.testo)) {
      if (!modifiche.some((m) => m.data === e.data && normalizza(m.ora).includes(normalizza(f)))) {
        differenze.push(`pagina, data-modificato="${e.data}": non c'è una riga [${e.data}] nel piano per "${f.trim()}"`);
      }
    }
  }
  const aggiunte = aggiuntePiano();
  const nuovi = nuoviPiano();
  for (const t of nuovi) {
    for (const f of inFrasi(t.testo)) {
      if (!pagina.includes(normalizza(f))) differenze.push(`piano riga ${t.riga}, testo nuovo del ${t.data}: manca nella pagina: "${f}"`);
      // Una risposta di una parola ("No.", "Sì.") è in main per forza: conta il resto della frase
      if (normalizza(f).length > 3 && main.includes(normalizza(f))) differenze.push(`piano riga ${t.riga}, testo nuovo del ${t.data}: è già in main: "${f}"`);
    }
  }
  for (const e of aggiunti) {
    const etichetta = aggiunte.some((a) => a.data === e.data && normalizza(a.testo) === normalizza(e.testo));
    const testo = nuovi.some((t) => t.data === e.data && normalizza(t.testo) === normalizza(e.testo));
    if (!etichetta && !testo) differenze.push(`pagina, data-aggiunto="${e.data}": non c'è una riga [+] o [+${e.data}] nel piano per "${e.testo}"`);
  }
  for (const a of aggiunte) {
    if (!aggiunti.some((e) => e.data === a.data && normalizza(a.testo) === normalizza(e.testo))) differenze.push(`piano riga ${a.riga}: l'etichetta "${a.testo}" (dal ${a.data}) non è nella pagina`);
  }
  const tolte = toltePiano();
  for (const t of tolte.filter((x) => x.tipo === 'voce')) {
    for (const f of [t.testo, ...t.altri]) if (pagina.includes(normalizza(f))) differenze.push(`piano riga ${t.riga}, voce tolta il ${t.data}: "${f}" è ancora nella pagina`);
  }
  for (const t of tolte.filter((x) => x.tipo === 'etichetta')) {
    const dove = `piano riga ${t.riga}, etichetta tolta il ${t.data}`;
    if (etichette.some((e) => normalizza(e) === normalizza(t.testo))) differenze.push(`${dove}: "${t.testo}" è ancora un'etichetta nella pagina`);
    if (t.daMain && !main.includes(normalizza(t.testo))) differenze.push(`${dove}: "${t.testo}" non era il testo di main`);
  }
  for (const f of frasiPiano()) {
    const n = normalizza(f.frase);
    if (!main.includes(n)) differenze.push(`piano riga ${f.riga} (${f.sezione}): diverso da main: "${f.frase}"`);
    if (!pagina.includes(n)) differenze.push(`piano riga ${f.riga} (${f.sezione}): manca nella pagina: "${f.frase}"`);
  }
  for (const u of uguali) {
    for (const f of u.split(/(?<=[.!?])\s+/)) {
      if (normalizza(f) && !main.includes(normalizza(f))) differenze.push(`pagina, data-uguale: diverso da main: "${f.trim()}"`);
    }
  }
  return { frasi: frasiPiano().length, elementi: uguali.length, modifiche, elementiModificati: modificati.length, aggiunte, tolte, nuovi, elementiNuovi: aggiunti.length, differenze };
}

// Testo della pagina con uno spazio tra i nodi, compresi gli esiti nascosti (riuscito, errore)
export const leggiPagina = async (pagina) =>
  pagina.evaluate(() => {
    const testi = [];
    const giro = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement.closest('script,style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    while (giro.nextNode()) testi.push(giro.currentNode.nodeValue);
    return {
      testoPagina: testi.join(' '),
      uguali: [...document.querySelectorAll('[data-uguale]')].map((e) => e.textContent.replace(/\s+/g, ' ').trim()),
      // un <br> nel titolo vale uno spazio
      modificati: [...document.querySelectorAll('[data-modificato]')].map((e) => ({ data: e.dataset.modificato, testo: e.innerText.replace(/\s+/g, ' ').trim() })),
      aggiunti: [...document.querySelectorAll('[data-aggiunto]')].map((e) => ({ data: e.dataset.aggiunto, testo: e.textContent.replace(/\s+/g, ' ').trim() })),
      // Etichette: ogni testo visibile in maiuscolo, oltre agli elementi con una classe da etichetta
      etichette: [...document.querySelectorAll('main *, .eroe *')]
        .filter((e) => e.getClientRects().length && e.children.length === 0 && (getComputedStyle(e).textTransform === 'uppercase' || e.matches('.etichetta, .eroe-marchio')))
        .map((e) => e.textContent.replace(/\s+/g, ' ').trim()),
    };
  });

if (import.meta.url === `file://${process.argv[1]}`) {
  const { chromium } = await import('playwright');
  const url = process.argv[2] ?? 'http://localhost:4329/';
  const browser = await chromium.launch();
  const pagina = await browser.newPage();
  await pagina.goto(url, { waitUntil: 'domcontentloaded' });
  const esito = confrontaUguali(await leggiPagina(pagina));
  await browser.close();
  console.log(`Frasi [=] del piano: ${esito.frasi}. Elementi data-uguale nella pagina: ${esito.elementi}.`);
  if (esito.modifiche.length) {
    console.log(`Modificati per decisione di Federico, non sono errori (${esito.modifiche.length} testi del piano, ${esito.elementiModificati} elementi data-modificato). Per data:`);
    for (const data of [...new Set(esito.modifiche.map((m) => m.data))]) {
      console.log(`${data}:`);
      for (const m of esito.modifiche.filter((x) => x.data === data)) console.log(`- ${m.sezione}: prima "${m.era}", ora "${m.ora}"`);
    }
  }
  if (esito.aggiunte.length) {
    console.log(`Etichette nuove, non sono errori (${esito.aggiunte.length}, testi [+] che main non ha):`);
    for (const a of esito.aggiunte) console.log(`- dal ${a.data}: "${a.testo}"`);
  }
  if (esito.tolte.length) {
    console.log(`Etichette e voci tolte, non sono errori (${esito.tolte.length}). Per data:`);
    for (const data of [...new Set(esito.tolte.map((t) => t.data))]) console.log(`${data}: ${esito.tolte.filter((t) => t.data === data).map((t) => `${t.tipo} "${t.testo}"`).join(', ')}`);
  }
  if (esito.nuovi.length) {
    console.log(`Testi nuovi con la data della decisione, non sono errori (${esito.nuovi.length} testi del piano, ${esito.elementiNuovi} elementi data-aggiunto). Per data:`);
    for (const data of [...new Set(esito.nuovi.map((t) => t.data))]) {
      console.log(`${data}:`);
      for (const t of esito.nuovi.filter((x) => x.data === data)) console.log(`- "${t.testo}"`);
    }
  }
  console.log(esito.differenze.length ? `Differenze (${esito.differenze.length}):\n- ${esito.differenze.join('\n- ')}` : 'Nessuna differenza.');
  process.exit(esito.differenze.length ? 1 : 0);
}
