// Verifica dei testi della home sull'HTML finale: testo visibile, title, meta description e gli attributi
// che diventano testo (aria-label, alt, title, placeholder, data-testo, data-invio, data-errore-*).
// Si usa da astro.config.mjs a fine build, oppure a mano: node scripts/verifica-testi.mjs dist/index.html
// In produzione (VERCEL_ENV=production) ogni violazione ferma la build; nelle anteprime è un avviso.
import fs from 'node:fs';

export const regole = [
  // Dal 16/12/2026 l'unica eccezione è il title della home, scelto da Federico con il trattino ("INNOVALEX — Tu fai solo
  // l'avvocato..."): lo mostra il browser, non i font del sito, che il trattino lungo non lo hanno.
  // Dal 16/12/2026 anche i title delle pagine /audit, /audit/grazie e /video, con la stessa forma.
  { nome: 'trattino lungo', re: /\u2014/g, eccezioni: ['INNOVALEX — Tu fai solo', 'INNOVALEX — L’Audit delle 18:30', 'INNOVALEX — Grazie, l’Audit', 'INNOVALEX — Come funziona, in 2 minuti'] },
  // Prezzi del prodotto: parole di listino o cifre in euro legate a un periodo o a un utente.
  // Le cifre fittizie dentro le interfacce disegnate (per esempio 2.775 €) non sono prezzi.
  // Dal 29/11 (sessione 10) la prima schermata dice "66.000 € di lavoro che ogni anno non diventa fattura": non scatta
  // la regola, quindi l'eccezione per "€66.000 /anno" non serve più.
  { nome: 'prezzo', re: /\b(prezz[oi]|listino|canone|abbonament[oi]|a partire da)\b|€\s?\d[\d.,]*\s?(\/|al|a|per)\s?(mese|anno|utente|licenza)|\d[\d.,]*\s?€\s?(\/|al|a|per)\s?(mese|anno|utente|licenza)/gi },
  // Eccezione decisa il 24/11/2026: "Posta in arrivo" è il nome della cartella di Outlook nelle lastre
  // (prima schermata e scena, passo 1), non un annuncio di funzioni future. Si esclude solo la stringa
  // esatta, maiuscola compresa: "posta in arrivo" o "In arrivo" da soli fanno ancora scattare la regola.
  // Dal 16/12/2026 anche la conferma dell'Audit inviato davvero via email (terza spec di Federico)
  { nome: '"In arrivo"', re: /\bin arrivo\b/gi, eccezioni: ['Posta in arrivo', 'è in arrivo tra pochi secondi'] },
  { nome: '"agente AI"', re: /\bagent[ei]\s+(AI|IA)\b/gi },
  { nome: '"Germania"', re: /german[iy]a?\b/gi },
  { nome: '"Tavolo Fondatori"', re: /tavolo\s+fondatori/gi },
  // Dal 25/11 al 15/12/2026 qui era vietata anche "diagnosi" (si diceva "analisi gratuita"). Dal 16/12/2026 (spec di
  // Federico) l'offerta si chiama di nuovo "Diagnosi di 20 minuti": la regola è tolta.
];

// Parole vietate nei testi della home e della 404 (fase 11, decisione di Federico del 02/12/2026). Privacy e cookie
// policy non passano da qui: sono testi legali che non cambiano ("decisioni automatizzate" è la formula del GDPR).
// Dal 04/12/2026 (sito finale): "report" non compare più da nessuna parte, nemmeno nella grafica del pannello
// (il documento si chiama "Riepilogo attività"); i solleciti sono attivi e si possono citare.
export const regoleHome = [
  { nome: '"report" (si dice "Riepilogo attività")', re: /\breport\b/gi },
  { nome: '"automazione"', re: /\bautomazion[ei]\b/gi },
  { nome: '"automatizzato"', re: /\bautomatizzat\w*/gi },
  { nome: '"recupera il fatturato"', re: /\brecuper\w* il fatturato\b/gi },
  { nome: '"fatturato invisibile"', re: /\bfatturato invisibile\b/gi },
  { nome: '"ore fatturate"', re: /\bore fatturate\b/gi },
  { nome: '"più fatturato"', re: /\bpiù fatturato\b/gi },
  // Dal 16/12/2026 (spec di Federico, nuovo posizionamento): parole da eliminare ovunque nella home
  { nome: '"gestionale"', re: /\bgestional[ei]\b/gi },
  // Seconda spec del 16/12/2026: si dice Diagnosi
  { nome: '"discovery"', re: /\bdiscovery\b/gi },
  // La Diagnosi dura 20 minuti ovunque
  { nome: '"30 minuti" (la Diagnosi è di 20)', re: /\b(30|trenta) minuti\b/gi },
  { nome: '"timesheet"', re: /\btimesheet\b/gi },
  { nome: '"sotto il tuo controllo"', re: /\bsotto il tuo controllo\b/gi },
  { nome: '"Scopri di più"', re: /\bscopri di più\b/gi },
  // La riconciliazione non è attiva (src/content/funzioni.ts): nessuna frase la può promettere
  { nome: '"riconciliazione" (funzione non attiva)', re: /\briconcili\w*/gi },
];

export function testoVisibile(html) {
  const attributi = [
    ...[...html.matchAll(/\s(?:aria-label|alt|title|placeholder|data-testo|data-invio|data-errore-[a-z]+)="([^"]*)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/<meta\s+name="description"\s+content="([^"]*)"/g)].map((m) => m[1]),
  ];
  const corpo = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  return [corpo, ...attributi]
    .join(' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ');
}

// Vero se il risultato in posizione i fa parte di un'occorrenza esatta (maiuscole comprese) della stringa e.
function esattaIntorno(testo, i, lunghezza, e) {
  for (let k = Math.max(0, i - e.length); k <= i; k++) {
    if (testo.startsWith(e, k) && k + e.length >= i + lunghezza) return true;
  }
  return false;
}

export function verificaTesti(html, { home = false } = {}) {
  const testo = testoVisibile(html);
  const trovati = [];
  for (const r of home ? [...regole, ...regoleHome] : regole) {
    for (const m of testo.matchAll(r.re)) {
      const i = m.index ?? 0;
      if (r.eccezioni?.some((e) => esattaIntorno(testo, i, m[0].length, e))) continue;
      trovati.push({ regola: r.nome, contesto: testo.slice(Math.max(0, i - 50), i + m[0].length + 50).trim() });
    }
  }
  return trovati;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const file = process.argv[2] ?? 'dist/index.html';
  const trovati = verificaTesti(fs.readFileSync(file, 'utf8'), { home: /(^|\/)(index|404)\.html$/.test(file) });
  for (const t of trovati) console.log(`- ${t.regola}: "...${t.contesto}..."`);
  console.log(trovati.length ? `${trovati.length} problemi nei testi di ${file}` : `Testi di ${file}: nessun problema`);
  process.exit(trovati.length ? 1 : 0);
}
