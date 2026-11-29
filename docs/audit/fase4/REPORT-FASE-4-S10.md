# Fase 4, sessione 10: prima schermata nuova, calcolatore prudente, correzioni della verifica

Data: 29/11/2026. Ramo: rifacimento-sito. Niente pubblicazione, niente merge su main.

**Commit di partenza: 070c15e** (sessione 9: titoli in semi-grassetto e fascia Documenti).

## 1. In breve

1. **Titoli e fascia Documenti** (punti 1 e 6): erano già fatti nella sessione 9. Li ho solo verificati e le prove sono verdi.
2. **Prima schermata:**
   - titolo, sottotitolo, numeri e nota nuovi;
   - due pulsanti invece di uno.
3. **Calcolatore:**
   - percentuali prudenti (50%, 8%, 7%, al massimo 65%) e 5 avvocati di partenza;
   - corretto l'errore del mensile: ora 12 mensilità fanno l'annuale;
   - numeri in formato italiano;
   - la richiesta via email non dice più "analisi".
4. **Compliance e Risultati reali:** testi nuovi e firma nuova della citazione.
5. **Verifiche:**
   - prove Playwright: 973 su 973;
   - script dei testi: verde, con i testi cambiati marcati [29/11];
   - contrasti sopra soglia;
   - LCP mobile 1,96 s;
   - CLS 0 a 1440 e 0,009 a 390.

## 2. Punto 1, titoli in semi-grassetto: verificato

Era già fatto nella sessione 9 (vedi REPORT-FASE-4-S9.md):

- **Il font.** "Filo Serif" è un sottoinsieme di Source Serif 4 e ha già l'asse dei pesi, da 380 a 650. Non c'è stato bisogno di rigenerarlo.
- **Niente grassetto finto.** Titoli e numeri in serif hanno `font-synthesis: none`.
- **Due token:** `--peso-titoli: 600` e `--peso-cifre: 500`.
- **EB Garamond.** Nell'anteprima, con l'interruttore attivo, si carica anche il suo 600.

Le prove sono verdi a tutte le larghezze. Controllano:

- H1, H2 e H3 a 600;
- i titoletti a 600 e i numeri a 500;
- che nessun grassetto sia sintetizzato.

Il titolo nuovo della prima schermata è anche lui a 600.

## 3. Prima schermata

| | Prima | Dopo |
|---|---|---|
| Titolo | Il tuo Studio Legale sotto controllo. | Ogni mail diventa ordine, ore e valore. |
| Sottotitolo | INNOVALEX riunisce il funzionamento dello studio… | INNOVALEX trasforma la posta che gestisci ogni giorno in documenti ordinati, ore registrate e numeri chiari su ogni cliente e collaboratore. Senza timesheet. |
| Pulsanti | "Scopri il problema" (oro) | "Prenota l'analisi gratuita" (oro, al form) e "Scopri il problema" (a filo, al problema) |
| Numeri | €66.000 /anno · 440h · Dentro Outlook | 440 h · 66.000 € · Dentro Outlook, con le frasi nuove |
| Nota | …Calcola il tuo studio qui sotto. | …Quanto puoi recuperare lo calcoli qui sotto. (link al calcolatore) |

**Cosa resta invariato:**

- la foto, la velatura e l'impaginazione;
- il title della pagina e la meta description (lo controlla una prova).

**Cosa cambia fuori dai testi:**

- **Misura del titolo.** È una frase sola: senza un limite, a 1440 correva su una riga fin sopra la bilancia della foto. Gli ho dato una misura massima di 11 em: va su due righe nella colonna del testo, come il titolo di prima.
- **Pulsante secondario.** "Scopri il problema" ha ora uno stile nuovo, a filo sottile chiaro (`.btn-filo-chiaro`). È la versione per i fondi scuri del `.btn-secondario` che il sito usa già sui fondi chiari: stessa altezza e stesso raggio. Il contrasto del suo testo sulla foto si misura sui pixel, ed è sopra soglia.

## 4. Calcolatore

**Ipotesi e valori di partenza:**

- **Percentuali:** Ordine Operativo 50%, Visibilità Economica 8%, Governance Operativa 7%. Con tutti e tre si arriva al 65%, il massimo del calcolo. Le scritte accanto a ogni sistema e la riga del massimo si aggiornano dai dati.
- **Valori di partenza:** 2 ore al giorno, 150 € l'ora, 5 avvocati (prima 10).
- **Riga nuova sotto la nota:** "Ipotesi prudente: Ordine Operativo recupera metà del tempo che oggi perdi sulla posta."

**L'errore corretto.** Prima l'annuale si calcolava su 220 giorni e il mensile su 22 giorni al mese, cioè 264 giorni l'anno: 12 mensilità non davano l'annuale. Il calcolo nuovo, in `src/lib/calcolo.ts`:

- ore annue recuperate = ore perse × 220 giorni × avvocati × percentuale;
- valore annuale = ore annue × tariffa;
- ore al mese = ore annue / 12;
- risparmio mensile = valore annuale / 12;
- ore al giorno recuperate per avvocato = ore perse × percentuale.

**Risultato con i valori di partenza:** 165.000 € l'anno, 1.100 h l'anno, 91,7 h al mese, 13.750 € al mese, 1,0 h al giorno recuperate per avvocato.

**Formule visibili sotto il risultato:**

- "2 h al giorno × 220 giorni × 5 avvocati × 50% × 150 €/h";
- sotto il risparmio mensile, "165.000 € ÷ 12 mesi".

Prima la riga del mensile diceva "330h x 150 €/h". Con le ore arrotondate a un decimale, 91,7 × 150 fa 13.755 €, non 13.750 €. Per questo la riga ora mostra il conto vero: l'annuale diviso 12.

**Formato italiano:**

- virgola decimale (91,7 h);
- punto delle migliaia anche a quattro cifre (8.250 €);
- simbolo ×;
- spazio tra numero e unità.

**Richiesta via email dopo il risultato:**

- titolo "Vuoi il calcolo dettagliato per il tuo studio?";
- pulsante "Ricevi il calcolo dettagliato";
- conferma "Perfetto. Riceverai il calcolo dettagliato entro 24 ore.".

In questo blocco non compare più "analisi", nemmeno negli esiti nascosti e negli attributi, e una prova lo controlla. Per arrivarci ho dovuto cambiare anche la riga della privacy, che il brief non citava: ora è "Usiamo la tua email solo per inviarti il calcolo richiesto.". Il testo intermedio, "Ti inviamo un report personalizzato…", non conteneva "analisi" ed è rimasto com'è.

**Invio a /api/roi-lead:**

- stessi campi, nello stesso ordine e con lo stesso formato;
- le ore al mese restano un intero seguito da "h" (per esempio "119h"), come prima, anche se a schermo ora hanno un decimale;
- cambiano solo i valori calcolati;
- `api/roi-lead.js` non è toccato.

## 5. Compliance e Risultati reali

**Compliance:**

- **GDPR:** "I dati dello studio restano su server in Europa e non vengono usati per addestrare modelli AI." "Tutto il processo" non è più nella pagina, e una prova lo controlla.
- **Segreto professionale:** "Nomi dei clienti, contenuto delle pratiche e comunicazioni riservate: dentro lo studio ognuno vede solo ciò che il suo ruolo consente."
- **AI Act e DPA:** invariati.

**Risultati reali:**

- **Titolo:** "Non una demo. Uno studio reale, con numeri reali, su flussi reali."
- **Testo:** comincia con "SCLN Legal Network è lo studio del nostro co-fondatore, l'Avv. Francesco Cocola…". La frase "Il valore è stato misurato…" è tolta.
- **Firma, su due righe:** "Avv. Francesco Cocola", poi "co-fondatore di INNOVALEX, SCLN Legal Network".
- **Invariati:** logo e numeri (600+ confermato; 8, 80 e 41 ancora da confermare).

## 6. Schermate (movimento ridotto, valori di partenza)

Le schermate a 390 px sono a densità 2. L'intestazione fissa è nascosta nelle schermate delle sezioni.

### Prima schermata

| | Prima | Dopo |
|---|---|---|
| 1440 | ![](s10/prima-schermata-1440-prima.jpg) | ![](s10/prima-schermata-1440-dopo.jpg) |
| 390 | ![](s10/prima-schermata-390-prima.jpg) | ![](s10/prima-schermata-390-dopo.jpg) |

### Calcolatore

| | Prima | Dopo |
|---|---|---|
| 1440 | ![](s10/calcolatore-1440-prima.jpg) | ![](s10/calcolatore-1440-dopo.jpg) |
| 390 | ![](s10/calcolatore-390-prima.jpg) | ![](s10/calcolatore-390-dopo.jpg) |

### Compliance

| | Prima | Dopo |
|---|---|---|
| 1440 | ![](s10/compliance-1440-prima.jpg) | ![](s10/compliance-1440-dopo.jpg) |
| 390 | ![](s10/compliance-390-prima.jpg) | ![](s10/compliance-390-dopo.jpg) |

### Risultati reali

| | Prima | Dopo |
|---|---|---|
| 1440 | ![](s10/risultati-1440-prima.jpg) | ![](s10/risultati-1440-dopo.jpg) |
| 390 | ![](s10/risultati-390-prima.jpg) | ![](s10/risultati-390-dopo.jpg) |

### Fascia Documenti (sessione 9, invariata)

| | Prima | Dopo |
|---|---|---|
| 1440 | ![](s10/documenti-1440-prima.jpg) | ![](s10/documenti-1440-dopo.jpg) |
| 390 | ![](s10/documenti-390-prima.jpg) | ![](s10/documenti-390-dopo.jpg) |

## 7. Verifiche

| Verifica | Esito |
|---|---|
| `node scripts/prove-home.mjs` a 1440, 1280, 1024 e 390, con e senza movimento ridotto | 973 su 973 |
| Prove nuove | Verdi. Controllano:<br>- H1, sottotitolo, numeri in ordine, nota e link della prima schermata;<br>- i due pulsanti (testo, destinazione, stile e ordine);<br>- title e meta description invariati;<br>- il calcolatore con i valori di partenza (165.000 €, 91,7 h, 13.750 €, 1,0 h al giorno, formula e riga del mensile);<br>- 2 h, 150 € e 5 avvocati di partenza, l'ipotesi prudente e il massimo del 65%;<br>- mensile × 12 = annuale con i valori di partenza, e con quattro altre combinazioni entro l'arrotondamento all'euro;<br>- ore al mese = ore annue / 12;<br>- con i tre sistemi 214.500 €, 119,2 h, 17.875 €; Governance da sola 23.100 €;<br>- nessun "analisi" nella richiesta via email, titolo, pulsante e conferma esatti;<br>- nessun "Tutto il processo";<br>- testi della compliance;<br>- titolo, testo e firma di Risultati reali, con logo e numeri invariati |
| Prove aggiornate | **Payload a /api/roi-lead e form:** valori nuovi, stessi campi e formato.<br>**Origine del clic:** si aggiunge `hero-diagnosi`.<br>**Pulsanti sui fondi scuri:** ammesso il secondario a filo.<br>**Testi vietati:** tolta l'eccezione "€66.000 /anno", che non serve più.<br>**Impaginazione a 390:** ora si confronta con 070c15e, fine della sessione 9 (prima con 4add0b1). Restano fuori prima schermata, Problema, calcolatore, compliance, Risultati e quattro immagini del giro. Il riferimento vecchio è tolto |
| `node scripts/verifica-uguali.mjs` | "Nessuna differenza." 11 testi marcati [29/11] (era → ora) e 9 testi nuovi [+29/11], elencati a parte |
| Contrasti | Sopra soglia. Testo su fondo pieno: minimo 4,64 su 4,5. Testo sulla foto: minimo 4,55, a 1440, su "lavori dalla posta che usi già, PEC comprese" |
| Rilevatore impeccable sui file toccati | Nessuna segnalazione |
| Trattino lungo nelle righe aggiunte | Nessuno |

### Budget

Prima e dopo sono serviti dallo stesso server statico, quindi i numeri si confrontano tra loro. Le condizioni della linea di base: 390 px, rete a 1,6 Mbps, CPU rallentata 4 volte, cache spenta, mediana di 3 prove.

| | Prima (070c15e) | Dopo |
|---|---|---|
| LCP mobile, mediana | 1,95 s | 1,96 s |
| CLS 1440 / 390 | 0,0001 / 0,007 | 0 / 0,009 |
| JS gzip | 4,9 KB | 5,5 KB (+0,6: il calcolo e i formati italiani ora stanno in un modulo condiviso tra pagina e script) |
| Lunghezza della pagina a 390 | 23 973 px | 24 202 px |

## 8. Resa dei testi (impeccable e unslop-ui)

Tutti i testi del brief sono approvati, quindi non li ho riscritti. Le due skill sono servite a controllare come appaiono nella pagina.

- **Titolo.** Era una frase sola che a 1440 attraversava la foto: ora sta su due righe (vedi sezione 3).
- **Gerarchia dei pulsanti.** Due pulsanti pieni oro uguali, uno accanto all'altro, non dicono quale conta di più: per questo il secondario è a filo.
- **Ipotesi prudente.** È la seconda riga della nota, a mezzo rem di distanza, non un blocco a parte.

**Scelte da rivedere:**

1. **"Scopri il problema" a filo.** Il brief dice "com'è oggi". L'ho letto come stesso testo e stessa destinazione, con lo stile del secondario. Se lo vuoi pieno oro come prima, basta cambiare una classe in `Eroe.astro`.
2. **Riga del risparmio mensile.** Ora è "165.000 € ÷ 12 mesi" invece di "ore × tariffa", che con le ore arrotondate non tornava.
3. **"Non una demo. Uno studio reale…"** È una sequenza di frasi brevi. È approvato e resta.

**Da confermare:**

- [ ] **"PEC comprese"** (prima schermata): nel registro delle funzioni (`src/content/funzioni.ts`) non c'è una funzione per la PEC. Il testo è approvato e resta, ma va confermato che il pannello lavori anche sulle caselle PEC prima di pubblicare.
- [ ] **Il co-fondatore.** "SCLN Legal Network è lo studio del nostro co-fondatore" e la firma "co-fondatore di INNOVALEX" vanno fatti rileggere all'Avv. Cocola, come gli altri testi che lo riguardano.

## 9. File toccati

- **Contenuti:**
  - `src/content/storia.ts`: prima schermata, calcolatore, compliance, Risultati;
  - `src/content/funzioni.ts`: la firma.
- **Calcolo:**
  - `src/lib/calcolo.ts`: formula, mensile = annuale / 12, formati italiani, testi del risultato;
  - `src/scripts/calcolatore.ts`.
- **Componenti:** `Eroe.astro`, `Calcolatore.astro`, `Risultati.astro`.
- **Stili:** `src/styles/storia.css`: pulsanti della prima schermata, `.btn-filo-chiaro`, misura del titolo, ipotesi; tolta `.eroe-unita`, non più usata.
- **Prove e piano:**
  - `scripts/prove-home.mjs` e `scripts/verifica-testi.mjs`;
  - `scripts/riferimenti/impaginazione-390-070c15e.json` (nuovo; tolto quello del 4add0b1);
  - `docs/PIANO-STORYLINE.md`, sezioni 1, 3, 7 e 8.
- **Non toccati:** main, impostazioni Vercel, App/sito-web, `api/lead.js`, `api/roi-lead.js`, i due file `eval "$(ssh-agent -s)"`.
