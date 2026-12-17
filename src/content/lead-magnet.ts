// Lead magnet "L'Audit delle 18:30" (16/12/2026, spec di Federico): configurazione dei due form (fascia in fondo alla
// pagina e finestra all'uscita) e del comportamento della finestra. I testi sono in src/content/storia.ts (audit).
//
// DOVE METTERE IL PDF DEFINITIVO
// 1. Il file: in public/audit/ (per esempio public/audit/innovalex-audit-18-30.pdf). Sarà online a
//    https://www.innovalexai.it/audit/innovalex-audit-18-30.pdf
// 2. L'invio automatico per email (dal 17/12/2026): con Brevo, da api/_email.js, se su Vercel c'è BREVO_API_KEY. La mail
//    porta al PDF a questo indirizzo (LEAD_MAGNET_PDF_URL solo per usarne un altro). Senza la chiave la richiesta
//    arriva comunque (ClickUp e mail a Federico) e l'Audit va mandato a mano.
// 3. Dal 16/12/2026 (seconda spec: conferma immediata) basta il file al percorso `pdf` qui sotto: se c'è al momento della
//    build, la conferma dice "subito disponibile" e mostra il pulsante per scaricarlo. Se manca, la conferma promette
//    l'invio via email entro un giorno lavorativo (l'Audit parte a mano) e la build lo segnala.

// Dal 17/12/2026: /api/lead e /api/roi-lead rifiutano gli indirizzi il cui dominio non riceve mail (api/_email.js,
// emailRaggiungibile) con error "email_non_raggiungibile". Questo è il messaggio sotto il campo email, in tutti i form
// (src/scripts/audit.ts, diagnosi.ts, calcolatore.ts).
export const erroreEmailNonRaggiungibile = 'Questo indirizzo non riceve email: controlla che sia scritto giusto.';

export const leadMagnet = {
  // Dove si inviano i form dell'Audit. Di default la stessa funzione della Diagnosi (api/lead.js), che li riconosce
  // dal campo `source`. Per usare un altro servizio (n8n, Formspree, un webhook) basta cambiare questo indirizzo:
  // riceve un POST JSON { email, consenso, source, page, timestamp } e deve rispondere { ok: true }.
  endpoint: '/api/lead',
  // Percorso pubblico del PDF, da mettere in public/ con questo nome (src/components/audit/AuditForm.astro).
  pdf: '/audit/innovalex-audit-18-30.pdf',
  // Origine di ogni form, inviata come `source`: così si vede da dove converte di più. Dal 16/12/2026 anche il form
  // della pagina /audit. Una sorgente nuova va aggiunta anche in api/lead.js (ORIGINI_AUDIT).
  sorgenti: {
    fascia: 'lead_magnet_footer',
    uscita: 'lead_magnet_exit_intent',
    pagina: 'lead_magnet_landing',
    diagnosi: 'diagnosi',
    // Il form della Diagnosi sulla pagina /video (dal 16/12/2026): per /api/lead è una Diagnosi come le altre
    // (non è tra ORIGINI_AUDIT) e nel task di ClickUp si legge "Source: diagnosi_video"
    diagnosiVideo: 'diagnosi_video',
    // Il form della Diagnosi nella pagina di conferma dell'Audit (/audit/grazie)
    diagnosiGrazie: 'diagnosi_audit_grazie',
  },
  // Pagina di conferma dopo il form della pagina /audit (src/pages/audit/grazie/index.astro); ?invio=email se l'Audit è
  // partito davvero per email (sent: true da /api/lead)
  grazie: '/audit/grazie',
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
