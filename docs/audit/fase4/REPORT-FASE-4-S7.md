# Fase 4, sessione 7: via le etichette da template

Data: 28/11/2026. Ramo: rifacimento-sito. Commit di partenza: ce06ea9. Niente pubblicazione, niente merge su main.

Solo due cose cambiano: la linea oro davanti alle etichette e le etichette sopra i titoli. Testi, titoli, colori, griglia, lastre e animazioni restano come prima.

## 1. In breve

1. **Linea oro.** Tolta ovunque, desktop e telefono, insieme al CSS che la disegnava (`::before` di `.etichetta`, `.eroe-marchio`, `.cr-etichetta`, `.caso-cliente` in `src/styles/storia.css`). Le etichette che restano partono 44 px più a sinistra, sul bordo della colonna: erano la linea (2rem) più lo spazio dopo (0,75rem).
2. **Etichette sopra i titoli.**
   - **Tolte (13):** "INNOVALEX" nella prima schermata, "Il problema", "Giornata tipo", "Timeline dello spreco", "Calcolatore ROI", "Come Funziona INNOVALEX", "Tre sistemi", "La piattaforma", "In sintesi", "Sicurezza e compliance", "Risultati reali", "Prima Call", "FAQ". Tolti anche i dati che le contenevano in `src/content/storia.ts`.
   - **Restano (5), senza linea e con lo stile di prima:** "Ordine Operativo", "Visibilità Economica", "Governance Operativa", "SCLN Legal Network" e "Risultato" nel calcolatore.
   - **Spazio:** il titolo prende il posto dell'etichetta e non resta nessun vuoto. Nelle sezioni con una colonna a destra, cioè il modulo e le domande frequenti, il titolo ora parte alla stessa altezza della colonna destra; il modulo e l'elenco delle domande non si muovono. Nella prima schermata il blocco di testo è centrato in verticale: senza l'etichetta il titolo sale di circa 17 px e i numeri sotto lo seguono.
   - **Ancore del menu:** invariate, perché sono gli id delle sezioni e nessuno stava sulle etichette.
   - **Confronto dei testi:** nel piano e nello script di confronto le etichette tolte sono marcate `[-28/11]`.

## 2. Schermate, prima e dopo

A sinistra prima (ce06ea9), a destra dopo. Movimento ridotto.

### Problema

| 1440 px | 390 px |
|---|---|
| ![Problema, prima e dopo, 1440](s7/problema-1440.jpg) | ![Problema, prima e dopo, 390](s7/problema-390.jpg) |

### Tre sistemi

| 1440 px | 390 px |
|---|---|
| ![Tre sistemi, prima e dopo, 1440](s7/sistemi-1440.jpg) | ![Tre sistemi, prima e dopo, 390](s7/sistemi-390.jpg) |

### Visibilità Economica (etichetta che resta, senza linea)

| 1440 px | 390 px |
|---|---|
| ![Visibilità Economica, prima e dopo, 1440](s7/visibilita-economica-1440.jpg) | ![Visibilità Economica, prima e dopo, 390](s7/visibilita-economica-390.jpg) |

## 3. Confronto pixel

Ho confrontato la pagina intera prima (ce06ea9) e dopo, a 1440, 1280, 1024 e 390 px, con movimento ridotto e con lo stesso metodo della sessione 6: righe di pixel allineate con un diff, così lo spostamento verticale non conta, e altezze fissate dove cambiano.

| Dove | Cosa cambia |
|---|---|
| Prima schermata | etichetta "INNOVALEX" tolta; titolo, testo, pulsante e numeri salgono insieme (blocco centrato) |
| Problema, Calcolatore, Come funziona, Tre sistemi, Tutto lo studio, Riepilogo, Compliance, Risultati reali, Form, FAQ | intestazione di sezione: via l'etichetta, il titolo sale; differenze di un pixel nelle righe del testo introduttivo per lo spostamento non intero |
| Problema | anche le intestazioni di Giornata tipo e Timeline dello spreco |
| Calcolatore ("Risultato"), tre sistemi, caso SCLN | etichetta senza linea, 44 px più a sinistra |
| Form e FAQ, da 1024 px | le righe dove il titolo a sinistra affianca il modulo e le domande a destra. Modulo ed elenco delle domande sono nella stessa posizione di prima: misurato, 180 px e 1246 px dall'inizio della sezione a 1440, uguali prima e dopo |

Nessuna differenza in lastre, scena, voci, leve, corpo del calcolatore, giro guidato, modulo, domande e piè di pagina.

Il test automatico a 390 (`scripts/prove-home.mjs`) controlla 445 elementi fuori da Problema e dalle quattro immagini del giro, contro il riferimento del commit 4add0b1:
- stessa posizione orizzontale, stessa misura, stesse righe;
- la pagina sale solo subito dopo un'etichetta tolta (10 punti);
- le cinque etichette rimaste sono 44 px più a sinistra.

## 4. Verifiche

| Verifica | Esito |
|---|---|
| `node scripts/prove-home.mjs` a 1440, 1280, 1024 e 390, con e senza movimento ridotto | 844 su 844 |
| Nessuna linea decorativa (nuova prova sul DOM, a ogni larghezza): nessun `::before` o `::after` alto al massimo 2 px e largo come un trattino in oro, e nessuna etichetta con uno pseudo-elemento visibile | verde. Sulla pagina di prima la stessa prova trova le linee |
| Etichette (prova aggiornata): nessun titolo di sezione con un'etichetta sopra (11 titoli); restano solo le cinque previste, in oro | verde |
| Intestazioni in colonna (prova della sessione 6, aggiornata): il titolo è il primo elemento dell'intestazione | verde |
| `node scripts/verifica-uguali.mjs` | "Nessuna differenza." Elenca a parte le 13 etichette tolte il 28/11, e per le 8 che erano [=] controlla che fossero il testo di main. Sulla pagina di prima segnala tutte e 13 come ancora presenti |
| Trattino lungo nelle righe aggiunte | nessuno |

Aggiornati solo i test sulle etichette: prima schermata (la misura ora parte dal titolo), etichette sopra i titoli, intestazioni in colonna, etichette nuove del 28/11, impaginazione a 390.

## 5. Altri segni da template trovati da unslop-ui (non corretti)

unslop-ui ha letto la pagina costruita a 1440 e 390 px. Il file di gusto del progetto (`.unslop-ui/taste.md`) vieta punti esclamativi, numeri decorativi 01/02/03, frecce dopo i link, prezzi e Tavolo Fondatori: nessuno di questi è nella pagina. Non ho corretto nulla: ogni voce è una proposta da decidere.

1. **Barra oro sul bordo della scheda Scadenze (U24).**
   - **Dove:** `src/styles/sezioni.css:629`, `.mini-scadenza { border-left: 3px solid var(--oro) }`.
   - **Il segno:** è il segno da template più riconoscibile, ed è anche l'unica segnalazione del rilevatore impeccable.
   - **Perché c'è:** riprende la scheda vera del pannello, richiesta da Federico (riferimento 14b).
   - **Proposta:** se il prodotto la tiene, resta qui; se no, bordo sottile tutto intorno.
2. **Titoli in due frasi brevi (U8 e unslop 9).**
   - **Esempi:**
     - "Il tempo c'è. Sta finendo nel posto sbagliato."
     - "Meno lavoro manuale. Più lavoro fatturato."
     - "Non una demo. Un cliente reale, con numeri reali, su flussi reali." (anche regola del tre)
     - "La Compliance non è un dettaglio. È la condizione per lavorare con uno studio legale."
     - nel testo del calcolatore, "La domanda vera non è quanto costa INNOVALEX. È quanto ti sta già costando non averlo."
   - **Vincolo:** sono testi [=] di main.
   - **Proposta:** se Federico vuole toccarli, una frase sola che dica il fatto. Per esempio "Un cliente reale: SCLN Legal Network, con i suoi numeri."
3. **Un sottotitolo sotto quasi ogni titolo (U3).**
   - **Il caso più chiaro:** sotto "Domande frequenti", "Le domande reali che ogni studio fa, con risposte dirette, non rassicuranti." Non aggiunge un fatto.
   - **Proposta:** toglierlo.
   - Gli altri testi introduttivi aggiungono informazioni e reggono.
4. **Maiuscole a inizio parola (unslop 17).**
   - **Nel menu:** "Il Problema", "Calcola il Tuo Costo", "Come Funziona", "Risultati Reali".
   - **Nei testi:** "La Compliance", "Infrastruttura Operativa", "il tuo Studio Legale".
   - **Proposta:** maiuscola solo all'inizio ("Calcola il tuo costo"). I nomi dei tre sistemi restano con la maiuscola.
5. **Le cinque etichette rimaste sono in maiuscolo spaziato.**
   - **Il segno:** è lo stile tipico delle etichette generate.
   - **Proposta:** stesso corpo e stesso oro, senza maiuscolo e senza spaziatura ("Visibilità Economica", "Risultato").
6. **Tre numeri alla pari nella prima schermata (U23, solo segnalazione).**
   - **Dove:** "€66.000 /anno", "440h", "Dentro Outlook" hanno lo stesso peso.
   - **Proposta:** dare il peso al numero che la pagina vuole far ricordare (probabilmente i 66.000 €) e meno agli altri due.
7. **Punto medio tra due dati nella lastra delle pratiche (U6).**
   - **Dove:** "Sara Lombrici · 5,0 h" (`.pp-meta`).
   - **Proposta:** dentro un'immagine del prodotto è accettabile; se il prodotto mostra i due dati in colonne separate, seguire quello.

Lasciati di proposito:
- **La sfumatura sopra la foto della prima schermata:** serve alla leggibilità.
- **Le strisce delle ore stimate:** dicono "stimato".
- **I numeri di protocollo 011-014 nella cartella:** sono dati del file.
- **L'interruttore del font dei titoli:** compare solo fuori produzione.

## 6. Cosa ha fatto unslop-ui

Ho caricato la skill all'inizio, come chiesto.
- **Applicata ai due punti del brief:** U1, etichette sopra i titoli, e il trattino decorativo.
- **Usata per la lettura della pagina:** maiuscole, frasi a scatti, sottotitoli, punti medi, numerazioni, frecce, punti esclamativi, barre laterali, pallini, sfumature, emoji.

Non ho applicato nessuna correzione oltre ai due punti.

## 7. File toccati

- **Componenti:** `Eroe`, `Problema`, `Calcolatore`, `ComeFunziona`, `Sistemi`, `Studio`, `Riepilogo`, `Risultati`, `Diagnosi` (solo la riga dell'etichetta e gli import rimasti senza uso).
- **Dati:** `src/content/storia.ts`, tolti i campi delle etichette tolte.
- **Stili:** `src/styles/storia.css`, via la linea, lo stile della vecchia etichetta della prima schermata e il suo margine sopra il titolo.
- **Piano e prove:** `docs/PIANO-STORYLINE.md` (righe `[-28/11]`), `scripts/verifica-uguali.mjs` (etichette tolte), `scripts/prove-home.mjs` (test sulle etichette e controllo delle linee).
- **Non toccati:** main, impostazioni Vercel, App/sito-web, `api/`, i due file `eval "$(ssh-agent -s)"`.
