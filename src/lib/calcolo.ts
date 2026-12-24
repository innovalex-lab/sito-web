// Formula del calcolatore (dal 29/11, sessione 10: prudente e coerente).
//   quota recuperata = somma delle quote dei sistemi scelti, al massimo 0,65
//   ore recuperate all'anno = ore perse al giorno × 220 giorni × avvocati × quota
//   valore annuale = ore recuperate all'anno × tariffa
//   ore al mese = ore all'anno / 12; risparmio mensile = valore annuale / 12 (12 mesi fanno sempre l'anno)
//   ore al giorno restituite a ogni avvocato = ore perse al giorno × quota
// Prima il mensile usava 22 giorni al mese (264 l'anno) e l'annuale 220: 12 mensilità non davano l'annuale.
// Usata dal rendering della pagina (valori iniziali) e da src/scripts/calcolatore.ts.

export interface Ingresso {
  ore: number;
  tariffa: number;
  avvocati: number;
  quote: number[];
}

export interface Esito {
  quota: number;
  sistemi: number;
  annuale: number;
  mensile: number;
  oreAnno: number;
  oreMese: number;
  oreGiorno: number;
}

// Dal 16/12/2026: quote prudenti, al massimo il 35% delle ore sulla posta (src/content/storia.ts, calcolatore)
export const MASSIMO = 0.35;
export const GIORNI_ANNO = 220;
export const MESI = 12;

export function calcola({ ore, tariffa, avvocati, quote }: Ingresso): Esito {
  // Arrotondata ai centesimi: 0,5 + 0,08 + 0,07 in virgola mobile fa 0,6500000000000001
  const quota = Math.min(Math.round(quote.reduce((a, b) => a + b, 0) * 100) / 100, MASSIMO);
  const oreAnno = ore * GIORNI_ANNO * avvocati * quota;
  const annuale = Math.max(0, oreAnno * tariffa);
  return {
    quota,
    sistemi: quote.length,
    annuale,
    mensile: annuale / MESI,
    oreAnno,
    oreMese: oreAnno / MESI,
    oreGiorno: ore * quota,
  };
}

// Formato italiano: punto per le migliaia (anche a quattro cifre), virgola per i decimali, spazio prima dell'unità.
const formatoEuro = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' });
export const euro = (v: number) => formatoEuro.format(v);

const formatoOre = new Intl.NumberFormat('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: 'always' });
/** Ore con un decimale: "91,7 h", "1,0 h". */
export const ore1 = (v: number) => `${formatoOre.format(v)} h`;

const numero = (v: number) => new Intl.NumberFormat('it-IT', { maximumFractionDigits: 1 }).format(v);

/** Il calcolo dichiarato, rifacibile a mano: "1,5 h al giorno × 220 giorni × 1 avvocato × 35% × 150 €/h". */
export function formula(e: Esito, ore: number, tariffa: number, avvocati: number) {
  const etichettaAvvocati = avvocati === 1 ? 'avvocato' : 'avvocati';
  return `${numero(ore)} h al giorno × ${GIORNI_ANNO} giorni × ${avvocati} ${etichettaAvvocati} × ${Math.round(e.quota * 100)}% × ${euro(tariffa)}/h`;
}

/** I testi del risultato, uguali nella pagina costruita e nello script. */
export function testiEsito(e: Esito, avvocati = 5) {
  const minuti = Math.round(e.oreGiorno * 60);
  return {
    annuale: euro(e.annuale),
    oreMese: ore1(e.oreMese),
    // Con 1 avvocato al singolare ("circa 32 minuti al giorno"), con più avvocati "per avvocato"
    oreGiorno: avvocati === 1 ? `circa ${minuti} minuti al giorno` : `circa ${minuti} minuti al giorno per avvocato`,
    mensile: euro(e.mensile),
    // Il mensile è un dodicesimo dell'annuale: lo dice la riga sotto, rifacibile a mano
    mensileDettaglio: `${euro(e.annuale)} ÷ ${MESI} mesi`,
  };
}
