# Fase 4, sessione 8: fascia "Documenti" in Ordine Operativo

Data: 29/11/2026. Ramo: rifacimento-sito. Commit di partenza: 46979bd. Lavoro nel commit 4d7850c. Niente pubblicazione, niente merge su main.

## 1. In breve

1. **Posizione.** La fascia apre Ordine Operativo: sta sotto l'etichetta "Ordine Operativo" e prima di "Ogni email al posto giusto.". Occupa tutta la larghezza, su fondo chiaro (`--carta`, #f6f7f9).
2. **Titolo.** Ha lo stesso corpo di quello della Visibilità Economica: 44 px a 1440, 40,6 a 1280, 36 a 1024.
3. **Impaginazione.**
   - **Da 1280 px:** titolo e testo sulle colonne 1-10, i quattro passaggi sulle colonne 1-5, la grafica sulle 7-12.
   - **Tra 1024 e 1279 px:** i passaggi su due colonne, la grafica sotto a tutta larghezza.
   - **Sotto i 1024 px:** tutto in colonna.
   - **Chiusura:** in ogni caso sotto passaggi e grafica, in serif, al corpo dei sottotitoli.
4. **Testi.** Sono esattamente quelli del brief, marcati `[+29/11]` nel piano. Ogni frase è collegata alle sue funzioni in `src/content/storia.ts`:
   - pannello;
   - archiviazione;
   - analisi dei documenti;
   - scadenze dalle mail;
   - nomi progressivi;
   - cartella di lavoro.
5. **Passaggi.** Ognuno ha una cifra piccola in oro (15 px), il titolo in grassetto serif (20 px) e il testo sotto.
6. **Grafica: prima e dopo in una lastra.**
   - **A sinistra, "Download":** scan_0042.pdf, WhatsApp Image 2026-11-02.jpeg, IMG_2231.jpg, documento (3).pdf, Allegato (1).pdf, Allegato.pdf.
   - **A destra, "Clienti › Rossi Srl › Rossi Srl c. Edilvetta":** i file numerati da 011 a 015, con gli stessi nomi della cartella della scena, più la mail in PDF (014).
   - **Sotto:** "Anche nella cartella di lavoro di Avv. Paolo Neri".
   - **Sul telefono:** prima sopra, dopo sotto.
7. **Animazione.** Una sola, quando la lastra entra nello schermo:
   - prima compare la mail in PDF;
   - poi i quattro file passano uno alla volta da sinistra a destra. Il vecchio nome sparisce all'arrivo e solo dopo compare il nuovo: i due nomi non sono mai visibili insieme;
   - alla fine compare la riga della cartella di lavoro.

   In tutto dura 1,94 s, usa solo transform e opacity e una curva calma senza rimbalzo, e non si ripete. Con movimento ridotto lo stato finale si vede subito, con Download attenuato.
8. **Ordine Operativo dopo la fascia.** Titolo, testo e lastra del nuovo contatto restano come prima. La voce "Archiviazione PDF automatica" non c'è più; le altre tre stanno su tre colonne a tutta larghezza.

## 2. Schermate

### Fascia intera, con movimento ridotto

| 1440 px | 1024 px | 390 px |
|---|---|---|
| ![Fascia a 1440](s8/fascia-1440-ridotto.jpg) | ![Fascia a 1024](s8/fascia-1024-ridotto.jpg) | ![Fascia a 390](s8/fascia-390-ridotto.jpg) |

### Animazione: inizio, a metà (1 s), fine

![Animazione a 1440](s8/animazione-1440.jpg)

![Animazione a 1024](s8/animazione-1024.jpg)

![Animazione a 390](s8/animazione-390.jpg)

### Video della fascia, con movimento

- [1440](https://raw.githubusercontent.com/innovalex-lab/sito-web/4d7850cb08987ce2144e99331b8b76cfc5576dc2/docs/audit/fase4/s8/fascia-documenti-1440.webm)
- [390](https://raw.githubusercontent.com/innovalex-lab/sito-web/4d7850cb08987ce2144e99331b8b76cfc5576dc2/docs/audit/fase4/s8/fascia-documenti-390.webm)

## 3. Verifiche

| Verifica | Esito |
|---|---|
| `node scripts/prove-home.mjs` a 1440, 1280, 1024 e 390, con e senza movimento ridotto | 893 su 893 |
| Prove nuove, a ogni larghezza | Verdi. Controllano:<br>- posizione e fondo della fascia;<br>- titolo, testo e chiusura esatti;<br>- quattro passaggi esatti, con cifra piccola e titolo serif in grassetto;<br>- impaginazione per larghezza;<br>- tre voci e nessuna "Archiviazione PDF automatica";<br>- grafica: con movimento ridotto lo stato finale si vede subito; con movimento è vuota prima di entrare, poi c'è un'animazione sola, solo transform e opacity, tra 1,5 e 2 s, senza rimbalzo, e lo stato finale è giusto;<br>- testo della lastra mai sotto 11 px |
| Prove aggiornate | Gerarchia e scala: il titolo della fascia conta come titolo di sezione, come quello della Visibilità Economica. Ordine e Governance: Ordine ha tre voci. Impaginazione a 390: Ordine Operativo esce dal confronto; il riferimento è rigenerato sul commit 4add0b1 |
| `node scripts/verifica-uguali.mjs` | "Nessuna differenza." Elenca a parte gli 11 testi nuovi `[+29/11]`: per ognuno controlla che sia nella pagina e non in main. Elenca anche la voce tolta `[-29/11]`, che non è più nella pagina |
| Contrasti | Sopra soglia, minimo 4,64 su 4,5, invariato |
| Rilevatore impeccable sui file nuovi e sui fogli di stile | Nessuna segnalazione |
| Trattino lungo nelle righe aggiunte | Nessuno |

### Confronto pixel (46979bd contro questo commit)

Pagina intera a 1440, 1280, 1024 e 390 px, con movimento ridotto e con il metodo delle sessioni 6 e 7.

| Dove | Cosa cambia |
|---|---|
| Sistemi, da "Ordine Operativo" alla fine di Ordine Operativo | La fascia nuova e le tre voci. Il resto della sezione scende |
| Dopo Ordine Operativo | La pagina scende di 1400,6 px a 1440 e di 1791,1 px a 390. Lo spostamento non è un numero intero di pixel, quindi testi e immagini più in basso vengono ridisegnati con un antialiasing leggermente diverso: righe di 1 px nel testo e bande sui loghi. Misurato: Studio, Risultati e Contatti scendono tutti della stessa quantità; forme e misure sono invariate |

### Budget

| | Prima (46979bd) | Dopo |
|---|---|---|
| JS gzip | 4,2 KB | 4,9 KB (+0,7). Lo script ora supera la soglia oltre cui Astro lo mette in un file a parte (1,6 KB, modulo differito) |
| LCP mobile, mediana | 1,83 s | 1,92 s |
| CLS 1440 / 390 | 0,0001 / 0,007 | 0,0001 / 0,007 |
| Animazione con CPU rallentata 4 volte, 1440 e 390 | | Nessun fotogramma oltre 20 ms; p95 10 ms, massimo 17,6 ms |

## 4. Scelte da rivedere

1. **Fondo della fascia.** Ho usato `--carta` (#f6f7f9), il grigio freddo delle lastre. Si stacca dalla crema senza un colore nuovo. In alternativa si può usare un bianco pieno.
2. **Etichetta.** "Ordine Operativo" resta sopra la fascia, su crema. Per separare la sezione da quella prima c'è il filo sottile che c'era già sopra le etichette dei sistemi.
3. **File in più in Download.** Oltre ai quattro del brief ci sono "WhatsApp Image 2026-11-02.jpeg" e "Allegato (1).pdf". Restano lì, attenuati come gli altri, per far vedere che non tutto finisce nella pratica. Si possono togliere: la lastra diventa più corta di due righe.
4. **IMG_2231.** In Download è un .jpg; nella pratica diventa "2026-11-07_013_Foto-cantiere_Rossi.pdf", lo stesso nome della cartella della scena. Nella scena il file d'origine è IMG_2231.pdf: se si vuole la coerenza stretta, va .pdf anche qui.
5. **Nomi lunghi.** Nella pratica i nomi vanno a capo solo dopo un trattino basso, così restano interi, mai tagliati. A 1440 e a 390 molti vanno su due righe. A 1024, dove la lastra è larga, stanno su una riga.
6. **Tre voci anche a 1024.** Il brief chiede tre colonne da 1280. Le ho messe anche tra 1024 e 1279, dove prima le voci stavano su due colonne: con tre voci, due colonne lasciavano una voce sola sulla seconda riga.
7. **Durante il volo.** Il nome che passa da sinistra a destra attraversa per un istante le righe già arrivate e, sul telefono, l'intestazione della pratica. Dura meno di 0,7 s per file e si vede nel fotogramma a metà.

## 5. Segni da template (solo proposte, nulla di corretto)

Ho letto la fascia con frontend-design, impeccable e unslop-ui.
- La numerazione 1-4 è una sequenza vera, quindi resta.
- Il fondo chiaro della riga della mail indica un file diverso dagli altri, non è decorazione.
- Non ho aggiunto etichette, linee né numeri grandi.

Una sola osservazione, sui testi approvati: il titolo è fatto di due frasi brevi ("Ogni documento al suo posto. Con un nome che si capisce."), come gli altri titoli segnalati nella sessione 7. Non l'ho toccato.

## 6. File toccati

- **Nuovi:**
  - `src/components/sezioni/DocumentiFascia.astro`;
  - `src/components/filo/LastraDocumenti.astro`.
- **Modificati:**
  - `Sistemi.astro`: la fascia tra l'etichetta e Ordine Operativo;
  - `SistemaAffiancato.astro`: etichetta facoltativa, fila da tre;
  - `src/content/storia.ts`: dati della fascia, voce tolta;
  - `src/scripts/filo.ts`: l'animazione;
  - `src/styles/storia.css` e `griglia.css`.
- **Piano e prove:**
  - `docs/PIANO-STORYLINE.md`, sezione 5;
  - `scripts/verifica-uguali.mjs`;
  - `scripts/prove-home.mjs`;
  - `scripts/riferimenti/impaginazione-390-4add0b1.json`.
- **Non toccati:** main, impostazioni Vercel, App/sito-web, `api/`, i due file `eval "$(ssh-agent -s)"`.
