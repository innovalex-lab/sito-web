# Video "Come funziona": report di consegna

Data: 4 dicembre 2026. Tutto girato sul prodotto vero (studio DEV, casella INNOVALEX) e sulla demo. Nessun audio, 30 fotogrammi al secondo.

## File consegnati

Cartella: `video-innovalex/finale/` (copia in `docs/video-come-funziona/finale/` nel repo del sito).

| File | Formato | Durata | Peso |
|---|---|---|---|
| `come-funziona-completo.mp4` | H.264, 1920×1080 | 63,4 s | 4,5 MB |
| `come-funziona-completo.webm` | VP9, 1920×1080 | 63,4 s | 3,6 MB |
| `come-funziona-breve.mp4` | H.264, 1920×1080 | 27,5 s | 1,8 MB |
| `come-funziona-breve.webm` | VP9, 1920×1080 | 27,5 s | 1,9 MB |
| `come-funziona-quadrato.mp4` | H.264, 1080×1080 (LinkedIn) | 27,5 s | 1,3 MB |
| `copertina.jpg` | 1920×1080 | | 0,15 MB |
| `copertina-quadrata.jpg` | 1080×1080 | | 0,12 MB |

## Scene della versione completa

| Scena | Tempo | Testo | Cosa si vede |
|---|---|---|---|
| 0 | 0,0–3,6 s | nessuno | Foto della prima schermata del sito, zoom lento |
| 1 | 3,6–9,5 s | Arriva la mail. | Outlook: la mail non letta di Paolo Rossi, Rossi Srl, si apre con testo e allegati |
| 2 | 9,5–19,1 s | Un clic. | Pulsante INNOVALEX, pannello, scelta della pratica, assegnazione ad Avv. Sara Lombrici, Conferma |
| 3 | 19,1–34,5 s | Il fascicolo si ordina. | OneDrive: cartella del cliente, pratica, Mail, Allegati, Recap. Poi archivio email della demo |
| 4 | 34,5–39,2 s | Nessun termine dimenticato. | Pannello: scadenza del 17/12/2026 rilevata dal testo della mail, poi confermata |
| 5 | 39,2–48,0 s | La pratica va avanti. | Demo: scheda pratica, pipeline, cambio di fase, avviso al cliente |
| 6 | 48,0–58,5 s | Il lavoro prende valore. | Demo: riepilogo e proforma, fattura inviata, pagata, fascia "Dal lavoro all'incasso" |
| 7 | 58,5–63,4 s | Tutto lo studio legale sotto il tuo controllo. / Da un clic sulla mail al pagamento. | Logo su fondo crema |

La versione breve tiene le scene 1, 2 e 3 accorciate, un passaggio veloce di 4, 5 e 6 e la chiusura. Non ha la foto iniziale.

## Fotogrammi chiave

In `finale/fotogrammi/`:

1. `01-8s.jpg` Arriva la mail.
2. `02-14s.jpg` Un clic. (pannello con cliente e pratica)
3. `03-28s.jpg` Il fascicolo si ordina. (cartella Mail)
4. `04-37s.jpg` Nessun termine dimenticato. (scadenza confermata)
5. `05-46s.jpg` La pratica va avanti. (avviso al cliente)
6. `06-58s.jpg` Il lavoro prende valore. (proforma pagata)
7. `07-62s.jpg` Chiusura

In più `04-40s.jpg`: scheda pratica della demo (inizio scena 5).

## Controllo dei fotogrammi con testo

- Testi di scena: sei frasi più la chiusura, senza refusi, senza trattini lunghi.
- Indirizzo del mittente: compare sotto l'oggetto nel pannello, è coperto da una sfocatura che lo rende illeggibile. Controllato a piena risoluzione nelle tre versioni.
- Fuori inquadratura: "Includi nel report" e la nota con la parola "report" nel pannello, il messaggio finale del pannello che cita il report, i cinque collaboratori di prova, i solleciti della demo, l'avviso "Esito simulato, nessun invio reale" della demo.
- Nessun dato di SCLN. Nomi in video: Paolo Rossi, Rossi Srl, Edilvetta, Avv. Giulia Ferrandi, Avv. Sara Lombrici, Dott. Lorenzo Tessari (demo).

## Differenze tra prodotto e copione

1. **Arrivo della mail.** Il copione dice "arriva la mail". Si vede la mail non letta in cima alla lista che viene aperta, non il momento in cui entra in casella.
2. **Pratica non proposta.** Il pannello riconosce il cliente dal mittente ma la pratica va scelta a mano dal menu. Nel video si vede la scelta.
3. **Scadenza.** Il pannello rileva la data dal testo della mail (serve una data scritta) tra 7 e 16 minuti dopo l'arrivo. Dopo la conferma scrive "l'evento comparirà in calendario a breve". Venti minuti dopo la conferma nel calendario di Outlook del 17 dicembre non c'era ancora niente: la scena 4 mostra solo il pannello, senza calendario.
4. **Allegati non rinominati.** In `Allegati/` i file tengono il nome originale (`CCF_000123.pdf`, `IMG_2231.jpg`, `scan_0042.pdf`).
5. **Numerazione dei PDF delle mail.** Tre file partono con `001`, il quarto con `002`.
6. **Tempi di archiviazione.** La prima cartella della pratica è comparsa circa 40 minuti dopo la conferma, l'ultima mail in circa 2 minuti. Nel video il passaggio è un taglio.
7. **Ruolo.** Su DEV Avv. Sara Lombrici risulta "Managing Partner" (nel video si legge "Manag...").
8. **Avviso di assegnazione.** La mail di avviso alla collaboratrice è tornata indietro: la casella del secondo utente DEV non esiste. Non si vede nel video.
9. **Scene 5 e 6 dalla demo.** La demo ha dati suoi e non riceve quello che si fa nel pannello: il titolo della pratica in demo è più lungo di quello su DEV.
10. **OneDrive in tema scuro.** Le riprese della scena 3 sono con il tema scuro di OneDrive, com'era impostato.

## Cose da cambiare nella demo

1. Titolo della pratica: "Rossi Srl c. Edilvetta Costruzioni Spa: recupero credito forniture" contro "Rossi Srl c. Edilvetta" usato su DEV. Uniformare.
2. Solleciti: compaiono in dashboard, elenco proforma e dettaglio proforma. Sono stati tenuti fuori inquadratura.
3. Avviso "Esito simulato, nessun invio reale" dopo ogni invio: tenuto fuori con tagli e ritagli. Per un video senza ritagli andrebbe disattivabile.
4. Scheda pratica, sezione Scadenze: "07 dic 2026 · termine · Da confermare nel pannello". Non coincide con la scadenza del video (17/12/2026, confermata). Non usata.
5. La ricerca dell'archivio email non filtra scrivendo: funziona solo il menu "Tutti i clienti".

La demo non è stata modificata. Dopo le riprese è stata riportata allo stato iniziale con "Ripristina demo".

## Modifiche fatte su DEV

Tutte dall'interfaccia del prodotto.

0. Utente collegato rinominato "Avv. Giulia Ferrandi" (lo ripristina Federico).
1. Secondo utente rinominato "Avv. Sara Lombrici" (era "Federico Garau", Managing Partner).
2. Indirizzo del mittente staccato da Alfa SpA e agganciato a Rossi Srl.
3. Cliente "Rossi Srl" creato.
4. Pratica "Rossi Srl c. Edilvetta" creata.
5. Mail di prova del 3/12 delle 15:02 e 15:09 confermate sulla pratica. Quella delle 14:26 è rimasta non confermata, come chiesto.
6. Mail di prova del 3/12 delle 18:49 (con la data nel testo) confermata il 4/12 alle 8:00, assegnata ad Avv. Sara Lombrici.
7. Scadenza del 17/12/2026 confermata dal pannello.
8. Cartelle create dal prodotto in OneDrive sotto `STUDIO/Avv. Giulia Ferrandi/` e `STUDIO/Avv. Sara Lombrici/`.
9. Vista di Outlook: filtro "Da leggere", gruppi vecchi chiusi, stato letto di alcune mail di prova.
10. OneDrive: colonna "Nome" allargata.

## Ancora da fare

- Ripristino di DEV e cancellazione di `profilo-chrome/`: in attesa dell'ok di Federico sul video, perché dopo la cancellazione ogni nuova ripresa richiede di rifare gli accessi.
- Inserimento nel sito: richiesta separata.
