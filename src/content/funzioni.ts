// Stato di ogni funzione citata sulla home. Prima: piano, sezione C (23/11/2026).
// Dal 24/11/2026 tutte "attiva": conferma di Federico (docs/PIANO-STORYLINE.md, Principio).
// Regola del sito: si presenta come disponibile solo ciò che è "attiva", cioè acceso
// su almeno uno studio reale. Quando una funzione entra in produzione, cambia qui il suo stato.
// La build di produzione fallisce se una funzione citata non è attiva o se un dato è "da confermare"
// (src/content/verifica.ts). Le anteprime funzionano comunque e mostrano gli avvisi.
// Dal 02/12/2026 (fase 11, Federico): fattura e pagamento li segna l'avvocato sulla proforma; solleciti, avvisi di
// insoluto e riconciliazione non sono attivi; la proforma si invia al cliente, non parte da sola.
// Dal 04/12/2026 (sito finale, spec di Federico): tutto ciò che compare nel video demo è in produzione, quindi i
// solleciti sono attivi (pronti quando una proforma scade, inviati con un clic, fermati da "Pagata"). Il documento
// economico si chiama "Riepilogo attività"; l'identificativo interno resta `report`.

export type StatoFunzione = 'attiva' | 'in rilascio';
export type StatoDato = 'confermato' | 'da confermare';

export const funzioni = {
  'pannello-outlook': { nome: 'Pannello in Outlook: cliente, pratica, assegnazione, ore', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'analisi-mail': { nome: 'Analisi dell’assistente personale su ogni mail: tipo, urgenza, cliente', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'scadenze-da-mail': { nome: 'Scadenze trovate nelle mail, proposte e confermate dal pannello', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  archiviazione: { nome: 'Archiviazione di mail e allegati in PDF per cliente e pratica', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'nomi-progressivi': { nome: 'Nomi dei file con numerazione progressiva per pratica', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'cartella-lavoro': { nome: 'Cartella di lavoro con riepilogo dell’assistente personale e avviso al collaboratore', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  report: { nome: 'Riepilogo attività per cliente e pratica', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
  pratiche: { nome: 'Pratiche in lista e in pipeline con scheda', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  ruoli: { nome: 'Ruoli e permessi', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  etichette: { nome: 'Etichette in Outlook dall’analisi', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'avviso-cliente': { nome: 'Avviso al cliente al cambio di fase', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'link-documenti': { nome: 'Link al cliente per caricare i documenti', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  crm: { nome: 'CRM: contatti e lead fino alla pratica', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'carichi-team': { nome: 'Carichi e assegnazioni del team', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'analisi-documenti': { nome: 'Analisi dei documenti: classificazione e scadenze', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  calendario: { nome: 'Calendario interno con scrittura su Outlook', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'attivita-valore': { nome: 'Attività e valore: ore stimate da confermare', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'valore-socio': { nome: 'Valore per socio: pratiche originate e gestite, ore e valore generato', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'nuovo-contatto': { nome: 'Mittente sconosciuto segnalato, apertura della pratica con cliente e cartella', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'server-ue': { nome: 'Elaborazione su server in Europa, dati non usati per addestrare modelli', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  // Dal 29/11/2026 (fase 4, sessione 11: il controllo economico al centro della pagina). Attive per Federico:
  'calendario-valore': { nome: 'Calendario con eventi valorizzati: appuntamenti in ore e valore', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
  proforma: { nome: 'Proforma dal Riepilogo attività', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
  fatturazione: { nome: 'Stato fatturata segnato dall’avvocato sulla proforma', stato: 'attiva', fonte: 'Federico, 02/12/2026' },
  'pagamento-registrato': { nome: 'Pagamento segnato dall’avvocato sulla proforma fatturata', stato: 'attiva', fonte: 'Federico, 02/12/2026' },
  'costo-interno': { nome: 'Costo orario interno di soci e collaboratori', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
  'valore-persona': { nome: 'Valore e costo per persona', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
  // Dal 29/11/2026 (fase 4, sessione 12: il filo del fatturato). Attive per Federico:
  'stima-ore': { nome: 'Stima dell’assistente personale sulle ore delle attività incluse nel Riepilogo attività senza ore scritte a mano', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
  'conferma-ore': { nome: 'Revisione e conferma delle ore stimate prima di generare il Riepilogo attività o la proforma', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
  'invio-proforma': { nome: 'Invio della proforma al cliente', stato: 'attiva', fonte: 'Federico, 02/12/2026' },
  // Solleciti: attivi dal 04/12/2026 (spec del sito finale: sono nel video demo, quindi in produzione).
  solleciti: { nome: 'Solleciti automatici o inviati con un clic, con testi pronti in base ai giorni di ritardo, fermati da Pagata', stato: 'attiva', fonte: 'Federico, 04/12/2026' },
  // Dal 16/12/2026 (spec di Federico sul nuovo posizionamento): la promessa parte dalla casella email, Outlook o
  // qualsiasi provider IMAP (Gmail, Google Workspace, webmail). Il pannello laterale resta l'esempio di Outlook.
  imap: { nome: 'Collegamento di caselle di altri provider via IMAP (Gmail, Google Workspace, webmail)', stato: 'attiva', fonte: 'Federico, spec del 16/12/2026' },
  // Dal 24/12/2026 (sezione #confronto-piani): funzioni incluse nella piattaforma unica (con stato trasparente)
  'analisi-contratti': { nome: 'Analisi contratti con il contesto reale della pratica', stato: 'attiva', fonte: 'Federico, 24/12/2026' },
  'ricerca-sentenze': { nome: 'Ricerca rapida su atti e sentenze dentro il flusso di lavoro', stato: 'in rilascio', fonte: 'Federico, 24/12/2026' },
  'firma-pct': { nome: 'Firma elettronica e flussi PCT integrati nello studio', stato: 'in rilascio', fonte: 'Federico, 24/12/2026' },
  'app-mobile': { nome: 'App mobile moderna e assistente personale sempre presente', stato: 'attiva', fonte: 'Federico, 24/12/2026' },
  'migrazione-dati': { nome: 'Migrazione dati e avviamento gestiti dal team INNOVALEX', stato: 'attiva', fonte: 'Federico, 24/12/2026' },
  // Non attive dal 02/12/2026 (fase 11): nessuna frase della pagina può citarle.
  'avvisi-insoluto': { nome: 'Avvisi di insoluto', stato: 'in rilascio', fonte: 'Federico, 02/12/2026' },
  riconciliazione: { nome: 'Riconciliazione bancaria degli incassi', stato: 'in rilascio', fonte: 'Federico, 02/12/2026' },
} satisfies Record<string, { nome: string; stato: StatoFunzione; fonte: string }>;

export type IdFunzione = keyof typeof funzioni;

/** Una funzione composta è disponibile solo se lo sono tutte le sue parti. */
export function stato(ids: readonly IdFunzione[]): StatoFunzione {
  return ids.every((id) => funzioni[id].stato === 'attiva') ? 'attiva' : 'in rilascio';
}

// ---------- Sezione nuova: tutto lo studio in un posto ----------

export const studio = [
  // Ordine: è anche l'ordine dello scorrimento su telefono. Su desktop la griglia è asimmetrica:
  // i due blocchi "grande" occupano due righe, gli altri quattro una.
  {
    id: 'pratiche',
    taglia: 'grande',
    titolo: 'Pratiche',
    testo: 'Ogni pratica nella sua fase, con la scheda completa: mail, documenti, ore e scadenze.',
    funzioni: ['pratiche'],
  },
  {
    id: 'cliente',
    taglia: 'piccolo',
    titolo: 'Avviso al cliente',
    testo: 'Cambi fase e il cliente riceve l’aggiornamento, con il link per mandarti i documenti.',
    funzioni: ['avviso-cliente', 'link-documenti'],
  },
  {
    id: 'scadenze',
    taglia: 'piccolo',
    titolo: 'Scadenze',
    testo: 'Le trova nelle mail e nei documenti. Tu le confermi e finiscono in calendario.',
    funzioni: ['scadenze-da-mail', 'analisi-documenti', 'calendario'],
  },
  {
    id: 'soci',
    taglia: 'grande',
    titolo: 'Valore per socio e collaboratore',
    // [+29/11] (sessione 11): il costo interno entra accanto al valore
    testo: 'Per ogni persona: pratiche, ore, valore generato e costo interno.',
    funzioni: ['valore-socio', 'valore-persona', 'costo-interno'],
    aggiunto: '29/11',
  },
  {
    id: 'team',
    taglia: 'piccolo',
    titolo: 'Team',
    testo: 'Chi lavora su cosa, quanto è carico ognuno e a chi passare la prossima pratica.',
    funzioni: ['carichi-team'],
  },
  {
    id: 'crm',
    taglia: 'piccolo',
    titolo: 'Contatti',
    testo: 'Segui ogni potenziale cliente dal primo contatto all’incarico. Quando firma, la pratica è già aperta.',
    funzioni: ['crm'],
  },
] as const satisfies readonly { id: string; taglia: 'grande' | 'piccolo'; titolo: string; testo: string; funzioni: readonly IdFunzione[] }[];

// ---------- Chi siamo e caso SCLN (Risultati reali) ----------

// Ritratti in public/team/, 4:5, stesso taglio e stesso fondo (scripts/ritratti.py), senza metadati. Il testo di Federico Garau è quello della
// sezione Founder del sito attuale (index.html sul ramo main), parola per parola, solo spezzato in paragrafi.
export interface Persona {
  nome: string;
  ruolo: string;
  foto: string;
  testo: string[];
  // Paragrafi del testo cambiati per decisione, con la data (indice del paragrafo: data). Gli altri sono il testo di main.
  modificati?: Record<number, string>;
  citazione?: { testo: string; stato: StatoDato; fonte: string; funzioni: IdFunzione[] };
}

export const persone: Persona[] = [
  {
    nome: 'Federico Garau',
    ruolo: 'Fondatore',
    foto: 'federico-garau',
    testo: [
      'Ho deciso di costruire INNOVALEX perché, dopo due anni a fianco degli studi legali, ho visto che il problema che risolve non aveva una soluzione sul mercato.',
            // 16/12/2026 (seconda spec): via il paragrafo sui gestionali; 20 minuti come la Diagnosi
      'Ogni studio che usa INNOVALEX lo seguo io, a partire dai 20 minuti della Diagnosi.',
    ],
    // 02/12 (fase 11, testo di Federico): primo paragrafo nuovo, via il paragrafo sul primo cliente; gli altri due restano
    modificati: { 0: '2/12' },
  },
  {
    nome: 'Avv. Francesco Cocola',
    ruolo: 'Partner e studio pilota dove INNOVALEX è nato · SCLN Legal Network (Studi Legali dell’Anno 2026, Sole 24 Ore)',
    foto: 'francesco-cocola',
    testo: [],
    // Dal 26/11/2026 la sua citazione al posto della riga di prima ("Segue ogni fase dello sviluppo ed è il primo a usarlo nel suo studio.").
    // Testo approvato da Federico il 26/11 e dall'Avv. Cocola il 02/12/2026 (fase 11): "confermato".
    citazione: {
      testo:
        'In quasi trent’anni di professione ho comprato, usato e lasciato quasi tutti i software per studi legali. Ognuno risolveva un pezzo e mi costringeva a reinserire i dati a mano. Nessuno partiva dalla posta. INNOVALEX l’abbiamo costruito su questo.',
      stato: 'confermato',
      fonte: 'Approvata dall’Avv. Cocola il 02/12/2026',
      funzioni: ['analisi-mail', 'pannello-outlook'],
    },
  },
];

export const casoScln = {
  studio: 'SCLN Legal Network',
  // Dal 04/12/2026 (sera): dati reali di SCLN dal 16 luglio al 4 dicembre 2026, forniti da Federico (lettura del
  // database in sola lettura, fatta da lui). Sostituiscono 600+ email al mese, 8 caselle, 80 pratiche e 41 clienti,
  // che con i dati nuovi sarebbero in contraddizione. Fuori per scelta: le caselle (8 su 9), le circa 7.500 date
  // individuate ma mai esaminate, le ore stimate (circa 2.400, non confermate) e qualsiasi valore in euro.
  numeri: [
    { valore: '5.850', etichetta: 'email al mese circa, a ottobre e novembre', stato: 'confermato', fonte: 'Federico, 04/12/2026, dati SCLN' },
    { valore: '89', etichetta: 'pratiche gestite', stato: 'confermato', fonte: 'Federico, 04/12/2026, dati SCLN' },
    { valore: '44', etichetta: 'clienti', stato: 'confermato', fonte: 'Federico, 04/12/2026, dati SCLN' },
    { valore: '9', etichetta: 'avvocati', stato: 'confermato', fonte: 'Federico, 04/12/2026, dati SCLN' },
  ] as { valore: string; etichetta: string; stato: StatoDato; fonte: string }[],
  // Risultati misurati: in evidenza 7.211 allegati archiviati e 1.578 email della sera e del weekend; eliminata 88 assegnazioni.
  misurati: [
    { valore: '7.211', etichetta: 'allegati archiviati', stato: 'confermato', fonte: 'Federico, 04/12/2026, dati SCLN', evidenza: true },
    { valore: '1.578', etichetta: 'email della sera e del weekend, già in ordine al mattino', stato: 'confermato', fonte: 'Federico, 04/12/2026, dati SCLN', evidenza: true },
    { valore: '19.035', etichetta: 'email archiviate in PDF', stato: 'confermato', fonte: 'Federico, 04/12/2026, dati SCLN' },
    { valore: '14.914', etichetta: 'email lette, riassunte e classificate', stato: 'confermato', fonte: 'Federico, 04/12/2026, dati SCLN' },
    { valore: '290', etichetta: 'scadenze messe in calendario', stato: 'confermato', fonte: 'Federico, 04/12/2026, dati SCLN' },
  ] as { valore: string; etichetta: string; stato: StatoDato; fonte: string; evidenza?: boolean }[],
  // Già pubblicata sul sito attuale (caso studio SCLN, "Voce dal progetto").
  citazione: {
    testo: 'Il valore non è stato aggiungere un altro software. È stato avere un’infrastruttura che segue il modo in cui lo studio lavora davvero.',
    // Firma dal 29/11 (sessione 10, decisione di Federico): "Avv. Francesco Cocola, co-fondatore di INNOVALEX, SCLN Legal Network".
    autore: 'Avv. Francesco Cocola',
    ente: 'partner e studio pilota dove INNOVALEX è nato, SCLN Legal Network (Studi Legali dell’Anno 2026, Sole 24 Ore)',
    stato: 'confermato' as StatoDato,
    fonte: 'sito attuale',
  },
};

// ---------- Diagnosi e FAQ ----------

// Sottotitolo e risposte a), c), e) dal sito attuale (index.html sul ramo main), parola per parola;
// in c) "l'Infrastruttura Operativa" diventa "INNOVALEX". Domande b) e d) e loro risposte decise da Federico il 24/11.
export const faqSottotitolo = 'Le domande reali che ogni studio fa, con risposte dirette, non rassicuranti.';

// Dal 29/11/2026 (sessione 11) cambiano le risposte su gestionale e parcella ed entra la domanda sui collaboratori.
// Sessione 12 (29/11): la risposta sulla parcella cambia di nuovo (conferma delle ore, proforma che parte da sola);
// il 30/11 ancora: le ore stimate sono eventuali.
// Ogni risposta che cita funzioni le collega in `funzioni`: src/content/verifica.ts le controlla come le frasi della storia.
export const faq: { d: string; r: string; funzioni: IdFunzione[]; aggiunto?: string; modificato?: string; domandaModificata?: string; nuova?: boolean }[] = [
  // Dal 16/12/2026 (spec di Federico, FAQ anti-obiezione): in testa le cinque obiezioni chiave, poi le domande di prima.
  {
    d: 'Funziona con la casella email che usiamo già?',
    r: 'Sì. Outlook e Microsoft 365, PEC comprese, oppure qualsiasi provider IMAP, come Gmail, Google Workspace o la webmail del tuo dominio. Non cambi indirizzo né abitudini.',
    funzioni: ['pannello-outlook', 'imap'],
    aggiunto: '16/12',
    nuova: true,
  },
  {
    d: 'Il mio assistente personale invia mail ai clienti da solo?',
    r: 'No, mai. Il tuo assistente personale legge e propone, tu confermi. Al cliente parte solo quello che decidi tu, con un clic o con una regola che hai attivato tu, come i solleciti.',
    funzioni: ['analisi-mail', 'scadenze-da-mail', 'stima-ore', 'conferma-ore', 'solleciti'],
    aggiunto: '16/12',
    nuova: true,
  },
  {
    d: 'Quanto ci vuole per partire? Dobbiamo migrare i dati?',
    r: 'Parti subito dalla tua casella email senza blocchi e senza cambiare indirizzo. Se hai uno storico pregresso da importare, lo gestiamo insieme in base al volume e allo stato degli archivi, valutando tempi e modalità nella Diagnosi.',
    funzioni: ['imap', 'pannello-outlook', 'migrazione-dati'],
    aggiunto: '16/12',
    nuova: true,
  },
  {
    d: 'I dati dei clienti sono al sicuro? E il segreto professionale?',
    r: 'I dati restano su server in Europa e non vengono mai usati per addestrare modelli esterni. Dentro lo studio ognuno vede solo ciò che il suo ruolo consente. Il DPA è disponibile in fase contrattuale.',
    funzioni: ['server-ue', 'ruoli'],
    aggiunto: '16/12',
    nuova: true,
  },
  {
    d: 'Chi c’è dietro INNOVALEX?',
    r: 'Federico Garau, fondatore, al fianco dell’Avv. Francesco Cocola, partner con quasi trent’anni di professione. INNOVALEX è nato dentro il suo studio pilota di Roma, SCLN Legal Network, tra gli Studi Legali dell’Anno 2026 del Sole 24 Ore, dove si usa ogni giorno.',
    funzioni: [],
    aggiunto: '16/12',
    nuova: true,
  },
  {
    d: 'Abbiamo già una segretaria che gestisce email e PEC. Serve comunque?',
    // Sito finale (04/12/2026): risposta nuova di Federico
    r: 'Sì. Smette di rinominare allegati e archiviare mail, e si dedica a clienti, agenda e cancelleria.',
    funzioni: ['archiviazione', 'nomi-progressivi'],
    modificato: '4/12',
  },
  {
    // 16/12/2026: senza la parola "gestionale"; 24/12/2026: allineata al posizionamento piattaforma unica vs strumenti separati
    d: 'Dobbiamo abbandonare subito i programmi che usiamo?',
    r: 'No, non sei obbligato a spegnere tutto il primo giorno. Parti subito dalla tua casella email e, mano a mano che porti i flussi dentro INNOVALEX, elimini gli abbonamenti doppi e risparmi rispetto agli strumenti separati.',
    funzioni: ['report', 'pratiche', 'crm', 'scadenze-da-mail'],
    aggiunto: '29/11',
    domandaModificata: '24/12',
  },
  {
    d: 'Funziona anche se non lavoriamo a ore?',
    // 16/12/2026: "fogli ore" al posto di "timesheet"
    r: 'Sì. Niente fogli ore: il valore del lavoro nasce da mail e appuntamenti. Anche a forfait vedi quanto lavoro ha richiesto ogni pratica.',
    funzioni: ['attivita-valore', 'calendario-valore', 'report', 'costo-interno'],
    aggiunto: '2/12',
    modificato: '16/12',
    nuova: true,
  },
  {
    // Sito finale (04/12/2026): domanda e risposta nuove di Federico
    d: 'Si può generare la proforma dal Riepilogo attività?',
    r: 'Sì. Confermi le ore, INNOVALEX prepara Riepilogo attività e proforma e li invii con un clic. Se il pagamento tarda partono i solleciti, automatici o con un clic.',
    funzioni: ['conferma-ore', 'report', 'proforma', 'invio-proforma', 'solleciti'],
    aggiunto: '4/12',
    domandaModificata: '4/12',
  },
  {
    d: 'I collaboratori si sentiranno controllati?',
    r: 'INNOVALEX misura il valore del lavoro, non le persone. Le ore le conferma chi le ha lavorate, e ognuno vede solo ciò che il suo ruolo consente.',
    funzioni: ['attivita-valore', 'ruoli'],
    aggiunto: '29/11',
    nuova: true,
  },
  {
    d: 'Cosa succede se INNOVALEX non soddisfa le aspettative?',
    r: 'Gli obiettivi si fissano prima della firma. Nella Diagnosi stabiliamo insieme cosa significa successo per il tuo studio; se nei primi 30 giorni INNOVALEX non li raggiunge, interveniamo sui flussi finché non funziona come concordato.',
    funzioni: [],
    modificato: '1/12-b',
  },
];
