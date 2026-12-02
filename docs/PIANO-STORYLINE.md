# Piano sito INNOVALEX: storyline del sito attuale + grafica nuova

Stato: confermato da Federico il 24/11/2026, con la prima schermata del sito attuale. Sessione 1 di Claude Code in preparazione.

Legenda dei testi (dal 29/11 anche **[29/11]** e **[+29/11]**, sessione 10: correzioni dopo la verifica ostile della pagina e prima schermata nuova): **[=]** testo del sito attuale, invariato. **[≈]** testo del sito attuale, corretto solo dove dice una cosa non vera oggi (motivo tra parentesi). **[+]** testo nuovo (le etichette aggiunte il 28/11 sono righe [+] con la data: lo script di confronto le elenca a parte). **[25/11]**, **[26/11]** testo del sito attuale cambiato per decisione di Federico in quella data (tra parentesi il testo di prima): lo script di confronto con main lo elenca tra i modificati, non tra gli errori. **[-28/11]** etichetta tolta il 28/11 (sessione 7): lo script controlla che non sia più nella pagina e, se era [=], che fosse il testo di main. **[-29/11]** voce o testo tolto il 29/11: lo script controlla che non sia più nella pagina.

Leve commerciali del 26/11/2026: dalla call con un'esperta di marketing legale, testi approvati da Federico (fase 4, sessione 4). Toccano le sezioni 2, 4, 5, 7 e 11. La Visibilità Economica diventa la sezione principale della pagina.

Posizionamento del 29/11/2026 (decisione di Federico, fase 4, sessione 11): INNOVALEX è il controllo economico dello studio legale che nasce dalla posta. Recupera il fatturato che si perde, mostra valore, costo e margine di ogni cliente, pratica e persona, e porta il lavoro fino alla fattura e all'incasso, senza timesheet. Ordine dei documenti e organizzazione del team arrivano insieme, come benefici in più. Da qui il nuovo ordine della pagina: Prima schermata, Problema, Calcolatore, Come funziona, Visibilità Economica (con il ciclo dal report all'incasso), "E intanto lo studio si mette in ordine" (Documenti, Ordine Operativo, Governance Operativa; dalla sessione 12 "E le ore che oggi spendi in lavoro manuale tornano fatturabili.", aperta dentro la fascia Documenti), Tutto lo studio in un posto, Riepilogo, Compliance, Risultati reali, Analisi gratuita, FAQ. La sezione "Una sola infrastruttura. Tre risultati che cambiano come lavori." esce. I testi della sessione 11 sono marcati **[29/11]** e **[+29/11]** come quelli della sessione 10; i testi tolti **[-29/11]**.

Il filo del fatturato del 29/11/2026 (decisione di Federico, fase 4, sessione 12): vedi "Il filo conduttore" qui sotto. Tocca prima schermata, Problema, Visibilità Economica, il passaggio alla parte organizzativa, riepilogo e FAQ. Testi marcati **[29/11]**, **[+29/11]** e **[-29/11]** come nelle sessioni 10 e 11.

Nome dell'offerta: dal 25/11/2026 la "Diagnosi Operativa" si chiama "analisi gratuita" in tutto il testo visibile (decisione di Federico). I dati inviati a /api/lead e /api/roi-lead, gli id e le ancore non cambiano.

Fase 7 (30/11/2026, decisione di Federico): ore scritte a mano di norma, stimate dall'AI solo se servono; titolo di Risultati reali; numeri SCLN confermati; solleciti, avvisi di insoluto e riconciliazione attivi; Source Serif 4 resta, via il confronto con EB Garamond. Testi marcati **[30/11]**, **[+30/11]** e **[-30/11]**.

Fase 9 (1/12/2026, decisione di Federico): tono sul target: studi che funzionano già, doppio angolo tempo + visibilità economica. Il messaggio è: il lavoro lo fai già, vedilo, fattiralo e smetti di sprecare tempo. Numeri invariati. I pulsanti dicono "Prenota l'analisi del tuo studio"; che è gratuita lo dice la riga sotto il titolo del form. Testi marcati **[1/12]** e **[+1/12]**.

Fase 10 (1/12/2026, decisione di Federico): con gli avvocati non si usa la parola "report". Nei testi della pagina diventa riepilogo, proforma o parcella; resta nella fonte Clio e nelle schermate del prodotto (Includi nel report, nel pannello). Testi marcati **[1/12-b]** e **[+1/12-b]**. La pagina di lavoro /anteprima/sistema esiste solo nelle anteprime.

Fase 11 (2/12/2026, decisione di Federico): nuova struttura a tre pilastri, hero sul controllo dello studio, ciclo economico limitato a proforma, fatturata, pagata. Ordine della pagina: Prima schermata, Tre pilastri (nuova), Il problema, Come funziona, Collaboratori, Documenti, Redditività (la Visibilità Economica), Calcolatore, Risultati reali, Compliance, Analisi gratuita e form, Chi siamo (di nuovo nella pagina), FAQ, Fascia finale (nuova), piè di pagina. (Ordine aggiornato da Federico il 2/12 dopo l'anteprima: prima era Risultati, Chi siamo, Compliance, FAQ, Fascia finale, form.) Escono il riepilogo (Meno lavoro manuale. Più lavoro fatturato.), l'apertura della parte organizzativa e Tutto lo studio in un posto (non è nell'ordine nuovo: componente e testi restano). Solleciti, avvisi di insoluto e riconciliazione tornano in rilascio: nessuna frase li cita, e la build di produzione si ferma se una frase li promette (src/content/verifica.ts) o se nella home o nella 404 compare una parola vietata (scripts/verifica-testi.mjs: report, automazione, automatizzato, recupera il fatturato, fatturato invisibile, ore fatturate, più fatturato, solleciti, riconciliazione). Testi marcati **[2/12]**, **[+2/12]** e **[-2/12]**.

## Il filo conduttore (dal 29/11, sessione 12)

Il filo che lega tutta la pagina è uno: ogni parte di INNOVALEX recupera fatturato, in due modi.
1. Il lavoro che fai e non fatturi (la mail delle 8 con un contratto da analizzare, la videocall, la telefonata): INNOVALEX lo porta nel report. Dal 30/11: le ore le scrive l'avvocato quando le conosce (una videocall di due ore entra con due ore); se ancora non le sa le stima l'AI, e l'avvocato le rivede prima del report o della proforma.
2. Il lavoro che fai ma non dovresti fare (archiviare, cercare documenti, scrivere recap, rincorrere i collaboratori): ore tolte al lavoro fatturabile, che INNOVALEX fa al posto tuo.

Dove si vede: la prima schermata dice tutti e due i modi; la timeline del Problema racconta la giornata in cui il lavoro fatturabile sparisce; la Visibilità Economica mostra il primo modo (includi, stima, conferma) e lo porta fino all'incasso; l'apertura della parte organizzativa, dentro la fascia Documenti, dice il secondo.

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
- Il lavoro manuale che torna fatturabile (dal 29/11, al posto di "Tre sistemi"; nella sessione 11 "E intanto lo studio si mette in ordine"): intestazione standard, dalla sessione 12 dentro la fascia Documenti, sopra l'etichetta. Ordine Operativo e Governance Operativa: titolo e testo sulle colonne 1-6, lastra sulle colonne 7-12, le tre voci sotto a tutta larghezza, su tre colonne.
- Visibilità Economica (dal 29/11 sezione sua, subito dopo Come funziona): titolo al corpo di un titolo di sezione, con il testo, sulle colonne 1-6; scena del valore sulle colonne 7-12, con la scheda "6,5 h" dentro l'area della scena; le quattro leve a tutta larghezza (una riga da 1280 px, due per due sotto). Poi il ciclo economico: da 1280 px titolo e testo sulle colonne 1-6 e la lastra della fattura sulle colonne 7-12, i cinque passaggi in fila sotto, a tutta larghezza; tra 1024 e 1279 px titolo e testo sopra, i passaggi in colonna sulle colonne 1-6 e la lastra sulle colonne 7-12; sotto i 1024 px tutto in colonna. Alla fine il pulsante "Prenota l'analisi del tuo studio", dal 29/11 a ogni larghezza.
- Tutto lo studio: intestazione standard; elenco sulle colonne 1-5, palco sulle colonne 6-12. Il giro guidato non cambia.
- Riepilogo: intestazione standard, tre blocchi da quattro colonne. Compliance: titolo sulle colonne 1-10, tre voci da quattro colonne.
- Risultati reali: caso sulle colonne 1-6, citazione sulle colonne 7-12. Form: testo sulle colonne 1-5, modulo sulle colonne 7-12. FAQ: titolo sulle colonne 1-5, domande sulle colonne 7-12.

## Menu

Dal 2/12 (fase 11) le voci sono sette, ognuna porta alla sua sezione: Come funziona, Collaboratori, Documenti, Redditività, Risultati, Chi siamo, FAQ. Fino all'1/12: Il Problema, Calcola il Tuo Costo, Come Funziona, Risultati Reali, FAQ, Chi Siamo (testo di main).

- [2/12] Voce: "Come funziona" (era "Come Funziona")
- [=] Voce: "Collaboratori"
- [+2/12] Voci nuove: "Documenti" "Redditività"
- [2/12] Voce: "Risultati" (era "Risultati Reali")
- [2/12] Voce: "Chi siamo" (era "Chi Siamo")
- [=] Voce: "FAQ"
- [-2/12] Testo tolto, due voci del menu di main: "Il Problema" "Calcola il Tuo Costo"

[1/12] Pulsante del menu: "Prenota l'analisi" (era "Diagnosi Gratuita"). Dal 25/11 al 30/11: Analisi gratuita.

## 1. Prima schermata (aggiornata il 24/11: come il sito attuale; testi nuovi dal 29/11)

- Impostazione [=]: quella del sito attuale. Foto dello studio legale a tutto schermo come sfondo, velatura blu, testo bianco a sinistra. La pila di lastre esce dalla prima schermata. Foto, velatura e impaginazione restano anche dopo il 29/11.
- Dal 2/12 (fase 11): title Gestionale per studi legali dentro Outlook | INNOVALEX; meta description Collaboratori, documenti e redditività dello studio legale, partendo dalla mail in Outlook. Da un clic sulla mail al pagamento, senza timesheet. Gli stessi testi in Open Graph, Twitter e dati strutturati. L'immagine di condivisione ha il titolo nuovo (og-innovalex.jpg?v=20261202). Le righe sotto sono la storia.
- Title della pagina, dal 30/11 (fase 8 bis): INNOVALEX: Più Fatturato e Meno Lavoro per Studi Legali. (dal 29/11 era INNOVALEX | Controllo di gestione per studi legali, senza timesheet) Meta description, dal 30/11: INNOVALEX trasforma le email e le attività che oggi non segni in ore fatturate, e toglie allo studio il lavoro manuale. Più fatturato, meno carico di lavoro. (nella sessione 12: INNOVALEX trasforma email e attività che non segni in ore fatturate e toglie allo studio il lavoro manuale. Il controllo di gestione dei grandi studi, senza timesheet.) Gli stessi due testi in Open Graph e Twitter, la descrizione anche nei dati strutturati. Immagine: og-innovalex.jpg.
- [-28/11] Etichetta tolta: "INNOVALEX" (era [=])
- [2/12] Titolo, dalla fase 11: "Tutto lo studio legale sotto il tuo controllo." (era "Il tuo Studio Legale sotto controllo.") Dal 29/11 all'1/12 era Recupera il fatturato che il tuo studio legale oggi non vede.
- [+2/12] Riga sotto il titolo, in serif: "Da un clic sulla mail al pagamento."
- [2/12] Sottotitolo, dalla fase 11: "Collaboratori, documenti, scadenze e redditività in un solo sistema, che parte dalla posta che usi già. Con un clic sulla mail la pratica passa al collaboratore, i documenti vanno nel fascicolo con un nome chiaro e ogni attività prende il suo valore, fino al pagamento. Senza timesheet." (era "INNOVALEX riunisce il funzionamento dello studio in un unico centro di controllo: email, clienti, pratiche, documenti, team e risultati economici. Meno ricerche, meno passaggi manuali, più chiarezza su ciò che conta.") Dal 30/11 all'1/12 parlava di ore fatturate e di più fatturato. Collegato a pannello, archiviazione, nomi dei documenti, assegnazione, proforma, fatturata e pagata: tutte attive.
- Dal 29/11 (sessione 12): a 390 × 844 i due pulsanti si vedono senza scorrere (prova automatica). Con i testi nuovi ci stanno senza ridurre gli spazi.
- Pulsanti (dal 29/11 due): il principale, Prenota l'analisi del tuo studio, al form, pieno oro come ogni pulsante principale sui fondi scuri; accanto il secondario, a filo sottile.
- [2/12] Pulsante secondario, dal 2/12 verso Come funziona: "Guarda come funziona" (era "Scopri il problema")
- [+2/12] Striscia di fiducia sotto i pulsanti, al posto dei tre numeri e della nota: "Dentro Outlook e Microsoft 365, PEC comprese" "Nato e usato ogni giorno in uno studio legale di Roma" "Dati su server in Europa, mai usati per addestrare l’AI"
- [-2/12] Testo tolto, i tre numeri e la nota (dal 29/11 all'1/12; il primo era il 440h di main): "440h" "l'anno assorbite dalla posta, per avvocato" "66.000 €" "di lavoro svolto che ogni anno non arriva in fattura, per avvocato" "lavori dalla posta che usi già, PEC comprese" "Esempio per un avvocato che passa 2 ore al giorno sulla posta, a 150 € l'ora, per 220 giorni lavorativi." "Quanto puoi recuperare lo calcoli qui sotto."
- Grafica: solo la foto, con un leggero movimento allo scorrimento come oggi. Il titolo nuovo delle slide resta alle slide.

## 1 bis. Tre pilastri (dal 2/12)

Sezione nuova subito dopo la prima schermata, su fondo grigio chiaro: titolo, tre schede bianche affiancate da 1024 px (in colonna sotto), ognuna con titolo, frase, tre righe e il link alla sua sezione; sotto, una riga di chiusura.
- [+2/12] Titolo: "Tre cose che oggi ti portano via la settimana. Un solo sistema."
- [+2/12] Collaboratori e pratiche: "Collaboratori e pratiche" "Sai chi segue cosa, e a che punto è." "Assegni la pratica dalla mail: il collaboratore riceve cartella, documenti e riepilogo." "Vedi lo stato di ogni pratica e il carico di ogni collaboratore." "Il cliente riceve un avviso quando la pratica cambia fase."
- [+2/12] Documenti e scadenze (la frase è il titolo della fascia Documenti, [+29/11]): "Documenti e scadenze" "Ogni mail diventa un PDF numerato nella cartella del cliente e della pratica." "Gli allegati vengono letti e rinominati con data, numero, tipo e controparte." "Termini e udienze trovati nelle mail ti vengono proposti e vanno in agenda."
- [+2/12] Redditività: "Redditività" "Sai quanto rende ogni cliente, ogni pratica, ogni collaboratore." "Il valore del lavoro nasce da mail e appuntamenti, anche sugli incarichi a forfait." "Vedi costo e resa di ogni socio e collaboratore." "Dalla proforma al pagamento, senza timesheet."
- [+2/12] Link in fondo a ogni scheda, verso la sua sezione (per i lettori di schermo segue il nome della scheda): "Scopri di più"
- [+2/12] Chiusura: "Tutto parte da un clic sulla mail, dentro Outlook."

## 2. Il problema

- [-28/11] Etichetta tolta: "Il problema" (era [=])
- [=] "Il tempo c'è. Sta finendo nel posto sbagliato."
- [2/12] Testo sotto il titolo: "Il diritto lo fai tu. Ma la settimana se la prendono altre cose: rispiegare una pratica al collaboratore, cercare l’allegato giusto, segnare un termine, capire quanto ti è costato un cliente." (era "Ogni giorno, il tuo studio produce valore che non riesce a misurare. E quello che non si misura non si fattura.")
- Due numeri e fonte, tolti il 2/12 (fase 11). Resta la barra della giornata, con la sua legenda (Lavoro fatturabile, circa 3 ore su 8).
- [-2/12] Testo tolto, i due numeri del 37% e dei 750 € con le righe sotto: "37% della giornata, in media, diventa lavoro fatturato negli studi legali." "Il resto si disperde in coordinamento, ricerca materiale e gestione manuale." "750 € al giorno di lavoro che resta fuori dalla fattura, per avvocato." "Cinque ore a 150 €: lavoro che lo studio fa già, ma non vede." "Clio, Legal Trends Report 2024"
- [-28/11] Etichetta tolta: "Giornata tipo" (era [=])
- [=] Giornata tipo: "Alle 13 hai lavorato quattro ore. Ne fatturerai forse una e mezza."
- [=] "Il problema non è l'organizzazione personale. È l'assenza di un'Infrastruttura Operativa costruita sul modo in cui lo studio lavora davvero."
- [-28/11] Etichetta tolta: "Timeline dello spreco" (era [=])
- [29/11] Timeline dello spreco, dalla sessione 12: "La giornata scorre. Il lavoro fatturabile sparisce." (era "La mattina scorre. Il lavoro vero aspetta.")
- Dal 29/11 (sessione 12) sette orari, dal 2/12 otto, in quest'ordine, stesso stile e stessa accensione:
  - [+29/11] 8:00: "Arriva un contratto da analizzare. Ci lavori due ore. Non le segni."
  - [=] 9:30: "Un cliente cerca un allegato di tre mesi fa."
  - [+2/12] 10:30: "Rispieghi una pratica al collaboratore che la prende in mano."
  - [=] 11:00: "Cinque messaggi WhatsApp per sapere a che punto siete."
  - [=] 13:00: "Quattro ore lavorate. Una e mezza fatturabili."
  - [+29/11] 15:00: "Videocall di due ore con il cliente. Non finirà in fattura."
  - [+29/11] 18:00: "Telefonata di un'ora. Nessuno la segna."
  - Venerdì, 18:30: il sesto orario del 26/11, sotto.
- [-29/11] Voce tolta, l'orario 8:42 (testo di main): "L'email è già piena."
- [-29/11] Voce tolta, l'orario 10:04 (testo di main): "Il collaboratore dice: 'sì, ci guardo'."
- [+] Dal 26/11 un sesto orario dopo le 13:00, stesso stile e stessa accensione degli altri: "Venerdì, 18:30" e "Il timesheet della settimana, ricostruito a memoria." Dal 29/11 è il settimo, l'ultimo.
- Grafica (dal 28/11): una sezione sola, tutta su fondo blu notte, senza più l'apertura su crema. Dall'alto: titolo e testo in colonna, i due numeri, la barra della giornata al 37% con legenda e fonte, giornata tipo e timeline. La timeline si accende un orario alla volta mentre scorri: è l'animazione di questa sezione. La colonna degli orari è larga quanto "Venerdì, 18:30"; sotto i 640 px l'orario sta sopra il testo.

## 3. Calcolatore

- [-28/11] Etichetta tolta: "Calcolatore ROI" (era [=])
- [2/12] Titolo: "Quanto vale il tempo che INNOVALEX può restituire al tuo studio?" (era "Quanto vi sta costando il 'facciamo come sempre'?")
- [1/12] "Anche uno studio che funziona lascia sul tavolo tempo e fatturato. Inserisci i dati del tuo studio: il calcolo parte dai tuoi numeri e mostra quanto lavoro già svolto può arrivare in fattura." (era "La domanda vera non è quanto costa INNOVALEX. È quanto ti sta già costando non averlo. Inserisci i dati del tuo studio, il calcolo confronta il costo reale del tuo metodo attuale, non quello di altri software.")
- Campi [=]: ore al giorno perse sulla posta (da 0,5 a 6), tariffa oraria media (da 100 a 300 €), numero di avvocati (da 3 a 20).
- Sistemi da simulare [=], con le tue descrizioni. Dal 29/11 (sessione 11) in quest'ordine, con la Visibilità Economica prima e selezionata alla partenza (su main la prima era Ordine Operativo): Dal 2/12 (fase 11) i nomi sono quelli delle tre sezioni; ordine, percentuali e dati inviati invariati.
  - Redditività (fino all'1/12 Visibilità Economica): "Trasforma il lavoro fatto in valore visibile, pratica per pratica, cliente per cliente."
  - Documenti e scadenze (fino all'1/12 Ordine Operativo): "Elimina il lavoro manuale sulla casella email e rende visibile tutto ciò che oggi si disperde."
  - Collaboratori e pratiche (fino all'1/12 Governance Operativa): "Sostituisce rincorse e messaggi interni con visibilità reale sul lavoro del team e soci."
- [1/12] Campo: "Ore/giorno sulla posta" (era "Ore/giorno perse su email")
- Risultato: valore annuale recuperabile (invariato), poi le due voci nuove:
  - [1/12] "Ore/mese restituite allo studio" (era "Ore/mese recuperate")
  - [1/12] "Valore recuperabile al mese" (era "Risparmio mensile")
- Nota [≈]: "Il calcolo usa i tuoi numeri. L'unica ipotesi è quanto tempo recupera ogni sistema, ed è scritta accanto a ognuno." (prima diceva "non è una proiezione", ma le percentuali sono fisse nel codice)
- [+1/12] Sotto la nota: "Ipotesi prudente: metà delle ore che oggi passi sulla posta arriva in fattura." (dalla sessione 11: Ipotesi prudente: metà delle ore che oggi perdi sulla posta torna nel report e diventa fattura. Nella sessione 10: Ipotesi prudente: Ordine Operativo recupera metà del tempo che oggi perdi sulla posta.)
- Ipotesi visibili, dal 29/11 prudenti (decisione di Federico dopo la verifica). Dalla sessione 11 la voce principale è la Visibilità Economica: Visibilità Economica 50% (le ore perse che tornano nel report), Ordine Operativo 8%, Governance Operativa 7%, massimo 65% (nella sessione 10 Ordine 50% e Visibilità 8%; su main 75%, 8%, 10%, massimo 93%).
  - [+1/12-b] Accanto a ogni sistema: "recupera il 50% delle ore sulla posta" "recupera l'8% delle ore sulla posta" "recupera il 7% delle ore sulla posta" (fino all'1/12: delle ore perse)
- [+29/11] Sotto i sistemi: "Con tutti e tre: 65%, il massimo del calcolo."
- [+2/12] Sotto il risultato, piccola: "Stima basata sui dati che inserisci."
- Difetto corretto il 2/12 (fase 11): sul telefono, toccare la scheda di un modulo con la casella già sotto la barra fissa faceva saltare la pagina di circa 400 px (il browser riportava la casella al centro) e risultato e campo email uscivano dallo schermo. Ora il tocco sulla scheda cambia la casella senza spostare la pagina (src/scripts/calcolatore.ts). Prova a 390 × 844 e 360 × 740 in scripts/prove-home.mjs.
- Valori di partenza: 2 ore al giorno, 150 € l'ora, dal 29/11 5 avvocati (prima 10). Risultato di partenza: 165.000 € l'anno, 1.100 h l'anno, 91,7 h al mese, 13.750 € al mese (invariato nella sessione 11: la casella di partenza è la Visibilità Economica, sempre al 50%).
- Calcolo, dal 29/11: ore annue recuperate = ore perse × 220 giorni × avvocati × percentuale; valore annuale = ore annue × tariffa; ore al mese = ore annue / 12; risparmio mensile = valore annuale / 12. Sotto le ore (dall'1/12): 1,0 h al giorno restituite a ogni avvocato (ore perse × percentuale). Prima il mensile usava 22 giorni al mese (264 l'anno) e l'annuale 220, quindi 12 mensilità non davano l'annuale. Numeri in formato italiano: 91,7 h, 13.750 €, simbolo ×.
- [+1/12-b] Sotto le ore, dopo il numero: "al giorno restituite a ogni avvocato"
- Correzione tecnica: oggi la casella "Governance" usa la percentuale e l'etichetta dell'archiviazione. Si allineano nome, percentuale e dato inviato.
- Richiesta del calcolo dettagliato via email dopo il risultato. Dal 29/11 in questo blocco non compare più "analisi", per non confonderlo con l'analisi gratuita in call:
  - [29/11] "Vuoi il calcolo dettagliato per il tuo studio?" (era "Vuoi l'analisi completa per il tuo studio?")
  - [≈] [1/12-b] "Ti inviamo il calcolo personalizzato, con il dettaglio del valore che oggi non vedi e la configurazione INNOVALEX più adatta alla dimensione del tuo studio." (era [≈] "Ti inviamo un report personalizzato con il dettaglio del costo nascosto e la configurazione INNOVALEX più adatta alla dimensione del tuo studio."; tolto "confronto con studi simili": non esiste)
  - [+29/11] Pulsante: "Ricevi il calcolo dettagliato" (prima Ricevi l'analisi personalizzata)
  - [30/11] "Usiamo la tua email per inviarti il calcolo dettagliato e per ricontattarti su questo calcolo." (era [≈] "Usiamo la tua email solo per inviarti l'analisi richiesta.") Poi il link "Privacy Policy". Dal 29/11 al 30/11 era: Usiamo la tua email solo per inviarti il calcolo richiesto.
  - [=] "Perfetto."
  - [29/11] "Riceverai il calcolo dettagliato entro 24 ore." (era "Riceverai l'analisi personalizzata entro 24 ore.")
- Invio: stessa chiamata a /api/roi-lead di oggi, stessi campi e stesso formato (le ore al mese restano un intero seguito da "h"). Cambiano solo i valori calcolati. Funziona già e arriva su ClickUp. Dal 29/11 i sistemi scelti si inviano nell'ordine della pagina (Visibilità Economica per prima) e con le loro percentuali nuove.

## 4. Come funziona

- [-28/11] Etichetta tolta: "Come Funziona INNOVALEX" (era [=])
- [≈] "Non cambi il modo in cui lavori. INNOVALEX si integra nel tuo Studio." (prima: "Non installi nulla", ma l'add-in si installa)
- [=] "La tua email contiene già tutto quello che ti serve per gestire lo Studio."
- [≈] "INNOVALEX parte da lì: integra un'Infrastruttura Operativa in quello che usi già ogni giorno, la tua casella email." (prima: "non aggiunge un nuovo sistema", ma c'è la dashboard)
- [≈] Il Pannello: "Il tuo centro di comando, dentro la tua email. Un pannello integrato in Outlook: classifica, assegna e traccia senza uscire dalla tua casella. Tu confermi con un click, il sistema fa tutto il resto." (solo Outlook: Gmail e PEC non sono nella V1)
- [+1/12-b] Frase in evidenza (dal 26/11), tra l'apertura e la scena: "Gli altri software aspettano che tu inserisca i dati. INNOVALEX lavora in background mentre gestisci la posta. Un click dal pannello e parte tutto: archivio, cartella al collaboratore con il riepilogo, scadenza in calendario, ore nel riepilogo della pratica, fino alla proforma."
  - Un paragrafo solo, in serif, isolato, con molto spazio sopra e sotto. Due livelli: la prima frase grande, il resto sotto più piccolo.
- Grafica: la scena a 5 passi. Dal 2/12 (fase 11) titolo e testi dei passi nuovi; lastre invariate.
- [+2/12] Titolo della scena: "Segui una mail, dall’arrivo al pagamento."
- [=] Passo 1: "Arriva la mail."
- [+2/12] Passi, titolo e frase: "L’AI la legge e ti propone cliente e pratica." "Un clic." "Confermi cliente, pratica e collaboratore dal pannello in Outlook." "Il fascicolo si ordina." "La mail diventa un PDF numerato e gli allegati prendono un nome chiaro." "La pratica va avanti." "Le scadenze vanno in agenda e il collaboratore riceve cartella e riepilogo." "Il lavoro prende valore." "L’attività entra nel riepilogo della pratica, fino alla parcella e al pagamento."
- [-2/12] Testo tolto, la scena fino all'1/12: "Segui una mail, dall’arrivo al valore." "Rossi Srl ti inoltra una diffida. La apri in Outlook, come fai ogni giorno." "La qualifichi dal pannello" "Accanto alla mail scegli cliente, pratica, collaboratore e ore. Poi premi Conferma." "Va nella cartella giusta" "I documenti trovano il loro nome" "Le ore diventano valore"

## 5. Visibilità Economica: la sezione principale, subito dopo Come funziona (dal 29/11)

Dal 2/12 (fase 11) si chiama Redditività ed è la terza delle tre sezioni di dettaglio, dopo Collaboratori e Documenti, prima del calcolatore. L'ancora #visibilita-economica resta e porta qui.

Era dentro i tre sistemi, tra Ordine Operativo e Governance Operativa (dal 26/11 già fascia blu notte a tutta larghezza). Dal 29/11 (sessione 11, nuovo posizionamento) è una sezione sua, subito dopo Come funziona: il titolo diventa un H2, le leve H3. Come ogni H2 ha il corpo dei titoli di sezione a ogni larghezza (sotto i 1024 px passa da 22 a 28 px; il titolo della fascia Documenti resta a 22).

- [+2/12] Etichetta, al posto di Visibilità Economica: "Redditività"
- [26/11] Titolo: "Il controllo economico dei grandi studi internazionali. Senza timesheet." (era "Il lavoro che fai diventa valore che si vede.")
- [+] Testo: "I grandi studi sanno quanto vale ogni cliente, ogni pratica, ogni professionista. Lo sanno perché hanno un ufficio finance e chiedono il timesheet ogni venerdì. INNOVALEX ti dà gli stessi numeri partendo dalle mail che gestisci già." (al posto del testo [≈] "Questo report normalmente non esiste...")
- Il meccanismo, dal 29/11 (sessione 12), al posto della leva "Niente timesheet": sotto il testo, a sinistra della scena (da 1024 px testata e meccanismo sulle colonne 1-6, la scena sulle 7-12 accanto a tutti e due; sotto i 1024 px prima del meccanismo, poi la scena).
  - [+1/12-b] Titolo (H3): "Dall'attività alla parcella, senza timesheet."
  - Tre passaggi numerati con una cifra piccola, titolo in serif 600 e testo sotto (i titoli da una parola non si confrontano con main, come quelli del ciclo):
    - [+1/12-b] 1, Includi.: "Dalla mail o dal calendario includi l'attività nel riepilogo del cliente, con un click. Se sai quanto tempo ti ha preso, scrivi le ore: la videocall di due ore entra con le sue due ore."
    - [+1/12-b] 2, Stima, se serve. (prima Stima.): "Se ancora non lo sai, lascia il campo vuoto: l'AI legge l'attività e stima il tempo. Il contratto da analizzare entra subito nel riepilogo."
    - [+1/12-b] 3, Conferma.: "Prima del riepilogo o della proforma rivedi le ore stimate e le correggi se serve. L'ultima parola è tua."
    - [-30/11] Testo tolto, i passaggi della sessione 12: "Le ore non servono." "L'AI legge l'attività e stima quanto tempo ha richiesto" "INNOVALEX ti chiede di confermare le ore stimate."
  - [-29/11] Testo tolto, il testo della leva Niente timesheet (sessione 11): "Le ore nascono dalle mail che qualifichi dal pannello e dagli appuntamenti in calendario. Quelle che non hai segnato le stima INNOVALEX, tu le confermi."
  - Funzioni: stima AI delle ore e conferma prima del report, attive (Federico, 29/11).
- Le leve: dal 29/11 (sessione 12) tre, invariate, ognuna con il suo titolo in serif e il testo sotto; su tre colonne da 1024 px, in colonna sotto (prima, dal 26/11: Niente timesheet, Quanto vale ogni cliente e ogni pratica, Quanto vale ogni persona dello studio, Numeri che puoi mostrare al cliente):
  - [+29/11] "Quanto rende ogni cliente e ogni pratica." "Valore del lavoro e costo interno, pratica per pratica: sai quali clienti ti fanno guadagnare e quali no. Anche a forfait vedi se il compenso copre il lavoro."
  - [29/11] Quanto vale e quanto costa ogni persona: "Per ogni socio e collaboratore: pratiche originate e gestite, ore, valore generato e costo interno. La base oggettiva per dividere gli utili e organizzare il team." (era "Per ogni socio e collaboratore INNOVALEX traccia pratiche originate, pratiche gestite, ore lavorate e valore economico generato. La base oggettiva per la distribuzione degli utili, senza discussioni e senza memoria.") Il 26/11 era: Per ogni socio e collaboratore: pratiche originate, pratiche gestite, ore e valore generato. La base oggettiva per dividere gli utili e organizzare il team.
  - [+29/11] "Numeri che puoi mostrare al cliente."
  - [+1/12-b] "Ogni euro del riepilogo è collegato alle mail e agli appuntamenti da cui nasce."
- Dal 29/11 costo e margine si scrivono: costo orario interno di soci e collaboratori e valore e costo per persona sono attivi (Federico, 29/11). Preventivi e "ogni lunedì" restano fuori.
- [+30/11] Le due attività nuove della richiesta di conferma, per esteso: "Revisione della relazione tecnica" "Ricerca giurisprudenziale"
- [-30/11] Voce tolta, le due attività di prima: "Videocall con il cliente" "Telefonata con il cliente"
- Grafica: la scena del beneficio 1 (il valore del mese che passa da 2.775 a 3.750 € quando confermi le ore stimate), accanto al testo e al meccanismo, entro metà larghezza. Dal 29/11 (sessione 12) la lastra piccola sotto, a destra, è la richiesta di conferma del prodotto: titolo Prima della proforma (fino all'1/12 Prima di generare il report), riga 4 attività con ore stimate da confermare, quattro attività (Bozza di risposta alla diffida, Rossi Srl c. Edilvetta, 2,0 h; Analisi del contratto, Appalto Bianchi, 2,5 h; dal 30/11 Revisione della relazione tecnica, Appalto Bianchi, 1,0 h, e Ricerca giurisprudenziale, Locazione Ferraro, 1,0 h: lavori di cui non si conosceva la durata, perché le call si inseriscono a mano), totale 6,5 h e il pulsante Conferma. Le ore sono quelle tratteggiate della scena: Rossi 2,0, Bianchi 3,5, Ferraro 1,0. Nell'animazione (una sola, quando la scena entra) la conferma è il momento in cui il valore sale: le barre crescono, arriva la richiesta, il pulsante si preme una volta, le quattro attività si segnano, poi l'oro riempie le ore stimate e le cifre passano a 3.750 €; circa 3,3 s, solo transform e opacity, senza rimbalzo. Con movimento ridotto si vede lo stato confermato. Sul telefono il testo non scende sotto 11 px reali.

### Il ciclo economico, dal lavoro svolto al pagamento (dal 29/11; dal 2/12 tre stati)
Sotto le leve, nella stessa fascia:
- [+2/12] Titolo (H3): "Dal lavoro svolto al pagamento."
- [+2/12] Testo: "Proforma, fattura e pagamento di ogni pratica, nello stesso posto."
- Tre passaggi, numerati con una cifra piccola, titolo in serif 600 e testo sotto (i titoli da una parola non si confrontano con main): Proforma., Fatturata., Pagata.
  - [+2/12] 1, Proforma: "Nasce dal riepilogo, senza ricopiare nulla."
  - [+2/12] 2, Fatturata: "Segni quando la proforma diventa fattura."
  - [+2/12] 3, Pagata: "Segni il pagamento ricevuto e la pratica si aggiorna."
- [-2/12] Testo tolto, il ciclo in cinque passaggi (fino all'1/12): "Dal lavoro svolto all'incasso, in automatico." "Il ciclo che oggi richiede segreteria, commercialista e telefonate, dentro un solo sistema." "Comprende tutto: mail, appuntamenti, ore confermate." "Parte da sola verso il cliente, appena confermi il riepilogo." "Emessa dalla proforma, senza ricopiare nulla." "Se il cliente non paga, gli avvisi partono da soli, con i tempi che decidi tu." "Il pagamento si riconcilia con l'estratto conto e la pratica si chiude."
- Grafica: una lastra nello stile delle altre con una fattura fittizia, Rossi Srl, pratica Rossi Srl c. Edilvetta, Fattura 2026/118, 3.750 €. Dal 2/12 avanza in tre stati: Proforma (dal riepilogo di novembre), Fatturata (inviata a Rossi Srl), Pagata (bonifico di 3.750 € ricevuto). Fino all'1/12 erano cinque, con il sollecito e la riconciliazione. Stessa animazione, una sola, all'ingresso nello schermo.
- [+1/12-b] Nelle due grafiche: "Prima della proforma" "Dal riepilogo di novembre"
- Funzioni, dal 2/12 (Federico): riepilogo, proforma, stato fatturata segnato dall'avvocato, pagamento segnato dall'avvocato e invio della proforma al cliente sono attivi; solleciti, avvisi di insoluto e riconciliazione bancaria sono in rilascio e non si citano (src/content/funzioni.ts).
- Pulsante, alla fine della sezione, a ogni larghezza: "Prenota l'analisi del tuo studio".

## 6. Collaboratori e Documenti (dal 2/12; fino all'1/12 Il lavoro manuale che torna fatturabile)

Dal 2/12 (fase 11) due sezioni loro, dopo Come funziona e prima di Redditività: Collaboratori (la Governance Operativa, con l'etichetta Collaboratori e pratiche) e Documenti (la fascia Documenti e Ogni email al posto giusto, con l'etichetta Documenti e scadenze). Testi invariati. Le ancore #governance-operativa e #visibilita-economica restano.
- [+2/12] Etichette sopra i titoli, al posto di Governance Operativa e Ordine Operativo: "Collaboratori e pratiche" "Documenti e scadenze"

- Apertura, dal 29/11 (sessione 12). Niente più fascia a sé: titolo e testo aprono la fascia Documenti, sullo stesso fondo, nello stesso blocco, con lo spazio normale di una sezione sopra; sotto, l'etichetta "Ordine Operativo" e "Ogni documento al suo posto." come prima. Dopo il blu della Visibilità Economica viene subito il fondo della fascia Documenti: due fondi, non tre.
  - [-2/12] Testo tolto, l'apertura della sessione 12: "E le ore che oggi spendi in lavoro manuale tornano fatturabili." "Archiviare, cercare documenti, scrivere recap, rincorrere i collaboratori: ore che non fatturi a nessuno." "INNOVALEX le fa al posto tuo."
  - [-29/11] Testo tolto, l'apertura della sessione 11, su una fascia crema a sé: "E intanto lo studio si mette in ordine." "Le stesse mail che diventano valore mettono in ordine tutto il resto: documenti, scadenze, collaboratori."
  - [-29/11] Testo tolto, l'apertura di prima (testo di main, dalla sezione Architettura): "Una sola infrastruttura. Tre risultati che cambiano come lavori." "I sistemi non sono tre prodotti da comprare separatamente. Sono i tre punti in cui oggi si brucia valore."
- Sotto, nell'ordine: la fascia Documenti (invariata, con l'etichetta Ordine Operativo), "Ogni email al posto giusto." con le sue tre voci (invariata), Governance Operativa. Ordine Operativo e Governance Operativa hanno la stessa forma: titolo, testo, tre voci brevi, una scena animata affiancata.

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

### Governance Operativa
- [=] Titolo: "Sai sempre chi sta facendo cosa. Senza rincorrere nessuno."
- [=] Testo: "Quando assegni una pratica dal pannello INNOVALEX, il sistema fa tutto il resto. Il collaboratore riceve cartella e materiale. Tu vedi lo studio in tempo reale. E sai esattamente chi genera valore, senza chiederlo a nessuno."
- Voci:
  - [=] Assegnazione dal pannello: "Dall'interno della casella email, con un click, assegni la pratica al collaboratore. Il sistema crea automaticamente la cartella con tutti gli allegati, invia il riepilogo operativo e popola la dashboard. Nessun WhatsApp, nessun forward manuale, nessun recap da scrivere."
  - [=] Dashboard collaboratori: "Una schermata mostra l'intero studio: chi sta lavorando su cosa, lo stato di ogni pratica, il livello di urgenza e le ore accumulate. Se una pratica si blocca, si vede subito."
  - [-29/11] Voce tolta (c'è già in Tutto lo studio): "Pipeline delle pratiche" "Ogni pratica nella sua fase, dalla prima mail alla chiusura."
  - [+] Avviso al cliente: "Cambi fase e il cliente riceve l'aggiornamento, con il link per mandarti i documenti. Basta messaggi per sapere a che punto siete."
- Dal 29/11 tre voci su tre colonne da 1280 px, come Ordine Operativo, senza linea sopra il titolo.
- Grafica: la scena del beneficio 2 (la cartella che passa da Sara a Paolo; dal 26/11, sessione 3, con una curva morbida senza molla).
- Il pulsante dopo i tre sistemi non c'è più (29/11): ce n'è uno alla fine della Visibilità Economica.

## 7. Tutto lo studio in un posto

**Tolta dalla pagina il 2/12 (fase 11): non è nell'ordine nuovo.** Componente e testi restano in src/components/sezioni/Studio.astro.

- Titolo e, sotto, il sottotesto (dal 27/11, prima il sottotesto stava a fianco). Dal 28/11, da 1280 px, il sottotesto segue l'intestazione standard di tutte le sezioni: accanto al titolo, sulle colonne 7-12 (vedi "Impaginazione su desktop").
- Dal 28/11 (sessione 6) le immagini di Team e Contatti seguono la struttura vera del prodotto: Team è la pagina Pratiche (collaboratori con ruolo e numero di pratiche, tabella con cliente, pratica, stato, urgenza, ore e cartelle di lavoro, pulsante "Nuova pratica"); Contatti è il CRM (quattro indicatori e le cinque colonne della pipeline, da Nuovo contatto a Vinto). Dati fittizi, con i nomi già presenti nella pagina. Sul telefono: i collaboratori; gli indicatori e la fine della pipeline. Anche Avviso al cliente (dal 28/11) è la finestra vera del prodotto, titolo "Avvisa il cliente": destinatario con email, oggetto, la mail già scritta per il cambio di fase di Rossi Srl c. Edilvetta, la richiesta dei documenti, Annulla e Invia al cliente. Sul telefono senza saluti e senza l'elenco dei documenti. Scadenze (dal 28/11) è la scheda "Scadenza rilevata" del pannello: data e orario, "Deposito del ricorso per decreto ingiuntivo", la pratica Rossi Srl c. Edilvetta, Conferma e Rifiuta.
- Dal 27/11 (decisione di Federico: la griglia di sei riquadri era troppo confusa) le stesse sei funzioni, con gli stessi testi, sono un giro guidato: una funzione alla volta, un solo palco per il suo frammento d'interfaccia.
  - Da 1024 px: a sinistra l'elenco delle sei funzioni, aperta solo quella attiva, con una linea oro che si riempie nel suo tempo; a destra il palco.
  - Sotto i 1024 px: il palco, la funzione attiva, poi indietro, sei tacche, avanti e pausa. Sul palco si scorre anche col dito.
  - Parte da solo quando il palco è sullo schermo, 3 secondi per funzione; si ferma con il puntatore sopra, con il fuoco dentro e fuori dallo schermo. Scegliere una funzione o usare le frecce porta lì e ferma il giro; la pausa lo fa ripartire. Con movimento ridotto non parte da solo.
- La scena del beneficio 3 (la pipeline) è il frammento di "Pratiche". Sul telefono mostra solo la pratica che cambia fase.
- Dal 28/11 (Federico): "Valore per socio" diventa "Valore per socio e collaboratore", testo "Per ogni socio e collaboratore: pratiche originate, pratiche gestite, ore e valore generato. La base oggettiva per dividere gli utili, senza discussioni." Il frammento mostra il valore generato a novembre in euro da tre soci e tre collaboratori, con pratiche originate e gestite, ore e totale dello studio (dati fittizi, coerenti con la scena del valore: Sara Lombrici 3.750 €). Sul palco stretto restano persona, gestite e valore.
- [-2/12] Testo tolto con la sezione: "Valore per socio e collaboratore" "Per ogni persona: pratiche, ore, valore generato e costo interno."

## 8. Riepilogo (tolto il 2/12), compliance e fascia finale

- Riepilogo: tolto il 2/12 (fase 11). Era al posto della sezione AI dal 25/11, fascia scura prima della compliance.
  - [-2/12] Testo tolto, il riepilogo: "Meno lavoro manuale. Più lavoro fatturato." "Il lavoro il tuo studio lo fa già." "INNOVALEX ti restituisce il tempo che se ne va tra archiviazione, ricerche, recap e rincorse, e porta in fattura il lavoro che oggi non vedi." "Un'azione sola: qualifichi la mail dal pannello, il sistema fa il resto."
  - [-2/12] Testo tolto, i tre blocchi: "Fatturato: il lavoro che non vedevi arriva in fattura." "Niente timesheet." "Poi la proforma parte da sola, e se il cliente non paga partono i solleciti." "Tempo: il lavoro manuale lo fa INNOVALEX." "Archiviare, rinominare, cercare allegati, scrivere recap, segnare scadenze." "Organizzazione: lo studio lavora in ordine." "Nessun messaggio per sapere a che punto siete."
  - [-30/11] Testo tolto, dal blocco Fatturato della sessione 12: "INNOVALEX li stima, tu li confermi prima del report."
- Fascia finale, dal 2/12 (fase 11): prima del form, stessa fascia blu notte del riepilogo, solo tipografia. Il pulsante oro porta al form (evento Clic su Prenota, posizione fascia finale).
  - [+2/12] Titolo e riga: "Tutto lo studio legale sotto il tuo controllo." "Da un clic sulla mail al pagamento."
  - Pulsante: Prenota l'analisi del tuo studio.
- Compliance, al posto delle quattro frasi di sicurezza. Dal 2/12 (fase 11) una sezione sua, sullo stesso fondo blu notte, tra Chi siamo e le FAQ:
  - [=] "La Compliance non è un dettaglio. È la condizione per lavorare con uno studio legale."
  - [29/11] GDPR: "I dati dello studio restano su server in Europa e non vengono usati per addestrare modelli AI." (era [≈] "Tutto il processo avviene su server in Europa. I dati del vostro studio non vengono usati per addestrare modelli AI.")
  - [29/11] Segreto professionale: "Nomi dei clienti, contenuto delle pratiche e comunicazioni riservate: dentro lo studio ognuno vede solo ciò che il suo ruolo consente." (era [≈] "I dati del vostro studio, nomi dei clienti, contenuto delle pratiche e comunicazioni riservate, li vede solo chi ha il ruolo per vederli.")
  - [=] AI Act e Legge 132/2025: "L'Infrastruttura Operativa di INNOVALEX è progettata in coerenza con i principi di trasparenza, supervisione umana e responsabilità previsti dal quadro normativo italiano ed europeo."
  - [=] "DPA disponibile in fase contrattuale."
- Il testo "AI Act" resta da far rileggere a Cocola prima della pubblicazione, come già previsto.

## 9. Risultati reali

- [-28/11] Etichetta tolta: "Risultati reali" (era [=])
- [29/11] "Non una demo. Uno studio reale, con numeri reali, su flussi reali." (era "Non una demo. Un cliente reale, con numeri reali, su flussi reali.")
- [=] "SCLN Legal Network."
- [2/12] Titolo (H3): "Il sistema che usiamo ogni giorno, prima di proporlo a te." (era "Da ore disperse ogni settimana a un'Infrastruttura Operativa misurabile.") Dal 30/11 all'1/12: Il controllo economico che usiamo ogni giorno, prima di proporlo a te.
- [1/12-b] "SCLN Legal Network è lo studio del nostro co-fondatore, l'Avv. Francesco Cocola: qui INNOVALEX è nato e qui lavora ogni giorno. Il progetto ha lavorato su archiviazione automatica di tutte le comunicazioni, riepiloghi economici per pratica e cliente, dashboard collaboratori in tempo reale." (era [≈] "Il progetto ha lavorato su archiviazione automatica di tutte le comunicazioni, report economici per pratica e cliente, dashboard collaboratori in tempo reale. Il valore è stato misurato su tempo recuperato, governance operativa e visibilità economica.") Dal 29/11 la frase "Il valore è stato misurato su tempo recuperato, governance operativa e visibilità economica." non c'è più.
- Numeri invariati: 600+ email al mese (confermato), 8 caselle collegate, 80 pratiche aperte, 41 clienti attivi. Dal 30/11 confermati anche questi ultimi tre (Federico, 30/11/2026, aggiornabili).
- [=] Citazione: "Il valore non è stato aggiungere un altro software. È stato avere un'infrastruttura che segue il modo in cui lo studio lavora davvero." Con il logo di SCLN Legal Network, come nel sito precedente (dal 26/11, prima era la sua foto).
- Firma della citazione, dal 29/11 "Avv. Francesco Cocola, co-fondatore di INNOVALEX, SCLN Legal Network", su due righe: il nome, poi ruolo e studio.
  - [29/11] Nome: "Avv. Francesco Cocola" (era "Francesco Cocola")
  - [+29/11] Ruolo e studio: "co-fondatore di INNOVALEX, SCLN Legal Network" (prima solo SCLN Legal Network)
- Pulsante: "Prenota l'analisi del tuo studio".

## 10. Analisi gratuita e form

- [-28/11] Etichetta tolta: "Prima Call" (era [=])
- [1/12] Titolo: "Analisi del tuo studio, in 30 minuti" (era "Diagnosi Operativa in 30 minuti"). Dal 25/11: Analisi gratuita del tuo studio, in 30 minuti.
- [+1/12] Sotto il titolo: "L'analisi è gratuita e riservata."
- [=] "In 30 minuti analizziamo insieme i flussi reali del tuo studio: come gestisci le email oggi, quanto tempo va in operatività non fatturabile, come monitori il lavoro dei collaboratori, se sai esattamente quanto vale ogni pratica aperta."
- [1/12] "Alla fine dei 30 minuti sai quanto tempo puoi restituire allo studio e quanto lavoro già svolto può arrivare in fattura." (era "Alla fine dei 30 minuti sai esattamente quanto ti sta costando il tuo metodo attuale.")
- Campi [=], tutti quelli di oggi:
  - nome, studio, email;
  - ruolo (Titolare o Founder, Managing Partner, Partner, Responsabile operativo o IT, Altro);
  - telefono facoltativo;
  - persone nello studio (1-3, 4-10, 11-20, 21-50, 50+);
  - priorità, anche più di una (gestire email e PEC, recuperare valore economico, organizzare collaboratori e soci, altro);
  - email e PEC al giorno;
  - strumenti usati oggi.
- [+] Consenso privacy, non preselezionato: "Ho letto la Privacy Policy e accetto di essere ricontattato per l'analisi gratuita."
- [1/12] Pulsante: "Prenota l'analisi del tuo studio. Partiamo dai tuoi numeri reali." (era "Prenota la Diagnosi Operativa. Partiamo dai tuoi numeri reali.")
- [=] Esito: "Grazie. Ti contatteremo entro 24h." In caso di errore: "Invio non riuscito. Riprova tra pochi minuti."
- Pagina di conferma [≈]: tolte la mail di conferma e l'invio di caso studio e whitepaper, perché oggi non parte nulla. Tornano con il funnel email. Restano: "Analizziamo i dati che hai inviato nel form." e "In call partiamo dai flussi reali dello studio, non da una demo generica."
- Invio: stessa chiamata a /api/lead di oggi, stessi campi. È già sistemata dal commit 58e6b05.

## 11. FAQ

Dal 2/12 (fase 11) una sezione sua, dopo la Compliance e prima della fascia finale (fino all'1/12 sotto il form). Il JSON-LD ripete domande e risposte identiche.

Come nella fase 3.1, con il tuo sottotitolo: segretaria, gestionale (riscritta come hai detto), 30 giorni, parcella, AI. Dal 29/11 (sessione 11) cambiano due risposte ed entra una domanda; le altre invariate:
- [2/12] Abbiamo già una segretaria?, senza l'ultima frase e, dal 2/12, senza la parola automatizzato: "Dipende da cosa fa la segretaria. Se gestisce le relazioni con i clienti, coordina le agende e supporta i soci, INNOVALEX non tocca nulla di questo. Se passa ore ad archiviare email, costruire riepiloghi a mano e mandare recap ai collaboratori via WhatsApp, allora stai pagando una risorsa qualificata per fare lavoro che un sistema fa meglio, più velocemente e senza errori. INNOVALEX libera quella persona per fare il lavoro che vale davvero." (era "Dipende da cosa fa la segretaria. Se gestisce le relazioni con i clienti, coordina le agende e supporta i soci, INNOVALEX non tocca nulla di questo. Se passa ore ad archiviare email, costruire report a mano e mandare recap ai collaboratori via WhatsApp, allora stai pagando una risorsa qualificata per fare lavoro che un sistema automatizzato fa meglio, più velocemente e senza errori. INNOVALEX libera quella persona per fare il lavoro che vale davvero. Oppure, se non hai ancora quella risorsa, ti dice se ti serve davvero assumerla.")
- [+29/11] Dobbiamo cambiare gestionale?: "No. INNOVALEX si affianca agli strumenti che usi e ti dà i numeri che mancano. Se vuoi, pratiche, clienti e scadenze li gestisci anche qui."
- [+2/12] Domanda nuova, dopo il gestionale: "Funziona anche se non lavoriamo a ore?" "Sì. INNOVALEX non chiede di compilare timesheet: il valore del lavoro nasce da mail e appuntamenti. Sugli incarichi a forfait o per fasi vedi quanto lavoro ha richiesto davvero ogni pratica e quanto ti rende ogni cliente."
- [+2/12] Domanda nuova: "Funziona con Gmail?" "Oggi INNOVALEX funziona con Outlook e Microsoft 365, comprese le PEC configurate in Outlook."
- [1/12-b] Cosa succede se INNOVALEX non soddisfa le aspettative?: "Gli obiettivi vengono definiti prima della firma, non dopo. In discovery stabiliamo insieme cosa significa successo per il tuo studio: quante ore recuperate, quali numeri ricevi, come funziona l'assegnazione ai collaboratori. Se INNOVALEX non raggiunge quegli obiettivi nei primi 30 giorni, interveniamo direttamente sui flussi fino a che non funziona come concordato." (era "Gli obiettivi vengono definiti prima della firma, non dopo. In discovery stabiliamo insieme cosa significa successo per il tuo studio: quante ore recuperate, che tipo di report ricevi, come funziona l'assegnazione ai collaboratori. Se INNOVALEX non raggiunge quegli obiettivi nei primi 30 giorni, interveniamo direttamente sui flussi fino a che non funziona come concordato.")
- [2/12] Domanda: "Posso preparare la parcella direttamente dal riepilogo?" (era [≈] "Posso preparare la parcella direttamente dal report?") Dall'1/12 al 2/12: Posso preparare la parcella direttamente da INNOVALEX?
- [+2/12] Risposta sulla parcella: "Sì. Rivedi le eventuali ore stimate, generi la proforma dal riepilogo e poi segni quando è fatturata e pagata." (fino all'1/12 parlava di invio automatico, solleciti e incasso riconciliato)
- [+29/11] Domanda nuova, dopo la domanda sull'AI: "I collaboratori si sentiranno controllati?" "INNOVALEX misura il valore del lavoro, non le persone. Le ore le conferma chi le ha lavorate, e ognuno vede solo ciò che il suo ruolo consente."


## 12. Chi siamo

**Di nuovo nella pagina dal 2/12 (fase 11), tra il form e le FAQ** (tolta dal 27/11 all'1/12). `chiSiamoInPagina = true` in `src/content/storia.ts`.

- [+] "INNOVALEX nasce dentro uno studio legale."
- [+2/12] Sotto il titolo (dal 26/11; dal 2/12 Federico è un imprenditore, non più un esperto di automazione): "Un avvocato con quasi trent’anni di professione e un imprenditore che da anni progetta sistemi per i professionisti, fianco a fianco ogni giorno per un anno. Gli altri software lavorano a pezzi: uno per le pratiche, uno per i documenti, uno per le fatture, e i dati da reinserire a mano in ognuno. Noi siamo partiti da dove nasce il lavoro, la posta, e abbiamo costruito un solo sistema che il lavoro lo fa al posto tuo."
- Federico Garau, Fondatore (dal 26/11, era "Fondatore e amministratore"), con il tuo testo Founder [=].
  - [2/12] Primo paragrafo, testo di Federico del 2/12: "Ho deciso di costruire INNOVALEX perché, dopo due anni a fianco degli studi legali, ho visto che il problema che risolve non aveva una soluzione sul mercato." (era "Ho costruito INNOVALEX perché il problema che risolve non ha una soluzione sul mercato italiano.")
  - [-2/12] Testo tolto, il terzo paragrafo: "Ho iniziato da un cliente reale, con flussi reali, e ho costruito il sistema su quello."
- Avv. Francesco Cocola, Co-fondatore. Dal 26/11, al posto della riga di prima, la sua citazione, in serif:
  - [+] "In quasi trent'anni di professione ho comprato, usato e lasciato quasi tutti i software per studi legali. Ognuno risolveva un pezzo e mi costringeva a reinserire i dati a mano. Nessuno partiva dalla posta. INNOVALEX l'abbiamo costruito su questo."
  - Approvata dall'Avv. Cocola il 2/12/2026 (src/content/funzioni.ts, persone: confermato).
- Foto: stessa cornice, stesso taglio, stesso fondo (è il lavoro della fase 3.2, che entra qui).
- [1/12] Pulsante finale: "Prenota l'analisi del tuo studio" (era "Prenota la Diagnosi Operativa").

## 13. Piè di pagina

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
5. **Citazione dell'Avv. Cocola in Chi siamo (26/11).** Approvata da Federico e, il 2/12, dall'Avv. Cocola.

## Rischi

- **Lunghezza.** La pagina torna simile al sito attuale. Le tre sezioni dei sistemi devono restare compatte: titolo, testo, quattro voci brevi, una scena.
- **Promesse nei testi.** Ogni frase con una funzione passa dal test dei contenuti. Una funzione che il giorno della pubblicazione non fosse accesa da SCLN fermerebbe la build.
