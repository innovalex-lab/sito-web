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

// Chi siamo è tornata nella pagina il 02/12/2026 (fase 11), con la citazione dell'Avv. Cocola approvata. Dal 16/12/2026
// la sezione non c'è più: persone e citazione sono nella prova reale (Risultati.astro). Resta true perché la citazione
// è in pagina e va controllata (src/content/verifica.ts).
export const chiSiamoInPagina = true;

// Sito finale (04/12/2026, spec di Federico). Il calcolatore resta nel codice ma non è in pagina; il terzo blocco del
// caso SCLN ("Risultati misurati") è pronto ma nascosto finché non ci sono numeri misurati. Con true tornano in pagina.
// Di nuovo in pagina dal 16/12/2026 (Federico), subito dopo il caso studio
export const calcolatoreInPagina = true;
export const risultatiMisuratiInPagina = true;
// Come funziona: i testi di apertura di prima (due paragrafi, il paragrafo sul pannello e la frase in evidenza) non
// sono nella spec, che chiede titolo, sottotitolo, video e quattro blocchi. Con loro in pagina il video finiva oltre
// mille pixel sotto il titolo e il pulsante "Guarda come funziona (2 min)" non lo mostrava. Restano qui sotto
// (comeFunziona.testo, .pannello, .frase): con true tornano in pagina, sopra il video.
export const comeIntroInPagina = false;

// Dal 02/12/2026 (fase 11, nuova struttura a tre pilastri): via "Il Problema" e "Calcola il Tuo Costo".
// `segno` dice come si confronta la voce con il sito di prima (scripts/verifica-uguali.mjs).
// Dal 16/12/2026 (spec di Federico, conversione): al massimo quattro voci e un pulsante forte. Le sezioni di dettaglio
// (Documenti, Collaboratori, Redditività) si raggiungono dai tre pilastri.
export const menu: { nome: string; href: string; segno: { uguale: true } | { modificato: string } | { aggiunto: string } }[] = [
  { nome: 'Come funziona', href: '#come-funziona', segno: { modificato: '2/12' } },
  { nome: 'I 3 pilastri', href: '#pilastri', segno: { aggiunto: '16/12' } },
  { nome: 'Studio di Roma', href: '#risultati', segno: { aggiunto: '16/12' } },
  { nome: 'FAQ', href: '#faq', segno: { uguale: true } },
];
// Dal 25/11/2026 la "Diagnosi Operativa" si chiama "analisi gratuita" in tutto il testo visibile (decisione di Federico).
// Dall'1/12/2026 (fase 9, tono sul target) i pulsanti dicono "Prenota l'analisi del tuo studio"; che è gratuita lo dice
// la riga sotto il titolo del form. I valori inviati a /api/lead (data-cta, nomi dei campi) non cambiano.
// Dal 16/12/2026 (spec di Federico) si torna a dire "Diagnosi": 20 minuti, gratuita. Valori inviati invariati.
export const menuPulsante = { nome: 'Prenota la Diagnosi', href: '#contatti' };
export const prenota = 'Prenota una Diagnosi di 20 min';

// ---------- Title, meta description e Open Graph (dal 29/11, sessione 11: il controllo economico al centro) ----------
// La descrizione è collegata alle sue funzioni come le frasi della pagina. Sessione 12 (29/11): descrizione nuova,
// sul filo del fatturato. Fase 8 bis (30/11): title e descrizione nuovi di Federico, senza il controllo di gestione, e
// fra le funzioni proforma e fatturazione (le ore fatturate) al posto del report.

// Fase 11 (02/12/2026): title e descrizione sul gestionale dentro Outlook. Open Graph, Twitter e JSON-LD usano gli stessi.
// Dal 04/12/2026 (sera, scelta di Federico): INNOVALEX all'inizio del title, poi "il gestionale nato dentro uno studio
// legale"; la descrizione è quella dei tre pilastri (collaboratori, documenti, redditività), non l'elenco delle mail.
// Dal 16/12/2026 (spec di Federico, nuovo posizionamento): title e descrizione nuovi, con INNOVALEX all'inizio.
// Il trattino lungo è ammesso solo qui (scripts/verifica-testi.mjs): il title lo legge il browser, non i font del sito.
export const pagina = {
  title: 'INNOVALEX — Tu fai solo l’avvocato. Al resto ci pensa INNOVALEX',
  descrizione: {
    testo:
      'Dalla mail al pagamento, partendo dalla tua casella email. Per studi legali da 4 a 20 professionisti. Nato nello studio dell’Avv. Francesco Cocola a Roma.',
    funzioni: ['pannello-outlook', 'imap', 'proforma', 'solleciti', 'pagamento-registrato'] as IdFunzione[],
  },
};

// ---------- 1. Prima schermata ----------
// Dal 29/11 (sessione 10, decisione di Federico) titolo, sottotitolo, pulsanti, numeri e nota sono nuovi.
// Sessione 11 (29/11): titolo e sottotitolo di nuovo nuovi, sul controllo economico. Il resto invariato.
// Sessione 12 (29/11): il filo del fatturato. Titolo con "studio legale", sottotitolo sui due modi di recuperarlo:
// le attività che non segni diventano ore fatturate, il lavoro manuale lo fa INNOVALEX. Fase 8 bis (30/11): via dal
// sottotitolo il controllo di gestione, chiude con "Senza timesheet.".
// I tre numeri sono il costo del problema, coerenti con la nota: 2 h × 220 giorni = 440 h; 440 h × 150 € = 66.000 €.

// Fase 11 (02/12/2026): titolo sul controllo dello studio, una riga sotto, il testo, il secondo pulsante verso Come
// funziona e, al posto dei tre numeri e della nota, la striscia di fiducia. Foto invariata.
// Sito finale (04/12/2026): riga etichetta sopra il titolo, sottotitolo nuovo, secondo pulsante con la durata del
// video, al posto della foto il pannello in Outlook (la lastra di Come funziona). Via la voce di fiducia sullo studio
// di Roma: lo dice già la riga etichetta.
const funzioniEroe: IdFunzione[] = ['pannello-outlook', 'archiviazione', 'scadenze-da-mail', 'cartella-lavoro', 'carichi-team', 'report', 'proforma', 'solleciti', 'pagamento-registrato'];

// Dal 16/12/2026 (spec di Federico): identità e liberazione. Soprattitolo sul target, H1, sottotitolo con il
// meccanismo, due pulsanti (video e Diagnosi) e la barra di fiducia subito sotto. Il pannello in Outlook resta accanto.
export const eroe = {
  etichetta: 'Per titolari e soci di studi legali (4–20 professionisti)',
  titolo: 'Tu fai solo l’avvocato. Al resto ci pensa INNOVALEX.',
  sottotitolo: {
    testo:
      'La piattaforma completa che gestisce tutto lo studio, dalla mail al pagamento, partendo direttamente dalla tua casella email (Outlook e provider IMAP). Così entri la mattina sereno e alle 18:30 puoi chiudere davvero.',
    funzioni: ['pannello-outlook', 'imap', 'archiviazione', 'scadenze-da-mail', 'cartella-lavoro', 'carichi-team', 'proforma', 'solleciti', 'pagamento-registrato'] as IdFunzione[],
  },
  video: { testo: 'Guarda come funziona (2 min)', href: '#come-funziona' },
  diagnosi: { testo: 'Prenota una Diagnosi di 20 min', href: '#contatti' },
  // La barra di fiducia: dati di src/content/funzioni.ts (casoScln), confermati.
  fiducia: [
    { testo: 'Co-fondato con l’Avv. Francesco Cocola (quasi 30 anni di professione)' },
    { testo: 'In uso ogni giorno a Roma: 9 avvocati · 89 pratiche · ~5.850 email/mese' },
    { testo: 'Server EU e GDPR by design', funzioni: ['server-ue'] as IdFunzione[] },
  ],
};

// ---------- Tre pilastri (fase 11, 02/12/2026): subito sotto la prima schermata ----------
// Tre card, una per sezione di dettaglio; il link porta alla sua ancora.
// Dal 16/12/2026 (spec di Federico): i tre pilastri nell'ordine Documenti, Collaboratori, Redditività. Ogni pilastro
// dice prima cosa smette di fare il socio, poi come. Il link porta alla sezione di dettaglio, che resta com'era.
export const pilastri = {
  etichetta: 'I 3 pilastri',
  titolo: 'Tre pesi che smetti di portare da solo.',
  testo: 'Tutto parte dalla mail che hai già davanti. INNOVALEX fa il resto e ti chiede solo di confermare.',
  link: 'Vedi il dettaglio',
  carte: [
    {
      id: 'documenti',
      titolo: 'Documenti e scadenze',
      smetti: 'Smetti di cercare allegati e di inseguire termini nascosti nei testi.',
      href: '#documenti',
      righe: [
        { testo: 'Ogni mail diventa un PDF numerato nella cartella del cliente e della pratica.', funzioni: ['archiviazione', 'nomi-progressivi'] as IdFunzione[] },
        { testo: 'scan_0042.pdf diventa 2026-11-12_015_Diffida_Edilvetta.pdf: data, numero, tipo, controparte.', funzioni: ['analisi-documenti', 'nomi-progressivi'] as IdFunzione[] },
        { testo: 'Termini e udienze trovati nelle mail ti vengono proposti: in agenda entrano con la tua conferma.', funzioni: ['scadenze-da-mail', 'calendario'] as IdFunzione[] },
      ],
      funzioni: ['archiviazione', 'nomi-progressivi', 'analisi-documenti'] as IdFunzione[],
    },
    {
      id: 'collaboratori',
      titolo: 'Collaboratori e pratiche',
      smetti: 'Smetti di fare il centralino: nessuno ti chiede più a che punto è una pratica.',
      href: '#collaboratori',
      righe: [
        { testo: 'Assegni la pratica dalla mail: il collaboratore riceve cartella, documenti e riepilogo.', funzioni: ['pannello-outlook', 'cartella-lavoro'] as IdFunzione[] },
        { testo: 'Vedi lo stato di ogni pratica e il carico di ogni collaboratore, senza chiederlo.', funzioni: ['pratiche', 'carichi-team'] as IdFunzione[] },
        { testo: 'Il cliente riceve l’aggiornamento quando la pratica cambia fase e carica i documenti da un link.', funzioni: ['avviso-cliente', 'link-documenti'] as IdFunzione[] },
      ],
      funzioni: ['pannello-outlook', 'cartella-lavoro', 'pratiche', 'carichi-team'] as IdFunzione[],
    },
    {
      id: 'redditivita',
      titolo: 'Redditività',
      smetti: 'Smetti di ricostruire a fine mese il lavoro fatto e di rincorrere i pagamenti.',
      href: '#redditivita',
      righe: [
        { testo: 'Il valore del lavoro nasce da mail e appuntamenti, anche sugli incarichi a forfait.', funzioni: ['attivita-valore', 'calendario-valore', 'costo-interno'] as IdFunzione[] },
        { testo: 'Se le ore non le sai, l’AI le stima: le confermi tu prima della proforma.', funzioni: ['stima-ore', 'conferma-ore', 'proforma'] as IdFunzione[] },
        { testo: 'Proforma, solleciti e pagamento: segni Pagata e i solleciti si fermano.', funzioni: ['proforma', 'fatturazione', 'solleciti', 'pagamento-registrato'] as IdFunzione[] },
      ],
      funzioni: ['report', 'attivita-valore', 'valore-persona', 'costo-interno'] as IdFunzione[],
    },
  ],
};

// ---------- 2. Il problema ----------

// Sito finale (04/12/2026): titolo e testo nuovi di Federico. Via il testo introduttivo, la barra della giornata
// ("circa 3 ore su 8"), la giornata tipo e la timeline degli orari.
// Dal 16/12/2026 (spec di Federico): "lo specchio". Il problema delle 8:30 e delle 20:30 in tre blocchi riconoscibili.
// Prende il posto della barra della giornata e della timeline (04/12).
export const problema = {
  titolo: 'Non resti in studio fino alle 20:30 per fare l’avvocato.',
  lead: 'La mattina apri la posta con il peso di tutto ciò che devi reggere da solo. La sera chiudi tardi per compiti che non dovrebbero mai toccarti.',
  blocchi: [
    {
      titolo: 'La caccia agli allegati e ai termini.',
      testo: 'PEC sparse in tre caselle, file che si chiamano scan_0042.pdf, scadenze nascoste a metà di un testo. Ogni documento lo ritrovi tu, ogni termine lo cerchi tu.',
    },
    {
      titolo: 'Il centralino dei collaboratori.',
      testo: 'Giri mail tutto il giorno e ogni ora qualcuno chiede “a che punto è questa pratica?”. Per rispondere al cliente devi prima chiedere a chi la segue.',
    },
    {
      titolo: 'Il lavoro che sparisce.',
      testo: 'Pareri dati per mail, telefonate, ore sui forfait: a fine mese nessuno le ha ricostruite. Lavoro fatto che non arriva in parcella.',
    },
  ],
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
// Fase 11 (02/12/2026): titolo nuovo, moduli con i nomi delle tre sezioni, riga sotto il risultato. I valori inviati
// (invio, etichettaLead), la logica e gli intervalli non cambiano.
export const calcolatore = {
  titolo: 'Quanto vale il tempo che INNOVALEX può restituire al tuo studio?',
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
      nome: 'Redditività',
      quota: 0.5,
      invio: 'VISIBILITÀ ECONOMICA',
      etichettaLead: 'Visibilità Economica',
      iniziale: true,
      testo: 'Trasforma il lavoro fatto in valore visibile, pratica per pratica, cliente per cliente.',
      funzioni: ['report', 'attivita-valore'] as IdFunzione[],
    },
    {
      id: 'ordine',
      nome: 'Documenti e scadenze',
      quota: 0.08,
      invio: 'ORDINE OPERATIVO',
      etichettaLead: 'Ordine Operativo',
      iniziale: false,
      testo: 'Elimina il lavoro manuale sulla casella email e rende visibile tutto ciò che oggi si disperde.',
      funzioni: ['analisi-mail', 'archiviazione'] as IdFunzione[],
    },
    {
      id: 'governance',
      nome: 'Collaboratori e pratiche',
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
    // [+2/12] riga piccola sotto il risultato
    base: 'Stima basata sui dati che inserisci.',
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
  'INNOVALEX lavora in background mentre gestisci la posta. Un click dal pannello e parte tutto: archivio, cartella al collaboratore con il riepilogo, scadenza in calendario, ore nel Riepilogo attività, fino alla proforma.',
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
  // Sito finale (04/12/2026): al posto della scena a 5 passi, il video demo e quattro blocchi. Le lastre della scena
  // restano nel repo (src/components/filo); quella del pannello è ora nella prima schermata.
  // Dal 16/12/2026 (spec di Federico): la sezione del meccanismo, "Dalla mail al pagamento", email-agnostica.
  etichetta: 'Come funziona',
  titoloMeccanismo: 'Dalla mail al pagamento.',
  sottotitolo: 'INNOVALEX parte dalla casella email che usi già, Outlook o qualsiasi provider IMAP. Non cambi abitudini e non migri dati.',
  // "Una pratica reale" no: il video è girato sullo studio di prova, con dati fittizi (Rossi Srl c. Edilvetta).
  didascalia: 'Il prodotto com’è, su una pratica di prova: dalla mail appena arrivata alla proforma, in 2 minuti.',
  principio: {
    titolo: 'L’AI propone, l’avvocato conferma.',
    testo: 'Nulla parte verso clienti o scadenze senza la tua approvazione.',
    funzioni: ['scadenze-da-mail', 'conferma-ore', 'pannello-outlook'] as IdFunzione[],
  },
  video: {
    titolo: 'Video: come funziona INNOVALEX, da una mail al pagamento',
    hd: '/video/innovalex-come-funziona.mp4',
    leggero: '/video/innovalex-come-funziona-720.mp4',
    copertina: '/video/innovalex-come-funziona-poster.jpg',
    // Il video ha l'audio (file di Federico del 04/12). Parte da solo senza audio: questo pulsante lo attiva.
    audio: 'Attiva l’audio',
    funzioni: ['pannello-outlook', 'scadenze-da-mail', 'cartella-lavoro', 'archiviazione', 'carichi-team', 'pratiche', 'avviso-cliente', 'link-documenti', 'report', 'proforma', 'invio-proforma', 'solleciti', 'pagamento-registrato'] as IdFunzione[],
  },
  blocchi: [
    {
      luogo: 'La mail',
      titolo: 'Arriva la mail, in Outlook o via IMAP.',
      testo: 'Con un clic dal pannello colleghi cliente e pratica. INNOVALEX ha già letto il testo e gli allegati, e ti propone il resto.',
      funzioni: ['pannello-outlook', 'imap', 'analisi-mail'] as IdFunzione[],
    },
    {
      luogo: 'Il fascicolo',
      titolo: 'Fascicolo e scadenze in ordine.',
      testo: 'La mail diventa PDF, scan_0042.pdf diventa 2026-11-12_015_Diffida_Edilvetta.pdf. Termini e udienze ti vengono proposti in agenda: entrano con la tua conferma.',
      funzioni: ['archiviazione', 'nomi-progressivi', 'analisi-documenti', 'scadenze-da-mail', 'calendario'] as IdFunzione[],
    },
    {
      luogo: 'Il team',
      titolo: 'Un team autonomo, senza rincorse.',
      testo: 'Assegni la pratica con un clic: il collaboratore trova cartella, allegati e riepilogo. Tu vedi lo stato di ogni pratica senza chiederlo; il cliente riceve gli aggiornamenti e carica i documenti da un link.',
      funzioni: ['cartella-lavoro', 'carichi-team', 'pratiche', 'avviso-cliente', 'link-documenti'] as IdFunzione[],
    },
    {
      luogo: 'L’incasso',
      titolo: 'Redditività e incassi, senza fogli ore.',
      testo: 'Il lavoro nasce da mail e calendario, anche sui forfait. Confermi le ore, generi Riepilogo attività e proforma, e i solleciti seguono fino al pagamento.',
      funzioni: ['attivita-valore', 'calendario-valore', 'conferma-ore', 'report', 'proforma', 'solleciti', 'pagamento-registrato'] as IdFunzione[],
    },
  ],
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

// ---------- 7. Redditività (fino all'1/12 Visibilità Economica): dopo Collaboratori e Documenti ----------
// Posizionamento del 29/11 (Federico): il controllo economico dello studio che nasce dalla posta. Titolo [26/11] e testo
// invariati. Fase 11 (02/12): etichetta "Redditività", ancora #redditivita; il ciclo economico si ferma a proforma,
// fatturata e pagata. Fattura e pagamento li segna l'avvocato; solleciti e riconciliazione non sono attivi.

// Dal 04/12/2026 (sera, Federico): i solleciti sono attivi e vanno detti chiaramente. Partono in automatico oppure
// li fa partire l'avvocato dalla piattaforma, con testi già pronti che cambiano in base ai giorni di ritardo.
const funzioniCiclo: IdFunzione[] = ['report', 'proforma', 'fatturazione', 'solleciti', 'pagamento-registrato'];

export const visibilita = {
  id: 'redditivita',
  etichetta: 'Redditività',
  titolo: 'Il controllo economico dei grandi studi internazionali. Senza fogli ore.',
  titoloParti: ['Il controllo economico dei grandi studi internazionali.', 'Senza fogli ore.'],
  testo:
    'I grandi studi sanno quanto vale ogni cliente, ogni pratica, ogni professionista. Lo sanno perché hanno un ufficio finance e chiedono a tutti di compilare le ore ogni venerdì. INNOVALEX ti dà gli stessi numeri partendo dalle mail che gestisci già.',
  funzioni: ['pannello-outlook', 'report', 'attivita-valore', 'valore-socio'] as IdFunzione[],
  // Dal 30/11 (fase 7, decisione di Federico) le ore si scrivono a mano quando si conoscono; la stima dell'AI serve solo
  // quando la durata non si sa ancora, e si rivede prima del report o della proforma. Testi nuovi dei tre passaggi.
  // Sessione 12 (29/11): il meccanismo, al posto della leva "Niente timesheet." Tre passaggi a sinistra, la scena
  // del valore a destra; la scheda piccola della scena è la richiesta di conferma del prodotto.
  meccanismo: {
    titolo: { testo: 'Dall’attività alla parcella, senza fogli ore.', funzioni: ['pannello-outlook', 'calendario-valore', 'attivita-valore', 'stima-ore', 'conferma-ore', 'proforma'] as IdFunzione[] },
    passi: [
      { nome: 'Includi.', testo: 'Dalla mail o dal calendario includi il lavoro nel Riepilogo attività del cliente, con un click. Se sai quanto tempo ti ha preso, scrivi le ore: la videocall di due ore entra con le sue due ore.', funzioni: ['pannello-outlook', 'calendario-valore', 'attivita-valore', 'report'] },
      { nome: 'Stima, se serve.', testo: 'Se ancora non lo sai, lascia il campo vuoto: l’AI legge l’attività e stima il tempo. Il contratto da analizzare entra subito nel Riepilogo attività.', funzioni: ['stima-ore', 'attivita-valore', 'report'] },
      { nome: 'Conferma.', testo: 'Prima del Riepilogo attività o della proforma rivedi le ore stimate e le correggi se serve. L’ultima parola è tua.', funzioni: ['conferma-ore', 'report', 'proforma'] },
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
      testo: 'Ogni euro del Riepilogo attività è collegato alle mail e agli appuntamenti da cui nasce.',
      funzioni: ['report', 'calendario-valore'],
      aggiunto: '1/12-b',
    },
  ] satisfies Voce[],
  ciclo: {
    titolo: { testo: 'Dal lavoro svolto al pagamento.', funzioni: funzioniCiclo },
    testo: { testo: 'Proforma, fattura, solleciti e pagamento di ogni pratica, nello stesso posto.', funzioni: funzioniCiclo },
    passi: [
      { nome: 'Proforma.', testo: 'Nasce dal Riepilogo attività, senza ricopiare nulla.', aggiunto: '2/12', funzioni: ['report', 'proforma'] },
      { nome: 'Fatturata.', testo: 'Segni quando la proforma diventa fattura.', aggiunto: '2/12', funzioni: ['fatturazione'] },
      { nome: 'Solleciti automatici.', testo: 'Se il pagamento non arriva alla scadenza, INNOVALEX sollecita il cliente: in automatico, oppure li fai partire tu con un clic. Il testo è già pronto e cambia in base ai giorni di ritardo.', aggiunto: '4/12', funzioni: ['solleciti'] },
      { nome: 'Pagata.', testo: 'Segni il pagamento ricevuto: la pratica si aggiorna e i solleciti si fermano.', aggiunto: '2/12', funzioni: ['pagamento-registrato', 'solleciti'] },
    ] satisfies Voce[],
    // La grafica: una fattura fittizia che avanza nei tre stati. Dati coerenti con la scena del valore e con la
    // pratica della scena (Rossi Srl c. Edilvetta). `nota` è la riga sotto ogni stato, nella lastra.
    fattura: {
      cliente: 'Rossi Srl',
      pratica: 'Rossi Srl c. Edilvetta',
      numero: 'Fattura 2026/118',
      importo: '3.750 €',
      stati: [
        { nome: 'Proforma', nota: 'Dal Riepilogo attività di novembre' },
        { nome: 'Fatturata', nota: 'Inviata a Rossi Srl' },
        { nome: 'Pagata', nota: 'Bonifico di 3.750 € ricevuto' },
      ],
      funzioni: funzioniCiclo,
    },
  },
};

// ---------- 5. Collaboratori e 6. Documenti (fase 11, 02/12/2026) ----------
// Fino all'1/12 un blocco solo, aperto da "E le ore che oggi spendi in lavoro manuale tornano fatturabili." (tolto).
// Ora due sezioni, nell'ordine Collaboratori (era Governance Operativa, ancora #collaboratori) e Documenti (la fascia
// Documenti, ancora #documenti, con sotto "Ogni email al posto giusto."). Contenuti e grafiche invariati.

export const sistemi = {
  elenco: [
    {
      id: 'ordine-operativo',
      etichetta: 'Documenti e scadenze',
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
      id: 'collaboratori',
      etichetta: 'Collaboratori e pratiche',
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

// ---------- Compliance (dal 02/12 dopo Chi siamo) ----------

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

// Sito finale (04/12/2026): il caso in tre blocchi. Restano titolo, logo, citazione e i quattro numeri
// (src/content/funzioni.ts, casoScln). Il terzo blocco, "Risultati misurati", è pronto ma nascosto
// (risultatiMisuratiInPagina): niente testo segnaposto.
export const risultati = {
  titolo: 'Non una demo. Uno studio reale, con numeri reali, su flussi reali.',
  cliente: 'SCLN Legal Network',
  casoTitolo: 'Il sistema che usiamo ogni giorno, prima di proporlo a te.',
  blocchi: {
    contesto: {
      titolo: 'Il contesto',
      testo: 'Lo studio del co-fondatore Avv. Francesco Cocola, a Roma, dove INNOVALEX è nato.',
    },
    uso: {
      titolo: 'Cosa usano ogni giorno',
      voci: [
        { testo: 'Pannello in Outlook per assegnare e archiviare', funzioni: ['pannello-outlook', 'cartella-lavoro', 'archiviazione'] as IdFunzione[] },
        { testo: 'Fascicolo ordinato su OneDrive', funzioni: ['archiviazione'] as IdFunzione[] },
        { testo: 'Dashboard di pratiche e collaboratori', funzioni: ['pratiche', 'carichi-team'] as IdFunzione[] },
      ],
    },
    // I numeri sono in src/content/funzioni.ts (casoScln.misurati), dal 16 luglio al 4 dicembre 2026. Il titolo non è
    // a vista (solo per i lettori di schermo); il periodo non si scrive in pagina (Federico, 04/12 sera).
    misurati: { titolo: 'Risultati misurati' },
  },
};

// ---------- 6 bis. Prima e dopo le 18:30 (16/12/2026, spec di Federico) ----------
export const primaDopo = {
  titolo: 'La stessa giornata. Due finali diversi.',
  colonne: ['La giornata di uno studio gestito a mano', 'La giornata con INNOVALEX'],
  righe: [
    {
      ora: '8:30',
      prima: 'Apri la posta con l’ansia di cosa è arrivato nella notte.',
      dopo: 'Entri lucido: le mail della notte sono già lette, archiviate e classificate.',
      funzioni: ['analisi-mail', 'archiviazione'] as IdFunzione[],
    },
    {
      ora: '11:00',
      prima: 'Interruzioni continue: dov’è quel documento, a che punto è quella pratica.',
      dopo: 'Deleghi con un clic: il collaboratore ha cartella, allegati e riepilogo.',
      funzioni: ['pannello-outlook', 'cartella-lavoro'] as IdFunzione[],
    },
    {
      ora: '16:00',
      prima: 'Termini da cercare dentro PEC e allegati, sperando di non perderne uno.',
      dopo: 'Le scadenze ti aspettano in agenda, già proposte: tu confermi.',
      funzioni: ['scadenze-da-mail', 'calendario'] as IdFunzione[],
    },
    {
      ora: 'Sera',
      prima: 'Chiudi alle 20:30, e i margini di clienti e collaboratori restano al buio.',
      dopo: 'Alle 18:30 porta chiusa e mente libera. Sai quanto rende ogni cliente e ogni collaboratore. Resti di più solo se lo decidi tu.',
      funzioni: ['valore-socio', 'valore-persona', 'costo-interno'] as IdFunzione[],
    },
  ],
};

// ---------- 9. Analisi gratuita e form ----------
// Sito finale (04/12/2026): campi visibili Nome, Studio, Email, Telefono (facoltativo), Dimensione dello studio e il
// consenso. Via Ruolo, Priorità, Email/PEC al giorno e Strumenti: api/lead.js richiede solo nome, studio ed email.
// Campi, etichette, valori delle tendine e nomi inviati identici al form di main (index.html, dopo il commit 58e6b05).
// Invio a /api/lead con lo stesso formato di main (src/scripts/diagnosi.ts). Nuovi [+]: il consenso privacy,
// gli errori accanto ai campi e la conferma dopo l'invio senza mail, caso studio e whitepaper (piano, sezione 9).

// Dal 16/12/2026 (spec di Federico, CRO): Diagnosi di 20 minuti, quattro campi più il consenso. Escono studio e
// telefono. Invio a /api/lead con le chiavi di prima più emailSystem e source (src/scripts/diagnosi.ts).
export const diagnosi = {
  titolo: 'Scopri quante ore non-legali puoi liberare nel tuo studio',
  titoloSotto: '(Diagnosi di 20 minuti)',
  testo: 'Gratuita, riservata e senza impegno. Guardiamo insieme i tuoi flussi reali di email, collaboratori e pratiche per capire se INNOVALEX fa al caso del tuo studio.',
  form: {
    nome: { etichetta: 'Nome e cognome', segnaposto: 'Avv. Mario Rossi', errore: 'Scrivi nome e cognome.' },
    email: { etichetta: 'Email dello studio', segnaposto: 'nome@studio.it', errore: 'Inserisci un indirizzo email valido.' },
    persone: {
      etichetta: 'Professionisti in studio',
      vuoto: 'Seleziona',
      opzioni: ['1–3', '4–10', '11–20', '20+'],
      errore: 'Scegli quanti professionisti lavorano nello studio.',
    },
    sistema: {
      etichetta: 'Sistema email usato',
      vuoto: 'Seleziona',
      opzioni: ['Outlook / Microsoft 365', 'Gmail / Google Workspace', 'Altro IMAP / Webmail'],
      errore: 'Scegli il sistema email dello studio.',
    },
    consenso: {
      prima: 'Ho letto la',
      link: 'Privacy Policy',
      dopo: 'e accetto di essere ricontattato per la Diagnosi.',
      errore: 'Serve il consenso per ricontattarti.',
    },
    pulsante: 'Prenota la Diagnosi Gratuita (20 min)',
    invio: 'Invio in corso',
    sotto: 'Parlerai direttamente con Federico Garau, fondatore. Zero venditori, zero spam.',
    riuscito: 'Grazie. Ti scrivo entro un giorno lavorativo per fissare i 20 minuti.',
    errore: 'Invio non riuscito. Riprova tra pochi minuti.',
    dopo: ['Guardo i dati che hai inviato.', 'Nella Diagnosi partiamo dai flussi reali del tuo studio, non da una demo generica.'],
  },
};

// ---------- Lead magnet: "L'Audit delle 18:30" (16/12/2026, spec di Federico) ----------
// Due punti di raccolta: la fascia in fondo alla pagina e la finestra all'uscita (con la barra su telefono).
// Indirizzo di invio, PDF e chiavi: src/content/lead-magnet.ts.
export const audit = {
  nome: 'L’Audit delle 18:30',
  fascia: {
    etichetta: 'Non sei ancora pronto per una chiamata?',
    titolo: 'Scarica l’Audit delle 18:30: calcola quante ore non-legali sta bruciando il tuo studio.',
    sottotitolo: 'Come uno studio legale di Roma (9 avvocati, 5.850 email al mese) ha tolto il lavoro di segreteria partendo dalla mail.',
    voci: [
      'La checklist delle 7 falle operative che ti tengono in studio fino alle 20:30.',
      'I numeri reali dello studio di Roma: 5.850 email al mese e 89 pratiche.',
      'Il metodo in 4 passaggi per passare dalla mail al pagamento senza cambiare abitudini.',
    ],
    pulsante: 'Ricevi l’Audit via email',
  },
  uscita: {
    etichetta: 'Prima di uscire',
    titolo: 'Quanto tempo non-legale stai regalando ogni settimana?',
    testo: 'Se non hai tempo per una chiamata adesso, ricevi gratis L’Audit delle 18:30 con i numeri reali di uno studio di Roma (9 avvocati, 5.850 email al mese).',
    pulsante: 'Inviami l’Audit gratuito',
    no: 'No grazie, chiudi',
    chiudi: 'Chiudi',
  },
  barra: {
    testo: 'Vuoi prima leggere i dati reali?',
    azione: 'Scarica l’Audit delle 18:30',
    chiudi: 'Chiudi l’avviso',
  },
  campo: { etichetta: 'La tua email di studio', segnaposto: 'Inserisci la tua email di studio', errore: 'Inserisci un indirizzo email valido.' },
  consenso: { prima: 'Ho letto la', link: 'Privacy Policy', dopo: 'e voglio ricevere l’Audit via email.', errore: 'Serve il consenso per inviarti l’Audit.' },
  invio: 'Invio in corso',
  errore: 'Invio non riuscito. Riprova tra pochi minuti.',
  // Finché il PDF non c'è e l'invio automatico non è attivo (src/content/lead-magnet.ts), l'Audit parte a mano:
  // la conferma non promette un arrivo immediato.
  riuscito: 'Fatto. Ti mando l’Audit delle 18:30 via email entro un giorno lavorativo.',
  riuscitoTesto: 'Se non lo trovi, controlla anche la cartella spam.',
  invito: 'Preferisci parlarne a voce? Prenota una Diagnosi di 20 minuti',
};

// ---------- 11. Chi siamo e 12. piè di pagina ----------

export const chiSiamo = {
  titolo: 'INNOVALEX nasce dentro uno studio legale.',
  // [+] 26/11, sotto il titolo; fase 11 (02/12): "un esperto di automazione e intelligenza artificiale" diventa
  // "un imprenditore che da anni progetta sistemi per i professionisti"
  testo: {
    testo:
      'Un avvocato con quasi trent’anni di professione e un imprenditore che da anni progetta sistemi per i professionisti, fianco a fianco ogni giorno per un anno. Gli altri software lavorano a pezzi: uno per le pratiche, uno per i documenti, uno per le fatture, e i dati da reinserire a mano in ognuno. Noi siamo partiti da dove nasce il lavoro, la posta, e abbiamo costruito un solo sistema che il lavoro lo fa al posto tuo.',
    funzioni: ['analisi-mail', 'pannello-outlook', 'pratiche', 'archiviazione', 'report'] as IdFunzione[],
  },
};

export const piede = {
  testo: ['L’Infrastruttura Operativa per Studi Legali italiani.', 'Costruita sull’email che già usi. Progettata per non cambiare il modo in cui lavori.'],
  compliance: 'Server EU, GDPR by design, DPA disponibile in fase contrattuale.',
};
