// Testi della home, fase 4: storyline del sito attuale (index.html sul ramo main) con la grafica nuova.
// Riferimento: docs/PIANO-STORYLINE.md. Legenda del piano: [=] invariato da main, [≈] corretto, [+] nuovo.
// I testi [=] sono copiati parola per parola da main; scripts/verifica-uguali.mjs li confronta con main.
// Ogni frase che cita una funzione la collega in `funzioni`: src/content/verifica.ts controlla che sia attiva.
import type { IdFunzione } from './funzioni';

export interface Voce {
  nome: string;
  testo: string;
  funzioni: IdFunzione[];
  /** Data della decisione di Federico quando il testo sostituisce un testo [=] di main (docs/PIANO-STORYLINE.md) */
  modificato?: string;
  /** Data della decisione quando il testo è nuovo (docs/PIANO-STORYLINE.md) */
  aggiunto?: string;
}

// ---------- Menu ----------

// Chi siamo è tolta dalla pagina per il momento (27/11/2026, decisione di Federico). Componente, testi e foto restano:
// per rimetterla basta true. Con false spariscono anche la voce del menu e il controllo sulla citazione di Cocola.
export const chiSiamoInPagina = false;

export const menu = [
  { nome: 'Il Problema', href: '#problema' },
  { nome: 'Calcola il Tuo Costo', href: '#calcolatore' },
  { nome: 'Come Funziona', href: '#come-funziona' },
  { nome: 'Risultati Reali', href: '#risultati' },
  { nome: 'FAQ', href: '#faq' },
  ...(chiSiamoInPagina ? [{ nome: 'Chi Siamo', href: '#chi-siamo' }] : []),
];
// Dal 25/11/2026 la "Diagnosi Operativa" si chiama "analisi gratuita" in tutto il testo visibile (decisione di Federico).
// Dall'1/12/2026 (fase 9, tono sul target) i pulsanti dicono "Prenota l'analisi del tuo studio"; che è gratuita lo dice
// la riga sotto il titolo del form. I valori inviati a /api/lead (data-cta, nomi dei campi) non cambiano.
export const menuPulsante = { nome: 'Prenota l’analisi', href: '#contatti' };
export const prenota = 'Prenota l’analisi del tuo studio';

// ---------- Title, meta description e Open Graph (dal 29/11, sessione 11: il controllo economico al centro) ----------
// La descrizione è collegata alle sue funzioni come le frasi della pagina. Sessione 12 (29/11): descrizione nuova,
// sul filo del fatturato. Fase 8 bis (30/11): title e descrizione nuovi di Federico, senza il controllo di gestione, e
// fra le funzioni proforma e fatturazione (le ore fatturate) al posto del report.

export const pagina = {
  title: 'INNOVALEX: Più Fatturato e Meno Lavoro per Studi Legali.',
  descrizione: {
    testo:
      'INNOVALEX trasforma le email e le attività che oggi non segni in ore fatturate, e toglie allo studio il lavoro manuale. Più fatturato, meno carico di lavoro.',
    funzioni: ['pannello-outlook', 'calendario-valore', 'attivita-valore', 'stima-ore', 'conferma-ore', 'proforma', 'fatturazione', 'archiviazione', 'cartella-lavoro'] as IdFunzione[],
  },
};

// ---------- 1. Prima schermata ----------
// Dal 29/11 (sessione 10, decisione di Federico) titolo, sottotitolo, pulsanti, numeri e nota sono nuovi.
// Sessione 11 (29/11): titolo e sottotitolo di nuovo nuovi, sul controllo economico. Il resto invariato.
// Sessione 12 (29/11): il filo del fatturato. Titolo con "studio legale", sottotitolo sui due modi di recuperarlo:
// le attività che non segni diventano ore fatturate, il lavoro manuale lo fa INNOVALEX. Fase 8 bis (30/11): via dal
// sottotitolo il controllo di gestione, chiude con "Senza timesheet.".
// I tre numeri sono il costo del problema, coerenti con la nota: 2 h × 220 giorni = 440 h; 440 h × 150 € = 66.000 €.

export const eroe = {
  titolo: 'Recupera il fatturato che il tuo studio legale oggi non vede.',
  sottotitolo: {
    testo:
      'INNOVALEX trasforma le email e le attività che oggi non segni in ore fatturate, e toglie allo studio il lavoro manuale. Più fatturato, meno carico di lavoro. Senza timesheet.',
    funzioni: ['pannello-outlook', 'calendario-valore', 'attivita-valore', 'stima-ore', 'conferma-ore', 'proforma', 'fatturazione', 'archiviazione', 'cartella-lavoro'] as IdFunzione[],
  },
  // Principale: al form, pieno oro (lo stile dei pulsanti sui fondi scuri). Secondario: al problema, a filo sottile.
  pulsanti: {
    principale: { testo: prenota, href: '#contatti', cta: 'hero-diagnosi' },
    secondario: { testo: 'Scopri il problema', href: '#problema', cta: 'hero-demo' },
  },
  numeri: [
    // `uguale`: la cifra è quella di main ("440h"), solo con lo spazio prima dell'unità
    { cifra: '440 h', uguale: true, etichetta: 'l’anno assorbite dalla posta, per avvocato', aggiunto: '1/12', funzioni: [] as IdFunzione[] },
    { cifra: '66.000 €', uguale: false, etichetta: 'di lavoro svolto che ogni anno non arriva in fattura, per avvocato', aggiunto: '1/12', funzioni: [] as IdFunzione[] },
    { cifra: 'Dentro Outlook', uguale: false, etichetta: 'lavori dalla posta che usi già, PEC comprese', aggiunto: '29/11', funzioni: ['pannello-outlook'] as IdFunzione[] },
  ],
  nota: {
    prima: 'Esempio per un avvocato che passa 2 ore al giorno sulla posta, a 150 € l’ora, per 220 giorni lavorativi. Quanto puoi recuperare',
    link: 'lo calcoli qui sotto',
    dopo: '.',
  },
  foto: 'Studio legale con professionista al lavoro',
};

// ---------- 2. Il problema ----------

export const problema = {
  titolo: ['Il tempo c’è.', 'Sta finendo nel posto sbagliato.'],
  lead: 'Ogni giorno, il tuo studio produce valore che non riesce a misurare. E quello che non si misura non si fattura.',
  // Dal 28/11/2026 (sessione 6) i due numeri stanno alla pari, ognuno con la sua frase sotto. Il titolo
  // "Solo il 37% della giornata diventa lavoro fatturabile." non c'è più: è la frase sotto il 37%.
  numeri: [
    {
      cifra: '37%',
      frase: 'della giornata, in media, diventa lavoro fatturato negli studi legali.',
      resto: 'Il resto si disperde in coordinamento, ricerca materiale e gestione manuale.',
      modificato: '1/12',
      restoAggiunto: '',
    },
    {
      cifra: '750 €',
      frase: 'al giorno di lavoro che resta fuori dalla fattura, per avvocato.',
      resto: 'Cinque ore a 150 €: lavoro che lo studio fa già, ma non vede.',
      modificato: '1/12',
      restoAggiunto: '1/12',
    },
  ],
  fonte: { testo: 'Clio, Legal Trends Report 2024', href: 'https://www.clio.com/resources/legal-trends/' },
  giornata: {
    titolo: ['Alle 13 hai lavorato quattro ore.', 'Ne fatturerai forse una e mezza.'],
    testo:
      'Il problema non è l’organizzazione personale. È l’assenza di un’Infrastruttura Operativa costruita sul modo in cui lo studio lavora davvero.',
  },
  // Dal 29/11 (sessione 12, il filo del fatturato) la timeline racconta tutta la giornata: titolo nuovo [29/11],
  // tre orari nuovi sul lavoro che non si segna (8:00, 15:00, 18:00) [+29/11]; escono 8:42 e 10:04 [-29/11].
  timeline: {
    titolo: 'La giornata scorre. Il lavoro fatturabile sparisce.',
    ore: [
      { ora: '8:00', testo: 'Arriva un contratto da analizzare. Ci lavori due ore. Non le segni.', uguale: false, aggiunto: '29/11' },
      { ora: '9:30', testo: 'Un cliente cerca un allegato di tre mesi fa.', uguale: true },
      { ora: '11:00', testo: 'Cinque messaggi WhatsApp per sapere a che punto siete.', uguale: true },
      { ora: '13:00', testo: 'Quattro ore lavorate. Una e mezza fatturabili.', uguale: true },
      { ora: '15:00', testo: 'Videocall di due ore con il cliente. Non finirà in fattura.', uguale: false, aggiunto: '29/11' },
      { ora: '18:00', testo: 'Telefonata di un’ora. Nessuno la segna.', uguale: false, aggiunto: '29/11' },
      // [+] 26/11 (call con l'esperta di marketing legale): il venerdì sera, il timesheet da ricostruire.
      { ora: 'Venerdì, 18:30', testo: 'Il timesheet della settimana, ricostruito a memoria.', uguale: false },
    ] as { ora: string; testo: string; uguale: boolean; aggiunto?: string }[],
  },
};

// ---------- 3. Calcolatore ----------
// Campi e intervalli identici a main. Dal 29/11 (sessione 10, decisione di Federico) il calcolo è prudente:
// Ordine Operativo 50%, Visibilità Economica 8%, Governance Operativa 7%, al massimo 65%; 5 avvocati di partenza.
// Dal 29/11, sessione 11 (nuovo posizionamento): la voce principale è la Visibilità Economica, prima e selezionata
// alla partenza, con il 50% (le ore perse che tornano nel report); Ordine Operativo 8%, Governance Operativa 7%.
// Massimo e risultato di partenza invariati (165.000 € l'anno).
// Mensile = annuale / 12 (prima il mensile usava 22 giorni al mese e l'annuale 220: 12 mesi non davano l'anno).

// Dall'1/12/2026 (fase 10) nei testi della pagina non si dice più "report" ma riepilogo, proforma, parcella. Resta solo
// nella fonte Clio e nelle schermate del prodotto ("Includi nel report" nel pannello).
export const calcolatore = {
  titolo: 'Quanto vi sta costando il “facciamo come sempre”?',
  lead: 'Anche uno studio che funziona lascia sul tavolo tempo e fatturato. Inserisci i dati del tuo studio: il calcolo parte dai tuoi numeri e mostra quanto lavoro già svolto può arrivare in fattura.',
  nota: 'Il calcolo usa i tuoi numeri. L’unica ipotesi è quanto tempo recupera ogni sistema, ed è scritta accanto a ognuno.',
  ipotesi: 'Ipotesi prudente: metà delle ore che oggi passi sulla posta arriva in fattura.',
  campi: [
    { id: 'ore', etichetta: 'Ore/giorno sulla posta', min: 0.5, max: 6, passo: 0.5, valore: 2, unita: 'h', modificato: '1/12' },
    { id: 'tariffa', etichetta: 'Tariffa oraria media', min: 100, max: 300, passo: 10, valore: 150, unita: '€', modificato: '' },
    { id: 'avvocati', etichetta: 'Numero avvocati', min: 3, max: 20, passo: 1, valore: 5, unita: '', modificato: '' },
  ],
  legenda: 'Modulo INNOVALEX da simulare',
  // Ordine dal 29/11 (sessione 11): Visibilità Economica, Ordine Operativo, Governance Operativa (su main era Ordine primo).
  // `invio` è l'etichetta mandata a /api/roi-lead (modulo_simulato), identica a main.
  // `etichettaLead` sostituisce le etichette sbagliate del campo selectedFeatures di main (form della diagnosi, sessione 2).
  // Il 50% della Visibilità Economica sono le ore perse che tornano nel report: lo dice la riga dell'ipotesi prudente.
  sistemi: [
    {
      id: 'visibilita',
      nome: 'Visibilità Economica',
      quota: 0.5,
      invio: 'VISIBILITÀ ECONOMICA',
      etichettaLead: 'Visibilità Economica',
      iniziale: true,
      testo: 'Trasforma il lavoro fatto in valore visibile, pratica per pratica, cliente per cliente.',
      funzioni: ['report', 'attivita-valore'] as IdFunzione[],
    },
    {
      id: 'ordine',
      nome: 'Ordine Operativo',
      quota: 0.08,
      invio: 'ORDINE OPERATIVO',
      etichettaLead: 'Ordine Operativo',
      iniziale: false,
      testo: 'Elimina il lavoro manuale sulla casella email e rende visibile tutto ciò che oggi si disperde.',
      funzioni: ['analisi-mail', 'archiviazione'] as IdFunzione[],
    },
    {
      id: 'governance',
      nome: 'Governance Operativa',
      quota: 0.07,
      invio: 'GOVERNANCE OPERATIVA',
      etichettaLead: 'Governance Operativa',
      iniziale: false,
      testo: 'Sostituisce rincorse e messaggi interni con visibilità reale sul lavoro del team e soci.',
      funzioni: ['cartella-lavoro', 'carichi-team'] as IdFunzione[],
    },
  ],
  massimo: 0.65,
  risultato: {
    etichetta: 'Risultato',
    annuale: 'Valore annuale recuperabile',
    stima: 'Stima da validare sui vostri flussi reali.',
    nessuno: 'Seleziona almeno un modulo.',
    oreMese: 'Ore/mese restituite allo studio',
    risparmio: 'Valore recuperabile al mese',
    soluzione: 'Scopri la Soluzione',
  },
  // Richiesta via email dopo il risultato. Dal 29/11 niente "analisi" in questo blocco: non si confonde con
  // l'analisi gratuita in call. Le chiavi interne (analisi, data-analisi) non sono testo visibile.
  analisi: {
    titolo: 'Vuoi il calcolo dettagliato per il tuo studio?',
    testo: 'Ti inviamo il calcolo personalizzato, con il dettaglio del valore che oggi non vedi e la configurazione INNOVALEX più adatta alla dimensione del tuo studio.',
    campo: 'La tua email professionale',
    pulsante: 'Ricevi il calcolo dettagliato',
    invio: 'Invio in corso',
    privacy: 'Usiamo la tua email per inviarti il calcolo dettagliato e per ricontattarti su questo calcolo.',
    privacyLink: 'Privacy Policy',
    errore: 'Invio non riuscito. Riprova tra pochi minuti.',
    emailNonValida: 'Inserisci un indirizzo email valido.',
    fatto: 'Perfetto.',
    fattoTesto: 'Riceverai il calcolo dettagliato entro 24 ore.',
  },
};

// ---------- 4. Come funziona ----------

const fraseCome = [
  'Gli altri software aspettano che tu inserisca i dati.',
  'INNOVALEX lavora in background mentre gestisci la posta. Un click dal pannello e parte tutto: archivio, cartella al collaboratore con il riepilogo, scadenza in calendario, ore nel riepilogo della pratica, fino alla proforma.',
] as const;

export const comeFunziona = {
  titolo: ['Non cambi il modo in cui lavori.', 'INNOVALEX si integra nel tuo Studio.'],
  testo: [
    'La tua email contiene già tutto quello che ti serve per gestire lo Studio.',
    'INNOVALEX parte da lì: integra un’Infrastruttura Operativa in quello che usi già ogni giorno, la tua casella email.',
  ],
  pannello: {
    titolo: 'Il tuo centro di comando, dentro la tua email.',
    testo:
      'Un pannello integrato in Outlook: classifica, assegna e traccia senza uscire dalla tua casella. Tu confermi con un click, il sistema fa tutto il resto.',
    funzioni: ['pannello-outlook', 'analisi-mail', 'cartella-lavoro'] as IdFunzione[],
  },
  // [+] 26/11: frase in evidenza tra l'apertura e la scena. Due livelli a schermo, una sola frase per chi legge.
  frase: {
    prima: fraseCome[0],
    resto: fraseCome[1],
    testo: fraseCome.join(' '),
    funzioni: ['analisi-mail', 'pannello-outlook', 'archiviazione', 'cartella-lavoro', 'scadenze-da-mail', 'calendario', 'report', 'proforma'] as IdFunzione[],
  },
  // La scena a 5 passi: testi invariati dalla fase 3.
  scena: {
    titolo: 'Segui una mail, dall’arrivo al valore.',
    passi: [
      { titolo: 'Arriva una mail', frase: 'Rossi Srl ti inoltra una diffida. La apri in Outlook, come fai ogni giorno.', funzioni: [] as IdFunzione[] },
      {
        titolo: 'La qualifichi dal pannello',
        frase: 'Accanto alla mail scegli cliente, pratica, collaboratore e ore. Poi premi Conferma.',
        funzioni: ['pannello-outlook'] as IdFunzione[],
      },
      {
        titolo: 'Va nella cartella giusta',
        frase: 'La mail diventa un PDF nella cartella di Rossi Srl, pratica Rossi c. Edilvetta, con il suo numero progressivo.',
        funzioni: ['archiviazione', 'nomi-progressivi'] as IdFunzione[],
      },
      {
        titolo: 'I documenti trovano il loro nome',
        frase: 'La scansione prende un nome che si capisce. Il termine della diffida diventa una scadenza proposta. La confermi tu.',
        funzioni: ['analisi-documenti', 'scadenze-da-mail'] as IdFunzione[],
      },
      {
        titolo: 'Le ore diventano valore',
        frase: 'L’ora e mezza entra nel riepilogo della pratica con il suo valore. Le ore stimate restano a parte finché non le confermi.',
        funzioni: ['report', 'attivita-valore'] as IdFunzione[],
      },
    ],
  },
};

// ---------- 5. Tre sistemi, una sola infrastruttura ----------

// [+29/11] Fascia "Documenti" (fase 4, sessione 8): apre Ordine Operativo, sotto la sua etichetta e prima di
// "Ogni email al posto giusto.". Testi approvati da Federico il 29/11. Prende il posto della voce
// "Archiviazione PDF automatica". I file della grafica sono quelli della cartella della scena (LastraCartella).
export const documenti = {
  id: 'documenti',
  titolo: 'Ogni documento al suo posto. Con un nome che si capisce.',
  titoloParti: ['Ogni documento al suo posto.', 'Con un nome che si capisce.'],
  testo:
    'Cercare un documento è una delle perdite di tempo più grandi di uno studio: allegati sparsi tra mail, cartelle e computer diversi, con nomi come scan_0042.pdf. Con INNOVALEX salvi la mail dal pannello e il resto lo fa il sistema.',
  funzioni: ['pannello-outlook', 'archiviazione', 'analisi-documenti', 'nomi-progressivi'] as IdFunzione[],
  passi: [
    {
      nome: 'Salvi la mail dal pannello.',
      testo: 'Scegli cliente e pratica. È l’unico gesto che fai.',
      funzioni: ['pannello-outlook', 'archiviazione'],
    },
    {
      nome: 'Gli allegati vengono letti.',
      testo: 'INNOVALEX analizza ogni documento: che cos’è e se contiene un termine da non perdere.',
      funzioni: ['analisi-documenti', 'scadenze-da-mail'],
    },
    {
      nome: 'Prendono un nome chiaro.',
      testo: 'scan_0042.pdf diventa 2026-11-12_015_Diffida_Edilvetta.pdf: data, numero progressivo, tipo di documento, controparte.',
      funzioni: ['nomi-progressivi'],
    },
    {
      nome: 'Finiscono nella cartella della pratica.',
      testo:
        'La mail in PDF e i suoi allegati, in ordine, nella cartella del cliente e della pratica. Se assegni la pratica, il collaboratore li trova anche nella sua cartella di lavoro, con il riepilogo.',
      funzioni: ['archiviazione', 'cartella-lavoro'],
    },
  ] satisfies Voce[],
  chiusura: { testo: 'Tre mesi dopo, sai esattamente dove cercarlo.', funzioni: ['archiviazione', 'nomi-progressivi'] as IdFunzione[] },
  // Grafica: a sinistra la cartella Download in disordine, a destra la cartella della pratica.
  // `da` è il file di Download da cui nasce ogni file della pratica; la mail in PDF non ha un file di partenza.
  // Dati fittizi, gli stessi della cartella della scena (src/components/filo/LastraCartella.astro), più la diffida 015.
  download: [
    { id: 'scan', nome: 'scan_0042.pdf', quando: '12 nov' },
    { id: 'whatsapp', nome: 'WhatsApp Image 2026-11-02.jpeg', quando: '2 nov' },
    { id: 'img', nome: 'IMG_2231.jpg', quando: '7 nov' },
    { id: 'doc', nome: 'documento (3).pdf', quando: '4 nov' },
    { id: 'allegato1', nome: 'Allegato (1).pdf', quando: 'ieri' },
    { id: 'allegato', nome: 'Allegato.pdf', quando: '28 ott' },
  ],
  pratica: {
    percorso: ['Clienti', 'Rossi Srl', 'Rossi Srl c. Edilvetta'],
    file: [
      { n: '011', nome: '2026-10-28_011_Mandato-professionale_Rossi.pdf', da: 'allegato' },
      { n: '012', nome: '2026-11-04_012_Contratto-appalto_Edilvetta.pdf', da: 'doc' },
      { n: '013', nome: '2026-11-07_013_Foto-cantiere_Rossi.pdf', da: 'img' },
      { n: '014', nome: '2026-11-12_014_Email_Diffida_Edilvetta.pdf', da: '' },
      { n: '015', nome: '2026-11-12_015_Diffida_Edilvetta.pdf', da: 'scan' },
    ],
    lavoro: 'Anche nella cartella di lavoro di Avv. Paolo Neri',
  },
};

// ---------- 5. Visibilità Economica: la sezione principale, subito dopo Come funziona (dal 29/11, sessione 11) ----------
// Posizionamento del 29/11 (Federico): INNOVALEX è il controllo economico dello studio legale che nasce dalla posta.
// Etichetta, titolo [26/11] e testo invariati. Le quattro leve sono nuove del 29/11 (la terza sostituisce il testo [=]
// di "Valore per socio" di main). Sotto le leve il ciclo economico, dal report all'incasso: dal 30/11 solleciti, avvisi
// di insoluto e riconciliazione sono attivi (src/content/funzioni.ts).

const funzioniCiclo: IdFunzione[] = ['report', 'proforma', 'invio-proforma', 'fatturazione', 'solleciti', 'avvisi-insoluto', 'riconciliazione'];

export const visibilita = {
  id: 'visibilita-economica',
  etichetta: 'Visibilità Economica',
  titolo: 'Il controllo economico dei grandi studi internazionali. Senza timesheet.',
  titoloParti: ['Il controllo economico dei grandi studi internazionali.', 'Senza timesheet.'],
  testo:
    'I grandi studi sanno quanto vale ogni cliente, ogni pratica, ogni professionista. Lo sanno perché hanno un ufficio finance e chiedono il timesheet ogni venerdì. INNOVALEX ti dà gli stessi numeri partendo dalle mail che gestisci già.',
  funzioni: ['pannello-outlook', 'report', 'attivita-valore', 'valore-socio'] as IdFunzione[],
  // Dal 30/11 (fase 7, decisione di Federico) le ore si scrivono a mano quando si conoscono; la stima dell'AI serve solo
  // quando la durata non si sa ancora, e si rivede prima del report o della proforma. Testi nuovi dei tre passaggi.
  // Sessione 12 (29/11): il meccanismo, al posto della leva "Niente timesheet." Tre passaggi a sinistra, la scena
  // del valore a destra; la scheda piccola della scena è la richiesta di conferma del prodotto.
  meccanismo: {
    titolo: { testo: 'Dall’attività alla parcella, senza timesheet.', funzioni: ['pannello-outlook', 'calendario-valore', 'attivita-valore', 'stima-ore', 'conferma-ore', 'proforma'] as IdFunzione[] },
    passi: [
      { nome: 'Includi.', testo: 'Dalla mail o dal calendario includi l’attività nel riepilogo del cliente, con un click. Se sai quanto tempo ti ha preso, scrivi le ore: la videocall di due ore entra con le sue due ore.', funzioni: ['pannello-outlook', 'calendario-valore', 'attivita-valore', 'report'] },
      { nome: 'Stima, se serve.', testo: 'Se ancora non lo sai, lascia il campo vuoto: l’AI legge l’attività e stima il tempo. Il contratto da analizzare entra subito nel riepilogo.', funzioni: ['stima-ore', 'attivita-valore', 'report'] },
      { nome: 'Conferma.', testo: 'Prima del riepilogo o della proforma rivedi le ore stimate e le correggi se serve. L’ultima parola è tua.', funzioni: ['conferma-ore', 'report', 'proforma'] },
    ] satisfies Voce[],
    // La richiesta di conferma nella scena: lavori di cui non si conosceva la durata (30/11: le call si inseriscono a mano).
    // Ore per pratica coerenti con la scena del valore
    // (Rossi 2,0, Bianchi 2,5 + 1,0 = 3,5, Ferraro 1,0: 6,5 h; il valore passa da 2.775 a 3.750 €).
    conferma: {
      titolo: 'Prima della proforma',
      riga: '4 attività con ore stimate da confermare',
      attivita: [
        { nome: 'Bozza di risposta alla diffida', pratica: 'Rossi Srl c. Edilvetta', ore: '2,0 h' },
        { nome: 'Analisi del contratto', pratica: 'Appalto Bianchi', ore: '2,5 h' },
        { nome: 'Revisione della relazione tecnica', pratica: 'Appalto Bianchi', ore: '1,0 h' },
        { nome: 'Ricerca giurisprudenziale', pratica: 'Locazione Ferraro', ore: '1,0 h' },
      ],
      totale: '6,5 h',
      pulsante: 'Conferma',
      funzioni: ['attivita-valore', 'stima-ore', 'conferma-ore', 'proforma'] as IdFunzione[],
    },
  },
  // Le tre leve che restano, invariate (sessione 12): da 1280 px su tre colonne.
  voci: [
    {
      nome: 'Quanto rende ogni cliente e ogni pratica.',
      testo: 'Valore del lavoro e costo interno, pratica per pratica: sai quali clienti ti fanno guadagnare e quali no. Anche a forfait vedi se il compenso copre il lavoro.',
      funzioni: ['report', 'costo-interno'],
    },
    {
      // [29/11]: sostituisce il testo [=] di "Valore per socio" di main (docs/PIANO-STORYLINE.md, sezione 5)
      nome: 'Quanto vale e quanto costa ogni persona.',
      testo: 'Per ogni socio e collaboratore: pratiche originate e gestite, ore, valore generato e costo interno. La base oggettiva per dividere gli utili e organizzare il team.',
      funzioni: ['valore-socio', 'valore-persona', 'costo-interno'],
      modificato: '29/11',
    },
    {
      nome: 'Numeri che puoi mostrare al cliente.',
      testo: 'Ogni euro del riepilogo è collegato alle mail e agli appuntamenti da cui nasce.',
      funzioni: ['report', 'calendario-valore'],
      aggiunto: '1/12-b',
    },
  ] satisfies Voce[],
  ciclo: {
    titolo: { testo: 'Dal lavoro svolto all’incasso, in automatico.', funzioni: funzioniCiclo },
    testo: { testo: 'Il ciclo che oggi richiede segreteria, commercialista e telefonate, dentro un solo sistema.', funzioni: funzioniCiclo },
    passi: [
      // Sessione 12 (29/11): testi nuovi di Report e Proforma; gli altri tre invariati
      { nome: 'Riepilogo', testo: 'Comprende tutto: mail, appuntamenti, ore confermate.', aggiunto: '29/11', funzioni: ['report', 'calendario-valore', 'conferma-ore'] },
      { nome: 'Proforma', testo: 'Parte da sola verso il cliente, appena confermi il riepilogo.', aggiunto: '1/12-b', funzioni: ['proforma', 'invio-proforma', 'conferma-ore'] },
      { nome: 'Fattura', testo: 'Emessa dalla proforma, senza ricopiare nulla.', aggiunto: '29/11', funzioni: ['fatturazione'] },
      { nome: 'Solleciti', testo: 'Se il cliente non paga, gli avvisi partono da soli, con i tempi che decidi tu.', aggiunto: '29/11', funzioni: ['solleciti', 'avvisi-insoluto'] },
      { nome: 'Incasso', testo: 'Il pagamento si riconcilia con l’estratto conto e la pratica si chiude.', aggiunto: '29/11', funzioni: ['riconciliazione'] },
    ] satisfies Voce[],
    // La grafica: una fattura fittizia che avanza nei cinque stati. Dati coerenti con la scena del valore e con la
    // pratica della scena (Rossi Srl c. Edilvetta). `nota` è la riga sotto ogni stato, nella lastra.
    fattura: {
      cliente: 'Rossi Srl',
      pratica: 'Rossi Srl c. Edilvetta',
      numero: 'Fattura 2026/118',
      importo: '3.750 €',
      stati: [
        { nome: 'Proforma', nota: 'Dal riepilogo di novembre' },
        { nome: 'Emessa', nota: 'Inviata a Rossi Srl' },
        { nome: 'Sollecito inviato', nota: 'Scadenza superata da 7 giorni' },
        { nome: 'Pagata', nota: 'Bonifico di 3.750 € ricevuto' },
        { nome: 'Riconciliata', nota: 'Abbinata all’estratto conto' },
      ],
      funzioni: funzioniCiclo,
    },
  },
};

// ---------- 6. Il lavoro manuale (dal 29/11, sessione 11; apertura nuova nella sessione 12) ----------
// Al posto di "Una sola infrastruttura. Tre risultati che cambiano come lavori." (testo [=] di main, tolto il 29/11).
// Sessione 12: titolo e testo aprono la fascia Documenti, sullo stesso fondo e nello stesso blocco (prima
// "E intanto lo studio si mette in ordine.", su una fascia crema a sé). Sotto, nell'ordine: Documenti (con
// l'etichetta Ordine Operativo), "Ogni email al posto giusto.", Governance Operativa.

export const sistemi = {
  titolo: 'E le ore che oggi spendi in lavoro manuale tornano fatturabili.',
  testo: {
    testo: 'Archiviare, cercare documenti, scrivere recap, rincorrere i collaboratori: ore che non fatturi a nessuno. INNOVALEX le fa al posto tuo.',
    funzioni: ['archiviazione', 'nomi-progressivi', 'cartella-lavoro', 'carichi-team'] as IdFunzione[],
  },
  elenco: [
    {
      id: 'ordine-operativo',
      etichetta: 'Ordine Operativo',
      titolo: 'Ogni email al posto giusto.',
      testo:
        'Le email vengono classificate, archiviate e collegate alla pratica giusta. Il pannello INNOVALEX, integrato in Outlook, ti permette di confermare con un click e governare l’intero flusso senza cambiare nulla nel modo in cui lavori.',
      funzioni: ['analisi-mail', 'archiviazione', 'pannello-outlook'] as IdFunzione[],
      voci: [
        {
          nome: 'Classificazione AI',
          testo: 'L’AI legge contenuto, oggetto e allegati e propone la classificazione per urgenza, priorità e tipo. Tu confermi dal pannello con un click.',
          funzioni: ['analisi-mail', 'pannello-outlook'],
        },
        {
          nome: 'Scadenzario',
          testo: 'INNOVALEX rileva udienze, termini e depositi e te li propone. Tu confermi e finiscono in calendario, anche in Outlook.',
          funzioni: ['scadenze-da-mail', 'calendario'],
        },
        {
          nome: 'Nuovo contatto',
          testo: 'Quando scrive un mittente sconosciuto, INNOVALEX te lo segnala e con un click apri la pratica, creando cliente e cartella.',
          funzioni: ['nuovo-contatto'],
        },
      ] satisfies Voce[],
    },
    {
      // Dal 29/11 (sessione 11) tre voci: "Pipeline delle pratiche" è uscita, c'è già in Tutto lo studio.
      id: 'governance-operativa',
      etichetta: 'Governance Operativa',
      titolo: 'Sai sempre chi sta facendo cosa. Senza rincorrere nessuno.',
      testo:
        'Quando assegni una pratica dal pannello INNOVALEX, il sistema fa tutto il resto. Il collaboratore riceve cartella e materiale. Tu vedi lo studio in tempo reale. E sai esattamente chi genera valore, senza chiederlo a nessuno.',
      funzioni: ['pannello-outlook', 'cartella-lavoro', 'carichi-team', 'valore-socio'] as IdFunzione[],
      voci: [
        {
          nome: 'Assegnazione dal pannello',
          testo: 'Dall’interno della casella email, con un click, assegni la pratica al collaboratore. Il sistema crea automaticamente la cartella con tutti gli allegati, invia il riepilogo operativo e popola la dashboard. Nessun WhatsApp, nessun forward manuale, nessun recap da scrivere.',
          funzioni: ['pannello-outlook', 'cartella-lavoro', 'carichi-team'],
        },
        {
          nome: 'Dashboard collaboratori',
          testo: 'Una schermata mostra l’intero studio: chi sta lavorando su cosa, lo stato di ogni pratica, il livello di urgenza e le ore accumulate. Se una pratica si blocca, si vede subito.',
          funzioni: ['carichi-team', 'pratiche'],
        },
        {
          nome: 'Avviso al cliente',
          testo: 'Cambi fase e il cliente riceve l’aggiornamento, con il link per mandarti i documenti. Basta messaggi per sapere a che punto siete.',
          funzioni: ['avviso-cliente', 'link-documenti'],
        },
      ] satisfies Voce[],
    },
  ],
};

// ---------- 7. Riepilogo (al posto della sezione AI, decisione di Federico del 25/11/2026) ----------

export const riepilogo = {
  titolo: ['Meno lavoro manuale.', 'Più lavoro fatturato.'],
  testo: {
    testo:
      'Il lavoro il tuo studio lo fa già. INNOVALEX ti restituisce il tempo che se ne va tra archiviazione, ricerche, recap e rincorse, e porta in fattura il lavoro che oggi non vedi. Un’azione sola: qualifichi la mail dal pannello, il sistema fa il resto.',
    funzioni: ['pannello-outlook', 'archiviazione', 'cartella-lavoro', 'attivita-valore', 'proforma', 'fatturazione'] as IdFunzione[],
  },
  // Ordine dei blocchi dal 29/11 (sessione 11): Fatturato, Tempo, Organizzazione.
  // Titolo di ogni blocco in due parti: la parola chiave su una riga sua, in oro, e il resto sotto in bianco.
  // A schermo i due punti non si vedono (c'è l'a capo); restano nel testo letto dai lettori di schermo.
  blocchi: [
    {
      // [+29/11] (sessione 11): primo blocco, con fattura e solleciti; sessione 12: proforma che parte da sola; 30/11: ore scritte a mano o stimate
      id: 'fatturato',
      chiave: 'Fatturato',
      resto: 'il lavoro che non vedevi arriva in fattura.',
      testo: 'Niente timesheet. Ogni email e ogni appuntamento che conta diventano ore e valore: le ore le scrivi tu, oppure le stima INNOVALEX e tu le rivedi prima della proforma. Poi la proforma parte da sola, e se il cliente non paga partono i solleciti.',
      funzioni: ['pannello-outlook', 'calendario-valore', 'attivita-valore', 'stima-ore', 'conferma-ore', 'proforma', 'invio-proforma', 'fatturazione', 'solleciti'] as IdFunzione[],
    },
    {
      id: 'tempo',
      chiave: 'Tempo',
      resto: 'il lavoro manuale lo fa INNOVALEX.',
      testo: 'Archiviare, rinominare, cercare allegati, scrivere recap, segnare scadenze. Prima erano ore. Ora è un click dal pannello.',
      funzioni: ['archiviazione', 'nomi-progressivi', 'cartella-lavoro', 'scadenze-da-mail', 'calendario', 'pannello-outlook'] as IdFunzione[],
    },
    {
      id: 'organizzazione',
      chiave: 'Organizzazione',
      resto: 'lo studio lavora in ordine.',
      testo: 'Ogni pratica nella sua fase, ogni collaboratore con la sua cartella, il valore di ogni socio misurato. Nessun messaggio per sapere a che punto siete.',
      funzioni: ['pratiche', 'cartella-lavoro', 'carichi-team', 'valore-socio'] as IdFunzione[],
    },
  ],
};

// ---------- 7. Compliance (dopo il riepilogo) ----------

export const compliance = {
  titolo: ['La Compliance non è un dettaglio.', 'È la condizione per lavorare con uno studio legale.'],
  voci: [
    {
      nome: 'GDPR',
      testo: 'I dati dello studio restano su server in Europa e non vengono usati per addestrare modelli AI.',
      funzioni: ['server-ue'],
    },
    {
      nome: 'Segreto professionale',
      testo: 'Nomi dei clienti, contenuto delle pratiche e comunicazioni riservate: dentro lo studio ognuno vede solo ciò che il suo ruolo consente.',
      funzioni: ['ruoli'],
    },
    {
      // Da far rileggere all'Avv. Cocola prima della pubblicazione (piano, sezione 7).
      nome: 'AI Act e Legge 132/2025',
      testo: 'L’Infrastruttura Operativa di INNOVALEX è progettata in coerenza con i principi di trasparenza, supervisione umana e responsabilità previsti dal quadro normativo italiano ed europeo.',
      funzioni: [],
    },
  ] satisfies Voce[],
  dpa: 'DPA disponibile in fase contrattuale.',
};

// ---------- 8. Risultati reali ----------

export const risultati = {
  titolo: 'Non una demo. Uno studio reale, con numeri reali, su flussi reali.',
  cliente: 'SCLN Legal Network',
  // [30/11] (era il titolo di main, "Da ore disperse ogni settimana a un'Infrastruttura Operativa misurabile.")
  casoTitolo: 'Il controllo economico che usiamo ogni giorno, prima di proporlo a te.',
  casoTesto: {
    testo:
      'SCLN Legal Network è lo studio del nostro co-fondatore, l’Avv. Francesco Cocola: qui INNOVALEX è nato e qui lavora ogni giorno. Il progetto ha lavorato su archiviazione automatica di tutte le comunicazioni, riepiloghi economici per pratica e cliente, dashboard collaboratori in tempo reale.',
    funzioni: ['archiviazione', 'report', 'carichi-team'] as IdFunzione[],
  },
};

// ---------- 9. Analisi gratuita e form ----------
// Campi, etichette, valori delle tendine e nomi inviati identici al form di main (index.html, dopo il commit 58e6b05).
// Invio a /api/lead con lo stesso formato di main (src/scripts/diagnosi.ts). Nuovi [+]: il consenso privacy,
// gli errori accanto ai campi e la conferma dopo l'invio senza mail, caso studio e whitepaper (piano, sezione 9).

export const diagnosi = {
  titolo: ['Analisi del tuo studio,', 'in 30 minuti'],
  gratuita: 'L’analisi è gratuita e riservata.',
  testo: [
    'In 30 minuti analizziamo insieme i flussi reali del tuo studio: come gestisci le email oggi, quanto tempo va in operatività non fatturabile, come monitori il lavoro dei collaboratori, se sai esattamente quanto vale ogni pratica aperta.',
    'Alla fine dei 30 minuti sai quanto tempo puoi restituire allo studio e quanto lavoro già svolto può arrivare in fattura.',
  ],
  form: {
    nome: { etichetta: 'Nome', segnaposto: 'Nome e cognome', errore: 'Scrivi nome e cognome.' },
    studio: { etichetta: 'Studio', errore: 'Scrivi il nome dello studio.' },
    email: { etichetta: 'Email', segnaposto: 'nome@studio.it', errore: 'Inserisci un indirizzo email valido.' },
    telefono: { etichetta: 'Telefono', facoltativo: '(opzionale)', segnaposto: '+39 ...' },
    ruolo: {
      etichetta: 'Ruolo',
      vuoto: 'Seleziona ruolo',
      opzioni: ['Titolare / Founder', 'Managing Partner', 'Partner', 'Responsabile operativo / IT', 'Altro'],
      errore: 'Scegli il tuo ruolo.',
    },
    persone: {
      etichetta: 'Quante persone lavorano nello studio?',
      vuoto: 'Seleziona dimensione studio',
      opzioni: ['1-3 persone', '4-10 persone', '11-20 persone', '21-50 persone', '50+ persone'],
      errore: 'Scegli quante persone lavorano nello studio.',
    },
    priorita: {
      etichetta: 'Quali sono oggi le priorità più urgenti?',
      aiuto: 'Puoi selezionare più opzioni.',
      // valore inviato (come main) e testo mostrato (come main)
      opzioni: [
        { valore: 'Email, PEC', testo: 'Gestire Email, PEC' },
        { valore: 'Archiviazione', testo: 'Recuperare Valore economico' },
        { valore: 'Collaboratori', testo: 'Organizzare Collaboratori e soci' },
        { valore: 'Altro sistema personalizzato', testo: 'Altro sistema personalizzato' },
      ],
      errore: 'Scegli almeno una priorità.',
    },
    volume: { etichetta: 'Quante email/PEC gestite mediamente al giorno?', segnaposto: 'Es. 40 email + 12 PEC', errore: 'Scrivi quante email e PEC gestite al giorno.' },
    strumenti: {
      etichetta: 'Che strumenti usate oggi?',
      segnaposto: 'Es. Outlook, Gmail, PEC, Kleos, Cliens, OneDrive, SharePoint...',
      errore: 'Scrivi gli strumenti che usate oggi.',
    },
    consenso: {
      prima: 'Ho letto la',
      link: 'Privacy Policy',
      dopo: 'e accetto di essere ricontattato per l’analisi gratuita.',
      errore: 'Serve il consenso per ricontattarti.',
    },
    pulsante: 'Prenota l’analisi del tuo studio',
    invio: 'Invio in corso',
    sotto: 'Partiamo dai tuoi numeri reali.',
    riuscito: 'Grazie. Ti contatteremo entro 24h.',
    errore: 'Invio non riuscito. Riprova tra pochi minuti.',
    // Conferma dopo l'invio [≈]: senza mail di conferma, caso studio e whitepaper, che oggi non partono.
    dopo: ['Analizziamo i dati che hai inviato nel form.', 'In call partiamo dai flussi reali dello studio, non da una demo generica.'],
  },
};

// ---------- 11. Chi siamo e 12. piè di pagina ----------

export const chiSiamo = {
  titolo: 'INNOVALEX nasce dentro uno studio legale.',
  // [+] 26/11, sotto il titolo
  testo: {
    testo:
      'Un avvocato con quasi trent’anni di professione e un esperto di automazione e intelligenza artificiale, fianco a fianco ogni giorno per un anno. Gli altri software lavorano a pezzi: uno per le pratiche, uno per i documenti, uno per le fatture, e i dati da reinserire a mano in ognuno. Noi siamo partiti da dove nasce il lavoro, la posta, e abbiamo costruito un solo sistema che il lavoro lo fa al posto tuo.',
    funzioni: ['analisi-mail', 'pannello-outlook', 'pratiche', 'archiviazione', 'report'] as IdFunzione[],
  },
};

export const piede = {
  testo: ['L’Infrastruttura Operativa per Studi Legali italiani.', 'Costruita sull’email che già usi. Progettata per non cambiare il modo in cui lavori.'],
  compliance: 'Server EU, GDPR by design, DPA disponibile in fase contrattuale.',
};
