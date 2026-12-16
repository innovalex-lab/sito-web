// Lead magnet "L'Audit delle 18:30" (16/12/2026, spec di Federico): configurazione dei due form (fascia in fondo alla
// pagina e finestra all'uscita) e del comportamento della finestra. I testi sono in src/content/storia.ts (audit).
//
// DOVE METTERE IL PDF DEFINITIVO
// 1. Il file: in public/audit/ (per esempio public/audit/innovalex-audit-18-30.pdf). Sarà online a
//    https://www.innovalexai.it/audit/innovalex-audit-18-30.pdf
// 2. L'invio automatico per email: su Vercel, variabile d'ambiente LEAD_MAGNET_PDF_URL con l'indirizzo completo del
//    PDF. Con la variabile vuota la richiesta arriva comunque (ClickUp e mail a Federico) e l'Audit va mandato a mano.
//    Per scrivere a indirizzi esterni Resend vuole un mittente su un dominio verificato (RESEND_FROM_EMAIL).
// 3. Facoltativo: `pdfDiretto` qui sotto mostra anche il link per scaricarlo subito, nella conferma dopo l'invio.

export const leadMagnet = {
  // Dove si inviano i form dell'Audit. Di default la stessa funzione della Diagnosi (api/lead.js), che li riconosce
  // dal campo `source`. Per usare un altro servizio (n8n, Formspree, un webhook) basta cambiare questo indirizzo:
  // riceve un POST JSON { email, consenso, source, page, timestamp } e deve rispondere { ok: true }.
  endpoint: '/api/lead',
  // Percorso pubblico del PDF da mostrare nella conferma (per esempio '/audit/innovalex-audit-18-30.pdf'). Vuoto: nessun link.
  pdfDiretto: '',
  // Origine di ogni form, inviata come `source`: così si vede da dove converte di più.
  sorgenti: { fascia: 'lead_magnet_footer', uscita: 'lead_magnet_exit_intent', diagnosi: 'diagnosi' },
  // Chiavi in localStorage. `mostrataIl`: quando è comparsa l'ultima volta la finestra o la barra (al massimo una volta
  // ogni `frequenzaGiorni`). `convertitoIl`: Diagnosi o Audit già inviati, da questo browser: niente più finestra.
  chiavi: { mostrataIl: 'innovalex_exit_shown_at', convertitoIl: 'innovalex_converted_at' },
  frequenzaGiorni: 7,
  // La finestra non compare mai nei primi secondi sulla pagina.
  ritardoSecondi: 12,
  // Su telefono la barra in basso compare dopo questa quota di pagina scorsa.
  sogliaScorrimento: 0.65,
  // Per provarla in locale: ?uscita=prova nell'indirizzo ignora attesa, limite dei 7 giorni e conversioni.
  parametroProva: 'uscita',
} as const;
