# Appunti fase 2 (in corso, 2/12/2026)

Finiranno nel report della fase. Finora nessun dato salvato sullo studio DEV: solo letture, ogni modulo aperto è stato annullato.

## Accessi nel profilo dedicato
- Outlook web: ok, casella INNOVALEX@innovalexai.it. Indirizzo: outlook.cloud.microsoft.
- Pannello: ok. Si apre dal pulsante "INNOVALEX" nella barra del messaggio. È un riquadro di connect.innovalexai.it.
- Dashboard: dashboard.innovalexai.it (si apre da "Apri la dashboard" nel pannello). Chiede "Accedi con Microsoft": accesso da fare (Federico).
- Casella mittente: nessuna scheda aperta nel profilo, accesso da fare (Federico).
- Cartelle e file: OneDrive della casella DEV (innovalexai-my.sharepoint.com), stesso accesso Microsoft.

## Pannello com'è (differenze dallo storyboard)
- Campi, dall'alto: utente ("INNOVALEX (login test)", Collegato), mittente e oggetto, Cliente (elenco), Oggetto, Scadenze rilevate (Apri), Assegna a (interruttore), Includi nel report (interruttore), Conferma, Apri la dashboard, Esci.
- "Assegna a" acceso mostra: Persone (caselle, anche più di una), Urgenza (Alta, Media, Bassa), Note (500 caratteri), "+ aggiungi collaboratore", "Modifica" accanto a ogni persona (nome e ruolo si cambiano, l'email no).
- La parola "report" compare tre volte: "Includi nel report", "Le ore di questa mail entrano nel report del cliente.", "Si salva esattamente così: serve a ritrovare la conversazione e a comporre il report." (sotto Oggetto). Da tenere fuori inquadratura e da segnalare.
- Nella posta in arrivo DEV ci sono mail di sistema con "Report" nell'oggetto ("[INNOVALEX] Report Alfa SpA", "REPORT ECONOMICO"): da spostare in una cartella prima delle riprese o tenere fuori inquadratura.
- Il titolo della scheda della dashboard ha un trattino lungo ("INNOVALEX — Dashboard"): non entra nelle riprese (si riprende solo la pagina).

## Studio DEV: dati che ci sono già
- Clienti nell'elenco del pannello: Alfa SpA, Beta Holding, Delta Corp, Epsilon Srl, Eta Industries, Federico, Francesco, Gamma Srl, INNOVALEX, Kappa SA, Zeta Group. Accanto ai nomi c'è il dominio (@alfaspa.it): il cliente sembra riconosciuto dal dominio del mittente. Rossi Srl non c'è.
- Attenzione: "Federico" e "Francesco" sono nell'elenco dei clienti. L'elenco aperto non va inquadrato.
- Persone: INNOVALEX (login test), Managing Partner, con account (è l'utente collegato). Federico Garau, Managing Partner, info@innovalexai.it, con account. Giovanni Esposito, Segreteria, senza account. Laura Conti, Associate, senza account. Marco Ferretti, Senior Associate, con account. Riccardo Mancini, Junior, senza account. Sofia Barbieri, Senior Partner, con account.
- I cinque collaboratori di prova hanno tutti un indirizzo @sclnlegal.it. L'assegnazione manda un avviso via email a quell'indirizzo: non assegno a nessuno di loro senza decisione di Federico.

## Tecnica
- Collegamento: Chrome vero con profilo dedicato e porta 9222, Playwright via CDP (`strumenti/collega.mjs`). Dopo ogni nuovo collegamento il riquadro del pannello va riaperto (`apriPannello`).
- Finestra: lo schermo è 1512×982 punti (Retina 2×). Per le riprese a 1920×1080 servirà l'emulazione della dimensione della pagina.

## Aggiornamento dopo l'accesso alla dashboard (2/12, sera)

Scelta di Federico sul collaboratore: A (utente "Federico Garau", info@innovalexai.it, rinominato "Paolo Neri", Associate, per prova e riprese; poi si rimette com'era). Non ancora applicata: la applico subito prima della prova.

### Dashboard (dashboard.innovalexai.it)
- Menu: Panoramica (Dashboard), Posta (Archivio email), CRM (Contatti, Lead), Pratiche (Lista, Pipeline), Economico (Report per cliente), Team (Valore per socio, Carichi e assegnazioni).
- Nuova pratica (Pratiche, Lista): cliente esistente o nuovo (nome ed email di riferimento obbligatoria), titolo, tipo (c'è "Recupero crediti"), gestore. I collaboratori si aggiungono quando arriva la prima email.
- Scheda pratica: Cliente, Tipo, Fase (Avvisa il cliente, Richiedi documenti), Stato, Gestore, Collaboratori con "Cartella di lavoro", Checklist, Email (Riassunto, Archivio), Cronologia, Ore e valore, Scadenze, Documenti dal cliente, Note interne. Note e cronologia non si cancellano.
- Pipeline: Da avviare, In lavorazione, Richiesta documenti, In attesa di riscontro, In chiusura.
- Tariffe (Economico, Impostazioni economiche): categorie con importo orario, per avvocato. Oggi: "Report Amministrativo" 200, "Report Penale" 200, "Udienza" 250. Per i 150 € serve una categoria nuova.
- Economico: la pagina si chiama "Report", con "Report per cliente", "Genera e invia", "Report inviati", "Email attive" (email, data, ore, categoria, valore, "Togli dal report"). Il riepilogo è per cliente, non per pratica; nella scheda pratica c'è solo "Ore e valore" (due numeri).
- "Genera e invia" crea un DOCX in OneDrive, cartella INNOVALEX/PARCELLA/<Cliente>/, con nome "Proforma_N_<Cliente>_<data>_<ora>.docx", e manda una mail "[INNOVALEX] Report <Cliente>" alla casella dello studio.
- NON TROVATI in nessuna sezione: stato "fatturata", stato "pagata", una pagina della proforma, una sezione calendario. (Ricerca delle parole proforma, fattur, pagat, incass, calendar, agenda su tutte le pagine del menu e su una scheda pratica.)
- La parola "report" è ovunque nella parte economica (titolo, menu, pulsanti, nomi delle categorie di prova, oggetto delle mail).

### OneDrive della casella DEV (tema scuro)
- INNOVALEX/ARCHIVIAZIONE/{EML,PDF}/{Inviate,Ricevute}: archivio delle mail. Struttura diversa dal sito ("Clienti / Rossi Srl / Rossi Srl c. Edilvetta").
- INNOVALEX/STUDIO/<Persona>/<Cliente>/<Pratica>/: cartella di lavoro con "Allegati" e "Recap.docx".
- INNOVALEX/PARCELLA/<Cliente>/: le proforma in DOCX. INNOVALEX/REPORT, TEMPLATE.

### Casella mittente
- Nel profilo non c'è nessuna sessione Gmail né altre schede di posta: accesso ancora da fare.

## Correzione di Federico (3/12)

- dashboard.innovalexai.it con l'utente "INNOVALEX (login test)" è la demo di produzione: NON va usata, né per la prova né per le riprese. Va usata la "schermata di demo" (indirizzo e modo di entrare da chiedere a Federico).
- Tutto quello che sopra è scritto sulla dashboard (menu, tariffe, parte economica, scheda pratica, pipeline) riguarda quindi l'ambiente sbagliato: va riverificato sulla schermata di demo. Lo stesso vale, finché Federico non conferma, per pannello di Outlook e cartelle OneDrive.
- Su dashboard.innovalexai.it ho fatto solo letture: nessun dato creato, modificato o inviato. Unica traccia: il menu laterale è rimasto compresso (preferenza di visualizzazione, si riapre con "Espandi tutto").
- Il 3/12 la parte economica di quella dashboard era già cambiata rispetto al 2/12 (pagina "Attività e valore", schede Attività, Report, Report per cliente, Email attive): qualcuno ci sta lavorando.
- Il messaggio di Federico sulla parola "report" da rinominare non era per questo lavoro: ignorato, nessuna azione.
- Schermata di demo: https://demo.innovalexai.it/ (indirizzo dato da Federico il 3/12). Risponde 401, chiede nome utente e password del browser: li deve digitare Federico nella finestra dedicata. L'accesso vale finché Chrome resta aperto. Strumento: `strumenti/demo.mjs`.

## Script versione 2 e demo (3/12, pomeriggio)

Script nuovo approvato da Federico: vedi `STORYBOARD.md` (versione 1 in `archivio/`). Scene 1-4 su Outlook e cartelle vere di DEV, scene 5-6 e archivio email sulla demo. La demo non si modifica.

### Demo (demo.innovalexai.it), solo letta
- Utente: Avv. Giulia Ferrandi. Studio di prova con Avv. Marco Valdani, Avv. Sara Lombrici, Avv. Davide Orsenigo, Dott. Lorenzo Tessari, Anna Bellotti.
- "Percorso demo" in 7 passi: 1 Pannello nella posta (client di posta simulato), 2 Archivio email, 3 Attività e valore, 4 Conferma delle stime, 5 Report e proforma, 6 Proforma e fatturazione, 7 Dashboard. Schermate in `fase2/schermate/32-demo-passo-N.png`.
- Rossi Srl esiste (cli-001). Referente: Paolo Rossi (paolo.rossisrl@example.it), non Marta Rossi. Altri indirizzi: amministrazione.rossisrl@, contabilita.rossisrl@, rossisrl.pec@example.it.
- Pratica (pr-001): "Rossi Srl c. Edilvetta Costruzioni Spa: recupero credito forniture", tipo Recupero crediti, fase "Diffida inviata", gestore Avv. Giulia Ferrandi, collaboratori Avv. Sara Lombrici e Dott. Lorenzo Tessari. Storia: Rossi Srl è creditrice di 48.600 euro per forniture; la diffida l'ha mandata lo studio a Edilvetta il 24 set; Edilvetta contesta due consegne; bozza di ricorso per decreto ingiuntivo pronta.
- Nella scheda pratica: 9 email dal 14 set al 30 nov, scadenza "Deposito del ricorso per decreto ingiuntivo" 07 dic 2026 da confermare nel pannello, "Nessuna cartella di lavoro" per entrambi i collaboratori, documento dal cliente "DDT firmati.pdf".
- Parte economica completa: fascia "Dal lavoro all'incasso" (Maturato, In proforma, Fatturato, Incassato, Da incassare), pagina "Proforma e fatturazione" con stati Inviata, Fattura inviata, Pagata. Proforma di Rossi Srl già presente: PF-2026/022, 3.806,40 €, inviata il 03 nov 2026. Il passo 5 prepara la PF-2026/026 per Rossi Srl (1.717,00 € di imponibile, totale 2.178,53 €).
- Pipeline Recupero crediti: Istruttoria, Diffida inviata, Ricorso depositato, ...; Rossi Srl è in "Diffida inviata".
- Scritte "report" visibili oggi nella demo: pannello simulato (etichetta "Report" nella lista mail, "comporre il report", "Includi nel report", "entrano nel report del cliente"); archivio email ("Inclusa nel report, N h"); Attività e valore ("prepari report e proforma", schede "Report" e "Report per cliente", "Richiedi report"); pagina "Richiedi report" (titolo, "Report e proforma", "Report delle attività", "Prima del report"); Proforma e fatturazione ("Richiedi report e proforma"); Valore per socio ("come nel report"). Nessun trattino lungo a schermo; un trattino medio in una cella vuota di "Valore per socio".
- Testi salvati in `fase2/demo-testi/` (solo per lavoro).

### Cartelle vere di DEV (OneDrive della casella DEV), riviste il 3/12
- Archivio: `INNOVALEX/ARCHIVIAZIONE/PDF/Ricevute/<Mittente>/<Oggetto della mail>/`. Dentro: `NNN - ricevuta da <Mittente> - GG-MM-AAAA_HH-MM.pdf` e una cartella `NNN - Allegati` con gli allegati. Negli esempi di luglio gli allegati hanno il nome originale (non rinominati) e il numero prosegue dentro la stessa conversazione, non dentro la pratica.
- Quindi oggi, sui dati vecchi: niente cartella "Cliente / Pratica", niente allegati rinominati. Le cartelle sono di luglio: come si comporta il prodotto adesso lo dice solo la prova.
- Cartella di lavoro: `INNOVALEX/STUDIO/<Persona>/<Cliente>/<Pratica>/` con `Mail` (o `Allegati`) e `Recap_<data>_<ora>.docx`.
- In Outlook non ci sono cartelle create dal prodotto: solo le cartelle standard e una di prova (ZZTEST-M1A-MOV).

### Dati di prova aggiornati
- `dati-prova/scan_0042.pdf`: ora è la diffida ad adempiere (art. 1454) di Edilvetta Costruzioni Spa a Rossi Srl sulle forniture contestate, con il termine di 15 giorni. Storia coerente con la demo.
- `dati-prova/IMG_2231.jpg`: foto della busta della raccomandata, con timbro di consegna (`strumenti/crea-foto.mjs`).
- `dati-prova/mail-di-prova.txt`: oggetto "Diffida ad adempiere Edilvetta", due allegati.

### In attesa
- Casella mittente: Federico avvisa quando è pronta. Fino ad allora su DEV non creo e non confermo niente.

## Correzione di Federico sull'archiviazione (3/12)

Stavo guardando la cartella sbagliata. Vale questo, e sostituisce quanto scritto sopra su ARCHIVIAZIONE come cartella della scena 3:
- `INNOVALEX/ARCHIVIAZIONE`: archivio generale di tutte le mail in PDF. Nel video al massimo un passaggio di un secondo.
- `INNOVALEX/STUDIO`: le pratiche archiviate per cliente e pratica, con mail in PDF e allegati. È il punto di controllo della scena 3 e della prova.

Cosa c'è oggi in STUDIO (solo letto, pratiche di prova già presenti):
- Percorso: `INNOVALEX/STUDIO/<Persona>/<Cliente>/<Pratica>/`. Il primo livello è la persona: Federico Garau, INNOVALEX (login test), INNOVALEX -login test-, Marco Ferretti, Riccardo Mancini, Test Collab.
- Dentro la pratica: cartella `Mail` (in alcune pratiche) con le mail in PDF numerate, per esempio `001 - inviata a ME STESSO -Promemoria- - 13-08-2026_12-21.pdf`; cartella `Allegati` (in altre); uno o più `Recap_AAAA-MM-GG_HHMM.docx`.
- Esempio più recente: `STUDIO/Federico Garau/Alfa SpA/Controversia Contrattuale/` con `Mail` (1235 elementi) e `Recap_2026-11-17_1803.docx`. Schermata: `schermate/41-dev-studio-esempio.png`.
- Nell'unico esempio di `Allegati` che ho aperto (Delta Corp, 5 ottobre) i file hanno il nome originale (`prova-uno.txt`, `prova-due.txt`): non rinominati e non numerati. È un dato vecchio: lo decide la prova.

Da documentare nella prova, con schermate: percorso esatto della pratica "Rossi Srl c. Edilvetta" in STUDIO (sotto quale persona finisce), nome e numero del PDF della mail, nomi degli allegati prima e dopo, posizione rispetto ai documenti già presenti.

Una conseguenza per la preparazione: se il primo livello di STUDIO è la persona, il nome dell'utente rinominato "Avv. Sara Lombrici" comparirà nel percorso della cartella. La rinomina va quindi fatta prima di confermare qualunque mail della pratica, anche quelle di preparazione.

## Correzioni di Federico prima della prova (3/12)

1. Mittente: Paolo Rossi (referente di Rossi Srl nella demo), nome mittente "Paolo Rossi, Rossi Srl". Inoltra allo studio la diffida ricevuta da Edilvetta.
2. Titolo della pratica su DEV: "Rossi Srl c. Edilvetta". Nella demo va rinominata: va nell'elenco delle modifiche.
3. Utente collegato su DEV: da "INNOVALEX (login test)", Managing Partner, a "Avv. Giulia Ferrandi". Percorso atteso: `STUDIO/Avv. Giulia Ferrandi/Rossi Srl/Rossi Srl c. Edilvetta/`. Prima di confermare qualunque mail. A fine lavoro si rimette com'era.
4. Collaboratrice: il secondo utente che esiste già, "Federico Garau", Managing Partner, info@innovalexai.it, diventa "Avv. Sara Lombrici" e riceve l'assegnazione nella scena 2. A fine lavoro si rimette com'era. Se non si potesse: scena 2 senza collaboratore, assegnazione solo sulla demo.
5. Scheda pratica della scena 4 sulla demo; scadenza e calendario su Outlook DEV; cliente e pratica creati dal pannello.
6. Allegati in `Allegati`, separati da `Mail`: si gira com'è. Da documentare se gli allegati della mail confermata dal pannello vengono rinominati; se no, fermarsi dopo la prova e scriverlo in cima al report.

Valori originali da ripristinare a fine lavoro (letti il 2/12 dal pannello): "INNOVALEX (login test)", Managing Partner; "Federico Garau", Managing Partner. L'email delle persone dal pannello non si cambia.

Ordine della prova: 1) le due rinomine; 2) cliente Rossi Srl (referente Paolo Rossi, indirizzo della casella mittente) e pratica dal pannello; 3) mail di preparazione per avere 2 o 3 documenti già archiviati; 4) mail della prova con i due allegati; 5) controllo di STUDIO con schermate.

Ruoli nella demo (pagina "Valore per socio"): Avv. Giulia Ferrandi è Managing Partner, come già l'utente collegato su DEV (il ruolo non cambia); Avv. Sara Lombrici è Senior Associate (su DEV il secondo utente passa da Managing Partner a Senior Associate per il tempo del lavoro).
Le due rinomine le applico all'inizio della prova, non prima: così gli utenti di DEV restano rinominati il meno possibile.

## Inizio della prova (3/12, ore 14)

- Casella mittente: è una casella Gmail di Federico, aperta nel profilo dedicato. La uso solo dalla scheda di composizione e con ricerche per oggetto; non leggo la posta in arrivo. Strumento: `strumenti/gmail-invia.mjs`.
- Pannello vero, lista Persone (schermata `51-prova-assegna.png`): "INNOVALEX (login test) (tu) · Managing Partner" NON ha il pulsante "Modifica". Gli altri sei sì (Federico Garau, Giovanni Esposito, Laura Conti, Marco Ferretti, Riccardo Mancini, Sofia Barbieri). Quindi dal pannello l'utente collegato non si può rinominare in "Avv. Giulia Ferrandi". Nessuna rinomina fatta finora.
- Il pannello dice "Seleziona o crea un cliente.": la creazione del cliente dal pannello esiste. Nell'elenco clienti "Federico", "Francesco" e "INNOVALEX" non hanno dominio accanto.
- Posta in arrivo di DEV: è divisa in "Evidenziata" e "Altra". Da tenere presente per la scena 1.
- Mail di prova "Diffida ad adempiere Edilvetta" con scan_0042.pdf e IMG_2231.jpg: inviata dalla casella mittente alle 14:00 (è nella posta inviata, nessun avviso di mancata consegna). Alle 14:13 non è ancora nella casella DEV: non in Evidenziata, non in Altra, non in Posta indesiderata, e la ricerca in tutte le cartelle non la trova. Possibile quarantena di Microsoft 365 o ritardo: da verificare con Federico.
- Nessuna mail confermata, nessun cliente o pratica creati, nessuna rinomina: su DEV non è cambiato niente.

## Prova, seguito (3/12, ore 14:26)

- La mail delle 14:00 è andata persa (le mail verso la casella DEV non arrivavano; Federico ha sistemato). Reinviata alle 14:26: arrivata in meno di un minuto, scheda "Evidenziata", mittente a schermo "Paolo Rossi, Rossi Srl". Schermata `54-prova-mail-arrivata.png`.
- Pannello sulla mail (schermata `55-prova-pannello-mail.png`): sotto l'oggetto mostra l'indirizzo del mittente e "con allegati". Cliente proposto: **Alfa SpA**, con la riga "Mittente riconosciuto: Alfa SpA (indirizzo già agganciato)". L'indirizzo della casella mittente è già tra gli "Indirizzi email associati" di Alfa SpA (`57-prova-modifica-cliente.png`).
- Con il mittente già riconosciuto, la ricerca "Rossi" nell'elenco clienti dà "Nessun cliente trovato" e non compare nessun pulsante per creare un cliente nuovo. Per creare Rossi Srl dal pannello bisogna prima togliere l'indirizzo da Alfa SpA ("Modifica cliente", "Rimuovi"; il pannello avverte: "vale solo per le email future: quelle già attribuite restano a questo cliente").
- "Modifica cliente": Nome, Dominio email, Tipo (Società, Persona fisica, Ente pubblico, Associazione), Note, Indirizzi email associati.
- "+ Nuova pratica" dal pannello: chiede solo il titolo ("Il titolo lo decidi tu: non deriva dall'oggetto della mail."), poi "Crea pratica". Niente tipo di pratica (`58-prova-nuova-pratica.png`).
- Sulla mail di prova non compare la sezione "Scadenze rilevate" (alle 14:30 circa, prima di scegliere la pratica). Sulla mail di sistema del 1/12 c'era ("Scadenze rilevate 1"). Da ricontrollare dopo la scelta di cliente e pratica.
- L'indirizzo del mittente è visibile nel pannello, sotto l'oggetto: nella scena 2 va tenuto fuori inquadratura o sfocato.
- Ancora nessuna modifica su DEV.

## Rinomina dell'utente collegato: stato (3/12, ore 14:40)

- Decisioni di Federico delle 14:30: sgancio dell'indirizzo mittente da Alfa SpA autorizzato (da riagganciare a fine lavoro); dashboard di DEV autorizzata solo per la rinomina degli utenti.
- Dashboard di DEV, cercato dove si rinomina un utente (solo lettura): nelle pagine Team ("Valore per socio", "Carichi e assegnazioni") i nomi non sono modificabili; "Impostazioni economiche" contiene solo le tariffe; nella testata il nome è un testo, non un comando. I comandi con "Impostazioni" sono tre: dei contatti, dei lead, delle pratiche (i primi e gli ultimi non letti: Federico ha interrotto). Nessun comando di rinomina trovato.
- Federico ha poi incollato una procedura per rinominare l'utente con una scrittura nel database (studio "scln-roma", utente "avv-innovalex", lucchetto, transazione). NON eseguita: in attesa di chiarimento (vedi messaggio a Federico). Nessuna modifica fatta su DEV, né dall'interfaccia né altrove.

## REGISTRO DELLE MODIFICHE SU DEV (da rimettere com'era a fine lavoro)

| N | Quando | Cosa | Prima | Dopo | Come si ripristina |
|---|---|---|---|---|---|
| 0 | 3/12, prima delle 15 | Nome dell'utente collegato (fatto da Federico, non da me) | INNOVALEX (login test) | Avv. Giulia Ferrandi | Lo rimette Federico |
| 1 | 3/12, 14:58 circa | Nome del secondo utente (info@innovalexai.it), dal pannello, "Modifica" | Federico Garau, Managing Partner | Avv. Sara Lombrici, Managing Partner | Pannello, Assegna a, "Modifica Avv. Sara Lombrici", nome "Federico Garau" |
| 2 | 3/12, 15:00 circa | Indirizzo della casella mittente (la Gmail di Federico aperta nel profilo dedicato) tolto dagli "Indirizzi email associati" del cliente Alfa SpA, dal pannello: "Modifica cliente", "Rimuovi" | Agganciato ad Alfa SpA | Non agganciato (poi agganciato a Rossi Srl con la creazione del cliente) | Toglierlo da Rossi Srl e riagganciarlo ad Alfa SpA: aprire nel pannello una mail di quel mittente, scegliere Alfa SpA e agganciare l'indirizzo (il modo esatto va verificato a fine lavoro) |
| 3 | 3/12, 15:05 circa | Cliente nuovo creato dal pannello | Non esisteva | Rossi Srl, tipo Società, dominio vuoto (il modulo aveva salvato "gmail.com" come dominio: corretto subito), indirizzo della casella mittente agganciato | Non so se un cliente si può eliminare dall'interfaccia: da decidere con Federico. Prima va sganciato l'indirizzo (ripristino della modifica 2) |
| 4 | 3/12, 15:07 circa | Pratica nuova creata dal pannello | Non esisteva | "Rossi Srl c. Edilvetta", cliente Rossi Srl | Come sopra: da decidere con Federico se resta su DEV |
| 5 | 3/12, 15:08 | Mail "Mancato pagamento forniture Edilvetta: contratto e fatture" (15:02) confermata dal pannello sulla pratica, senza assegnazione | Non confermata | Confermata | Non si annulla dall'interfaccia, per quanto ho visto |
| 6 | 3/12, 15:14 | Mail "Mancato pagamento forniture Edilvetta: incarico firmato" (15:09) confermata dal pannello sulla pratica, assegnata ad Avv. Sara Lombrici, urgenza Media. Parte un avviso a info@innovalexai.it | Non confermata | Confermata con assegnazione (stato da verificare, vedi sotto) | Come sopra |
| 7 | 3/12, 15:25 | La stessa mail "incarico firmato" confermata di nuovo dal pannello, assegnata ad Avv. Giulia Ferrandi (se stessa) e Avv. Sara Lombrici, urgenza Media. Può partire un secondo avviso a info@innovalexai.it | Stato incerto (vedi sotto) | Confermata con due assegnatarie | Come sopra |

Nota sulla modifica 1: il ruolo non si è potuto cambiare. Il pannello risponde "il ruolo managing partner non si assegna e non si toglie da qui". Su DEV Sara Lombrici resta quindi Managing Partner (nella demo è Senior Associate): il ruolo va tenuto fuori inquadratura nella scena 2, oppure la differenza va accettata.

Osservazioni sulla creazione del cliente dal pannello (15:03-15:07):
- "Crea cliente nuovo" ha due campi, "Nome / Ragione sociale" e "Email / Dominio". Ho messo l'indirizzo del mittente nel secondo: il prodotto ha salvato solo il dominio ("gmail.com") e NON ha agganciato l'indirizzo. Riaprendo il pannello il mittente risultava ancora "nuovo" e nell'elenco compariva "Rossi Srl @gmail.com".
- Ho tolto il dominio ("Modifica cliente") e agganciato l'indirizzo con "Aggancia a cliente esistente". Da quel momento: "Mittente riconosciuto: Rossi Srl (indirizzo già agganciato)".
- "Aggancia a cliente esistente" è anche il modo per riportare l'indirizzo su Alfa SpA a fine lavoro.
- "+ Nuova pratica" chiede solo il titolo. Dopo la creazione compare anche "Modifica pratica".

Regola ribadita da Federico (3/12, 15:25): la dashboard di produzione (dashboard.innovalexai.it) non si usa, nemmeno in sola lettura per una diagnosi. Su DEV solo Outlook, pannello e OneDrive; la dashboard è quella della demo. Indicazione di Federico sulla cartella di STUDIO: nasce con l'assegnazione (era la cartella da condividere con i collaboratori); per crearla sotto il proprio nome ci si assegna la mail anche a se stessi.

## Prova: cosa fa il prodotto con conferma e assegnazione (3/12, 15:08-15:25)

- Conferma SENZA assegnazione (mail "contratto e fatture", 15:08): il pannello risponde "Registrato. La cartella di lavoro e l'avviso al collaboratore arrivano entro pochi minuti: lo stato compare qui sotto. Il report si aggiorna in dashboard." e il pulsante diventa "Confermato". In STUDIO non nasce nessuna cartella (controllato a 1, 5, 10 e 15 minuti). Riaprendo il pannello sulla mail: cliente e pratica già scelti e la riga "Dal thread: cliente, pratica. Ore e report valgono solo per questa mail."
- In ARCHIVIAZIONE invece la mail c'è subito, senza conferma: `INNOVALEX/ARCHIVIAZIONE/PDF/Ricevute/Paolo Rossi, Rossi Srl/` è nata all'arrivo della prima mail. La cartella prende il nome visualizzato del mittente.
- Conferma CON assegnazione alla sola Avv. Sara Lombrici (mail "incarico firmato", 15:14): stessa risposta "Registrato...". Dopo 10 minuti: nessuna cartella nuova in STUDIO (né "Avv. Sara Lombrici" né dentro la vecchia "Federico Garau"), e riaprendo il pannello la mail appare come non confermata (pratica da scegliere, pulsante "Conferma" attivo). Non posso vedere cosa ha registrato il prodotto: servirebbe la dashboard di DEV, che non uso.
- Indicazione di Federico: la cartella di STUDIO nasce con l'assegnazione; ci si può assegnare la mail anche da soli. Alle 15:25 ho riconfermato la stessa mail con due assegnatarie (Giulia Ferrandi e Sara Lombrici). Esito: vedi sotto.
- La pratica non viene proposta da sola: per ogni mail nuova del cliente il pannello propone il cliente ("Mittente riconosciuto") ma la pratica resta "Seleziona pratica…", anche se il cliente ne ha una sola. Lo script dice "propone cliente Rossi Srl e pratica": oggi la pratica va scelta a mano (2 clic in più).
- Etichette in Outlook: qualche minuto dopo l'arrivo le mail di Paolo Rossi diventano gialle, con bandierina e categorie ("Richiede Azione", "Recupero Crediti", urgenza). Succede anche alla mail delle 14:26, che non ho mai confermato: è l'analisi del prodotto all'arrivo, non la conferma. Da sapere per la scena 1 (la mail cambia aspetto da sola dopo qualche minuto).
- Sulla mail delle 14:26 la sezione "Scadenze rilevate" non è mai comparsa (controllata fino alle 15:00 circa).

## Stato alle 15:35

- Conferma con due assegnatarie (15:25): alle 15:34 ancora nessuna cartella nuova in STUDIO, nemmeno dentro le cartelle con i nomi vecchi ("Federico Garau", "INNOVALEX -login test-", "INNOVALEX (login test)"). Il pannello continua a mostrare la mail "incarico firmato" come non confermata.
- Indizio: nella lista di Outlook la mail delle 15:09 non ha ricevuto etichette né bandierina, mentre quelle delle 14:26 e delle 15:02 sì. E in ARCHIVIAZIONE le cartelle delle due mail precedenti sono nate nello stesso momento (verso le 15:03), anche se la prima mail era arrivata alle 14:26. Quindi il prodotto ha elaborato le due mail insieme verso le 15:03 e da allora non ha più elaborato niente (o elabora a intervalli lunghi). La mail delle 15:09 non è ancora in ARCHIVIAZIONE.
- ARCHIVIAZIONE, com'è oggi: `INNOVALEX/ARCHIVIAZIONE/PDF/Ricevute/Paolo Rossi, Rossi Srl/<Oggetto>/` con `001 - ricevuta da Paolo Rossi, Rossi Srl - 03-12-2026_14-26.pdf` e la cartella `001 - Allegati` con i nomi originali (`scan_0042.pdf`, `IMG_2231.jpg`). Nel nome della cartella dell'oggetto i due punti diventano un trattino ("...Edilvetta- contratto e fatture").
- Attenzione per il report: alcune schermate del pannello (per esempio `86-prova-prep2-stato-dopo.png`) mostrano l'indirizzo della casella mittente. Nel report vanno usate ritagliate o lasciate fuori.

## Cambio di passo (3/12, 15:40): si gira, niente altre prove

Federico: basta verifiche, serve un video demo, "basta una email". Quindi: una mail vera in Outlook per le scene 1 e 2, tutto il resto dalla demo com'è. La cartella di STUDIO alle 15:41 non era ancora nata (due conferme con assegnazione, 15:14 e 15:25).

Fatto:
- ffmpeg 9.1 installato con Homebrew (`/opt/homebrew/bin/ffmpeg`).
- Registratore pronto e provato: `strumenti/riprendi.mjs` (scheda di Chrome a 1920×1080, catturata a 3840×2160 per zoom nitidi, 30 fps, cursore finto e onda oro sul clic). Prova in `riprese/prova-tecnica.mp4`.
- Vista di Outlook pronta (`strumenti/prepara-outlook.mjs`): aperto solo il gruppo "Oggi", gruppi vecchi chiusi (contenevano "Report" e un nome reale), pannello chiuso. Fermo immagine: `riprese/fermo-outlook-pronto.png`. Sono solo impostazioni di vista.
- La demo ha il pulsante "Ripristina demo": dopo le riprese delle scene 5-6 si riporta com'era.

Da fare, in ordine:
1. Ripresa A (scena 1): inviare la mail di prova (`gmail-invia.mjs ... --invia`), portare Outlook in primo piano, registrare l'arrivo e l'apertura della mail.
2. Ripresa B (scena 2): clic sul pulsante INNOVALEX, pannello con Rossi Srl riconosciuto, scelta della pratica, "Assegna a" con Avv. Sara Lombrici, Conferma. In montaggio: sfocare l'indirizzo del mittente sotto l'oggetto; tenere fuori inquadratura le tre scritte "report" del pannello (nota sotto Oggetto, "Includi nel report", messaggio dopo la conferma).
3. Riprese sulla demo: scheda pratica e pipeline (scena 5), proforma PF-2026/022 di Rossi Srl con "Fattura inviata" e "Pagata" e fascia "Dal lavoro all'incasso" (scena 6); la pagina della proforma non contiene la parola "report". Poi "Ripristina demo".
4. Scena 3: STUDIO se la cartella è nata, altrimenti ARCHIVIAZIONE (PDF numerato e cartella Allegati, nomi originali) e segnalarlo. Scena 4: "Scadenze rilevate" sul pannello vero finora mai comparsa; ripiego sulla sezione Scadenze della scheda pratica della demo.
5. Montaggio con ffmpeg (versione da 65 s e da 30 s, quadrata 1080), testi, logo; controllo dei fotogrammi; consegna in `finale/`.
6. A fine lavoro: ripristini del REGISTRO DELLE MODIFICHE SU DEV, riaprire i gruppi della lista di Outlook, cancellare `profilo-chrome/`, scrivere a Federico "registrazione finita".

## Stato alle 19:15 del 3/12 (riprese in corso)

Girato (in `riprese/`, 1920×1080, oltre 70 fotogrammi al secondo, cursore visibile):
- `D5a-pratica.mp4` (scheda pratica, collaboratori) e `D5b-pipeline.mp4` (cambio di fase, avviso al cliente): scena 5, sulla demo.
- `D6a-riepilogo.mp4` (riepilogo con ore e valore, proforma, invio) e `D6b-incasso.mp4` (Fattura inviata, Pagata, fascia che si aggiorna): scena 6, sulla demo. Di D6a si usa solo fino alla schermata "Inviati" (dopo compare la sezione Solleciti).
- `A-arrivo.mp4` è da rifare (a scatti e tagliata: era la prova a risoluzione doppia).
- Demo ripristinata con "Ripristina demo" dopo le riprese.

Scoperte:
- STUDIO: la cartella è nata. `STUDIO/Avv. Giulia Ferrandi/Rossi Srl/Rossi Srl c. Edilvetta/` con `Mail/` (due PDF, tutti e due numerati 001), `Allegati/` (CCF_000123.pdf, nome originale) e `Recap_2026-12-03_1604.docx`. Esiste anche `STUDIO/Avv. Sara Lombrici/`. Dalla conferma (15:25) alla cartella (16:04) sono passati circa 40 minuti.
- Scadenza: aveva ragione Federico, nel testo della mail mancava la data. Con la mail delle 18:49 (testo: "il termine per rispondere scade il 17 dicembre 2026") il pannello mostra "Scadenze rilevate 1", comparsa tra 7 e 16 minuti dopo l'arrivo: 17/12/2026, "ora non rilevata, alle 09:00", "scadenza termine", frase d'origine, pulsanti Conferma, Modifica, Rifiuta. La mail prende anche la categoria "Scadenza Rilevata".
- L'avviso di assegnazione ad Avv. Sara Lombrici (info@innovalexai.it) è tornato indietro alle 16:06: quella casella non esiste. Da dire a Federico; la riga del mancato recapito va tenuta fuori inquadratura.
- La demo è stata aggiornata: "report" è diventato "riepilogo" ovunque. Ora però compaiono i solleciti (dashboard, elenco proforma, dettaglio proforma) e l'avviso "Esito simulato, nessun invio reale" dopo ogni invio: i solleciti restano fuori inquadratura, l'avviso si vede per qualche istante.
- Lo zoom si fa in ripresa (pagina più stretta resa a 1920×1080), non in montaggio.

Stato di Outlook lasciato così (da rimettere a fine lavoro): filtro della lista su "Da leggere", gruppi vecchi chiusi. Con il filtro restano in lista la mail delle 15:09 e una mail di ieri con "Report" nell'oggetto: prima di girare l'arrivo vanno aperte (così risultano lette) oppure si cambia inquadratura.
Mail di prova in casella: 14:26 e 18:49 "Diffida ad adempiere Edilvetta" (non confermate), 15:02 e 15:09 (confermate).

Da fare:
1. Ripresa A: arrivo della mail (una mail nuova, lista filtrata), poi attesa di circa 15 minuti per l'analisi.
2. Ripresa B sulla stessa mail: pannello, pratica, Assegna a Avv. Sara Lombrici, Scadenze rilevate con Conferma, Conferma finale. Poi calendario di Outlook.
3. Ripresa C: cartella STUDIO su OneDrive (e un secondo su ARCHIVIAZIONE).
4. Montaggio, controllo dei fotogrammi, consegna in `finale/`, ripristini, "registrazione finita".

## Stato alle 9:00 del 4/12 (video montato)

Girato definitivo (in `riprese/`):
- `AB-outlook.mp4`: lista con la mail non letta delle 18:49, apertura, pannello, pratica, Assegna a Avv. Sara Lombrici, scadenza rilevata e confermata, Conferma finale. Girato alle 8:00 del 4/12 nella finestra vera (1392 punti, scala 2).
- `C-studio.mp4`: OneDrive, cartella del cliente, pratica, Mail, Allegati.
- `D3-archivio.mp4`: archivio email della demo filtrato su Rossi Srl.
- `D5a`, `D5b`, `D6a`, `D6b`: come sopra. `D4-scadenze.mp4` e `A-arrivo.mp4` non usati.

Montaggio:
- `strumenti/grafica.mjs` disegna le cornici con il testo di scena e il cartello finale (font e colori del sito, resi da Chrome senza finestra perché ffmpeg qui non ha il filtro per il testo).
- `strumenti/monta.py <completo|breve|quadrato>` ritaglia ogni inquadratura, la mette nella cornice e unisce tutto con dissolvenze. I tagli e i ritagli sono nel file.
- L'indirizzo del mittente nel pannello è coperto: la zona viene ridotta a pochi punti e riallargata, non si legge più.
- I ritagli della scena 6 si fermano sopra l'avviso "Esito simulato" della demo.

Consegna in `finale/`: completo 63,4 s, breve 27,5 s, quadrato 27,5 s, più WebM, copertine e fotogrammi chiave. Il report è `REPORT-FASE-2.md`.

Calendario: alle 8:19 del 4/12, venti minuti dopo la conferma della scadenza, il 17 dicembre nel calendario di Outlook non mostrava eventi. La scena 4 usa solo il pannello.

Aggiunte al REGISTRO DELLE MODIFICHE SU DEV: mail delle 18:49 confermata il 4/12 alle 8:00 sulla pratica con assegnazione ad Avv. Sara Lombrici; scadenza del 17/12/2026 confermata dal pannello; colonna "Nome" di OneDrive allargata; mail di prova segnate come lette.

Da fare: ok di Federico sul video, poi ripristini, cancellazione di `profilo-chrome/`, "registrazione finita".

## Seconda versione, 4/12 ore 12:30

La prima versione è stata scartata da Federico (poco comprensibile, mancava il riepilogo; nel frattempo "report" è diventato "riepilogo attività").

Riprese nuove, tutte 2784×1566 (2 punti veri per punto CSS):
- `A2-arrivo` (`ripresa-a2.mjs`): la mail delle 11:55 entra in lista e si apre.
- `B2-pannello` (`ripresa-b2.mjs`): apertura del pannello, pratica, scadenza rilevata e confermata. Buona fino a 43 s.
- `B2c-pannello` (`ripresa-b2c.mjs`): assegnazione a Sara, "Includi nel riepilogo attività", tariffa, ore, Conferma.
- `C2-studio` (`ripresa-c2.mjs`): OneDrive, cartella di Sara, pratica, Mail, Allegati.
- `E1`…`E6` (`riprese-demo3.mjs`): demo in modalità ripresa: archivio, carichi e pratica, CRM, attività, pipeline, riepilogo e proforma.

Cose imparate:
- Dopo una nuova connessione a Chrome il pannello già aperto non si vede più: va riaperto dal pulsante e le scelte non confermate si perdono. Una ripresa del pannello va fatta in una sola connessione.
- Outlook dopo il ricaricamento rifiuta `innerHTML`: il cursore finto si costruisce con il DOM.
- La tariffa è un menu del sistema: si sceglie per valore dell'opzione, la tendina non entra nella ripresa.
- Tra 4,6 e 4,7 s di `B2-pannello` compare "Pannello non collegato" mentre il pannello si carica: tagliato.

Montaggio: `strumenti/monta2.py` (il vecchio `monta.py` resta per la versione scartata). Ogni inquadratura ha ritaglio in punti CSS, titolo, riga di spiegazione e luogo; la copertura dell'indirizzo è un parametro dell'inquadratura. `grafica.mjs` ha la cornice nuova (`cornice2`). Uscita: `montaggio/completo2.mp4`, 137 s.

Consegna: `finale/come-funziona-completo.mp4` e `.webm`, `copertina.jpg`, `fotogrammi-v2/`. Report: `REPORT-FASE-2.md`. Breve e quadrata dopo l'ok di Federico.

## Terza versione, 4/12 ore 13:10

Correzioni di Federico alla seconda versione: includere i solleciti; aprire con la scritta INNOVALEX che cresce; inquadrature meno strette, schermata intera e zoom veloce sul clic invece degli scorrimenti; testi in basso più leggibili; sui collaboratori dire che sai sempre cosa fa ognuno, a che punto è ogni pratica e che puoi chiedere i documenti al cliente, senza i dettagli della scheda pratica; durata intorno ai 2 minuti.

Riprese nuove sulla demo (`riprese-demo3.mjs solleciti documenti`):
- `F1-solleciti` (68 s, con 30 s morti in mezzo): dashboard con "Scaduto 3.000,00 €", "Vedi il sollecito" porta alla proforma PF-2026/022 con il sollecito pronto, "Invia sollecito", poi "Pagata" e lo scaduto va a zero.
- `F2-documenti` (24 s): scheda pratica, "Richiedi documenti", elenco scritto a mano, Invia, conferma con il link di caricamento.
Demo ripristinata dopo le riprese.

Montaggio: `strumenti/monta3.py`. Ogni inquadratura ha un riquadro di partenza 16:9 e, se serve, uno o più riquadri di arrivo con l'istante dello zoom (filtro zoompan, mezzo secondo). Cartelli dei titoli e scritta iniziale in `grafica.mjs` (`titolo`, `logo`, `cornice3`). Uscita: `montaggio/completo3.mp4`, 129 s.

Consegna: `finale/come-funziona-completo.mp4` e `.webm`, `copertina.jpg`, `fotogrammi-v3/`.
