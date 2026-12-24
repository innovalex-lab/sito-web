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
  { nome: 'Piani', href: '#confronto-piani', segno: { aggiunto: '24/12' } },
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
// Dalla sera del 16/12/2026 (Federico) niente "da 4 a 20 professionisti": "Per avvocati e studi legali".
// Dalla sera del 16/12/2026 (Federico) niente nome dell’Avv. Cocola nella descrizione: "Nato dentro uno studio legale".
// Il trattino lungo è ammesso solo qui (scripts/verifica-testi.mjs): il title lo legge il browser, non i font del sito.
export const pagina = {
  title: 'INNOVALEX — Tu fai solo l’avvocato, al resto ci pensa INNOVALEX',
  descrizione: {
    testo:
      'Un’unica piattaforma per gestire tutto lo studio legale, dalla mail al pagamento, partendo dalla tua casella email. Nato dentro SCLN, tra gli Studi Legali dell’Anno 2026 del Sole 24 Ore.',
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
  // Testo alternativo della foto delle 18:30 (16/12/2026)
  foto: 'Un avvocato rientra a casa alle 18:30, accolto dalla moglie sulla porta.',
  etichetta: 'PER AVVOCATI E STUDI LEGALI · DA 1 A 20 PROFESSIONISTI',
  titolo: 'Tu fai solo l’avvocato, al resto ci pensa INNOVALEX.',
  sottotitolo: {
    testo:
      'Un’unica piattaforma, tutto lo studio legale sotto controllo. Dalla mail al pagamento, il lavoro manuale e ripetitivo si fa da solo. Così entri la mattina sereno e alle 18:30 chiudi davvero.',
    funzioni: ['pannello-outlook', 'imap', 'archiviazione', 'scadenze-da-mail', 'cartella-lavoro', 'carichi-team', 'proforma', 'solleciti', 'pagamento-registrato'] as IdFunzione[],
  },
  video: { testo: 'Guarda come funziona (2 min)', href: '#come-funziona' },
  diagnosi: { testo: 'Prenota una Diagnosi di 20 min', href: '#contatti' },
  // La barra di fiducia: dati di src/content/funzioni.ts (casoScln), confermati.
  fiducia: [
    { testo: 'Nato dentro SCLN, tra gli Studi Legali dell’Anno 2026 del Sole 24 Ore' },
    { testo: 'In un solo studio attivo (da luglio a dicembre): 19.035 email archiviate · 14.914 classificate · 7.211 allegati · ~5.850 email/mese · 1.578 di sera e weekend' },
    { testo: 'Server EU e GDPR by design', funzioni: ['server-ue'] as IdFunzione[] },
  ],
};

// ---------- Tre pilastri (fase 11, 02/12/2026): subito sotto la prima schermata ----------
// Tre card, una per sezione di dettaglio; il link porta alla sua ancora.
// Dal 16/12/2026 (spec di Federico): i tre pilastri nell'ordine Documenti, Collaboratori, Redditività. Ogni pilastro
// dice prima cosa smette di fare il socio, poi come. Il link porta alla sezione di dettaglio, che resta com'era.
// Dal 16/12/2026 (seconda spec, snellimento): solo nome, cosa smetti di fare e link; via testo e righe, che ripetevano
// Come funziona e le sezioni di dettaglio.
export const pilastri = {
  etichetta: 'I 3 pilastri',
  titolo: 'Tre pesi che smetti di portare da solo.',
  carte: [
    {
      id: 'documenti',
      numero: '01',
      titolo: 'Documenti e scadenze',
      smetti: 'Smetti di cercare allegati e di inseguire termini nascosti nei testi.',
      funzioni: ['archiviazione', 'nomi-progressivi', 'analisi-documenti'] as IdFunzione[],
    },
    {
      id: 'collaboratori',
      numero: '02',
      titolo: 'Collaboratori e pratiche',
      smetti: 'Smetti di fare il centralino: nessuno ti chiede più a che punto è una pratica.',
      funzioni: ['pannello-outlook', 'cartella-lavoro', 'pratiche', 'carichi-team'] as IdFunzione[],
    },
    {
      id: 'redditivita',
      numero: '03',
      titolo: 'Redditività',
      smetti: 'Smetti di ricostruire a fine mese il lavoro fatto e di rincorrere i pagamenti.',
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
  lead: 'La mattina apri la posta con tutto sulle spalle. La sera chiudi tardi per compiti che non dovrebbero toccarti.',
  blocchi: [
    {
      titolo: 'La caccia agli allegati e ai termini.',
      testo: 'PEC sparse in tre caselle e scadenze nascoste a metà di un testo. Ogni documento lo ritrovi tu.',
    },
    {
      titolo: 'Il centralino dei collaboratori.',
      testo: 'Ogni ora qualcuno chiede “a che punto è questa pratica?”. E la risposta la devi cercare tu.',
    },
    {
      titolo: 'Il lavoro che sparisce.',
      testo: 'Pareri per mail, telefonate, ore sui forfait: lavoro fatto che non arriva in parcella.',
    },
  ],
};

// ---------- 2 bis. Manifesto (rebranding 2026) ----------
export const manifesto = {
  eyebrow: 'PERCHÉ ESISTE INNOVALEX',
  titolo: 'Non hai scelto questo mestiere per rinominare allegati alle 20:30.',
  paragrafi: [
    'La burocrazia digitale non ruba solo ore alle tue giornate: a lungo andare spegne la passione e l’orgoglio di fare l’avvocato.',
    'Ti trasforma in un centralino tra collaboratori, PEC sparse, fogli Excel e parcelle inseguite a fine mese.',
    'INNOVALEX nasce dentro uno studio legale vero con un solo scopo: toglierti dalle mani tutto il lavoro manuale e ripetitivo, dall’archiviazione al sollecito di pagamento, per restituirti la lucidità in studio di giorno e la tua vita dopo le 18:30.',
  ],
  chiusura: 'Tu fai solo l’avvocato. E la sera, solo te stesso.',
  foto: 'Un avvocato nel suo studio guarda fuori dalla finestra con lucidità, il portatile chiuso sulla scrivania accanto al caffè.',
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
// Dal 16/12/2026 (seconda spec, risultato credibile per avvocati senior): il risultato principale sono le ore liberate,
// non gli euro; quote prudenti (Documenti 15%, Collaboratori 10%, Redditività 10%, al massimo 35%), tutti e tre i moduli
// scelti alla partenza, 1,5 ore al giorno sulla posta. Il valore in euro è il valore del tempo alla tua tariffa, non un
// incasso. Il pulsante porta alla Diagnosi. Chiavi inviate a /api/roi-lead invariate.
export const calcolatore = {
  titolo: 'Quanto tempo può restituire INNOVALEX al tuo studio?',
  lead: 'Inserisci i tuoi numeri. Il calcolo è prudente, e lo verifichiamo insieme sui tuoi flussi reali.',
  campi: [
    { id: 'ore', etichetta: 'Ore/giorno sulla posta, per avvocato', min: 0.5, max: 6, passo: 0.5, valore: 1.5, unita: 'h', modificato: '1/12' },
    { id: 'tariffa', etichetta: 'Tariffa oraria media', min: 100, max: 300, passo: 10, valore: 150, unita: '€', modificato: '' },
    { id: 'avvocati', etichetta: 'Numero avvocati', min: 1, max: 20, passo: 1, valore: 5, unita: '', modificato: '' },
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
      quota: 0.1,
      invio: 'VISIBILITÀ ECONOMICA',
      etichettaLead: 'Visibilità Economica',
      iniziale: true,
      testo: 'Trasforma il lavoro fatto in valore visibile, pratica per pratica, cliente per cliente.',
      funzioni: ['report', 'attivita-valore'] as IdFunzione[],
    },
    {
      id: 'ordine',
      nome: 'Documenti e scadenze',
      quota: 0.15,
      invio: 'ORDINE OPERATIVO',
      etichettaLead: 'Ordine Operativo',
      iniziale: true,
      testo: 'Elimina il lavoro manuale sulla casella email e rende visibile tutto ciò che oggi si disperde.',
      funzioni: ['analisi-mail', 'archiviazione'] as IdFunzione[],
    },
    {
      id: 'governance',
      nome: 'Collaboratori e pratiche',
      quota: 0.1,
      invio: 'GOVERNANCE OPERATIVA',
      etichettaLead: 'Governance Operativa',
      iniziale: true,
      testo: 'Sostituisce rincorse e messaggi interni con visibilità reale sul lavoro del team e soci.',
      funzioni: ['cartella-lavoro', 'carichi-team'] as IdFunzione[],
    },
  ],
  massimo: 0.35,
  risultato: {
    etichetta: 'Risultato',
    oreMese: 'Ore restituite al tuo studio ogni mese',
    annuale: 'Valore economico del tempo recuperabile in un anno',
    stima: 'Non è un incasso garantito: è tempo che torna al lavoro legale.',
    nessuno: 'Seleziona almeno un modulo.',
    soluzione: 'Valida questo numero sui tuoi flussi (20 min)',
  },
  // Richiesta via email dopo il risultato. Dal 29/11 niente "analisi" in questo blocco: non si confonde con
  // l'analisi gratuita in call. Le chiavi interne (analisi, data-analisi) non sono testo visibile.
  analisi: {
    titolo: 'Vuoi il calcolo dettagliato per il tuo studio?',
    testo: 'Ti mandiamo il calcolo per il tuo studio, con il dettaglio modulo per modulo.',
    // Dal 17/12/2026 (Federico) anche nome e cognome, due campi, come in tutti i form, e il nome dello studio legale
    // (per personalizzare il PDF e la mail del calcolo)
    nome: 'Nome',
    cognome: 'Cognome',
    nomeMancante: 'Scrivi nome e cognome.',
    studio: 'Nome studio legale',
    studioSegnaposto: 'Studio Legale Rossi',
    studioMancante: 'Scrivi il nome dello studio legale.',
    campo: 'La tua email professionale',
    pulsante: 'Ricevi il calcolo dettagliato',
    invio: 'Invio in corso',
    privacy: 'Usiamo nome, cognome, studio ed email per inviarti il calcolo dettagliato e per ricontattarti su questo calcolo.',
    privacyLink: 'Privacy Policy',
    errore: 'Invio non riuscito. Riprova tra pochi minuti.',
    emailNonValida: 'Inserisci un indirizzo email valido.',
    fatto: 'Perfetto.',
    fattoTesto: 'Riceverai il calcolo dettagliato entro 24 ore.',
    // Dal 17/12/2026, quando /api/roi-lead risponde sent: true (Brevo, calcolo e PDF già partiti)
    fattoInviato: 'Ti abbiamo inviato il calcolo dettagliato, con il PDF per il tuo studio: arriva tra pochi secondi. Se non lo vedi, controlla anche Spam o Promozioni.',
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
    'INNOVALEX parte da lì: un unico software per tutto lo studio legale dentro quello che usi già ogni giorno, la tua casella email.',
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
  titoloMeccanismo: 'Come avere una segretaria e un praticante in più. In un’unica piattaforma.',
  premessa: 'Tiene in ordine lo studio come una segretaria. Prepara il lavoro come un praticante che sa già dove mettere le mani.',
  sottotitolo: 'Parte subito dalla casella che usi già, Outlook o provider IMAP, senza blocchi e senza cambiare abitudini.',
  // "Una pratica reale" no: il video è girato sullo studio di prova, con dati fittizi (Rossi Srl c. Edilvetta).
  didascalia: 'Una pratica di prova, dalla mail alla proforma, in 2 minuti.',
  principio: {
    titolo: 'Il tuo assistente personale propone, l’avvocato conferma.',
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
      titolo: 'Arriva la mail.',
      testo: 'Un clic e la colleghi a cliente e pratica: INNOVALEX ha già letto testo e allegati.',
      funzioni: ['pannello-outlook', 'imap', 'analisi-mail'] as IdFunzione[],
    },
    {
      luogo: 'Il fascicolo',
      titolo: 'Fascicolo e scadenze in ordine.',
      testo: 'PDF rinominati nella cartella giusta, termini proposti in agenda.',
      funzioni: ['archiviazione', 'nomi-progressivi', 'analisi-documenti', 'scadenze-da-mail', 'calendario'] as IdFunzione[],
    },
    {
      luogo: 'Il team',
      titolo: 'Un team autonomo.',
      testo: 'Assegni con un clic: il collaboratore trova cartella, allegati e riepilogo.',
      funzioni: ['cartella-lavoro', 'carichi-team', 'pratiche', 'avviso-cliente', 'link-documenti'] as IdFunzione[],
    },
    {
      luogo: 'L’incasso',
      titolo: 'Dalle ore al pagamento.',
      testo: 'Confermi le ore, generi la proforma, i solleciti seguono fino al pagamento.',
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
    'Allegati sparsi tra mail, cartelle e computer: salvi la mail dal pannello e il resto lo fa INNOVALEX.',
  funzioni: ['pannello-outlook', 'archiviazione', 'analisi-documenti', 'nomi-progressivi'] as IdFunzione[],
  passi: [
    {
      nome: 'Salvi la mail dal pannello.',
      testo: 'Scegli cliente e pratica: è l’unico gesto.',
      funzioni: ['pannello-outlook', 'archiviazione'],
    },
    {
      nome: 'Gli allegati vengono letti.',
      testo: 'Che cos’è ogni documento e se contiene un termine.',
      funzioni: ['analisi-documenti', 'scadenze-da-mail'],
    },
    {
      nome: 'Prendono un nome chiaro.',
      testo: 'scan_0042.pdf diventa 2026-11-12_015_Diffida_Edilvetta.pdf.', // unica citazione nel testo (spec del 16/12: l'esempio non si ripete)
      funzioni: ['nomi-progressivi'],
    },
    {
      nome: 'Finiscono nella cartella della pratica.',
      testo: 'In ordine, anche nella cartella di lavoro del collaboratore.',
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
    'Quanto vale ogni cliente, ogni pratica, ogni professionista: gli stessi numeri dei grandi studi, partendo dalle mail che gestisci già.',
  funzioni: ['pannello-outlook', 'report', 'attivita-valore', 'valore-socio'] as IdFunzione[],
  // Dal 30/11 (fase 7, decisione di Federico) le ore si scrivono a mano quando si conoscono; la stima dell'AI serve solo
  // quando la durata non si sa ancora, e si rivede prima del report o della proforma. Testi nuovi dei tre passaggi.
  // Sessione 12 (29/11): il meccanismo, al posto della leva "Niente timesheet." Tre passaggi a sinistra, la scena
  // del valore a destra; la scheda piccola della scena è la richiesta di conferma del prodotto.
  meccanismo: {
    titolo: { testo: 'Dall’attività alla parcella, senza fogli ore.', funzioni: ['pannello-outlook', 'calendario-valore', 'attivita-valore', 'stima-ore', 'conferma-ore', 'proforma'] as IdFunzione[] },
    passi: [
      { nome: 'Includi.', testo: 'Dalla mail o dal calendario, un clic e il lavoro entra nel Riepilogo attività.', funzioni: ['pannello-outlook', 'calendario-valore', 'attivita-valore', 'report'] },
      { nome: 'Stima, se serve.', testo: 'Non sai quanto ti ha preso? Il tuo assistente personale stima il tempo.', funzioni: ['stima-ore', 'attivita-valore', 'report'] },
      { nome: 'Conferma.', testo: 'Prima della proforma rivedi le ore. L’ultima parola è tua.', funzioni: ['conferma-ore', 'report', 'proforma'] },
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
      testo: 'Valore e costo interno, anche sugli incarichi a forfait.',
      funzioni: ['report', 'costo-interno'],
    },
    {
      // [29/11]: sostituisce il testo [=] di "Valore per socio" di main (docs/PIANO-STORYLINE.md, sezione 5)
      nome: 'Quanto vale e quanto costa ogni persona.',
      testo: 'Pratiche, ore, valore generato e costo di ogni socio e collaboratore.',
      funzioni: ['valore-socio', 'valore-persona', 'costo-interno'],
      modificato: '29/11',
    },
    {
      nome: 'Numeri che puoi mostrare al cliente.',
      testo: 'Ogni euro è collegato alle mail e agli appuntamenti da cui nasce.',
      funzioni: ['report', 'calendario-valore'],
      aggiunto: '1/12-b',
    },
  ] satisfies Voce[],
  ciclo: {
    titolo: { testo: 'Dal lavoro svolto al pagamento.', funzioni: funzioniCiclo },
    testo: { testo: 'Proforma, fattura, solleciti e pagamento di ogni pratica, nello stesso posto.', funzioni: funzioniCiclo },
    passi: [
      { nome: 'Proforma.', testo: 'Nasce dal Riepilogo attività.', aggiunto: '2/12', funzioni: ['report', 'proforma'] },
      { nome: 'Fatturata.', testo: 'Segni quando diventa fattura.', aggiunto: '2/12', funzioni: ['fatturazione'] },
      { nome: 'Solleciti automatici.', testo: 'In automatico o con un clic, con il testo già pronto.', aggiunto: '4/12', funzioni: ['solleciti'] },
      { nome: 'Pagata.', testo: 'Segni il pagamento: i solleciti si fermano.', aggiunto: '2/12', funzioni: ['pagamento-registrato', 'solleciti'] },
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
        'Classificate, archiviate e collegate alla pratica: tu confermi dal pannello con un clic.',
      funzioni: ['analisi-mail', 'archiviazione', 'pannello-outlook'] as IdFunzione[],
      voci: [
        {
          nome: 'Classificazione automatica',
          testo: 'Urgenza, priorità e tipo proposti dal tuo assistente personale. Confermi tu.',
          funzioni: ['analisi-mail', 'pannello-outlook'],
        },
        {
          nome: 'Scadenzario',
          testo: 'Udienze e termini trovati nelle mail entrano in calendario dopo la tua conferma.',
          funzioni: ['scadenze-da-mail', 'calendario'],
        },
        {
          nome: 'Nuovo contatto',
          testo: 'Un mittente sconosciuto? Con un clic apri cliente, pratica e cartella.',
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
        'Assegni la pratica dal pannello e il resto lo fa il sistema. Tu vedi lo studio in tempo reale.',
      funzioni: ['pannello-outlook', 'cartella-lavoro', 'carichi-team', 'valore-socio'] as IdFunzione[],
      voci: [
        {
          nome: 'Assegnazione dal pannello',
          testo: 'Il collaboratore riceve cartella, allegati e riepilogo. Niente inoltri, niente WhatsApp.',
          funzioni: ['pannello-outlook', 'cartella-lavoro', 'carichi-team'],
        },
        {
          nome: 'Dashboard collaboratori',
          testo: 'Chi lavora su cosa, lo stato di ogni pratica, le ore. Se qualcosa si blocca, lo vedi subito.',
          funzioni: ['carichi-team', 'pratiche'],
        },
        {
          nome: 'Avviso al cliente',
          testo: 'Cambi fase e il cliente riceve l’aggiornamento, con il link per mandarti i documenti.',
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
      testo: 'INNOVALEX è progettato in coerenza con i principi di trasparenza, supervisione umana e responsabilità previsti dal quadro normativo italiano ed europeo.',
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
  riconoscimento: 'Tra gli Studi Legali dell’Anno 2026 del Sole 24 Ore',
  casoTitolo: 'Il sistema che usiamo ogni giorno, prima di proporlo a te.',
  blocchi: {
    contesto: {
      titolo: 'Il contesto',
      testo: 'SCLN Legal Network dell’Avv. Francesco Cocola a Roma, studio pilota partner dove INNOVALEX è nato, tra gli Studi Legali dell’Anno 2026 del Sole 24 Ore.',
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
    misurati: { titolo: 'Risultati misurati', periodo: 'Dati misurati in studio (da luglio a dicembre)' },
  },
};

// ---------- 6 bis. Prima e dopo le 18:30 (16/12/2026, spec di Federico) ----------
export const primaDopo = {
  titolo: 'La stessa giornata. Due finali diversi.',
  // Dal 16/12/2026 (spec di Federico): riga d'apertura e foto delle 8:30 nella testata della sezione
  intro: 'Entri alle 8:30 con la giornata già in ordine. Chiudi alle 18:30 con la testa libera.',
  foto: 'Un avvocato alle 8:30 nel suo studio legge un documento, il caffè sulla scrivania.',
  colonne: ['La giornata di uno studio gestito a mano', 'La giornata con INNOVALEX'],
  righe: [
    {
      ora: '8:30',
      prima: 'Apri la posta con l’ansia di cosa è arrivato nella notte.',
      dopo: 'Entri lucido: le mail della notte sono già lette, riassunte e classificate.',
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

// Dal 16/12/2026 (spec di Federico, CRO): Diagnosi di 20 minuti, cinque campi più il consenso (il cellulare aggiunto
// lo stesso giorno). Esce lo studio. Invio a /api/lead con le chiavi di prima più emailSystem e source (src/scripts/diagnosi.ts).
export const diagnosi = {
  ponte: 'Riprenditi il mestiere per cui hai scelto di fare l’avvocato. Bastano 20 minuti sui flussi reali del tuo studio.',
  titolo: 'Scopri quante ore non-legali puoi liberare nel tuo studio',
  titoloSotto: '(Diagnosi di 20 minuti)',
  testo: 'Gratuita, riservata e senza impegno. Guardiamo insieme i tuoi flussi reali di email, collaboratori e pratiche per capire se INNOVALEX fa al caso del tuo studio.',
  form: {
    // Dal 17/12/2026 (Federico) nome e cognome in due campi, in tutti i form: per personalizzare le email
    nome: { etichetta: 'Nome', segnaposto: 'Mario', errore: 'Scrivi il tuo nome.' },
    cognome: { etichetta: 'Cognome', segnaposto: 'Rossi', errore: 'Scrivi il tuo cognome.' },
    // Dal 16/12/2026 sera (richiesta di Federico) anche il nome dello studio, obbligatorio: chiave studio di /api/lead
    studio: { etichetta: 'Nome studio legale', segnaposto: 'Studio Legale Rossi', errore: 'Scrivi il nome dello studio legale.' },
    email: { etichetta: 'Email dello studio', segnaposto: 'nome@studio.it', errore: 'Inserisci un indirizzo email valido.' },
    // Dal 16/12/2026 (richiesta di Federico) anche il cellulare, obbligatorio: va nella chiave phone di /api/lead
    telefono: { etichetta: 'Cellulare (facoltativo)', segnaposto: '333 123 4567', errore: 'Inserisci un numero di cellulare valido.' },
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
    // Conferma quando il calendario Cal.com è collegato (src/content/calendario.ts): al posto della promessa di
    // ricontatto, il pulsante per scegliere subito giorno e ora.
    calendario: {
      riuscito: 'Grazie. Ora scegli giorno e ora dei 20 minuti.',
      pulsante: 'Scegli giorno e ora',
      nota: 'Il calendario si apre in una nuova scheda, con nome ed email già compilati. Se preferisci, ti scrivo io entro un giorno lavorativo.',
    },
    // Calendario Cal.com dentro la pagina, sulle landing con il video (src/content/calendario.ts, calendarioIncorporato)
    incorporato: {
      riuscito: 'Richiesta ricevuta. Scegli direttamente giorno e ora per i 20 minuti di Diagnosi:',
      etichetta: 'Calendario per scegliere giorno e ora della Diagnosi',
      riserva: 'Il calendario non si vede?',
      link: 'Aprilo in una nuova scheda',
    },
  },
};

// ---------- Casella facoltativa per le email (dal 17/12/2026, Federico) ----------
// In tutti i form (Audit, Diagnosi, calcolo dettagliato), sotto il consenso obbligatorio, mai preselezionata e mai
// obbligatoria: senza, la richiesta parte lo stesso. Inviata come consensoEmail; su Brevo diventa l'attributo
// CONSENSO_EMAIL, e i flussi di mail successivi (automazioni su Brevo) partono solo per chi l'ha spuntata.
export const consensoEmail = {
  testo: 'Acconsento a ricevere analisi personalizzate, casi studio e consigli via email.',
};

// ---------- Lead magnet: "L'Audit delle 18:30" (16/12/2026, spec di Federico) ----------
// Due punti di raccolta: la fascia in fondo alla pagina e la finestra all'uscita (con la barra su telefono).
// Indirizzo di invio, PDF e chiavi: src/content/lead-magnet.ts.
export const audit = {
  nome: 'L’Audit delle 18:30',
  fascia: {
    etichetta: 'Non sei ancora pronto per una chiamata?',
    titolo: 'Scarica l’Audit delle 18:30: calcola quante ore non-legali sta bruciando il tuo studio.',
    sottotitolo: 'Come SCLN Legal Network a Roma, tra gli Studi Legali dell’Anno 2026 del Sole 24 Ore, ha tolto il lavoro di segreteria partendo dalla mail.',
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
    testo: 'Se non hai tempo per una chiamata adesso, ricevi gratis L’Audit delle 18:30 con i numeri reali di SCLN Legal Network a Roma, tra gli Studi Legali dell’Anno 2026 del Sole 24 Ore (9 avvocati, 5.850 email al mese).',
    pulsante: 'Inviami l’Audit gratuito',
    no: 'No grazie, chiudi',
    chiudi: 'Chiudi',
  },
  barra: {
    testo: 'Vuoi prima leggere i dati reali?',
    azione: 'Scarica l’Audit delle 18:30',
    chiudi: 'Chiudi l’avviso',
  },
  // Segnaposto corto dal 17/12/2026: con nome e cognome sopra, nella finestra all'uscita quello lungo si tagliava
  campo: { etichetta: 'La tua email di studio', segnaposto: 'La tua email di studio', errore: 'Inserisci un indirizzo email valido.' },
  // Dal 17/12/2026 (Federico) anche nome e cognome, in due campi, prima dell'email: per personalizzare le email
  // (campoNome e non nome: `nome` è già il nome della guida, sopra)
  campoNome: { etichetta: 'Nome', segnaposto: 'Nome', errore: 'Scrivi il tuo nome.' },
  campoCognome: { etichetta: 'Cognome', segnaposto: 'Cognome', errore: 'Scrivi il tuo cognome.' },
  consenso: { prima: 'Ho letto la', link: 'Privacy Policy', dopo: 'e voglio ricevere l’Audit via email.', errore: 'Serve il consenso per inviarti l’Audit.' },
  invio: 'Invio in corso',
  errore: 'Invio non riuscito. Riprova tra pochi minuti.',
  // Finché il PDF non c'è e l'invio automatico non è attivo (src/content/lead-magnet.ts), l'Audit parte a mano:
  // la conferma non promette un arrivo immediato.
  // Tre conferme (16/12/2026, terza spec). La scelta la fa src/scripts/audit.ts dalla risposta di /api/lead:
  // - inviato: l'email con l'Audit è partita davvero (sent: true; serve BREVO_API_KEY su Vercel, api/_email.js)
  // - pdf: il PDF è in public/ (src/content/lead-magnet.ts), conferma immediata con il pulsante per scaricarlo
  // - a mano: nessuno dei due, l'Audit parte a mano
  riuscitoInviato: 'Fatto! Ti abbiamo inviato l’Audit delle 18:30 via email: è in arrivo tra pochi secondi.',
  riuscitoSubito: 'Fatto. L’Audit delle 18:30 è subito disponibile.',
  scarica: 'Scarica l’Audit (PDF)',
  // Senza il PDF: l'invio è a mano
  riuscito: 'Fatto. Ti mando l’Audit delle 18:30 via email entro un giorno lavorativo.',
  riuscitoTesto: 'Se non lo trovi, controlla anche la cartella spam.',
  invito: 'Preferisci parlarne a voce? Prenota una Diagnosi di 20 minuti',
};

// ---------- Pagina /audit: landing dell'Audit delle 18:30 (16/12/2026, spec di Federico) ----------
// Riceve il traffico della card "In primo piano" di LinkedIn e dei post sul lead magnet. Form, invio e conferme sono
// quelli della fascia della home (src/components/audit/AuditForm.astro), con un'origine propria
// (src/content/lead-magnet.ts, sorgenti). Pagina: src/pages/audit/index.astro.
// Dal 16/12/2026 (sera, Federico): la pagina ha un solo obiettivo, scaricare il PDF. Niente Diagnosi, niente link al
// video, niente LinkedIn: il percorso è PDF, poi video, poi Diagnosi. Al posto della Diagnosi, le immagini: in prima
// schermata il mockup della guida stampata (Federico). Poi solo i tre blocchi del PDF e il piè di pagina.
export const auditPagina = {
  // Il trattino lungo del title è ammesso come quello della home (scripts/verifica-testi.mjs): lo mostra il browser.
  title: 'INNOVALEX — L’Audit delle 18:30',
  // Dal 16/12/2026 (sera, Federico) niente "4–20 professionisti": né soprattitolo né descrizione.
  descrizione:
    'Guida pratica gratuita per avvocati e studi legali: le 7 attività che tengono gli avvocati in studio fino a sera, l’autodiagnosi a punti e il calcolo del costo annuo del tempo non-legale.',
  // La spec unisce le due frasi con un trattino lungo, che i font del sito non hanno: due frasi, una per riga.
  titolo: ['Le 7 attività che tengono gli avvocati in studio fino a sera.', 'E come toglierle dalla giornata.'],
  sottotitolo:
    'Scarica L’Audit delle 18:30: autodiagnosi a punti e calcolo del costo annuo del tempo non-legale, costruiti sull’esperienza quotidiana di SCLN Legal Network a Roma, tra gli Studi Legali dell’Anno 2026 del Sole 24 Ore (9 avvocati, 5.850 email al mese, Avv. Francesco Cocola).',
  // Barra di fiducia sotto il sottotitolo, come nella prima schermata della home
  fiducia: [
    { testo: 'Nato dentro SCLN, tra gli Studi Legali dell’Anno 2026 del Sole 24 Ore' },
    { testo: 'Un’unica piattaforma, dalla mail al pagamento, su Outlook o IMAP. Il tuo assistente personale propone, tu confermi.', funzioni: ['pannello-outlook', 'imap', 'scadenze-da-mail', 'proforma', 'pagamento-registrato'] as IdFunzione[] },
    { testo: 'Server EU, GDPR by design, AI Act e Legge 132/2025', funzioni: ['server-ue'] as IdFunzione[] },
  ],
  // Prima schermata: il mockup di Federico, la guida stampata sulla scrivania (public/audit-mockup.jpeg)
  mockup: 'La guida stampata L’Audit delle 18:30 sulla scrivania in noce di uno studio legale, accanto a penna stilografica e occhiali.',
  // Anteprima del link (public/og-audit.jpg)
  og: { immagine: '/og-audit.jpg?v=20261224b', alt: 'L’Audit delle 18:30, la guida stampata di INNOVALEX sulla scrivania di uno studio legale.' },
  form: {
    // Dal 17/12/2026 il form chiede anche nome e cognome: non più "ti serve solo l’email"
    nota: 'Gratuito, in PDF: nome, cognome ed email dello studio.',
    // Più corto di quello della home: accanto al pulsante, da 1024 a 1440 px, quello lungo si tagliava
    segnaposto: 'La tua email di studio',
    pulsante: 'Ricevi l’Audit delle 18:30',
  },
  dentro: {
    titolo: 'Cosa trovi dentro il PDF',
    blocchi: [
      {
        cifra: '7',
        unita: 'scene in 3 aree',
        titolo: 'Le attività che allungano la giornata',
        testo: 'Posta, allegati e scadenze. Clienti e collaboratori. Ore, parcelle e incassi. Per ogni scena: cosa fare e cosa evitare.',
      },
      {
        cifra: '0–14',
        unita: 'punti',
        titolo: 'L’autodiagnosi',
        testo: 'Misura il peso reale sul tuo studio e ti colloca in una fascia: Struttura leggera, Emorragia silenziosa o Collo di bottiglia critico.',
      },
      {
        cifra: '46',
        unita: 'settimane',
        titolo: 'Il costo di un anno, e il metodo',
        testo: 'Il calcolo del tempo e del valore perso in un anno, su 46 settimane. Poi il metodo per passare dalla mail al pagamento su Outlook o IMAP, senza cambiare abitudini.',
        funzioni: ['pannello-outlook', 'imap', 'proforma', 'pagamento-registrato'] as IdFunzione[],
      },
    ],
  },
  // Dal 16/12/2026 (quarta spec di Federico): sotto i tre blocchi, chi ha scritto la guida, poi il pulsante oro che
  // riporta al form e mette il cursore nel campo email. Ritratti e citazione dell'Avv. Cocola da src/content/funzioni.ts.
  autori: {
    titolo: 'Chi ha scritto questa guida',
    // Testi di Federico del 16/12/2026 (sera). Nella spec nome e ruolo sono uniti da un trattino lungo: qui il ruolo va
    // sotto il nome, come in Chi siamo della home.
    testo:
      'L’Audit nasce dalla pratica di ogni giorno in SCLN Legal Network, lo studio dell’Avv. Francesco Cocola a Roma, tra gli Studi Legali dell’Anno 2026 del Sole 24 Ore: 9 avvocati, 5.850 email al mese, 89 pratiche. È lì che abbiamo messo alla prova il metodo che porta lo studio a chiudere alle 18:30, partendo dalla posta elettronica.',
    federico: {
      ruolo: 'Fondatore e imprenditore digitale',
      testo:
        'Progetto piattaforme e flussi automatizzati per studi professionali. Ho costruito INNOVALEX per dare agli studi legali un unico software concreto dove il tuo assistente personale propone e l’avvocato mantiene sempre il controllo.',
    },
    ruoloCocola: 'Partner · Studio pilota dove INNOVALEX è nato (SCLN Legal Network, Studi Legali dell’Anno 2026, Sole 24 Ore)',
    pulsante: 'Ricevi l’Audit delle 18:30',
  },
  // Dopo l'invio il form porta a /audit/grazie (auditGrazie, qui sotto). Il piè di pagina ha l'email di Federico
  // (quarta spec del 16/12/2026; prima info@): src/components/sezioni/PiePagina.astro, variante essenziale.
};

// ---------- Pagina /audit/grazie: conferma dopo l'invio dell'Audit (16/12/2026, quarta spec di Federico) ----------
// Dalla sera del 16/12 (Federico): nella pagina di conferma direttamente il video, poi il form per fissare la call.
// Nessun pulsante per scaricare il PDF: l'Audit arriva per email. Sempre al plurale, mai "ti mando".
// Due conferme, scelte da src/pages/audit/grazie/index.astro con il parametro ?invio=email che mette src/scripts/audit.ts
// quando /api/lead risponde sent: true:
// - inviato: l'email con l'Audit è partita davvero (serve BREVO_API_KEY su Vercel, api/_email.js): "pochi secondi";
// - ricevuto: l'Audit parte a mano, quindi nessun tempo promesso.
// Pagina mai indicizzata.
export const auditGrazie = {
  title: 'INNOVALEX — Grazie, l’Audit delle 18:30 è stato richiesto',
  descrizione: 'Conferma della richiesta dell’Audit delle 18:30 di INNOVALEX.',
  inviato: {
    titolo: 'Ti abbiamo inviato l’Audit delle 18:30.',
    testo: 'Arriva tra pochi secondi all’indirizzo che hai indicato. Se non lo vedi, controlla anche le cartelle Spam o Promozioni.',
  },
  ricevuto: {
    titolo: 'Richiesta ricevuta: l’Audit delle 18:30 arriverà nella tua casella email.',
    testo: 'Se non lo vedi, controlla anche le cartelle Spam o Promozioni.',
  },
  rilancio: 'Riconosci già alcune delle 7 attività nella tua giornata? Guarda come INNOVALEX, un’unica piattaforma per tutto lo studio legale, le toglie nella pratica quotidiana, in 2 minuti.',
  cta: { testo: 'Prenota la Diagnosi di 20 minuti', nota: 'Gratuita e senza impegno. Parli direttamente con Federico Garau, fondatore.' },
};

// ---------- Pagina /video: video, caso studio e form della Diagnosi (16/12/2026, quarta spec di Federico) ----------
// Ci arriva chi ha chiesto l'Audit (dalla pagina di conferma e dall'email). Tre blocchi: il video con il pulsante che
// scende al form, il caso SCLN e la compliance come nella home (src/components/sezioni/Risultati.astro e Compliance.astro),
// il form della Diagnosi della home con la sua origine (diagnosi_video). Pagina: src/pagine-lavoro/video/index.astro, in
// produzione solo quando è pubblicata (src/content/pagine-pubblicate.mjs).
export const videoPagina = {
  title: 'INNOVALEX — Come funziona, in 2 minuti',
  descrizione:
    'In 2 minuti, come INNOVALEX toglie il lavoro non-legale dalla giornata dell’avvocato: un’unica piattaforma dalla mail al pagamento, su Outlook o IMAP. Il tuo assistente personale propone, tu confermi.',
  titolo: ['Liberati dal lavoro non-legale che ti tiene in studio fino a sera.', 'Guarda come, in 2 minuti.'],
  sottotitolo: {
    testo:
      'Un’unica piattaforma, tutto lo studio legale sotto controllo: dalla mail al pagamento, partendo dalla casella che usi già, Outlook o qualsiasi provider IMAP. Il tuo assistente personale propone, l’avvocato conferma: nulla parte verso clienti o scadenze senza la tua approvazione.',
    funzioni: ['pannello-outlook', 'imap', 'scadenze-da-mail', 'conferma-ore', 'proforma', 'pagamento-registrato'] as IdFunzione[],
  },
  cta: { testo: 'Prenota la Diagnosi di 20 minuti', nota: 'Gratuita e senza impegno. Parli direttamente con Federico Garau, fondatore.' },
  // Sezione prima del form: la stessa di /audit (src/components/audit/ChiHaScritto.astro), con titolo e testo propri
  // (Federico, 16/12/2026 sera: qui non c'è nessuna guida)
  autori: {
    titolo: 'Chi c’è dietro INNOVALEX',
    testo:
      'INNOVALEX nasce dalla pratica di ogni giorno in SCLN Legal Network, lo studio dell’Avv. Francesco Cocola a Roma, tra gli Studi Legali dell’Anno 2026 del Sole 24 Ore: 9 avvocati, 5.850 email al mese, 89 pratiche. È lì che l’abbiamo costruito e messo alla prova, partendo dalla posta elettronica.',
  },
  fiducia: [
    { testo: 'Nato dentro SCLN, tra gli Studi Legali dell’Anno 2026 del Sole 24 Ore' },
    { testo: 'In un solo studio attivo (da luglio a dicembre): 19.035 email archiviate · 14.914 classificate · 7.211 allegati · ~5.850 email/mese · 1.578 di sera e weekend' },
    { testo: 'Server EU, GDPR by design, AI Act e Legge 132/2025', funzioni: ['server-ue'] as IdFunzione[] },
  ],
};

// ---------- 11. Chi siamo e 12. piè di pagina ----------

export const chiSiamo = {
  titolo: 'INNOVALEX nasce dentro uno studio legale.',
  // [+] 26/11, sotto il titolo; fase 11 (02/12): "un esperto di automazione e intelligenza artificiale" diventa
  // "un imprenditore che da anni progetta sistemi per i professionisti"
  testo: {
    testo:
      'L’Avv. Francesco Cocola, con quasi trent’anni di professione in SCLN Legal Network (tra gli Studi Legali dell’Anno 2026 del Sole 24 Ore), e un imprenditore che progetta sistemi per i professionisti, fianco a fianco per un anno. Siamo partiti da dove nasce il lavoro: la posta.',
    funzioni: ['analisi-mail', 'pannello-outlook', 'pratiche', 'archiviazione', 'report'] as IdFunzione[],
  },
};

export const piede = {
  testo: ['Un’unica piattaforma, tutto lo studio legale sotto controllo.', 'Costruito sull’email che già usi. Progettato per non cambiare il modo in cui lavori.'],
  compliance: 'Server EU, GDPR by design, DPA disponibile in fase contrattuale.',
};

// ---------- 6 ter. Confronto strumenti separati vs INNOVALEX + Piani & Prezzi (24/12/2026) ----------
export const confrontoPiani = {
  tabella: {
    eyebrow: 'UN UNICO SOFTWARE, NON SETTE ABBONAMENTI',
    titolo: 'Quello che oggi paghi e gestisci separatamente, in un unico posto.',
    sottotitolo:
      'Smetti di pagare licenze che non si parlano e di perdere ore a spostare file da un programma all’altro. Con INNOVALEX hai tutto lo studio integrato e il tuo assistente personale sempre al fianco.',
    colonnaAttivita: 'Ambito dello studio',
    colonnaSeparati: 'Studio con strumenti separati',
    colonnaInnovalex: 'Studio con INNOVALEX',
    righe: [
      {
        ambito: 'Email, PEC e allegati',
        separati: 'Programmi diversi, salvataggio e rinomina manuale',
        innovalex: 'Incluso e automatizzato direttamente dalla tua casella email',
        funzioni: ['pannello-outlook', 'imap', 'archiviazione', 'nomi-progressivi'] as IdFunzione[],
      },
      {
        ambito: 'Scadenze e termini da atti',
        separati: 'Calendari scollegati e inserimento a mano',
        innovalex: 'Incluso: estratti automaticamente, sempre con tua conferma',
        funzioni: ['scadenze-da-mail', 'analisi-documenti', 'calendario'] as IdFunzione[],
      },
      {
        ambito: 'Collaboratori, deleghe e pratiche',
        separati: 'Chat, email interne e fogli sparsi',
        innovalex: 'Incluso: fascicoli, avanzamento e deleghe in un unico posto',
        funzioni: ['cartella-lavoro', 'carichi-team', 'pratiche'] as IdFunzione[],
      },
      {
        ambito: 'Analisi contratti e scrittura atti',
        separati: 'Strumenti esterni scollegati dai fascicoli dello studio',
        innovalex: 'Incluso: analisi contratti con il contesto reale della pratica',
        inArrivo: 'Scrittura atti',
        funzioni: ['analisi-contratti'] as IdFunzione[],
      },
      {
        ambito: 'Ricerca atti e sentenze',
        separati: 'Banche dati esterne con abbonamenti aggiuntivi',
        innovalex: 'Ricerca rapida su atti e sentenze dentro il tuo flusso di lavoro',
        inArrivo: 'Sentenze',
        funzioni: [] as IdFunzione[],
      },
      {
        ambito: 'Firma elettronica e PCT',
        separati: 'Licenze separate, portali diversi e passaggi manuali',
        innovalex: 'Incluso: firma elettronica integrata nello studio',
        inArrivo: 'Flussi PCT',
        funzioni: ['firma-pct'] as IdFunzione[],
      },
      {
        ambito: 'Redditività, proforma e incassi',
        separati: 'Fogli di calcolo manuali e software di fatturazione esterni',
        innovalex: 'Incluso: dalle attività confermate alla proforma e al sollecito',
        funzioni: ['report', 'conferma-ore', 'proforma', 'solleciti', 'pagamento-registrato'] as IdFunzione[],
      },
      {
        ambito: 'App mobile e assistente personale',
        separati: 'Nessun assistente sui tuoi fascicoli, accesso scomodo fuori studio',
        innovalex: 'App mobile moderna e veloce e assistente personale sempre presente per aiuti veloci',
        inArrivo: 'Notifiche in tempo reale',
        funzioni: ['app-mobile'] as IdFunzione[],
      },
      {
        ambito: 'Migrazione dati e avviamento',
        separati: 'Settimane di passaggio manuale o costi imprevisti di importazione',
        innovalex: 'Alla migrazione dei tuoi dati, ci pensiamo noi.',
        funzioni: ['migrazione-dati'] as IdFunzione[],
      },
    ],
    chiusura: {
      etichetta: 'Impatto a fine mese',
      separati: '6 o più abbonamenti separati + ore perse ogni giorno a collegarli',
      innovalex: 'Un unico canone, inferiore alla somma degli strumenti separati',
    },
  },
  piani: {
    eyebrow: 'INVESTIMENTO TRASPARENTE',
    titolo: 'Un unico canone per dimensione dello studio.',
    sottotitolo:
      'Incluso nel canone: anche i moduli in arrivo, senza aumenti di prezzo per gli studi che entrano ora.',
    carte: [
      {
        id: 'piccolo',
        nome: 'Avvocato e Piccolo Studio',
        fascia: '1 - 2 AVVOCATI',
        prezzo: '180 €',
        periodo: '/ mese + IVA',
        nota: 'Tutte le funzioni, l’app mobile e il tuo assistente personale.',
        cta: 'Prenota la Diagnosi',
        evidenziata: false,
      },
      {
        id: 'boutique',
        nome: 'Studio Boutique',
        badge: 'PIÙ SCELTO',
        fascia: '3 - 10 AVVOCATI',
        prezzo: '350 €',
        periodo: '/ mese + IVA',
        nota: 'Coordinamento completo tra soci, collaboratori, pratiche e incassi.',
        cta: 'Prenota la Diagnosi',
        evidenziata: true,
      },
      {
        id: 'strutturato',
        nome: 'Studio Strutturato',
        fascia: '11 - 20 AVVOCATI',
        prezzo: '500 €',
        periodo: '/ mese + IVA',
        nota: 'Controllo economico, margini per pratica e flussi su tutto lo studio.',
        cta: 'Prenota la Diagnosi',
        evidenziata: false,
      },
      {
        id: 'oltre',
        nome: 'Oltre 20 Avvocati',
        fascia: '+20 AVVOCATI',
        prezzo: 'Personalizzato',
        periodo: '',
        nota: 'Configurazione dedicata, integrazioni e affiancamento su misura.',
        cta: 'Richiedi un confronto',
        evidenziata: false,
      },
    ],
    garanzia: [
      'Niente vincoli annuali né disdette a 6 mesi: resti perché INNOVALEX ti fa guadagnare tempo ogni giorno.',
      'I tuoi dati restano sempre tuoi, esportabili in qualsiasi momento in un formato leggibile.',
    ],
    setup: {
      avviamentoTitolo: 'Avviamento e setup:',
      avviamentoTesto:
        'A partire da 480 € + IVA (una tantum), definito in sede di Diagnosi in base al numero di caselle email e alla dimensione degli archivi da collegare.',
      migrazioneTitolo: 'Storico e importazione dati:',
      migrazioneTesto:
        'L’importazione dello storico standard è inclusa nell’avviamento; per archivi molto estesi o frammentati definiamo insieme un piano dedicato trasparente prima di partire.',
      funzioni: ['migrazione-dati'] as IdFunzione[],
    },
  },
};
