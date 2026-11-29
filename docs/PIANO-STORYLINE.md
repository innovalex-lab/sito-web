# Piano sito INNOVALEX: storyline del sito attuale + grafica nuova

Stato: confermato da Federico il 24/11/2026, con la prima schermata del sito attuale. Sessione 1 di Claude Code in preparazione.

Legenda dei testi (dal 29/11 anche **[29/11]** e **[+29/11]**, sessione 10: correzioni dopo la verifica ostile della pagina e prima schermata nuova): **[=]** testo del sito attuale, invariato. **[≈]** testo del sito attuale, corretto solo dove dice una cosa non vera oggi (motivo tra parentesi). **[+]** testo nuovo (le etichette aggiunte il 28/11 sono righe [+] con la data: lo script di confronto le elenca a parte). **[25/11]**, **[26/11]** testo del sito attuale cambiato per decisione di Federico in quella data (tra parentesi il testo di prima): lo script di confronto con main lo elenca tra i modificati, non tra gli errori. **[-28/11]** etichetta tolta il 28/11 (sessione 7): lo script controlla che non sia più nella pagina e, se era [=], che fosse il testo di main.

Leve commerciali del 26/11/2026: dalla call con un'esperta di marketing legale, testi approvati da Federico (fase 4, sessione 4). Toccano le sezioni 2, 4, 5, 7 e 11. La Visibilità Economica diventa la sezione principale della pagina.

Nome dell'offerta: dal 25/11/2026 la "Diagnosi Operativa" si chiama "analisi gratuita" in tutto il testo visibile (decisione di Federico). I dati inviati a /api/lead e /api/roi-lead, gli id e le ancore non cambiano.

## Principio

- La struttura, l'ordine e i testi del sito attuale restano. Sono quelli che vendono.
- La grafica nuova (lastre, scena, animazioni, blocchi dello studio, foto) illustra i testi. Non li sostituisce.
- Proporzioni: il testo guida. Nei blocchi affiancati la grafica occupa al massimo metà della larghezza. Solo la scena di "Come funziona" resta a tutta larghezza.
- Una sola animazione per sezione, al massimo.
- Tutte le funzioni citate sono segnate attive (fonte: Federico, 24/11). Spariscono i riquadri rossi.
- I numeri restano, ma come calcolo dichiarato, così un avvocato può rifarlo da solo.

## Impaginazione su desktop (dal 28/11, fase 4 sessione 5)

Vale da 1024 px in su. Sotto, l'impaginazione è quella di prima: cambiano solo le cinque etichette nuove.

- Una griglia sola: il contenitore della pagina (a 1440 px il contenuto va da 48 a 1392 px), 12 colonne, 32 px tra le colonne. Ogni blocco parte da una linea di colonna. Le classi sono in `src/styles/griglia.css`.
- Intestazione di sezione (dal 28/11, sessione 6; senza etichetta dalla sessione 7): titolo e, sotto, il testo introduttivo, in colonna a ogni larghezza. Da 1024 px il titolo usa le colonne 1-10 e il testo le colonne 1-8, mai più largo della riga dei paragrafi. Titoli H2 e H3 con a capo "pretty": le righe usano la loro larghezza e l'ultima non resta con una parola sola.
- Scala, valori a 1440 px: titolo di sezione 44, sottotitolo 30, voce 20 in serif, testo introduttivo 19, testo corrente 17, note 14. Il titolo della prima schermata resta 60.
- Riga dei paragrafi lunghi da 1024 px: 42rem, circa 70 caratteri (dal 28/11; prima 33rem). Il calcolatore e la scena di Come funziona tengono 33rem. Titoli, voci e citazioni usano la larghezza della loro colonna.
- Etichette (dal 28/11, sessione 7): nessuna etichetta sopra i titoli di sezione e nessuna linea oro, a ogni larghezza. Restano, senza linea, solo "Ordine Operativo", "Visibilità Economica" e "Governance Operativa" sopra i tre sistemi, "SCLN Legal Network" sul caso e "Risultato" nel calcolatore. Tolte anche le cinque aggiunte nella sessione 5:
  - [-28/11] Etichetta tolta (aggiunta il 28/11, sessione 5), sezione 5: "Tre sistemi"
  - [-28/11] Etichetta tolta (aggiunta il 28/11, sessione 5), sezione 6: "La piattaforma"
  - [-28/11] Etichetta tolta (aggiunta il 28/11, sessione 5), sezione 7, riepilogo: "In sintesi"
  - [-28/11] Etichetta tolta (aggiunta il 28/11, sessione 5), sezione 7, compliance: "Sicurezza e compliance"
  - [-28/11] Etichetta tolta (aggiunta il 28/11, sessione 5), sezione 10: "FAQ"
- Pulsanti, uno stile per tipo, stessa altezza (44 px) e stesso raggio (3 px): pieno blu inchiostro sui fondi chiari; pieno oro chiaro con testo blu notte sui fondi scuri (prima schermata, risultato del calcolatore, Visibilità Economica, riepilogo). Il secondario, solo bordo sottile, oggi non è usato nella pagina.

Sezione per sezione, da 1024 px:

- Problema (dal 28/11): intestazione in colonna; i due numeri sulle colonne 1-6 e 7-12; barra della giornata a tutta larghezza. Giornata tipo sulle colonne 1-5, timeline sulle colonne 7-12.
- Calcolatore: intestazione standard; comandi sulle colonne 1-6, risultato sulle colonne 7-12, che resta in vista mentre si scorrono i comandi.
- Come funziona: un solo titolo di sezione. A destra del titolo i due paragrafi e il testo del pannello, che comincia con "Il tuo centro di comando, dentro la tua email." in serif grassetto sulla riga del testo. Poi la frase "Gli altri software aspettano che tu inserisca i dati." a tutta larghezza, al corpo di un titolo, con il resto sotto. "Segui una mail, dall'arrivo al valore." è il sottotitolo della scena. Nella scena il testo sta sulle colonne 1-5 e le lastre sulle colonne 7-12.
- Tre sistemi: intestazione standard. Ordine Operativo e Governance Operativa: titolo e testo sulle colonne 1-6, lastra sulle colonne 7-12, le quattro voci sotto a tutta larghezza (una riga da 1280 px, due colonne tra 1024 e 1279).
- Visibilità Economica: titolo al corpo di un titolo di sezione, con il testo, sulle colonne 1-6; scena del valore sulle colonne 7-12, con la scheda "6,5 h" dentro l'area della scena; le quattro leve a tutta larghezza (una riga da 1280 px, due per due sotto); poi il pulsante "Prenota l'analisi gratuita". Il pulsante c'è solo da 1024 px: sotto, la pagina resta com'era.
- Tutto lo studio: intestazione standard; elenco sulle colonne 1-5, palco sulle colonne 6-12. Il giro guidato non cambia.
- Riepilogo: intestazione standard, tre blocchi da quattro colonne. Compliance: titolo sulle colonne 1-10, tre voci da quattro colonne.
- Risultati reali: caso sulle colonne 1-6, citazione sulle colonne 7-12. Form: testo sulle colonne 1-5, modulo sulle colonne 7-12. FAQ: titolo sulle colonne 1-5, domande sulle colonne 7-12.

## Menu

[=] Il Problema · Calcola il Tuo Costo · Come Funziona · Risultati Reali · FAQ · Chi Siamo.

[25/11] Pulsante del menu: "Analisi gratuita" (era "Diagnosi Gratuita").

## 1. Prima schermata (aggiornata il 24/11: come il sito attuale; testi nuovi dal 29/11)

- Impostazione [=]: quella del sito attuale. Foto dello studio legale a tutto schermo come sfondo, velatura blu, testo bianco a sinistra. La pila di lastre esce dalla prima schermata. Foto, velatura e impaginazione restano anche dopo il 29/11; il title della pagina e la meta description non cambiano.
- [-28/11] Etichetta tolta: "INNOVALEX" (era [=])
- [29/11] Titolo: "Ogni mail diventa ordine, ore e valore." (era "Il tuo Studio Legale sotto controllo.")
- [29/11] Sottotitolo: "INNOVALEX trasforma la posta che gestisci ogni giorno in documenti ordinati, ore registrate e numeri chiari su ogni cliente e collaboratore. Senza timesheet." (era "INNOVALEX riunisce il funzionamento dello studio in un unico centro di controllo: email, clienti, pratiche, documenti, team e risultati economici. Meno ricerche, meno passaggi manuali, più chiarezza su ciò che conta.")
- Pulsanti (dal 29/11 due): il principale "Prenota l'analisi gratuita", al form, pieno oro come ogni pulsante principale sui fondi scuri; accanto il secondario, testo [=] "Scopri il problema", a filo sottile.
- Tre numeri, dal 29/11 il costo del problema, in quest'ordine (coerenti con la nota: 2 h × 220 giorni = 440 h; 440 h × 150 € = 66.000 €):
  - [=] "440h" (con lo spazio: 440 h)
  - [+29/11] "l'anno perse sulla posta, per avvocato"
  - [+29/11] "66.000 €" "di lavoro che ogni anno non diventa fattura, per avvocato" (prima €66.000 /anno, valore recuperabile per avvocato: era il valore recuperabile, ora è il costo)
  - [+29/11] "Dentro Outlook" "lavori dalla posta che usi già, PEC comprese" (prima [≈] Dentro Outlook: lavori dalla posta che usi già)
- [29/11] Nota sotto i numeri: "Esempio per un avvocato che perde 2 ore al giorno sulla posta, a 150 € l'ora, per 220 giorni lavorativi. Quanto puoi recuperare lo calcoli qui sotto." (era [≈] "Esempio per un avvocato che perde 2 ore al giorno sulla posta, a 150 € l'ora, per 220 giorni lavorativi. Calcola il tuo studio qui sotto.") Il link è "lo calcoli qui sotto", al calcolatore.
- Grafica: solo la foto, con un leggero movimento allo scorrimento come oggi. Il titolo nuovo delle slide resta alle slide.

## 2. Il problema

- [-28/11] Etichetta tolta: "Il problema" (era [=])
- [=] "Il tempo c'è. Sta finendo nel posto sbagliato."
- [=] "Ogni giorno, il tuo studio produce valore che non riesce a misurare. E quello che non si misura non si fattura."
- Due numeri alla pari (dal 28/11, sessione 6): stesso corpo, in oro, ognuno con la sua frase sotto e una riga più piccola. Da 1024 px affiancati sulle colonne 1-6 e 7-12, sotto uno sopra l'altro. Prima il 37%, poi i 750 €.
  - [≈] [28/11] "37% della giornata diventa lavoro fatturabile." (era [≈] "Solo il 37% della giornata diventa lavoro fatturabile.": era il titolo accanto al 37%, ora è la frase sotto il numero; su main era 36%, senza fonte) Sotto: "Il resto si disperde in coordinamento, ricerca materiale e gestione manuale." Fonte visibile: Clio, Legal Trends Report 2024.
  - [≈] "750 € al giorno di valore bruciato per avvocato. A 150 € l'ora, con 5 ore su 8 che non diventano fattura." (ora è coerente con il dato Clio)
- [-28/11] Etichetta tolta: "Giornata tipo" (era [=])
- [=] Giornata tipo: "Alle 13 hai lavorato quattro ore. Ne fatturerai forse una e mezza."
- [=] "Il problema non è l'organizzazione personale. È l'assenza di un'Infrastruttura Operativa costruita sul modo in cui lo studio lavora davvero."
- [-28/11] Etichetta tolta: "Timeline dello spreco" (era [=])
- [=] Timeline dello spreco: "La mattina scorre. Il lavoro vero aspetta."
  - 8:42 "L'email è già piena."
  - 9:30 "Un cliente cerca un allegato di tre mesi fa."
  - 10:04 "Il collaboratore dice: 'sì, ci guardo'."
  - 11:00 "Cinque messaggi WhatsApp per sapere a che punto siete."
  - 13:00 "Quattro ore lavorate. Una e mezza fatturabili."
- [+] Dal 26/11 un sesto orario dopo le 13:00, stesso stile e stessa accensione degli altri: "Venerdì, 18:30" e "Il timesheet della settimana, ricostruito a memoria."
- Grafica (dal 28/11): una sezione sola, tutta su fondo blu notte, senza più l'apertura su crema. Dall'alto: titolo e testo in colonna, i due numeri, la barra della giornata al 37% con legenda e fonte, giornata tipo e timeline. La timeline si accende un orario alla volta mentre scorri: è l'animazione di questa sezione. La colonna degli orari è larga quanto "Venerdì, 18:30"; sotto i 640 px l'orario sta sopra il testo.

## 3. Calcolatore

- [-28/11] Etichetta tolta: "Calcolatore ROI" (era [=])
- [=] "Quanto vi sta costando il 'facciamo come sempre'?"
- [=] "La domanda vera non è quanto costa INNOVALEX. È quanto ti sta già costando non averlo. Inserisci i dati del tuo studio, il calcolo confronta il costo reale del tuo metodo attuale, non quello di altri software."
- Campi [=]: ore al giorno perse sulla posta (da 0,5 a 6), tariffa oraria media (da 100 a 300 €), numero di avvocati (da 3 a 20).
- Sistemi da simulare [=], con le tue descrizioni:
  - Ordine Operativo: "Elimina il lavoro manuale sulla casella email e rende visibile tutto ciò che oggi si disperde."
  - Visibilità Economica: "Trasforma il lavoro fatto in valore visibile, pratica per pratica, cliente per cliente."
  - Governance Operativa: "Sostituisce rincorse e messaggi interni con visibilità reale sul lavoro del team e soci."
- Risultato [=]: valore annuale recuperabile, ore al mese recuperate, risparmio mensile.
- Nota [≈]: "Il calcolo usa i tuoi numeri. L'unica ipotesi è quanto tempo recupera ogni sistema, ed è scritta accanto a ognuno." (prima diceva "non è una proiezione", ma le percentuali sono fisse nel codice)
- [+29/11] Sotto la nota: "Ipotesi prudente: Ordine Operativo recupera metà del tempo che oggi perdi sulla posta."
- Ipotesi visibili, dal 29/11 prudenti (decisione di Federico dopo la verifica): Ordine Operativo 50%, Visibilità Economica 8%, Governance Operativa 7%, massimo 65% (prima 75%, 8%, 10%, massimo 93%, come main). Accanto a ogni sistema "recupera il 50% delle ore perse", e così via.
- [+29/11] Sotto i sistemi: "Con tutti e tre: 65%, il massimo del calcolo."
- Valori di partenza: 2 ore al giorno, 150 € l'ora, dal 29/11 5 avvocati (prima 10). Risultato di partenza: 165.000 € l'anno, 1.100 h l'anno, 91,7 h al mese, 13.750 € al mese.
- Calcolo, dal 29/11: ore annue recuperate = ore perse × 220 giorni × avvocati × percentuale; valore annuale = ore annue × tariffa; ore al mese = ore annue / 12; risparmio mensile = valore annuale / 12. Sotto le ore: "1,0 h al giorno recuperate per avvocato" (ore perse × percentuale). Prima il mensile usava 22 giorni al mese (264 l'anno) e l'annuale 220, quindi 12 mensilità non davano l'annuale. Numeri in formato italiano: 91,7 h, 13.750 €, simbolo ×.
- Correzione tecnica: oggi la casella "Governance" usa la percentuale e l'etichetta dell'archiviazione. Si allineano nome, percentuale e dato inviato.
- Richiesta del calcolo dettagliato via email dopo il risultato. Dal 29/11 in questo blocco non compare più "analisi", per non confonderlo con l'analisi gratuita in call:
  - [29/11] "Vuoi il calcolo dettagliato per il tuo studio?" (era "Vuoi l'analisi completa per il tuo studio?")
  - [≈] "Ti inviamo un report personalizzato con il dettaglio del costo nascosto e la configurazione INNOVALEX più adatta alla dimensione del tuo studio." (tolto "confronto con studi simili": non esiste)
  - [+29/11] Pulsante: "Ricevi il calcolo dettagliato" (prima Ricevi l'analisi personalizzata)
  - [29/11] "Usiamo la tua email solo per inviarti il calcolo richiesto." (era [≈] "Usiamo la tua email solo per inviarti l'analisi richiesta.") Poi il link "Privacy Policy". Il brief non lo citava: è cambiato perché conteneva "analisi".
  - [=] "Perfetto."
  - [29/11] "Riceverai il calcolo dettagliato entro 24 ore." (era "Riceverai l'analisi personalizzata entro 24 ore.")
- Invio: stessa chiamata a /api/roi-lead di oggi, stessi campi e stesso formato (le ore al mese restano un intero seguito da "h"). Cambiano solo i valori calcolati. Funziona già e arriva su ClickUp.

## 4. Come funziona

- [-28/11] Etichetta tolta: "Come Funziona INNOVALEX" (era [=])
- [≈] "Non cambi il modo in cui lavori. INNOVALEX si integra nel tuo Studio." (prima: "Non installi nulla", ma l'add-in si installa)
- [=] "La tua email contiene già tutto quello che ti serve per gestire lo Studio."
- [≈] "INNOVALEX parte da lì: integra un'Infrastruttura Operativa in quello che usi già ogni giorno, la tua casella email." (prima: "non aggiunge un nuovo sistema", ma c'è la dashboard)
- [≈] Il Pannello: "Il tuo centro di comando, dentro la tua email. Un pannello integrato in Outlook: classifica, assegna e traccia senza uscire dalla tua casella. Tu confermi con un click, il sistema fa tutto il resto." (solo Outlook: Gmail e PEC non sono nella V1)
- [+] Frase in evidenza (dal 26/11), tra l'apertura e la scena: "Gli altri software aspettano che tu inserisca i dati. INNOVALEX lavora in background mentre gestisci la posta. Un click dal pannello e parte tutto: archivio, cartella al collaboratore con il riepilogo, scadenza in calendario, ore nel report, fino alla proforma."
  - Un paragrafo solo, in serif, isolato, con molto spazio sopra e sotto. Due livelli: la prima frase grande, il resto sotto più piccolo.
- Grafica: la scena a 5 passi di adesso ("Segui una mail, dall'arrivo al valore"), testi dei passi invariati. Sostituisce lo schema vecchio con le emoji e "Agente AI".

## 5. Tre sistemi, una sola infrastruttura

- Apertura:
  - [=] "Una sola infrastruttura. Tre risultati che cambiano come lavori."
  - [=] "I sistemi non sono tre prodotti da comprare separatamente. Sono i tre punti in cui oggi si brucia valore."
  - È l'apertura della sezione "Architettura" in fondo al sito attuale. Quella sezione sparisce, perché ripeteva questa.
- Ordine Operativo e Governance Operativa hanno la stessa forma: etichetta, titolo, testo, voci brevi, una scena animata affiancata. Dal 29/11 Ordine Operativo si apre con la fascia Documenti e ha tre voci.
- Visibilità Economica (dal 26/11) esce da questo schema: è la sezione principale della pagina (vedi sotto).

### Ordine Operativo

#### Fascia Documenti (dal 29/11, sessione 8, testi approvati da Federico)
- Perché: per un avvocato documenti sparsi e nomi illeggibili sono una delle perdite di tempo più grandi. Prima archiviazione, analisi e rinomina comparivano solo come un passo della scena e una voce di Ordine Operativo.
- Posizione: apre Ordine Operativo, sotto l'etichetta "Ordine Operativo" e prima di "Ogni email al posto giusto.". Fascia a tutta larghezza su fondo chiaro (--carta, grigio freddo che si stacca dalla crema). Il titolo ha il corpo di quello della Visibilità Economica: le due fasce sono i due punti forti della pagina, tempo e fatturato.
- Impaginazione: da 1280 px titolo e testo sulle colonne 1-10, i quattro passaggi sulle colonne 1-5 e la grafica sulle colonne 7-12; tra 1024 e 1279 px i passaggi su due colonne e la grafica sotto, a tutta larghezza; sotto i 1024 px tutto in colonna. Chiusura sotto passaggi e grafica, in serif.
- [+29/11] Titolo: "Ogni documento al suo posto. Con un nome che si capisce."
- [+29/11] Testo: "Cercare un documento è una delle perdite di tempo più grandi di uno studio: allegati sparsi tra mail, cartelle e computer diversi, con nomi come scan_0042.pdf. Con INNOVALEX salvi la mail dal pannello e il resto lo fa il sistema."
- Quattro passaggi, numerati con una cifra piccola, titolo in grassetto serif e testo sotto:
  - [+29/11] 1: "Salvi la mail dal pannello." / "Scegli cliente e pratica. È l'unico gesto che fai."
  - [+29/11] 2: "Gli allegati vengono letti." / "INNOVALEX analizza ogni documento: che cos'è e se contiene un termine da non perdere."
  - [+29/11] 3: "Prendono un nome chiaro." / "scan_0042.pdf diventa 2026-11-12_015_Diffida_Edilvetta.pdf: data, numero progressivo, tipo di documento, controparte."
  - [+29/11] 4: "Finiscono nella cartella della pratica." / "La mail in PDF e i suoi allegati, in ordine, nella cartella del cliente e della pratica. Se assegni la pratica, il collaboratore li trova anche nella sua cartella di lavoro, con il riepilogo."
- [+29/11] Chiusura: "Tre mesi dopo, sai esattamente dove cercarlo."
- Le frasi sono collegate alle funzioni in src/content/storia.ts (documenti): pannello, archiviazione, analisi dei documenti, scadenze dalle mail, nomi progressivi, cartella di lavoro.
- Grafica: una lastra divisa in due, prima e dopo. A sinistra la cartella Download in disordine (scan_0042.pdf, WhatsApp Image 2026-11-02.jpeg, IMG_2231.jpg, documento (3).pdf, Allegato (1).pdf, Allegato.pdf); a destra "Clienti › Rossi Srl › Rossi Srl c. Edilvetta" con gli stessi file numerati e rinominati come nella cartella della scena (011 Mandato professionale, 012 Contratto appalto, 013 Foto cantiere, 015 Diffida) più la mail in PDF (014). Sotto: "Anche nella cartella di lavoro di Avv. Paolo Neri". Sul telefono prima sopra, dopo sotto.
- Animazione, una sola, quando la lastra entra nello schermo: prima compare la mail in PDF, poi i quattro file passano uno alla volta da Download alla pratica e il vecchio nome diventa il nuovo all'arrivo; 1,9 s in tutto, solo transform e opacity, curva calma senza rimbalzo. Con movimento ridotto si vede subito lo stato finale, con Download attenuato.

#### Ogni email al posto giusto
- [≈] Titolo: "Ogni email al posto giusto." (tolto "prima ancora che tu la apra": dipende dai tempi di elaborazione)
- [≈] Testo: "Le email vengono classificate, archiviate e collegate alla pratica giusta. Il pannello INNOVALEX, integrato in Outlook, ti permette di confermare con un click e governare l'intero flusso senza cambiare nulla nel modo in cui lavori." (tolta la PEC)
- Voci:
  - [=] Classificazione AI: "L'AI legge contenuto, oggetto e allegati e propone la classificazione per urgenza, priorità e tipo. Tu confermi dal pannello con un click."
  - [-29/11] Voce tolta (ha la sua fascia, vedi sopra): "Archiviazione PDF automatica" "Ogni mail diventa un PDF nella cartella del cliente e della pratica giusti, con gli allegati, numerazione progressiva e zero intervento manuale."
  - [≈] Scadenzario: "INNOVALEX rileva udienze, termini e depositi e te li propone. Tu confermi e finiscono in calendario, anche in Outlook." (tolti gli avvisi a 30, 15, 7 e 1 giorno e il canale della cancelleria)
  - [≈] Nuovo contatto: "Quando scrive un mittente sconosciuto, INNOVALEX te lo segnala e con un click apri la pratica, creando cliente e cartella." (tolto "senza inserimento manuale": l'aggancio lo fa l'avvocato)
- Da 1280 px le tre voci stanno su tre colonne a tutta larghezza.
- Grafica: la lastra del nuovo contatto (mail da un mittente non in anagrafica, il pannello lo segnala, un click apre la pratica: cliente creato, pratica aperta, cartella pronta). Dal 25/11 sostituisce la cartella con i PDF numerati, che era identica al passo 3 della scena.

### Visibilità Economica: la sezione principale della pagina (dal 26/11)
- Resta al suo posto, tra Ordine Operativo e Governance Operativa, ma esce dallo schema degli altri due: fascia blu notte a tutta larghezza, la più curata della pagina.
- Etichetta: "Visibilità Economica".
- [26/11] Titolo: "Il controllo economico dei grandi studi internazionali. Senza timesheet." (era "Il lavoro che fai diventa valore che si vede.")
- [+] Testo: "I grandi studi sanno quanto vale ogni cliente, ogni pratica, ogni professionista. Lo sanno perché hanno un ufficio finance e chiedono il timesheet ogni venerdì. INNOVALEX ti dà gli stessi numeri partendo dalle mail che gestisci già." (al posto del testo [≈] "Questo report normalmente non esiste...")
- Quattro leve, ognuna con il suo titolo in serif e il testo sotto. Griglia 2 x 2 da 768 px in su, in colonna sotto. Al posto delle quattro voci di prima (Report economico, Ore stimate, Dal report alla parcella, Valore per socio):
  - [+] "Niente timesheet." / "Le ore nascono dalle mail che qualifichi dal pannello. Quelle che non hai segnato le stima INNOVALEX, tu le confermi."
  - [+] "Quanto vale ogni cliente e ogni pratica." / "Ore e valore sempre aggiornati. Anche a forfait sai quanto lavoro c'è davvero dietro il compenso concordato."
  - [26/11] Quanto vale ogni persona dello studio: "Per ogni socio e collaboratore: pratiche originate, pratiche gestite, ore e valore generato. La base oggettiva per dividere gli utili e organizzare il team." (era "Per ogni socio e collaboratore INNOVALEX traccia pratiche originate, pratiche gestite, ore lavorate e valore economico generato. La base oggettiva per la distribuzione degli utili, senza discussioni e senza memoria.")
  - [+] "Numeri che puoi mostrare al cliente." / "Ogni euro del report è collegato alle mail da cui nasce. Dal report nasce la proforma."
- Non si scrivono costo, margine, preventivi o "ogni lunedì": non sono confermati.
- Grafica: la scena del beneficio 1 (il valore del mese che passa da 2.775 a 3.750 € quando confermi le ore stimate), accanto al testo, entro metà larghezza. Dal 26/11 la lastra piccola delle ore confermate si posa in basso a destra, sotto la legenda, che prima copriva per metà.
- Le frasi delle leve sono collegate alle funzioni in src/content/storia.ts: report, ore stimate da confermare, valore per socio, pannello.

### Governance Operativa
- [=] Titolo: "Sai sempre chi sta facendo cosa. Senza rincorrere nessuno."
- [=] Testo: "Quando assegni una pratica dal pannello INNOVALEX, il sistema fa tutto il resto. Il collaboratore riceve cartella e materiale. Tu vedi lo studio in tempo reale. E sai esattamente chi genera valore, senza chiederlo a nessuno."
- Voci:
  - [=] Assegnazione dal pannello: "Dall'interno della casella email, con un click, assegni la pratica al collaboratore. Il sistema crea automaticamente la cartella con tutti gli allegati, invia il riepilogo operativo e popola la dashboard. Nessun WhatsApp, nessun forward manuale, nessun recap da scrivere."
  - [=] Dashboard collaboratori: "Una schermata mostra l'intero studio: chi sta lavorando su cosa, lo stato di ogni pratica, il livello di urgenza e le ore accumulate. Se una pratica si blocca, si vede subito."
  - [+] Pipeline delle pratiche: "Ogni pratica nella sua fase, dalla prima mail alla chiusura."
  - [+] Avviso al cliente: "Cambi fase e il cliente riceve l'aggiornamento, con il link per mandarti i documenti. Basta messaggi per sapere a che punto siete."
- Grafica: la scena del beneficio 2 (la cartella che passa da Sara a Paolo; dal 26/11, sessione 3, con una curva morbida senza molla).
- Pulsante dopo i tre sistemi: "Prenota l'analisi gratuita".

## 6. Tutto lo studio in un posto

- Titolo e, sotto, il sottotesto (dal 27/11, prima il sottotesto stava a fianco). Dal 28/11, da 1280 px, il sottotesto segue l'intestazione standard di tutte le sezioni: accanto al titolo, sulle colonne 7-12 (vedi "Impaginazione su desktop").
- Dal 28/11 (sessione 6) le immagini di Team e Contatti seguono la struttura vera del prodotto: Team è la pagina Pratiche (collaboratori con ruolo e numero di pratiche, tabella con cliente, pratica, stato, urgenza, ore e cartelle di lavoro, pulsante "Nuova pratica"); Contatti è il CRM (quattro indicatori e le cinque colonne della pipeline, da Nuovo contatto a Vinto). Dati fittizi, con i nomi già presenti nella pagina. Sul telefono: i collaboratori; gli indicatori e la fine della pipeline. Anche Avviso al cliente (dal 28/11) è la finestra vera del prodotto, titolo "Avvisa il cliente": destinatario con email, oggetto, la mail già scritta per il cambio di fase di Rossi Srl c. Edilvetta, la richiesta dei documenti, Annulla e Invia al cliente. Sul telefono senza saluti e senza l'elenco dei documenti. Scadenze (dal 28/11) è la scheda "Scadenza rilevata" del pannello: data e orario, "Deposito del ricorso per decreto ingiuntivo", la pratica Rossi Srl c. Edilvetta, Conferma e Rifiuta.
- Dal 27/11 (decisione di Federico: la griglia di sei riquadri era troppo confusa) le stesse sei funzioni, con gli stessi testi, sono un giro guidato: una funzione alla volta, un solo palco per il suo frammento d'interfaccia.
  - Da 1024 px: a sinistra l'elenco delle sei funzioni, aperta solo quella attiva, con una linea oro che si riempie nel suo tempo; a destra il palco.
  - Sotto i 1024 px: il palco, la funzione attiva, poi indietro, sei tacche, avanti e pausa. Sul palco si scorre anche col dito.
  - Parte da solo quando il palco è sullo schermo, 3 secondi per funzione; si ferma con il puntatore sopra, con il fuoco dentro e fuori dallo schermo. Scegliere una funzione o usare le frecce porta lì e ferma il giro; la pausa lo fa ripartire. Con movimento ridotto non parte da solo.
- La scena del beneficio 3 (la pipeline) è il frammento di "Pratiche". Sul telefono mostra solo la pratica che cambia fase.
- Dal 28/11 (Federico): "Valore per socio" diventa "Valore per socio e collaboratore", testo "Per ogni socio e collaboratore: pratiche originate, pratiche gestite, ore e valore generato. La base oggettiva per dividere gli utili, senza discussioni." Il frammento mostra il valore generato a novembre in euro da tre soci e tre collaboratori, con pratiche originate e gestite, ore e totale dello studio (dati fittizi, coerenti con la scena del valore: Sara Lombrici 3.750 €). Sul palco stretto restano persona, gestite e valore.

## 7. Riepilogo e compliance

- Riepilogo, al posto della sezione AI (decisione di Federico del 25/11/2026). Stessa fascia scura, prima della compliance, solo tipografia:
  - [+] Titolo: "Meno lavoro manuale. Più lavoro fatturato."
  - [+] Testo: "Oggi solo il 37% della giornata diventa fattura. Il resto se ne va tra archiviazione, ricerche, recap e rincorse. INNOVALEX toglie il lavoro manuale e porta nel report il valore che oggi si perde. Un'azione sola: qualifichi la mail dal pannello, il sistema fa il resto."
  - [+] "Tempo: il lavoro manuale lo fa INNOVALEX." "Archiviare, rinominare, cercare allegati, scrivere recap, segnare scadenze. Prima erano ore. Ora è un click dal pannello."
  - [+] "Fatturato: il valore nascosto entra nel report." "Niente timesheet. Ogni email che conta diventa ore e valore, anche quelle che non avevi segnato: INNOVALEX le stima, tu le confermi. Nel report entra solo quello che includi tu, quindi sono numeri che puoi mostrare al cliente. La proforma è già pronta."
  - [+] "Organizzazione: lo studio lavora in ordine." "Ogni pratica nella sua fase, ogni collaboratore con la sua cartella, il valore di ogni socio misurato. Nessun messaggio per sapere a che punto siete."
  - La sezione finisce con un solo pulsante, in oro: "Prenota l'analisi gratuita" (al form). Tolti il 25/11, per decisione di Federico, il conto in oro sotto i tre blocchi e il pulsante "Calcola il tuo studio".
  - La sezione AI esce con le sue due colonne e la scadenza interattiva. Il riconoscimento dei meeting dal calendario non si cita finché non è attivo.
  - Sopra i tre blocchi c'è posto per un video futuro; oggi non si mostra nulla.
- Compliance, al posto delle quattro frasi di sicurezza:
  - [=] "La Compliance non è un dettaglio. È la condizione per lavorare con uno studio legale."
  - [29/11] GDPR: "I dati dello studio restano su server in Europa e non vengono usati per addestrare modelli AI." (era [≈] "Tutto il processo avviene su server in Europa. I dati del vostro studio non vengono usati per addestrare modelli AI.")
  - [29/11] Segreto professionale: "Nomi dei clienti, contenuto delle pratiche e comunicazioni riservate: dentro lo studio ognuno vede solo ciò che il suo ruolo consente." (era [≈] "I dati del vostro studio, nomi dei clienti, contenuto delle pratiche e comunicazioni riservate, li vede solo chi ha il ruolo per vederli.")
  - [=] AI Act e Legge 132/2025: "L'Infrastruttura Operativa di INNOVALEX è progettata in coerenza con i principi di trasparenza, supervisione umana e responsabilità previsti dal quadro normativo italiano ed europeo."
  - [=] "DPA disponibile in fase contrattuale."
- Il testo "AI Act" resta da far rileggere a Cocola prima della pubblicazione, come già previsto.

## 8. Risultati reali

- [-28/11] Etichetta tolta: "Risultati reali" (era [=])
- [29/11] "Non una demo. Uno studio reale, con numeri reali, su flussi reali." (era "Non una demo. Un cliente reale, con numeri reali, su flussi reali.")
- [=] "SCLN Legal Network. Da ore disperse ogni settimana a un'Infrastruttura Operativa misurabile."
- [29/11] "SCLN Legal Network è lo studio del nostro co-fondatore, l'Avv. Francesco Cocola: qui INNOVALEX è nato e qui lavora ogni giorno. Il progetto ha lavorato su archiviazione automatica di tutte le comunicazioni, report economici per pratica e cliente, dashboard collaboratori in tempo reale." (era [≈] "Il progetto ha lavorato su archiviazione automatica di tutte le comunicazioni, report economici per pratica e cliente, dashboard collaboratori in tempo reale. Il valore è stato misurato su tempo recuperato, governance operativa e visibilità economica.") Dal 29/11 la frase "Il valore è stato misurato su tempo recuperato, governance operativa e visibilità economica." non c'è più.
- Numeri invariati: 600+ email al mese (confermato), 8 caselle collegate, 80 pratiche aperte, 41 clienti attivi. Questi ultimi tre restano bloccati dal test finché Cocola non li conferma.
- [=] Citazione: "Il valore non è stato aggiungere un altro software. È stato avere un'infrastruttura che segue il modo in cui lo studio lavora davvero." Con il logo di SCLN Legal Network, come nel sito precedente (dal 26/11, prima era la sua foto).
- Firma della citazione, dal 29/11 "Avv. Francesco Cocola, co-fondatore di INNOVALEX, SCLN Legal Network", su due righe: il nome, poi ruolo e studio.
  - [29/11] Nome: "Avv. Francesco Cocola" (era "Francesco Cocola")
  - [+29/11] Ruolo e studio: "co-fondatore di INNOVALEX, SCLN Legal Network" (prima solo SCLN Legal Network)
- Pulsante: "Prenota l'analisi gratuita".

## 9. Analisi gratuita e form

- [-28/11] Etichetta tolta: "Prima Call" (era [=])
- [25/11] Titolo: "Analisi gratuita del tuo studio, in 30 minuti" (era "Diagnosi Operativa in 30 minuti").
- [=] "In 30 minuti analizziamo insieme i flussi reali del tuo studio: come gestisci le email oggi, quanto tempo va in operatività non fatturabile, come monitori il lavoro dei collaboratori, se sai esattamente quanto vale ogni pratica aperta."
- [=] "Alla fine dei 30 minuti sai esattamente quanto ti sta costando il tuo metodo attuale."
- Campi [=], tutti quelli di oggi:
  - nome, studio, email;
  - ruolo (Titolare o Founder, Managing Partner, Partner, Responsabile operativo o IT, Altro);
  - telefono facoltativo;
  - persone nello studio (1-3, 4-10, 11-20, 21-50, 50+);
  - priorità, anche più di una (gestire email e PEC, recuperare valore economico, organizzare collaboratori e soci, altro);
  - email e PEC al giorno;
  - strumenti usati oggi.
- [+] Consenso privacy, non preselezionato: "Ho letto la Privacy Policy e accetto di essere ricontattato per l'analisi gratuita."
- [25/11] Pulsante: "Prenota l'analisi gratuita. Partiamo dai tuoi numeri reali." (era "Prenota la Diagnosi Operativa. Partiamo dai tuoi numeri reali.")
- [=] Esito: "Grazie. Ti contatteremo entro 24h." In caso di errore: "Invio non riuscito. Riprova tra pochi minuti."
- Pagina di conferma [≈]: tolte la mail di conferma e l'invio di caso studio e whitepaper, perché oggi non parte nulla. Tornano con il funnel email. Restano: "Analizziamo i dati che hai inviato nel form." e "In call partiamo dai flussi reali dello studio, non da una demo generica."
- Invio: stessa chiamata a /api/lead di oggi, stessi campi. È già sistemata dal commit 58e6b05.

## 10. FAQ

Come nella fase 3.1, con il tuo sottotitolo: segretaria, gestionale (riscritta come hai detto), 30 giorni, parcella, AI.

## 11. Chi siamo

**Tolta dalla pagina per il momento (27/11, decisione di Federico).** Testi, foto e componente restano com'erano: per rimetterla basta `chiSiamoInPagina = true` in `src/content/storia.ts` (e `CHI_SIAMO = true` in `scripts/prove-home.mjs`). Senza la sezione spariscono anche la voce "Chi Siamo" del menu, il pulsante "Prenota l'analisi gratuita" della sezione e l'avviso sulla citazione di Cocola, che quindi non ferma più la build di produzione.

- [+] "INNOVALEX nasce dentro uno studio legale."
- [+] Sotto il titolo (dal 26/11): "Un avvocato con quasi trent'anni di professione e un esperto di automazione e intelligenza artificiale, fianco a fianco ogni giorno per un anno. Gli altri software lavorano a pezzi: uno per le pratiche, uno per i documenti, uno per le fatture, e i dati da reinserire a mano in ognuno. Noi siamo partiti da dove nasce il lavoro, la posta, e abbiamo costruito un solo sistema che il lavoro lo fa al posto tuo."
- Federico Garau, Fondatore (dal 26/11, era "Fondatore e amministratore"), con il tuo testo Founder [=].
- Avv. Francesco Cocola, Co-fondatore. Dal 26/11, al posto della riga di prima, la sua citazione, in serif:
  - [+] "In quasi trent'anni di professione ho comprato, usato e lasciato quasi tutti i software per studi legali. Ognuno risolveva un pezzo e mi costringeva a reinserire i dati a mano. Nessuno partiva dalla posta. INNOVALEX l'abbiamo costruito su questo."
  - Da confermare: manca l'approvazione dell'Avv. Cocola. In anteprima si vede con l'avviso, in produzione ferma la build finché non è segnata confermata (src/content/funzioni.ts, persone).
- Foto: stessa cornice, stesso taglio, stesso fondo (è il lavoro della fase 3.2, che entra qui).
- [25/11] Pulsante finale: "Prenota l'analisi gratuita" (era "Prenota la Diagnosi Operativa").

## 12. Piè di pagina

- [=] "L'Infrastruttura Operativa per Studi Legali italiani. Costruita sull'email che già usi. Progettata per non cambiare il modo in cui lavori."
- [=] Contatti, dati societari, LinkedIn, Privacy e Cookie Policy.
- [=] "Server EU, GDPR by design, DPA disponibile in fase contrattuale."
- Ruolo: "Federico Garau, Fondatore" (dal 26/11, era "Fondatore e amministratore").

## Cosa si riusa e cosa esce

- **Si riusa:** colori, font, intestazione, foto della prima schermata del sito attuale, lastre, scena, sezione scura del 37%, tre scene dei benefici, blocchi dello studio, foto, FAQ, verifica dei testi. La sezione AI non si riusa più: dal 25/11 è sostituita dal riepilogo (sezione 7).
- **Esce:**
  - la prima schermata con le lastre: torna quella del sito attuale;
  - il titolo "Cosa cambia nello studio": le tre scene vanno dentro i tre sistemi;
  - le quattro frasi di sicurezza: sostituite dalla compliance del sito attuale;
  - il segnaposto del form: arriva il form vero;
  - i riquadri rossi dell'anteprima.

## Come si costruisce

Due sessioni di Claude Code, una dopo l'altra, sul ramo rifacimento-sito:

1. **Struttura, testi e calcolatore:** sezioni 1-8 e 10-12, calcolatore collegato a /api/roi-lead, foto sistemate.
2. **Form della diagnosi:** sezione 9 collegata a /api/lead, pagina di conferma, prova automatica dell'invio.

Main e la produzione non si toccano fino al collaudo finale.

## Punti da confermare (con una scelta già fatta)

1. **"Riceverai l'analisi entro 24 ore" e "Ti contatteremo entro 24h".** Restano: il contatto arriva su ClickUp e rispondi tu. Se non vuoi questo impegno, si tolgono.
2. **Report "ogni lunedì".** Tolto. Se il report settimanale automatico è già acceso, si rimette.
3. **SCLN, "20 ore recuperate a settimana" e "156.000 € l'anno".** Fuori. Rientrano se Cocola li conferma.
4. **Percentuali del calcolatore (75%, 10%, 8%).** Restano le tue, solo rese visibili.
5. **Citazione dell'Avv. Cocola in Chi siamo (26/11).** Approvata da Federico, da far approvare a Cocola. Finché non è confermata, la build di produzione si ferma.

## Rischi

- **Lunghezza.** La pagina torna simile al sito attuale. Le tre sezioni dei sistemi devono restare compatte: titolo, testo, quattro voci brevi, una scena.
- **Promesse nei testi.** Ogni frase con una funzione passa dal test dei contenuti. Una funzione che il giorno della pubblicazione non fosse accesa da SCLN fermerebbe la build.
