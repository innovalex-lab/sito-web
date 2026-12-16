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
// Perché un link e non il calendario incorporato nella pagina: l'embed di Cal.com carica script e cookie di terze parti,
// che andrebbero dichiarati nella Cookie Policy e nella Privacy Policy. Il link apre Cal.com sul suo sito.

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
