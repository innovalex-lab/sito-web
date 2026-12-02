// Misure dell'impaginazione della home (fase 4, sessione 5). Due misure, usate dalle prove (scripts/prove-home.mjs)
// e dal report:
//   1. griglia: i bordi del contenitore di ogni sezione e la x di partenza di ogni blocco principale, con lo scarto
//      dalla linea di colonna più vicina (12 colonne, 32 px tra le colonne);
//   2. impaginazione: posizione e misura di ogni testo e di ogni elemento grafico a schermo, per confrontare
//      una larghezza con la stessa pagina di prima (scripts/riferimenti/).
// uso: node scripts/griglia.mjs griglia <url> <larghezza>
//      node scripts/griglia.mjs impaginazione <url> <larghezza> [selettore da escludere]   (JSON su stdout, con movimento ridotto)

export const COLONNE = 12;
export const SPAZIO = 32;

// I blocchi principali, sezione per sezione. Un selettore che finisce con "*" vale per tutti gli elementi trovati.
export const BLOCCHI = [
  ['Prima schermata', 'titolo', '.eroe-titolo'],
  ['Problema', 'titolo', '.problema-testa'],
  ['Problema', 'numero', '.dato*'],
  ['Problema', 'barra della giornata', '.giornata'],
  ['Problema', 'giornata tipo', '.giornata-tipo'],
  ['Problema', 'timeline', '.spreco'],
  ['Calcolatore', 'titolo', '#t-calcolatore'],
  ['Calcolatore', 'testo', '.calc-testa .lead'],
  ['Calcolatore', 'comandi', '.calc-campi'],
  ['Calcolatore', 'risultato', '.calc-colonna'],
  ['Come funziona', 'titolo', '#t-come'],
  ['Come funziona', 'paragrafi', '.come-testo'],
  ['Come funziona', 'testo del pannello', '.come-pannello'],
  ['Come funziona', 'frase', '.come-frase'],
  ['Come funziona', 'titolo della scena', '.scena-titolo'],
  ['Come funziona', 'testo del passo', '.passo-testa'],
  ['Come funziona', 'lastra', '.passo > .lastra'],
  // Dal 29/11 (sessione 11) la Visibilità Economica viene subito dopo Come funziona, con il ciclo economico
  ['Visibilità Economica', 'titolo', '#visibilita-economica .sistema-titolo'],
  ['Visibilità Economica', 'testo', '#visibilita-economica .sistema-intro'],
  ['Visibilità Economica', 'scena', '#visibilita-economica .sistema-scena'],
  ['Visibilità Economica', 'meccanismo', '.meccanismo'],
  ['Visibilità Economica', 'leva', '#visibilita-economica .sp-leva*'],
  ['Visibilità Economica', 'titolo del ciclo', '.ciclo-testa'],
  ['Visibilità Economica', 'lastra del ciclo', '.ciclo-scena'],
  ['Visibilità Economica', 'passaggi del ciclo', '.ciclo-passi'],
  ['Visibilità Economica', 'pulsante', '.sp-azione'],
  // Dalla sessione 12 l'apertura sta dentro la fascia Documenti
  ['Lavoro manuale', 'titolo', '#t-sistemi'],
  ['Lavoro manuale', 'testo', '.sistemi-testa .lead'],
  ['Ordine Operativo', 'titolo', '#ordine-operativo .sistema-titolo'],
  ['Ordine Operativo', 'lastra', '#ordine-operativo .sistema-scena'],
  ['Ordine Operativo', 'voce', '#ordine-operativo .sistema-voci > li*'],
  ['Governance Operativa', 'titolo', '#governance-operativa .sistema-titolo'],
  ['Governance Operativa', 'lastra', '#governance-operativa .sistema-scena'],
  ['Governance Operativa', 'voce', '#governance-operativa .sistema-voci > li*'],
  ['Tutto lo studio', 'titolo', '#t-studio'],
  ['Tutto lo studio', 'testo', '.studio-intro'],
  ['Tutto lo studio', 'elenco', '.giro-voci'],
  ['Tutto lo studio', 'palco', '.giro-palco'],
  ['Riepilogo', 'titolo', '#t-riepilogo'],
  ['Riepilogo', 'testo', '.riepilogo-testo'],
  ['Riepilogo', 'blocco', '.riepilogo-blocco*'],
  ['Compliance', 'titolo', '#t-compliance'],
  ['Compliance', 'voce', '.compliance-voci > li*'],
  ['Risultati reali', 'titolo', '#t-risultati'],
  ['Risultati reali', 'caso', '.risultati .caso'],
  ['Risultati reali', 'citazione', '.risultati .voce'],
  ['Form', 'titolo e testo', '.diagnosi-testo'],
  ['Form', 'modulo', '.modulo-area'],
  ['FAQ', 'titolo', '.faq-testa'],
  ['FAQ', 'domande', '.faq-elenco'],
  ['Piè di pagina', 'marchio', '.piede-marchio'],
  ['Piè di pagina', 'contatti', '.piede-dati'],
  ['Piè di pagina', 'compliance', '.piede-compliance'],
];

// Griglia: per ogni blocco la x di impaginazione (somma degli offsetLeft, senza le trasformazioni delle lastre)
// e lo scarto dalla linea di colonna più vicina del suo contenitore.
export const misuraGriglia = (pagina) =>
  pagina.evaluate(
    ({ BLOCCHI, COLONNE, SPAZIO }) => {
      const xDi = (el) => {
        let x = 0;
        for (let e = el; e; e = e.offsetParent) x += e.offsetLeft;
        return x;
      };
      const interno = (c) => {
        const s = getComputedStyle(c);
        const x = xDi(c);
        return [x + parseFloat(s.paddingLeft), x + c.offsetWidth - parseFloat(s.paddingRight)];
      };
      const contenitori = [...document.querySelectorAll('.pagina-filo .contenitore')]
        .filter((c) => c.getClientRects().length && !c.closest('nav'))
        .map((c) => ({ dove: c.closest('section, header, footer')?.id || c.closest('section, header, footer')?.className.split(' ')[0] || '', bordi: interno(c).map((v) => Math.round(v * 10) / 10) }));
      const blocchi = [];
      for (const [sezione, nome, selettore] of BLOCCHI) {
        const tutti = selettore.endsWith('*');
        const trovati = [...document.querySelectorAll(tutti ? selettore.slice(0, -1) : selettore)].filter((e) => e.getClientRects().length);
        for (const [i, el] of (tutti ? trovati : trovati.slice(0, 1)).entries()) {
          const [a, z] = interno(el.closest('.contenitore'));
          const passo = (z - a + SPAZIO) / COLONNE;
          const x = xDi(el);
          const colonna = Math.round((x - a) / passo);
          blocchi.push({
            sezione,
            nome: tutti ? `${nome} ${i + 1}` : nome,
            x: Math.round(x * 10) / 10,
            largo: Math.round(el.offsetWidth),
            colonna: colonna + 1,
            scarto: Math.round((x - (a + colonna * passo)) * 10) / 10,
          });
        }
      }
      // Ogni figlio diretto di una griglia comune, per la prova: nessuno fuori linea
      const figli = [];
      for (const g of document.querySelectorAll('.griglia-12, .testa-sezione, .fila-3, .fila-4')) {
        if (getComputedStyle(g).display !== 'grid' || !g.getClientRects().length) continue;
        const [a, z] = interno(g.closest('.contenitore'));
        const passo = (z - a + SPAZIO) / COLONNE;
        for (const el of g.children) {
          if (!el.getClientRects().length || getComputedStyle(el).position === 'absolute') continue;
          const x = xDi(el);
          figli.push({ chi: `${g.className.split(' ')[0]} > ${el.className?.split?.(' ')[0] || el.tagName.toLowerCase()}`, scarto: Math.round((x - (a + Math.round((x - a) / passo) * passo)) * 10) / 10 });
        }
      }
      return { larghezza: innerWidth, contenitori, blocchi, figli };
    },
    { BLOCCHI, COLONNE, SPAZIO },
  );

// Impaginazione: ogni testo a schermo (riquadro e numero di righe) e ogni elemento grafico, in ordine di documento.
// I testi dentro un elemento [data-aggiunto] (le etichette nuove) si elencano a parte. Quello che sta dentro
// `escludi` (le parti cambiate apposta) non si misura.
export const misuraImpaginazione = (pagina, escludi = '') =>
  pagina.evaluate(async (escludi) => {
    await document.fonts.ready;
    const radice = document.querySelector('.pagina-filo');
    const y0 = scrollY;
    const arr = (v) => Math.round(v * 2) / 2;
    const voci = [];
    const aggiunti = [];
    const giro = document.createTreeWalker(radice, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (giro.nextNode()) {
      const n = giro.currentNode;
      if (escludi && (n.nodeType === 3 ? n.parentElement : n).closest(escludi)) continue;
      if (n.nodeType === 3) {
        if (!n.nodeValue.trim() || n.parentElement.closest('script, style')) continue;
        const g = document.createRange();
        g.selectNodeContents(n);
        const righe = [...g.getClientRects()].filter((r) => r.width > 0 && r.height > 0);
        if (!righe.length) continue;
        const r = g.getBoundingClientRect();
        const voce = { t: n.nodeValue.replace(/\s+/g, ' ').trim().slice(0, 40), x: arr(r.left), y: arr(r.top + y0), w: arr(r.width), h: arr(r.height), righe: new Set(righe.map((q) => Math.round(q.top))).size };
        if (n.parentElement.closest('[data-aggiunto]')) aggiunti.push(voce);
        else voci.push(voce);
      } else if (n.matches('img, svg, input, select, textarea, button, a.btn, .lastra, .giro-palco, .calc-risultato, .modulo, figure')) {
        if (!n.getClientRects().length || n.closest('[aria-hidden="true"] svg')) continue;
        const r = n.getBoundingClientRect();
        voci.push({ t: `<${n.tagName.toLowerCase()}${n.className && typeof n.className === 'string' ? '.' + n.className.split(' ')[0] : ''}>`, x: arr(r.left), y: arr(r.top + y0), w: arr(r.width), h: arr(r.height), righe: 0 });
      }
    }
    return { larghezza: innerWidth, alto: document.documentElement.scrollHeight, escludi, voci, aggiunti };
  }, escludi);

// Confronto con l'impaginazione di prima. Uguale vuol dire: stessi testi nello stesso ordine, stessa x, stessa
// larghezza, stessa altezza e stesse righe; la y può solo scendere, a scalini, e solo dove è entrata un'etichetta nuova.
export function confrontaImpaginazione(prima, dopo, tolleranza = 1) {
  const diversi = [];
  if (prima.voci.length !== dopo.voci.length) diversi.push(`numero di elementi: ${prima.voci.length} prima, ${dopo.voci.length} dopo`);
  const scalini = [];
  let scarto = 0;
  for (let i = 0; i < Math.min(prima.voci.length, dopo.voci.length); i++) {
    const [a, b] = [prima.voci[i], dopo.voci[i]];
    if (a.t !== b.t) {
      diversi.push(`testo ${i}: "${a.t}" prima, "${b.t}" dopo`);
      break;
    }
    const dy = b.y - a.y;
    for (const k of ['x', 'w', 'h']) if (Math.abs(a[k] - b[k]) > tolleranza) diversi.push(`"${a.t}": ${k} ${a[k]} prima, ${b[k]} dopo`);
    if (a.righe !== b.righe) diversi.push(`"${a.t}": ${a.righe} righe prima, ${b.righe} dopo`);
    if (Math.abs(dy - scarto) > tolleranza) {
      scalini.push({ prima: a.t, da: scarto, a: dy });
      scarto = dy;
    }
  }
  return { diversi, scalini, aggiunti: dopo.aggiunti, alto: [prima.alto, dopo.alto] };
}

if (import.meta.url === `file://${process.argv[1]}` && process.argv[2] !== 'sezioni') {
  const { chromium } = await import('playwright');
  const [cosa, url = 'http://localhost:4329/', larghezza = '1440', escludi = ''] = process.argv.slice(2);
  const w = Number(larghezza);
  const browser = await chromium.launch();
  const pagina = await browser.newPage({ viewport: { width: w, height: w < 768 ? 844 : 900 }, reducedMotion: 'reduce' });
  await pagina.goto(url, { waitUntil: 'networkidle' });
  console.log(JSON.stringify(cosa === 'impaginazione' ? await misuraImpaginazione(pagina, escludi) : await misuraGriglia(pagina), null, cosa === 'impaginazione' ? 0 : 1));
  await browser.close();
}

// Fase 11 (02/12/2026): le sezioni cambiano ordine, quindi l'impaginazione non si confronta più in sequenza su tutta
// la pagina ma sezione per sezione, con la build della fase 10 (d75fcd4). Per ogni sezione rimasta: stessi testi e
// stessi elementi grafici nello stesso ordine, stessa x, larghezza, altezza e righe. La y non conta: le sezioni si
// spostano apposta. `prima` e `dopo` sono i selettori nella build di prima e in quella di adesso; `escludi` le parti
// cambiate apposta nella fase 11 (titoli ed etichette nuovi, numeri tolti, scena, ciclo, domande nuove).
export const SEZIONI_FASE11 = [
  { nome: 'problema', prima: '#problema', dopo: '#problema', escludi: '.problema-testa .testa-intro, .dato, .fonte, .spreco-ora:has([data-aggiunto="2/12"])' },
  { nome: 'come funziona', prima: '#come-funziona', dopo: '#come-funziona', escludi: '.scena-pista, .scena-titolo' },
  { nome: 'collaboratori', prima: '#governance-operativa', dopo: '#collaboratori', escludi: '.etichetta, .sistema-titolo' },
  { nome: 'documenti', prima: '#documenti', dopo: '#documenti', escludi: '.etichetta, .df-titolo' },
  { nome: 'ogni email al posto giusto', prima: '#ordine-operativo', dopo: '#ordine-operativo', escludi: '' },
  { nome: 'redditività', prima: 'section#visibilita-economica', dopo: 'section#redditivita', escludi: '.etichetta, .ciclo' },
  { nome: 'calcolatore', prima: '#calcolatore', dopo: '#calcolatore', escludi: '.calc-testa, .cs-nome, .cr-base' },
  { nome: 'risultati', prima: '#risultati', dopo: '#risultati', escludi: '.caso-titolo' },
  { nome: 'compliance', prima: '#compliance', dopo: '#compliance', escludi: '' },
  { nome: 'faq, intestazione', prima: '.faq-testa', dopo: '.faq-testa', escludi: '' },
  { nome: 'form', prima: '#contatti', dopo: '#contatti', escludi: '.faq' },
  { nome: 'piè di pagina', prima: '.piede', dopo: '.piede', escludi: '' },
];

export const misuraSezioni = (pagina, lato) =>
  pagina.evaluate(
    async ({ sezioni, lato }) => {
      await document.fonts.ready;
      const arr = (v) => Math.round(v * 2) / 2;
      const esito = {};
      for (const s of sezioni) {
        const radice = document.querySelector(s[lato]);
        if (!radice) {
          esito[s.nome] = null;
          continue;
        }
        const voci = [];
        const giro = document.createTreeWalker(radice, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
        while (giro.nextNode()) {
          const n = giro.currentNode;
          const el = n.nodeType === 3 ? n.parentElement : n;
          if (s.escludi && el.closest(s.escludi)) continue;
          if (n.nodeType === 3) {
            if (!n.nodeValue.trim() || el.closest('script, style, [data-aggiunto], .sr-only')) continue;
            const g = document.createRange();
            g.selectNodeContents(n);
            const righe = [...g.getClientRects()].filter((r) => r.width > 0 && r.height > 0);
            if (!righe.length) continue;
            const r = g.getBoundingClientRect();
            voci.push({ t: n.nodeValue.replace(/\s+/g, ' ').trim().slice(0, 40), x: arr(r.left), w: arr(r.width), h: arr(r.height), righe: new Set(righe.map((q) => Math.round(q.top))).size });
          } else if (n.matches('img, svg, input, select, textarea, button, a.btn, .lastra, .calc-risultato, .modulo, figure')) {
            if (!n.getClientRects().length || n.closest('[aria-hidden="true"] svg')) continue;
            const r = n.getBoundingClientRect();
            voci.push({ t: `<${n.tagName.toLowerCase()}${n.className && typeof n.className === 'string' ? '.' + n.className.split(' ')[0] : ''}>`, x: arr(r.left), w: arr(r.width), h: arr(r.height), righe: 0 });
          }
        }
        esito[s.nome] = voci;
      }
      return { larghezza: innerWidth, sezioni: esito };
    },
    { sezioni: SEZIONI_FASE11, lato },
  );

export function confrontaSezioni(prima, dopo, tolleranza = 1) {
  const diversi = [];
  for (const [nome, a] of Object.entries(prima.sezioni)) {
    const b = dopo.sezioni[nome];
    if (!a || !b) {
      diversi.push(`${nome}: sezione mancante (${a ? 'dopo' : 'prima'})`);
      continue;
    }
    if (a.length !== b.length) diversi.push(`${nome}: ${a.length} elementi prima, ${b.length} dopo`);
    for (let i = 0; i < Math.min(a.length, b.length); i++) {
      if (a[i].t !== b[i].t) {
        diversi.push(`${nome}, elemento ${i}: "${a[i].t}" prima, "${b[i].t}" dopo`);
        break;
      }
      for (const k of ['x', 'w', 'h']) if (Math.abs(a[i][k] - b[i][k]) > tolleranza) diversi.push(`${nome}, "${a[i].t}": ${k} ${a[i][k]} prima, ${b[i][k]} dopo`);
      if (a[i].righe !== b[i].righe) diversi.push(`${nome}, "${a[i].t}": ${a[i].righe} righe prima, ${b[i].righe} dopo`);
    }
  }
  return diversi;
}

// uso: node scripts/griglia.mjs sezioni <url della build della fase 10> 390   (JSON del riferimento su stdout)
if (import.meta.url === `file://${process.argv[1]}` && process.argv[2] === 'sezioni') {
  const { chromium } = await import('playwright');
  const [, , , url, larghezza = '390'] = process.argv;
  const browser = await chromium.launch();
  const pagina = await browser.newPage({ viewport: { width: Number(larghezza), height: 844 }, reducedMotion: 'reduce' });
  await pagina.goto(url, { waitUntil: 'networkidle' });
  console.log(JSON.stringify(await misuraSezioni(pagina, 'prima')));
  await browser.close();
}
