# Fase 4, sessione 12: il filo del fatturato

Data: 29/11/2026. Ramo: rifacimento-sito. Niente pubblicazione, niente merge su main.

**Commit di partenza: aff8a19** (report della sessione 11). Nessuna modifica a mano dopo la sessione 11: lo stato era pulito. **Commit del lavoro: 2a92184.**

## 1. In breve

Il filo: ogni parte di INNOVALEX recupera fatturato, in due modi. Il lavoro che fai e non segni entra nel report; il lavoro manuale lo fa INNOVALEX.

1. **Prima schermata:**
   - H1 e sottotitolo nuovi;
   - meta description e Open Graph nuovi; title invariato;
   - a 390 × 844 i due pulsanti si vedono senza scorrere, senza bisogno di ridurre gli spazi.
2. **Problema.** La timeline ha il titolo nuovo e sette orari. Escono 8:42 e 10:04.
3. **Visibilità Economica:**
   - il meccanismo (Includi, Stima, Conferma) prende il posto della leva "Niente timesheet.";
   - la scheda piccola della scena diventa la richiesta di conferma del prodotto;
   - restano tre leve;
   - il ciclo diventa "Dal report all'incasso", con Report e Proforma nuovi.
4. **Passaggio alla parte organizzativa.** Non c'è più la fascia crema a sé. Il titolo e il testo nuovi aprono la fascia Documenti, sullo stesso fondo. Dopo il blu ci sono due fondi, non tre.
5. **Riepilogo e FAQ:** il testo del blocco Fatturato e la risposta sulla parcella sono nuovi.
6. **funzioni.ts:** stima AI delle ore, conferma prima del report e invio automatico della proforma sono attive.
7. **Verifiche:**
   - prove Playwright: 1043 su 1043, a 1440, 1280, 1024 e 390, con e senza movimento ridotto;
   - confronto dei testi: nessuna differenza;
   - JS invariato;
   - LCP mobile 2,19 s;
   - CLS 0 a 1440 e 0,005 a 390.

**Nota.** Nel piano non c'era una sezione "Il filo conduttore". L'ho aggiunta in docs/PIANO-STORYLINE.md con il testo del brief, prima di "Principio".

## 2. Pagina intera, prima e dopo

| | Prima (aff8a19) | Dopo |
|---|---|---|
| 1440 | ![](s12/pagina-1440-prima.jpg) | ![](s12/pagina-1440-dopo.jpg) |
| 390 | ![](s12/pagina-390-prima.jpg) | ![](s12/pagina-390-dopo.jpg) |

Lunghezza della pagina:

| | Prima | Dopo | Differenza |
|---|---|---|---|
| 1440 | 21.018 px | 21.239 px | +221 px |
| 1024 | 19.798 px | 20.256 px | +458 px |
| 390 | 25.489 px | 26.199 px | +710 px |

Cosa allunga e cosa accorcia la pagina:

- **Allungano:** il meccanismo e la richiesta di conferma, più alta della scheda di prima, e la timeline con un orario in più.
- **Accorcia:** il passaggio ai Documenti, che non ha più la sua fascia.

## 3. Prima schermata

| 1440 prima | 1440 dopo |
|---|---|
| ![](s12/prima-schermata-1440-prima.jpg) | ![](s12/prima-schermata-1440-dopo.jpg) |

| 390 prima | 390 dopo |
|---|---|
| ![](s12/prima-schermata-390-prima.jpg) | ![](s12/prima-schermata-390-dopo.jpg) |

**Testi:**

- H1: "Recupera il fatturato che il tuo studio legale oggi non vede."
- Sottotitolo: "INNOVALEX trasforma le email e le attività che oggi non segni in ore fatturate, e toglie allo studio il lavoro manuale. Più fatturato, meno carico di lavoro: il controllo di gestione dei grandi studi, senza timesheet."
- Meta description, og:description e twitter:description: "INNOVALEX trasforma email e attività che non segni in ore fatturate e toglie allo studio il lavoro manuale. Il controllo di gestione dei grandi studi, senza timesheet."
- Title: invariato.

**Pulsanti a 390 × 844.** Il fondo del secondo pulsante è a 793 px su 844. Non ho dovuto ridurre gli spazi. Una prova lo controlla, con e senza movimento ridotto.

**Avvisi.** Prima schermata e meta description citano ora solo funzioni attive, quindi i due avvisi della sessione 11 su questi testi non ci sono più.

## 4. Timeline del Problema

| 1440 prima | 1440 dopo |
|---|---|
| ![](s12/timeline-1440-prima.jpg) | ![](s12/timeline-1440-dopo.jpg) |

| 390 prima | 390 dopo |
|---|---|
| ![](s12/timeline-390-prima.jpg) | ![](s12/timeline-390-dopo.jpg) |

**Titolo nuovo:** "La giornata scorre. Il lavoro fatturabile sparisce." Nel piano è marcato [29/11], con il testo di main come "era".

**I sette orari, nell'ordine:**

- 8:00
- 9:30
- 11:00
- 13:00
- 15:00
- 18:00
- Venerdì, 18:30

8:00, 15:00 e 18:00 sono nuovi ([+29/11]). 8:42 e 10:04 sono tolti ([-29/11]); lo script controlla che non siano più nella pagina.

**Invariati:** stile e accensione allo scorrimento. La colonna degli orari resta larga quanto "Venerdì, 18:30".

## 5. Visibilità Economica intera

| 1440 prima | 1440 dopo |
|---|---|
| ![](s12/visibilita-1440-prima.jpg) | ![](s12/visibilita-1440-dopo.jpg) |

| 390 prima | 390 dopo |
|---|---|
| ![](s12/visibilita-390-prima.jpg) | ![](s12/visibilita-390-dopo.jpg) |

**Invariati:** etichetta, titolo e testo.

### a) Il meccanismo

- **Testi.** H3 "Dall'attività al report, senza timesheet." e tre passaggi esatti: Includi., Stima., Conferma.
- **Forma dei passaggi.** Ognuno ha una cifra piccola in oro chiaro, il titolo in serif 600 e il testo sotto. È la stessa forma dei passaggi del ciclo e dei Documenti.
- **Da 1024 px.** Testata e meccanismo stanno sulle colonne 1-6, uno sotto l'altro. La scena sta sulle colonne 7-12, accanto a tutti e due e centrata in altezza.
- **Sotto i 1024 px.** Prima il testo, poi il meccanismo, poi la scena.

### La richiesta di conferma

La scheda piccola sotto la lastra del valore ora contiene:

- il titolo "Prima di generare il report";
- la riga "4 attività con ore stimate da confermare";
- quattro attività, ognuna con nome, pratica e ore;
- il totale "6,5 h" e il pulsante "Conferma".

**Coerenza con la scena.** Le ore per pratica sono quelle tratteggiate della lastra: Rossi 2,0, Bianchi 3,5, Ferraro 1,0. Il valore passa da 2.775 a 3.750 €. Una prova somma le ore per pratica e le confronta.

**Animazione.** È una sola, quella di prima, riordinata attorno alla conferma:

1. le barre crescono;
2. a 0,7 s arriva la richiesta;
3. a 1,55 s il pulsante si preme una volta;
4. da 1,85 s le quattro attività si segnano;
5. da 2,05 s l'oro riempie le ore stimate;
6. da 2,35 s le cifre passano a 3.750 €.

Dura circa 3,3 s, solo transform e opacity, senza rimbalzo. La prova controlla anche l'ordine: segno, poi oro, poi valore.

**Con movimento ridotto** si vede lo stato confermato: quattro attività segnate e 3.750 €.

**Telefono.** Il testo della scheda non scende sotto 11 px reali (prova a 390). Il nome dell'attività può andare a capo.

**Colore del totale.** "6,5 h" è nell'oro scuro dei testi su fondo chiaro (#7d5e26). A 1024 px la cifra è più piccola di un testo grande, e nell'oro di prima arrivava a 3,97:1.

**Il pulsante "Conferma"** è un'immagine del prodotto, non un comando: è uno `span`, non un `button`.

### b) Le tre leve

I testi sono invariati. Stanno su tre colonne da 1024 px (la fila da tre della griglia, come Ordine e Governance) e in colonna sotto. Il brief chiedeva "da 1280": la fila da tre parte già da 1024, dove ci sta.

### c) Il ciclo

- **Titolo:** "Dal report all'incasso, in automatico."
- **Testi nuovi:** Report, "Comprende tutto: mail, appuntamenti, ore confermate."; Proforma, "Parte da sola verso il cliente, appena confermi il report."
- **Invariati:** gli altri tre passaggi, la lastra della fattura e il pulsante finale.

## 6. Passaggio ai Documenti

| 1440 prima | 1440 dopo |
|---|---|
| ![](s12/passaggio-documenti-1440-prima.jpg) | ![](s12/passaggio-documenti-1440-dopo.jpg) |

| 390 prima | 390 dopo |
|---|---|
| ![](s12/passaggio-documenti-390-prima.jpg) | ![](s12/passaggio-documenti-390-dopo.jpg) |

**Struttura.** La sezione `#sistemi` comincia con la fascia Documenti, attaccata al blu della Visibilità. Dentro la fascia, nell'ordine:

1. l'apertura nuova, con lo spazio normale di una sezione sopra:
   - H2 "E le ore che oggi spendi in lavoro manuale tornano fatturabili."
   - il testo "Archiviare, cercare documenti, scrivere recap, rincorrere i collaboratori: ore che non fatturi a nessuno. INNOVALEX le fa al posto tuo.";
2. l'etichetta "Ordine Operativo" e "Ogni documento al suo posto." come prima.

**Spazi.** Tra l'apertura e l'etichetta c'è lo stacco di un blocco nuovo. "E intanto lo studio si mette in ordine." e il suo testo sono tolti ([-29/11]).

## 7. Riepilogo, FAQ, funzioni

- **Fatturato.** "Niente timesheet. Ogni email e ogni appuntamento che conta diventano ore e valore, anche quelli che non avevi segnato: INNOVALEX li stima, tu li confermi prima del report. Poi la proforma parte da sola, e se il cliente non paga partono i solleciti."
- **Parcella.** "Sì. Prima di generare il report confermi le ore stimate; poi la proforma parte da sola verso il cliente, e da lì fattura, solleciti e incasso riconciliato."
- **funzioni.ts, nuove attive** (fonte "Federico, 29/11/2026"):
  - stima AI delle ore;
  - conferma delle ore prima del report;
  - invio automatico della proforma.

  Le frasi nuove sono collegate alle loro funzioni.

**Avvisi di anteprima.** Restano 18: i tre numeri SCLN più 15 frasi che citano solleciti, avvisi di insoluto o riconciliazione. Sono il ciclo, il riepilogo e la FAQ sulla parcella. La regola non cambia: **in produzione la build si ferma** finché quelle tre funzioni non sono segnate attive.

## 8. Confronto dei testi

`node scripts/verifica-uguali.mjs`: nessuna differenza.

- **Modificati: 19.** 13 sono del 29/11; in più rispetto alla sessione 11 c'è il titolo della timeline.
- **Nuovi [+29/11]: 47** (45 elementi).
- **Tolti il 29/11:**
  - gli orari 8:42 e 10:04;
  - il testo della leva "Niente timesheet.";
  - l'apertura "E intanto lo studio si mette in ordine.";
  - quelli della sessione 11.
- **Titoli di una parola.** I titoli dei passaggi del meccanismo (Includi., Stima., Conferma.) nel piano non sono tra virgolette, come i titoli del ciclo. "Stima" esiste già su main come parola, e il confronto l'avrebbe segnalato come testo "già in main". Sono controllati dalle prove.

## 9. Misure

| | Prima (aff8a19) | Dopo | Soglia |
|---|---|---|---|
| JS (gzip) | 3,3 KB + 2,2 in linea | 3,3 KB + 2,2 in linea | +2 KB al massimo |
| LCP mobile (4G, CPU 4x, mediana di 3) | 2,17 s | 2,19 s | sotto 2,5 s |
| LCP desktop | 0,12 s | 0,14 s | |
| CLS 1440 / 390 | 0 / 0,007 | 0 / 0,005 | sotto 0,1 |
| Fotogrammi oltre 20 ms, CPU 4x, 1440 | 1 su 605 | 5 su 613 (p95 10,1 ms) | |
| Fotogrammi oltre 20 ms, CPU 4x, 390 | 1 su 670 | 1 su 685 (p95 10 ms) | |

**Altri controlli:**

- **Contrasti:** sopra soglia ovunque, a tutte le larghezze.
- **Rilevatore di impeccable.** Nei file toccati segnala solo `.ol-nuova::before` in `src/styles/filo.css:301`: una striscia di 4 px a sinistra in una lastra del pannello. C'era già e non fa parte di questa sessione. La lascio a Federico.

## 10. Prove

`node scripts/prove-home.mjs`: **1043 su 1043** (erano 1019).

**Prove nuove o aggiornate:**

- **Prima schermata:**
  - H1, sottotitolo, meta description e Open Graph;
  - i due pulsanti visibili a 390 × 844 senza scorrere.
- **Timeline:**
  - titolo nuovo;
  - sette orari esatti nell'ordine, senza 8:42 e 10:04;
  - stesso stile e stessa accensione.
- **Meccanismo:**
  - H3 e tre passaggi esatti, numerati, in serif 600;
  - a sinistra della scena da 1024, prima della scena sotto.
- **Richiesta di conferma:**
  - testi esatti, totale 6,5 h, "Conferma";
  - ore per pratica coerenti con la scena, 2.775 € prima;
  - testo di almeno 11 px sul telefono;
  - con movimento ridotto lo stato confermato;
  - senza movimento ridotto, a 1440 e 390: prima scheda nascosta e 2.775 €, poi pulsante premuto e attività segnate, e solo dopo 3.750 €.
- **Leve:** tre, esatte, nessuna "Niente timesheet."; tre in fila da 1024, in colonna sotto.
- **Ciclo:** titolo nuovo; Report e Proforma nuovi.
- **Passaggio ai Documenti:**
  - nessuna fascia separata: apertura dentro la fascia Documenti, sullo stesso fondo;
  - la fascia comincia dove finisce il blu;
  - spazio sopra uguale a quello di una sezione;
  - apertura sopra l'etichetta;
  - nessun "E intanto…".
- **Riepilogo e FAQ:** testi nuovi.
- **Avvisi:** nessuno su prima schermata e meta description.
- **Impaginazione a 390.** Il riferimento ora è la sessione 11: `scripts/riferimenti/impaginazione-390-aff8a19.json`. Il file 85fb87f è tolto. Fuori dalle parti cambiate, ogni elemento ha la stessa posizione orizzontale, la stessa misura e le stesse righe.

## 11. Video dello scorrimento

- 1440: https://raw.githubusercontent.com/innovalex-lab/sito-web/2a9218470bbf0583ac9f9c958a957b398701cd43/docs/audit/fase4/s12/scorrimento-1440-dopo-s12.webm
- 390: https://raw.githubusercontent.com/innovalex-lab/sito-web/2a9218470bbf0583ac9f9c958a957b398701cd43/docs/audit/fase4/s12/scorrimento-390-dopo-s12.webm
