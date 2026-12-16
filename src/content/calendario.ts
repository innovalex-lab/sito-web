// Calendario della Diagnosi di 20 minuti su Cal.com (16/12/2026, spec di Federico).
//
// COME COLLEGARLO
// Incolla in `url` il link pubblico dell'evento Cal.com, per esempio 'https://cal.com/federico-garau/diagnosi-20-min',
// poi build e pubblicazione. Nient'altro da toccare: il layout è già pronto.
// - Con `url` vuoto (com'è adesso) la conferma del form della Diagnosi resta quella di oggi: "Ti scrivo entro un giorno
//   lavorativo per fissare i 20 minuti".
// Vale per il form della Diagnosi nella home e nella pagina /video (stesso componente).
// - Con `url` pieno, dopo l'invio del form (la richiesta arriva comunque su ClickUp e per email, con il cellulare) la
//   conferma mostra il pulsante "Scegli giorno e ora", che apre Cal.com in una nuova scheda con nome ed email già
//   compilati (parametri `name` e `email` di Cal.com). Testi in src/content/storia.ts (diagnosi.form.calendario),
//   comportamento in src/components/sezioni/Diagnosi.astro e src/scripts/diagnosi.ts.
//
// Dalla sera del 16/12/2026 c'è anche il calendario incorporato (calendarioIncorporato, in fondo al file): dove il form
// della Diagnosi ha `incorporato`, dopo l'invio il calendario compare dentro la pagina. Script e cookie di Cal.com si
// caricano solo in quel momento; Cal.com è dichiarato in Privacy Policy e Cookie Policy.

export const calendario = {
  url: '',
  // Nome ed email del form passati a Cal.com, così la persona non li riscrive
  precompila: true,
} as const;

/** Il link del calendario con nome ed email già compilati (vuoto se il calendario non è collegato). */
export function linkCalendario(dati: { nome?: string; email?: string } = {}): string {
  if (!calendario.url) return '';
  const link = new URL(calendario.url);
  if (calendario.precompila) {
    if (dati.nome) link.searchParams.set('name', dati.nome);
    if (dati.email) link.searchParams.set('email', dati.email);
  }
  return link.href;
}

// Calendario Cal.com incorporato nella conferma del form della Diagnosi (16/12/2026, codice "inline embed" di Federico).
// Lo usa src/scripts/calcom.ts, solo dopo un invio riuscito, dove Diagnosi ha `incorporato`.
export const calendarioIncorporato = {
  script: 'https://app.cal.com/embed/embed.js',
  origin: 'https://app.cal.com',
  namespace: 'innovalex',
  calLink: 'federico-garau-innovalex/innovalex',
  config: { layout: 'month_view', useSlotsViewOnSmallScreen: 'true', theme: 'light' },
  ui: { theme: 'light', cssVarsPerTheme: { light: { 'cal-brand': '#000000' } }, hideEventTypeDetails: false, layout: 'month_view' },
  // Identificatore del campo "Studio legale" del modulo di prenotazione su Cal.com: con questo nome come parametro, Cal.com
  // lo compila con il nome dello studio scritto nel form (16/12/2026 sera, richiesta di Federico). Se il campo su Cal.com
  // cambia identificatore, va cambiato qui.
  campoStudio: 'Studio-legale',
  // La stessa pagina di prenotazione sul sito di Cal.com, per il link di riserva sotto il calendario
  pagina: 'https://cal.com/federico-garau-innovalex/innovalex',
} as const;
