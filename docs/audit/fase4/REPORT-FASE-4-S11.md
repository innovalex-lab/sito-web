# Fase 4, sessione 11: nuovo posizionamento, il controllo economico al centro

Data: 29/11/2026. Ramo: rifacimento-sito. Niente pubblicazione, niente merge su main.

**Commit di partenza: 85fb87f** (sessione 10). **Commit del lavoro: 76f943f.**

## 1. In breve

1. **Prima schermata:**
   - H1 e sottotitolo nuovi;
   - title, meta description, Open Graph e Twitter nuovi;
   - pulsanti, numeri, nota, foto e impaginazione invariati.
2. **Ordine nuovo della pagina.** La Visibilità Economica viene subito dopo Come funziona ed è la sezione principale. "Una sola infrastruttura" esce.
3. **Visibilità Economica:**
   - quattro leve nuove;
   - sotto, il ciclo "Dal lavoro all'incasso, in automatico." con cinque passaggi e la lastra della fattura che avanza fino a "Riconciliata";
   - il pulsante "Prenota l'analisi gratuita" chiude la sezione.
4. **"E intanto lo studio si mette in ordine.":**
   - contiene Documenti, Ordine Operativo e Governance Operativa;
   - Governance non ha più "Pipeline delle pratiche" e non ha più il pulsante.
5. **Calcolatore:** Visibilità Economica viene prima ed è selezionata alla partenza al 50%. Ordine Operativo è all'8%, Governance Operativa al 7%. Il risultato di partenza resta 165.000 €.
6. **Altri testi aggiornati:** Tutto lo studio (blocco dei soci), Riepilogo (Fatturato primo, testo nuovo) e FAQ (due risposte nuove e una domanda nuova).
7. **funzioni.ts:**
   - sei funzioni attive nuove;
   - tre funzioni in rilascio: solleciti, avvisi di insoluto, riconciliazione;
   - ogni frase nuova è collegata alle sue funzioni.
8. **Verifiche:**
   - prove Playwright: 1019 su 1019, a 1440, 1280, 1024 e 390, con e senza movimento ridotto;
   - confronto dei testi: verde, nessuna differenza;
   - JS invariato;
   - LCP mobile 2,04 s;
   - CLS 0 a 1440 e 0,007 a 390.

## 2. Pagina intera, prima e dopo

| | Prima (85fb87f) | Dopo |
|---|---|---|
| 1440 | ![](s11/pagina-1440-prima.jpg) | ![](s11/pagina-1440-dopo.jpg) |
| 390 | ![](s11/pagina-390-prima.jpg) | ![](s11/pagina-390-dopo.jpg) |

Lunghezza della pagina:

| | Prima | Dopo | Differenza |
|---|---|---|---|
| 1440 | 20.608 px | 21.018 px | +410 px |
| 1024 | 19.271 px | 19.798 px | +527 px |
| 390 | 24.202 px | 25.489 px | +1.287 px |

La pagina si allunga per il ciclo economico: titolo, lastra della fattura e cinque passaggi. "Una sola infrastruttura" e la voce Pipeline, che escono, accorciano meno di quanto il ciclo aggiunga.

## 3. Prima schermata

| 1440 prima | 1440 dopo |
|---|---|
| ![](s11/prima-schermata-1440-prima.jpg) | ![](s11/prima-schermata-1440-dopo.jpg) |

| 390 prima | 390 dopo |
|---|---|
| ![](s11/prima-schermata-390-prima.jpg) | ![](s11/prima-schermata-390-dopo.jpg) |

**Testi:**

- H1: "Recupera il fatturato che il tuo studio oggi non vede."
- Sottotitolo: "INNOVALEX trasforma la posta e il calendario in ore, valore e margine per ogni cliente, pratica e socio, fino alla fattura e all'incasso. Il controllo di gestione dei grandi studi, senza timesheet."
- Title: "INNOVALEX | Controllo di gestione per studi legali, senza timesheet"
- Meta description: "Recupera il fatturato che il tuo studio non vede: ore, valore e margine per cliente, pratica e socio, dalla posta fino all'incasso. Senza timesheet."

**Open Graph e Twitter.** Usano gli stessi title e description, con l'immagine di main (`/assets/innovalex-social.png`). Prima nel rifacimento mancavano: ora ci sono, come su main.

**Una correzione di contrasto, solo a 1440 e oltre:**

- **Perché.** L'H1 nuovo va su tre righe, quindi i tre numeri scendono sulla scrivania illuminata della foto. "lavori dalla posta che usi già" arrivava a 3,66:1.
- **La correzione.** La velatura resta fitta (0,84) fino al 60% della larghezza invece di scendere a 0,74 al 50%.
- **Il risultato.** Ora il testo sulla foto è sopra 4,5:1 in ogni punto. La parte destra della foto, con la bilancia, resta chiara come prima.
- **Cosa non cambia.** Foto e impaginazione sono invariate. Sotto i 1440 px la velatura non cambia.

## 4. Visibilità Economica e ciclo economico

| 1440 prima | 1440 dopo |
|---|---|
| ![](s11/visibilita-1440-prima.jpg) | ![](s11/visibilita-1440-dopo.jpg) |

| 390 prima | 390 dopo |
|---|---|
| ![](s11/visibilita-390-prima.jpg) | ![](s11/visibilita-390-dopo.jpg) |

**Cosa resta invariato:**

- etichetta, titolo e testo;
- la scena del valore;
- la posizione delle leve: quattro in fila da 1280 px, 2 x 2 tra 768 e 1279, in colonna sotto.

**Le quattro leve** hanno i testi esatti del brief. La terza, "Quanto vale e quanto costa ogni persona.", è marcata [29/11] con il testo di main come "era". Le altre sono [+29/11].

**Il titolo diventa un H2.** Prima era un H3 dentro i tre sistemi, adesso è il titolo della sua sezione, e le leve diventano H3. Sopra i 1024 px il corpo era già quello degli H2. Sotto i 1024 px passa da 22 a 28 px, come gli altri H2: altrimenti la gerarchia era rotta, perché l'H3 del ciclo era grande quanto il titolo. Il titolo della fascia Documenti resta a 22 px.

**Il ciclo:**

- **Testi.** H3 "Dal lavoro all'incasso, in automatico." e il testo esatti del brief.
- **Cinque passaggi.** Report, Proforma, Fattura, Solleciti, Incasso. Ognuno ha una cifra piccola in oro chiaro, un titolo in serif 600 e il testo.
- **Disposizione.** In fila su una riga da 1280 px, in colonna sotto.
- **Titoli dei passaggi.** Sono paragrafi e non H4. Un H4 a 20 px sarebbe stato grande quanto l'H3 delle leve, e la prova della gerarchia lo segnala.

**La lastra della fattura:**

- **Dati.** Rossi Srl · Fattura 2026/118 · 3.750 €, con la pratica Rossi Srl c. Edilvetta.
- **Cinque stati, ognuno con una nota:**
  - Proforma, "Dal report di novembre";
  - Emessa, "Inviata a Rossi Srl";
  - Sollecito inviato, "Scadenza superata da 7 giorni";
  - Pagata, "Bonifico di 3.750 € ricevuto";
  - Riconciliata, "Abbinata all'estratto conto".
- **In alto** una pastiglia mostra lo stato del momento. È oro per il sollecito e verde da Pagata in poi.
- **Animazione.** Una sola, quando la lastra entra nello schermo:
  - prima si vede solo la proforma;
  - poi gli stati si segnano uno dopo l'altro, ogni 0,45 s, e la linea che li unisce si riempie;
  - dura circa 2,2 s in tutto;
  - solo transform e opacity, con una curva senza rimbalzo;
  - nessuno script in più: usa lo stesso `data-entra` delle altre scene.
- **Con movimento ridotto** si vede subito lo stato finale: "Riconciliata", cinque stati segnati. Lo stesso vale senza JavaScript.
- **Telefono.** Il testo più piccolo è a 11 px reali o più (prova a 390). Sotto i 480 px la nota va sotto il nome dello stato.

**Pulsante.** "Prenota l'analisi gratuita" chiude la sezione a ogni larghezza. Prima, sotto i 1024 px, era nascosto.

## 5. "E intanto lo studio si mette in ordine."

| 1440 prima ("Una sola infrastruttura") | 1440 dopo |
|---|---|
| ![](s11/sistemi-1440-prima.jpg) | ![](s11/sistemi-1440-dopo.jpg) |

| 390 prima | 390 dopo |
|---|---|
| ![](s11/sistemi-390-prima.jpg) | ![](s11/sistemi-390-dopo.jpg) |

**Struttura:**

- H2 e testo esatti del brief;
- sotto, nell'ordine: la fascia Documenti (invariata, con l'etichetta Ordine Operativo), "Ogni email al posto giusto." (invariato) e Governance Operativa.

**Governance:**

- "Pipeline delle pratiche" non c'è più;
- le tre voci restanti stanno su tre colonne da 1024 px (dal brief: da 1280; con tre voci la fila da tre parte già da 1024, come per Ordine Operativo);
- il pulsante alla fine non c'è più.

**Nessuna linea tra Ordine e Governance.** Con l'uscita della Visibilità Economica, Ordine e Governance sono diventati adiacenti. Ho tolto il bordo superiore di Governance, altrimenti sarebbe comparsa una linea oro tra i due.

## 6. Calcolatore

| 1440 prima | 1440 dopo |
|---|---|
| ![](s11/calcolatore-1440-prima.jpg) | ![](s11/calcolatore-1440-dopo.jpg) |

| 390 prima | 390 dopo |
|---|---|
| ![](s11/calcolatore-390-prima.jpg) | ![](s11/calcolatore-390-dopo.jpg) |

**Sistemi e percentuali:**

- **Ordine e quote.** Visibilità Economica 50%, Ordine Operativo 8%, Governance Operativa 7%. Il massimo resta 65%.
- **Partenza.** Alla partenza è selezionata la Visibilità Economica: 165.000 €, come prima.
- **Ipotesi.** "Ipotesi prudente: metà delle ore che oggi perdi sulla posta torna nel report e diventa fattura."

**Accanto a ogni sistema** resta la formula uniforme "recupera il 50% delle ore perse". Ho provato "…delle ore perse, che tornano nel report", ma andava a capo in modo diverso da una voce all'altra. Il senso del 50% lo spiega già la frase dell'ipotesi.

**Correzione dell'articolo.** Prima c'era "recupera il 8%". Ora è "recupera l'8%".

**/api/roi-lead:**

- stessi campi e stesso formato;
- `modulo_simulato` segue l'ordine della pagina: "VISIBILITÀ ECONOMICA, ORDINE OPERATIVO, GOVERNANCE OPERATIVA";
- nel form, selectedFeatures è "Visibilità Economica, Ordine Operativo, Governance Operativa".

## 7. Tutto lo studio, Riepilogo, FAQ

- **Tutto lo studio.** "Valore per socio e collaboratore" ha il testo "Per ogni persona: pratiche, ore, valore generato e costo interno."
- **Riepilogo.**
  - L'ordine è Fatturato, Tempo, Organizzazione.
  - Il testo del Fatturato è quello del brief.
- **FAQ.**
  - Due risposte sono nuove: "Dobbiamo cambiare gestionale?" e "Posso preparare la parcella direttamente dal report?".
  - "I collaboratori si sentiranno controllati?" è una domanda nuova, subito dopo "L'AI decide al posto dell'avvocato?".

## 8. Funzioni e avvisi di anteprima

**In `src/content/funzioni.ts`, con fonte "Federico, 29/11/2026":**

- **Attive:**
  - calendario con eventi valorizzati;
  - report per cliente e pratica;
  - proforma;
  - fatturazione;
  - costo orario interno di soci e collaboratori;
  - valore e costo per persona.
- **In rilascio:**
  - solleciti automatici ai clienti che non pagano;
  - avvisi di insoluto;
  - riconciliazione bancaria degli incassi.

La verifica guarda anche le FAQ, ora collegate alle loro funzioni.

**Nell'anteprima** il riquadro degli avvisi elenca 20 voci:

- i tre numeri SCLN da confermare;
- 17 frasi che citano una delle tre funzioni in rilascio:
  - il sottotitolo e la meta description (incasso, quindi riconciliazione);
  - il ciclo: titolo, testo, i passaggi Solleciti e Incasso, la lastra;
  - il blocco Fatturato del riepilogo;
  - la FAQ sulla parcella.

Nessun'altra funzione dà avvisi.

**Attenzione:** la regola non cambia, quindi **in produzione la build si ferma** finché Federico non segna attive le tre funzioni in rilascio. Il sottotitolo e la meta description, per come sono scritti ("fino alla fattura e all'incasso"), contano anche loro.

## 9. Confronto dei testi

`node scripts/verifica-uguali.mjs`: nessuna differenza. Lo script ora riconosce anche le righe "Testo tolto" e "Voce tolta" del piano.

- **Testi modificati: 18.**
  - 25/11: 4.
  - 26/11: 1.
  - 28/11: 1.
  - 29/11: 12, tra cui H1, sottotitolo e la leva "Quanto vale e quanto costa ogni persona".
- **Testi nuovi [+29/11]: 42** (40 elementi). Sono le leve, il ciclo, "E intanto…", il riepilogo, Tutto lo studio e le FAQ, più quelli della sessione 10.
- **Testi tolti [-29/11]:**
  - l'apertura "Una sola infrastruttura. Tre risultati che cambiano come lavori." con il suo testo;
  - la voce "Pipeline delle pratiche".
- **Risposte brevi.** "No." e "Sì." esistono già su main come frasi a sé. Lo script non le conta più come testi "già su main", perché sotto le 3 lettere il controllo non ha senso.

## 10. Misure

| | Prima | Dopo | Soglia |
|---|---|---|---|
| JS (gzip) | 3,3 KB + 2,2 in linea | 3,3 KB + 2,2 in linea | +3 KB al massimo |
| LCP mobile (4G, CPU 4x, mediana di 3) | 1,95 s | 2,04 s | sotto 2,5 s |
| LCP desktop | 0,12 s | 0,14 s | |
| CLS 1440 / 390 | 0 / 0,009 | 0 / 0,007 | sotto 0,1 |
| Fotogrammi oltre 20 ms, CPU 4x, 1440 | 0 su 589 | 2 su 605 (p95 10,1 ms) | 60 fps |
| Fotogrammi oltre 20 ms, CPU 4x, 390 | 1 su 618 | 1 su 671 (p95 9,9 ms) | 60 fps |

**Fotogrammi.** Lo scorrimento resta a 60 fps: il 95% dei fotogrammi sta sotto 10,1 ms. Un primo giro a 1440 aveva dato 5 fotogrammi lenti, il secondo 2. Sono isolati e cadono nel tratto delle due lastre inclinate, Visibilità e fattura.

**Altri controlli:**

- contrasti sopra soglia ovunque, compresa la prima schermata a 1440 (vedi sezione 3);
- il rilevatore di impeccable non trova nulla nei file nuovi e cambiati.

## 11. Prove

`node scripts/prove-home.mjs`: **1019 su 1019** (erano 973).

**Prove nuove o aggiornate:**

- **Prima schermata.** H1, sottotitolo, title, meta description, e Open Graph e Twitter uguali al title e alla description.
- **Ordine delle sezioni:**
  - Visibilità dopo Come funziona;
  - FAQ in fondo;
  - "Una sola infrastruttura" assente.
- **Visibilità Economica:**
  - quattro leve esatte, nelle posizioni di sempre;
  - il ciclo con cinque passaggi esatti, in fila da 1280 e in colonna sotto;
  - il pulsante alla fine.
- **Fattura:**
  - con movimento ridotto, stato finale subito: "Riconciliata", cinque stati segnati, linea piena, testo a 11 px o più sul telefono;
  - senza movimento ridotto, a 1440 e 390:
    - prima dell'ingresso solo la proforma;
    - poi una sola animazione, solo transform e opacity, senza rimbalzo, fino a "Riconciliata".
- **"E intanto…":**
  - titolo e testo esatti;
  - Documenti, Ordine e Governance in quest'ordine;
  - Governance con tre voci in una riga e senza Pipeline;
  - nessun pulsante.
- **Calcolatore:**
  - Visibilità prima e selezionata;
  - 50%, 8% e 7%, 165.000 € alla partenza;
  - ipotesi nuova;
  - payload nel formato di main.
- **Testi nuovi:**
  - riepilogo con Fatturato primo e il testo nuovo;
  - Tutto lo studio;
  - FAQ: le sei domande con le risposte esatte e la nuova al suo posto.
- **Avvisi di anteprima.** I tre SCLN più le tre funzioni in rilascio, e nessun'altra funzione.
- **Etichette.** L'etichetta "Visibilità Economica" sopra il suo H2 è ammessa: è il nome del sistema, c'era già.

**Impaginazione a 390.** Il riferimento ora è la sessione 10: `scripts/riferimenti/impaginazione-390-85fb87f.json`. Il vecchio file 070c15e è tolto. Fuori dalle parti cambiate, ogni elemento ha la stessa posizione orizzontale, la stessa misura e le stesse righe. La tolleranza sullo "scalino" dopo una parte esclusa ora è di 8 px invece di 1: la riga di un titolo può cominciare qualche pixel sopra il fondo della sezione precedente, per l'interlinea.

## 12. Video dello scorrimento

- 1440: https://raw.githubusercontent.com/innovalex-lab/sito-web/76f943f83694314e964f9a9639e2448ada5fbde7/docs/audit/fase4/s11/scorrimento-1440-dopo-s11.webm
- 390: https://raw.githubusercontent.com/innovalex-lab/sito-web/76f943f83694314e964f9a9639e2448ada5fbde7/docs/audit/fase4/s11/scorrimento-390-dopo-s11.webm

## 13. Note per Federico

- **3.750 €.** Nella scena del valore, 3.750 € è il totale del mese di Sara Lombrici. La pratica Rossi Srl c. Edilvetta vale 1.050 €. La fattura del ciclo usa 3.750 €, come chiesto: un lettore attento può notare che coincide con il totale del mese e non con la pratica Rossi. Se vuoi, si può cambiare l'importo o il cliente della fattura.
- **Funzioni in rilascio.** Prima di pubblicare servono:
  - le tre funzioni (solleciti, avvisi di insoluto, riconciliazione) segnate attive in `funzioni.ts`;
  - oppure i testi da cambiare.
- **Menu.** Invariato: Il Problema, Calcola il Tuo Costo, Come Funziona, Risultati Reali, FAQ. Le ancore #visibilita-economica e #sistemi esistono, se vuoi aggiungere una voce.
