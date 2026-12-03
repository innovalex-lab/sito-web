# Video "Come funziona": storyboard (fase 1)

Data: 2/12/2026. Stato: approvato da Federico il 2/12, fase 2 in corso (dati di prova sullo studio DEV).

## Decisioni di Federico (2/12), valgono sopra il resto del documento

1. **Mail di prova:** nessuna casella nuova. Parte da una casella che Federico ha già, con nome mittente "Marta Rossi, Rossi Srl". L'indirizzo del mittente resta fuori dall'inquadratura; dove non si può evitare si sfoca in montaggio. L'accesso a quella casella lo fa Federico nel profilo Chrome dedicato.
2. **Nomi a schermo:** si verificano in fase 2. Se utente e studio DEV si possono rinominare dall'interfaccia (solo DEV), "Avv. Sara Lombrici"; altrimenti fuori inquadratura.
3. **Collaboratore:** nessuna casella nuova. Se sullo studio DEV esiste già un secondo utente si usa quello (rinominato "Avv. Paolo Neri" se si può); altrimenti la scena 4b si gira dalla vista di chi assegna più la dashboard collaboratori.
4. **"Includi nel report":** fuori dall'inquadratura. Non si copre e non si modifica in montaggio: il video mostra il prodotto com'è. Va segnalato nel report: la scritta del pannello andrà cambiata nel prodotto.
5. **Apertura:** foto della prima schermata del sito con zoom lento. Nessuna clip AI in questa versione.
6. **Cinque testi e scadenza in "La pratica va avanti.":** confermati.
7. **ffmpeg:** si installa con Homebrew all'inizio della fase 3.
8. **Nomi:** controllare che "Sara Lombrici" e "Paolo Neri" non siano persone reali di SCLN o di altri studi clienti.

Verifica del 2/12, ore 16: nomi, testo della mail, ore, importi e scadenza confrontati uno per uno con `src/content/storia.ts` e con le grafiche della scena (`src/components/filo/`): coincidono. Colori, caratteri, logo e foto esistono nei percorsi indicati. Costi delle clip AI ricontrollati sulle pagine ufficiali (sezione 7). Aggiunti gli strumenti che mancano sul Mac (sezione 5) e la domanda 7.

Una premessa: non ho ancora visto il prodotto. Il copione dei clic qui sotto nasce da quello che il sito dichiara (i 5 passaggi di "Come funziona" e le grafiche della scena). Nomi dei pulsanti, numero di clic e schermate si confermano nella prova della fase 2, e ogni differenza finisce nel report.

## 1. Scelte di fondo

- **Durata:** 35 secondi, senza audio, 1920×1080 a 30 fps.
- **Testi in sovrimpressione:** i cinque titoli della scena del sito, identici: "Arriva la mail." "Un clic." "Il fascicolo si ordina." "La pratica va avanti." "Il lavoro prende valore." La bozza ne aveva quattro; aggiungo "Arriva la mail." per restare uguale al sito.
- **Scadenza in agenda:** la sposto da "Il fascicolo si ordina." a "La pratica va avanti.", come nel sito ("Le scadenze vanno in agenda e il collaboratore riceve cartella e riepilogo.").
- **Stile dei testi:** titolo in Source Serif 4 bianco su fascia blu notte (#141a3d) in basso a sinistra, filetto oro (#d2b072), eventuale riga piccola in Inter. Caratteri e logo presi da `src/fonts/filo/` e `public/brand/` del sito.
- **Versione quadrata 1080×1080:** ogni zoom è centrato sul punto del clic e i testi stanno nella fascia centrale, così il ritaglio quadrato non taglia niente.
- **Date:** la mail arriva il giorno delle riprese, quindi nomi dei file e scadenza avranno la data di quel giorno (sul sito sono di novembre).

## 2. Inquadrature

I tempi sono quelli del montaggio. Le azioni vere durano di più (consegna della mail, lettura dell'AI) e si tagliano.

| N | Tempo | Cosa si vede | Clic | Testo |
|---|---|---|---|---|
| 0 | 0,0-3,5 s | Apertura di atmosfera (vedi sezione 7). Nessuna interfaccia. | nessuno | "Segui una mail, dall'arrivo al pagamento." (titolo della scena del sito), in dissolvenza |
| 1 | 3,5-7,0 s | Outlook web, Posta in arrivo. In cima compare la mail di Marta Rossi, Rossi Srl: "Diffida Edilvetta, documenti", con l'allegato scan_0042.pdf. Si apre la mail. A destra il pannello INNOVALEX propone cliente e pratica. | 1: sulla mail nella lista | "Arriva la mail." |
| 2 | 7,0-11,5 s | Zoom morbido sul pannello: Cliente "Rossi Srl", Pratica "Rossi Srl c. Edilvetta", Assegna a "Paolo Neri", ore 1,5. Clic su Conferma. Compare la conferma di archiviazione. | 2: Assegna a; 3: Paolo Neri; 4: Conferma (il testo entra su questo clic) | "Un clic." |
| 3 | 11,5-18,5 s | Cartella della pratica (Clienti / Rossi Srl / Rossi Srl c. Edilvetta). In elenco la mail in PDF con il suo numero e, sotto, l'allegato con il nome nuovo. Zoom sulle due righe. In montaggio, per 2 secondi, un riquadro mostra "scan_0042.pdf" che diventa il nome nuovo (i due nomi sono presi dalle riprese vere). | 5: apertura della cartella o della scheda Documenti | "Il fascicolo si ordina." |
| 4a | 18,5-22,0 s | La scadenza trovata nel documento ("Risposta alla diffida", 15 giorni) viene proposta. Clic su Conferma. Stacco sul calendario con l'evento. | 6: Conferma della scadenza; 7: Calendario | "La pratica va avanti." |
| 4b | 22,0-26,0 s | Vista del collaboratore, Avv. Paolo Neri: la pratica assegnata, la cartella di lavoro con il riepilogo e i documenti. Stacco breve sulla pipeline: la scheda "Rossi Srl c. Edilvetta" con il suo nome. | 8: apertura della cartella di lavoro | resta "La pratica va avanti." |
| 5 | 26,0-32,0 s | Riepilogo della pratica: entra la riga "Diffida Edilvetta, documenti, 1,5 h, 225 €" e il totale passa da 3,5 h / 525 € a 5,0 h / 750 €. Poi la proforma e i due stati segnati dall'avvocato: Fatturata, Pagata. | 9: genera proforma; 10: segna fatturata; 11: segna pagata | "Il lavoro prende valore." |
| 6 | 32,0-35,0 s | Fondo blu notte, logo INNOVALEX, sotto la frase. | nessuno | "Tutto lo studio legale sotto il tuo controllo." |

Copertina: il fotogramma dell'inquadratura 2 un attimo prima del clic su Conferma, con il titolo "Segui una mail, dall'arrivo al pagamento."

## 3. Copione dei clic (previsto, da confermare in fase 2)

Preparazione fuori ripresa:
- Finestra 1: Outlook web sulla casella INNOVALEX@innovalexai.it, Posta in arrivo, pannello INNOVALEX aperto a destra, tema chiaro, lingua italiana.
- Finestra 2: dashboard, utente titolare.
- Finestra 3: dashboard, utente Paolo Neri (se esiste, vedi sezione 5).
- Mail di prova già scritta in bozza nella casella mittente.

Sequenza:
1. Fuori campo: parte la mail di prova.
2. Outlook: la mail compare in cima. **Clic 1** sulla mail. Pausa di 1 secondo sul pannello che propone cliente e pratica.
3. Pannello: **clic 2** su "Assegna a", **clic 3** su "Paolo Neri". Nel campo ore si scrive 1,5. **Clic 4** su "Conferma". Pausa sulla conferma di archiviazione.
4. Cartella della pratica: **clic 5** per aprirla. Pausa di 2 secondi sulle due righe nuove.
5. Scadenza proposta: **clic 6** su "Conferma". **Clic 7** su Calendario, pausa sull'evento.
6. Finestra di Paolo Neri: **clic 8** sulla cartella di lavoro, pausa sul riepilogo. Poi la pipeline.
7. Riepilogo della pratica, finestra del titolare: pausa sulla riga nuova e sul totale. **Clic 9** genera la proforma, **clic 10** la segna fatturata, **clic 11** la segna pagata. Pausa finale.

Tre punti che la prova deve chiarire:
- **"Un clic."** Se il pannello propone già anche il collaboratore, il gesto è davvero uno (solo Conferma). Se servono la scelta del collaboratore e le ore, li mostro così come sono, veloci, e il testo entra sul clic di Conferma.
- **Pipeline.** Mostro la scheda della pratica nella sua fase, con il collaboratore. Non sposto la fase: il cambio di fase manda l'avviso al cliente, e in questa storia la diffida l'abbiamo ricevuta, non inviata.
- **Proforma.** L'importo a schermo sarà quello che calcola il prodotto (750 € di onorari più eventuali cassa e IVA). La proforma non viene inviata.

## 4. Dati di prova (gli stessi nomi del sito)

| Dato | Valore |
|---|---|
| Studio | DEV, casella INNOVALEX@innovalexai.it |
| Chi riceve la mail | Avv. Sara Lombrici (sigla SL), come nelle grafiche del sito, se il nome dell'utente DEV si può cambiare dall'interfaccia (vedi domanda 2) |
| Collaboratore | Avv. Paolo Neri, Associate |
| Cliente | Rossi Srl. Contatto: Marta Rossi, con l'indirizzo della casella mittente |
| Pratica | Rossi Srl c. Edilvetta, recupero credito |
| Controparte | Edilvetta Srl (inventata, come sul sito) |
| Tariffa | 150 € l'ora |
| Attività già presenti | Esame del contratto d'appalto, 3,0 h, 450 €; Re: Contratto d'appalto, foto cantiere, 0,5 h, 75 €. Totale di partenza 3,5 h, 525 € |
| Attività della ripresa | Diffida Edilvetta, documenti, 1,5 h, 225 €. Totale finale 5,0 h, 750 € |
| Documenti già in cartella | Mandato professionale, Contratto d'appalto, Foto cantiere (tre file inventati, archiviati prima) |
| Scadenza | Risposta alla diffida, 15 giorni dal ricevimento |

**Mail di prova**
- Mittente: Marta Rossi, Rossi Srl.
- Oggetto: Diffida Edilvetta, documenti
- Testo (quello della grafica del sito): "Buongiorno Avvocata, le inoltro la diffida che Edilvetta ci ha mandato ieri. In allegato la scansione. Ci sentiamo per la risposta?"
- Allegato: scan_0042.pdf.

**Allegato scan_0042.pdf.** Lo preparo io in locale, con l'aspetto di una scansione: una pagina, lettera di Edilvetta Srl a Rossi Srl, datata il giorno prima delle riprese. Contesta ritardi nel cantiere, chiede il saldo e intima di rispondere "entro 15 giorni dal ricevimento". Indirizzi, importi e firmatario inventati, nessuna partita IVA.

**Numeri dei file.** Sul sito la mail è il numero 014 e la diffida il 015. Nel video i numeri saranno quelli che assegna il prodotto dopo i tre documenti già in cartella (probabilmente 004 e 005). Non forzo la numerazione.

## 5. Cosa serve sullo studio DEV per girare ogni scena

Non posso vederlo prima del tuo accesso. La prima cosa che faccio in fase 2 è controllare questi punti; se sai già la risposta, la prova è più corta.

| Scena | Serve | Se manca |
|---|---|---|
| 1, 2 | Pannello INNOVALEX installato in Outlook web sulla casella DEV | Senza pannello non si gira: va installato da te |
| 2 | Cliente, pratica e tariffa creabili dall'interfaccia | Mi fermo e te lo segnalo |
| 3 | Un posto dove si vede la cartella della pratica: la dashboard oppure OneDrive o SharePoint | Se è OneDrive o SharePoint, serve il tuo accesso anche lì nel profilo dedicato |
| 4a | Calendario nella dashboard (o in Outlook) | Mostro solo la conferma della scadenza |
| 4b | Un secondo utente collaboratore, "Paolo Neri", con una sua casella per ricevere l'avviso | Giro 4b dalla vista del titolare: assegnazione e carichi del team, senza la vista di Paolo |
| 4b | Pipeline per il recupero crediti con le sue fasi | Mostro la lista delle pratiche |
| 5 | Proforma generabile dal riepilogo, stati Fatturata e Pagata segnabili | Mi fermo al riepilogo e te lo segnalo |
| Tutte | Dati di prova vecchi che non compaiano in elenco (clienti e pratiche con nomi strani) | Uso filtri o ricerca per tenere a schermo solo Rossi Srl |
| Tutte | Possibilità di cancellare dall'interfaccia documenti e attività delle prove | Uso una pratica gemella per le prove e tengo pulita quella delle riprese |

Due attenzioni sugli invii veri:
- L'assegnazione manda l'avviso al collaboratore: la casella di Paolo Neri deve essere una casella di prova nostra.
- Il contatto di Rossi Srl ha l'indirizzo della casella mittente, che è nostra. Così un eventuale avviso al cliente non raggiunge nessuno fuori.

**Strumenti sul Mac (controllati il 2/12)**

| Strumento | Stato | Cosa faccio |
|---|---|---|
| Google Chrome | Installato | Lo uso con il profilo dedicato: con Chrome vero l'accesso Microsoft non viene bloccato come può succedere con il browser di prova |
| Playwright | C'è nel sito (1.59.1), ma solo come strumento di prova del sito | Lo installo a parte in `../video-innovalex/`, stessa versione. Il `package.json` del sito non cambia |
| ffmpeg | **Manca.** Quello dentro Playwright registra soltanto, non basta per montaggio, testi e MP4 | Serve dalla fase 3. Si installa con Homebrew, che c'è già (`brew install ffmpeg`, gratuito, fuori dal repo). Vedi domanda 7 |

## 6. Come arriva la mail di prova senza usare credenziali

| Opzione | Come funziona | Pro e contro |
|---|---|---|
| **A, consigliata: casella mittente dedicata** | Crei una casella gratuita (per esempio su outlook.com) con nome visualizzato "Marta Rossi" e fai tu l'accesso nel profilo Chrome dedicato. Io scrivo e invio la mail dall'interfaccia web con Playwright, tutte le volte che serve. | Nessuna password passa da me. Posso ripetere le prove da solo. A schermo si vede un mittente credibile. Costo zero. |
| B: casella condivisa o alias su innovalexai.it | Come A, ma dentro il vostro Microsoft 365, con nome visualizzato "Marta Rossi". | Niente account nuovi fuori. Il dominio del mittente è il vostro: si vede solo se si apre il dettaglio del mittente, che non inquadro. Da verificare se il prodotto tratta le mail interne come le altre. |
| C: la mandi tu a mano | Ti preparo il testo e l'allegato; la invii tu quando te lo chiedo. | Nessuna preparazione, ma ogni prova aspetta te e il mittente a schermo è il tuo. |

Scarto il collegamento Gmail di questa sessione: invierebbe dal tuo indirizzo personale, che finirebbe nelle riprese.

**Profilo Chrome dedicato.** Lo creo in `../video-innovalex/profilo-chrome/` (fuori dal repo). All'inizio della fase 2 apro io la finestra e tu fai l'accesso a: Outlook web (casella DEV), dashboard (titolare), dashboard di Paolo Neri in una seconda finestra se esiste, casella mittente. Io non digito e non leggo password o codici. Se una sessione scade mi fermo e ti chiedo di rientrare. A lavoro finito la cartella del profilo si cancella.

## 7. Apertura di atmosfera (0-3,5 s): tre opzioni

Un vincolo pesa sulla scelta: il video finale deve stare sotto 5 MB. Le schermate dell'interfaccia si comprimono molto bene; quattro secondi di ripresa dal vero pesano molto di più e tolgono qualità al resto.

| Opzione | Cosa si vede | Costo | Note |
|---|---|---|---|
| **1, consigliata: foto del sito, in locale** | La foto della prima schermata del sito (lo studio con la bilancia, `public/hero/`), con uno zoom lento e il titolo in sovrimpressione. | 0 € | Coerente con il sito, pesa poco, nessun servizio esterno. Non ci sono le mani sulla tastiera. |
| 2: clip generata con l'AI | Studio legale la mattina, mani sulla tastiera, schermo fuori fuoco (nessuna interfaccia finta). 4 secondi, servono di solito 5 o 6 tentativi. | Vedi sotto | Rischio di mani e tastiere innaturali. Pesa di più nel file finale. |
| 3: clip di archivio gratuita | Una ripresa dal vero da un archivio con licenza libera per uso commerciale (per esempio Pexels o Pixabay). Ti propongo tre clip e controllo la licenza di ognuna. | 0 € | Meno unica: la stessa clip può comparire in altri video. |

Costi dell'opzione 2, ricontrollati il 2/12/2026 sulle pagine ufficiali:
- **Google Veo 3.1 Fast via API:** 0,12 $ al secondo a 1080p, clip da 8 secondi (0,96 $ l'una). Sei tentativi costano circa 6 $. Non c'è livello gratuito: serve una chiave API con fatturazione attiva, che crei tu. Fonte: [prezzi Gemini API](https://ai.google.dev/gemini-api/docs/pricing).
- **Runway, piano Standard:** circa 15 $ per un mese (12 $ al mese se annuale), 625 crediti. Il modello Gen-4.5 costa 12 crediti al secondo e fa clip da 5 o 10 secondi: sei tentativi da 5 secondi sono 360 crediti, quindi un mese basta. I crediti non usati non passano al mese dopo; si disdice dopo il primo mese. Fonti: [piano Standard](https://help.runwayml.com/hc/en-us/articles/49191105352339-Standard-plan-details), [come funzionano i crediti](https://help.runwayml.com/hc/en-us/articles/15124877443219-How-do-credits-work).
- **Bloom, già collegato a questa sessione:** offre due modelli video (Seedance 2.5 e Gemini Omni Flash 1.2). Il costo dipende dai crediti del tuo spazio di lavoro, che non ho letto. Se ti interessa, controllo saldo e prezzo e te li riporto prima di generare qualsiasi cosa.

Non attivo niente senza il tuo ok.

## 8. Parole e nomi a schermo

- **"Report".** Sul sito la grafica del pannello mostra "Includi nel report", quindi è probabile che il pannello vero abbia la stessa voce. Nei testi che aggiungo io la parola non compare mai. Per l'interfaccia vera propongo di tenere quella voce fuori dall'inquadratura con lo zoom, dove si può (vedi domanda 4).
- **Solleciti, riconciliazione, funzioni non attive:** non le apro e non le inquadro. Se una voce di menu le nomina, la tengo fuori dall'inquadratura.
- **Nomi reali:** nessun dato di SCLN. A schermo solo Rossi Srl, Marta Rossi, Edilvetta, Sara Lombrici, Paolo Neri. In fase 3 controllo ogni fotogramma con testo.
- **Nome dello studio e dell'utente:** se a schermo compaiono "DEV" o il tuo nome, vedi domanda 2.

## 9. Domande per Federico

Per ognuna c'è la mia scelta di partenza: se va bene basta un ok.

1. **Mail di prova:** opzione A, casella gratuita con nome "Marta Rossi" creata da te. Va bene, o preferisci B o C?
2. **Nomi a schermo:** l'utente titolare e lo studio DEV come si chiamano nell'interfaccia? Se posso cambiarli dall'interfaccia uso "Avv. Sara Lombrici"; altrimenti tengo il nome fuori dall'inquadratura.
3. **Collaboratore:** sullo studio DEV esiste un secondo utente? Se no, puoi crearlo tu come "Paolo Neri" con una casella di prova, oppure giro la scena 4b dalla vista del titolare.
4. **"Includi nel report" nel pannello vero:** lo tengo fuori dall'inquadratura dove si può. Se non si può evitare, lo accetti come interfaccia del prodotto (come nella grafica del sito) o preferisci che lo copra in montaggio?
5. **Apertura:** opzione 1, foto del sito con zoom lento, a costo zero. Va bene, o vuoi provare una clip AI o di archivio?
6. **Cinque testi invece di quattro, e scadenza spostata nella scena 4:** confermi l'allineamento al sito?
7. **ffmpeg:** sul Mac manca. Posso installarlo con Homebrew all'inizio della fase 3? È gratuito e non tocca il repo.
