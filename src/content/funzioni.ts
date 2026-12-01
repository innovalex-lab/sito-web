// Stato di ogni funzione citata sulla home. Prima: piano, sezione C (23/11/2026).
// Dal 24/11/2026 tutte "attiva": conferma di Federico (docs/PIANO-STORYLINE.md, Principio).
// Regola del sito: si presenta come disponibile solo ciò che è "attiva", cioè acceso
// su almeno uno studio reale. Quando una funzione entra in produzione, cambia qui il suo stato.
// La build di produzione fallisce se una funzione citata non è attiva o se un dato è "da confermare"
// (src/content/verifica.ts). Le anteprime funzionano comunque e mostrano gli avvisi.

export type StatoFunzione = 'attiva' | 'in rilascio';
export type StatoDato = 'confermato' | 'da confermare';

export const funzioni = {
  'pannello-outlook': { nome: 'Pannello in Outlook: cliente, pratica, assegnazione, ore', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'analisi-mail': { nome: 'Analisi AI di ogni mail: tipo, urgenza, cliente', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'scadenze-da-mail': { nome: 'Scadenze trovate nelle mail, proposte e confermate dal pannello', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  archiviazione: { nome: 'Archiviazione di mail e allegati in PDF per cliente e pratica', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'nomi-progressivi': { nome: 'Nomi dei file con numerazione progressiva per pratica', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  'cartella-lavoro': { nome: 'Cartella di lavoro con riepilogo AI e avviso al collaboratore', stato: 'attiva', fonte: 'Federico, 24/11/2026' },
  report: { nome: 'Report per cliente e pratica', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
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
  proforma: { nome: 'Proforma dal report', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
  fatturazione: { nome: 'Fatturazione: fattura emessa dalla proforma', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
  'costo-interno': { nome: 'Costo orario interno di soci e collaboratori', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
  'valore-persona': { nome: 'Valore e costo per persona', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
  // Dal 29/11/2026 (fase 4, sessione 12: il filo del fatturato). Attive per Federico:
  'stima-ore': { nome: 'Stima AI delle ore delle attività incluse nel report senza ore scritte a mano', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
  'conferma-ore': { nome: 'Revisione e conferma delle ore stimate prima di generare il report o la proforma', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
  'invio-proforma': { nome: 'Invio automatico della proforma al cliente alla conferma del report', stato: 'attiva', fonte: 'Federico, 29/11/2026' },
  // In rilascio fino al 29/11, attive dal 30/11/2026 (fase 7):
  solleciti: { nome: 'Solleciti automatici ai clienti che non pagano', stato: 'attiva', fonte: 'Federico, 30/11/2026' },
  'avvisi-insoluto': { nome: 'Avvisi di insoluto', stato: 'attiva', fonte: 'Federico, 30/11/2026' },
  riconciliazione: { nome: 'Riconciliazione bancaria degli incassi', stato: 'attiva', fonte: 'Federico, 30/11/2026' },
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
  citazione?: { testo: string; stato: StatoDato; fonte: string; funzioni: IdFunzione[] };
}

export const persone: Persona[] = [
  {
    nome: 'Federico Garau',
    ruolo: 'Fondatore',
    foto: 'federico-garau',
    testo: [
      'Ho costruito INNOVALEX perché il problema che risolve non ha una soluzione sul mercato italiano.',
      'Gli studi professionali hanno gestionali per le pratiche, banche dati per la giurisprudenza, software per la fatturazione. Non hanno mai avuto qualcosa che trasformi il flusso email quotidiano in dati strutturati, visibilità economica e governance operativa.',
      'Ho iniziato da un cliente reale, con flussi reali, e ho costruito il sistema su quello. Non su una demo. Su 600 email al mese, pratiche aperte, collaboratori da coordinare e numeri che prima non esistevano.',
      'Ogni studio che usa INNOVALEX lo seguo direttamente. Ci sono io, il mio team, i tuoi flussi reali e trenta minuti per capire se INNOVALEX ha senso per il tuo studio.',
    ],
  },
  {
    nome: 'Avv. Francesco Cocola',
    ruolo: 'Co-fondatore',
    foto: 'francesco-cocola',
    testo: [],
    // Dal 26/11/2026 la sua citazione al posto della riga di prima ("Segue ogni fase dello sviluppo ed è il primo a usarlo nel suo studio.").
    // Testo approvato da Federico; manca l'approvazione dell'Avv. Cocola: in anteprima si vede con l'avviso,
    // in produzione ferma la build finché qui lo stato non diventa "confermato" (src/content/verifica.ts).
    citazione: {
      testo:
        'In quasi trent’anni di professione ho comprato, usato e lasciato quasi tutti i software per studi legali. Ognuno risolveva un pezzo e mi costringeva a reinserire i dati a mano. Nessuno partiva dalla posta. INNOVALEX l’abbiamo costruito su questo.',
      stato: 'da confermare',
      fonte: 'testo approvato da Federico il 26/11/2026, da far approvare all’Avv. Cocola',
      funzioni: ['analisi-mail', 'pannello-outlook'],
    },
  },
];

export const casoScln = {
  studio: 'SCLN Legal Network',
  // 8, 80 e 41: numeri al 17/11/2026 dal piano F.8, confermati da Federico il 30/11/2026, aggiornabili.
  // 600+: già pubblicato sul sito attuale (caso studio SCLN, "600+ email/mese gestite automaticamente").
  numeri: [
    { valore: '600+', etichetta: 'email al mese', stato: 'confermato', fonte: 'sito attuale' },
    { valore: '8', etichetta: 'caselle email collegate', stato: 'confermato', fonte: 'Federico, 30/11/2026, aggiornabili' },
    { valore: '80', etichetta: 'pratiche aperte', stato: 'confermato', fonte: 'Federico, 30/11/2026, aggiornabili' },
    { valore: '41', etichetta: 'clienti attivi', stato: 'confermato', fonte: 'Federico, 30/11/2026, aggiornabili' },
  ] as { valore: string; etichetta: string; stato: StatoDato; fonte: string }[],
  // Già pubblicata sul sito attuale (caso studio SCLN, "Voce dal progetto").
  citazione: {
    testo: 'Il valore non è stato aggiungere un altro software. È stato avere un’infrastruttura che segue il modo in cui lo studio lavora davvero.',
    // Firma dal 29/11 (sessione 10, decisione di Federico): "Avv. Francesco Cocola, co-fondatore di INNOVALEX, SCLN Legal Network".
    autore: 'Avv. Francesco Cocola',
    ente: 'co-fondatore di INNOVALEX, SCLN Legal Network',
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
  {
    d: 'Abbiamo già una segretaria che gestisce email e PEC. Serve comunque?',
    r: 'Dipende da cosa fa la segretaria. Se gestisce le relazioni con i clienti, coordina le agende e supporta i soci, INNOVALEX non tocca nulla di questo. Se passa ore ad archiviare email, costruire riepiloghi a mano e mandare recap ai collaboratori via WhatsApp, allora stai pagando una risorsa qualificata per fare lavoro che un sistema automatizzato fa meglio, più velocemente e senza errori. INNOVALEX libera quella persona per fare il lavoro che vale davvero.',
    funzioni: [],
    modificato: '1/12-b',
  },
  {
    d: 'Dobbiamo cambiare gestionale?',
    r: 'No. INNOVALEX si affianca agli strumenti che usi e ti dà i numeri che mancano. Se vuoi, pratiche, clienti e scadenze li gestisci anche qui.',
    funzioni: ['report', 'pratiche', 'crm', 'scadenze-da-mail'],
    aggiunto: '29/11',
  },
  {
    d: 'Cosa succede se INNOVALEX non soddisfa le aspettative?',
    r: 'Gli obiettivi vengono definiti prima della firma, non dopo. In discovery stabiliamo insieme cosa significa successo per il tuo studio: quante ore recuperate, quali numeri ricevi, come funziona l’assegnazione ai collaboratori. Se INNOVALEX non raggiunge quegli obiettivi nei primi 30 giorni, interveniamo direttamente sui flussi fino a che non funziona come concordato.',
    funzioni: [],
    modificato: '1/12-b',
  },
  {
    d: 'Posso preparare la parcella direttamente da INNOVALEX?',
    r: 'Sì. Prima rivedi le eventuali ore stimate; poi la proforma parte da sola verso il cliente, e da lì fattura, solleciti e incasso riconciliato.',
    funzioni: ['stima-ore', 'conferma-ore', 'proforma', 'invio-proforma', 'fatturazione', 'solleciti', 'riconciliazione'],
    aggiunto: '1/12-b',
    domandaModificata: '1/12-b',
  },
  { d: 'L’AI decide al posto dell’avvocato?', r: 'No. L’AI propone, l’avvocato conferma.', funzioni: [] },
  {
    d: 'I collaboratori si sentiranno controllati?',
    r: 'INNOVALEX misura il valore del lavoro, non le persone. Le ore le conferma chi le ha lavorate, e ognuno vede solo ciò che il suo ruolo consente.',
    funzioni: ['attivita-valore', 'ruoli'],
    aggiunto: '29/11',
    nuova: true,
  },
];
