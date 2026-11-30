# Fase 4, sessione 9: titoli in semi-grassetto e due ritocchi alla fascia Documenti

Data: 29/11/2026. Ramo: rifacimento-sito. Commit di partenza: 78004f9. Niente pubblicazione, niente merge su main.

## 1. In breve

1. **Font.** "Filo Serif" ha già l'asse dei pesi (da 380 a 650): non c'era niente da rigenerare.
2. **Pesi.**
   - Titoli e titoletti in serif passano a 600.
   - I numeri grandi passano a 500.
   - Il testo resta a 400.
   - Il browser non simula mai il grassetto.
3. **Etichetta.** "Ordine Operativo" ora sta dentro la fascia Documenti, sopra il titolo, sullo stesso fondo grigio chiaro.
4. **Nomi dei file.**
   - A 1440 e 1280 stanno interi su una riga.
   - Sul telefono, se non entrano, i puntini vanno a metà nome e la fine resta intera.

## 2. Il font

| | Prima | Dopo |
|---|---|---|
| `src/fonts/filo/serif-latino.woff2` | Variabile, asse `wght` da 380 a 650 (predefinito 400), 155 glifi, latino | Invariato |
| Peso del file | 24 756 byte | 24 756 byte |
| Preload della prima schermata | Sì | Sì, invariato |

- **Il 600 c'era già.** Il file è un sottoinsieme di Source Serif 4 che contiene già l'asse dei pesi, e il 600 è dentro l'asse. Per questo non ho rigenerato niente da fontsource.
- **Il corsivo.** `serif-corsivo-titolo.woff2` è statico a 420, ma oggi nessun titolo usa il corsivo: il titolo della prima schermata è tutto in tondo. L'ho lasciato com'è.
- **Niente grassetto finto.** Tutti i titoli e i numeri in serif hanno `font-synthesis: none`. Una prova controlla che ogni peso richiesto stia dentro l'asse 380-650 del file.
- **EB Garamond nell'anteprima.** L'interruttore c'è ancora (`?titoli=classico`, solo fuori produzione). Ho aggiunto il peso 600 (`eb-garamond-latin-600-normal.woff2`, 25 348 byte). Come il 400, si scarica solo quando l'interruttore è attivo. Viene servito da `astro dev` e copiato in `dist/anteprima/titoli/` nelle build che non vanno in produzione.

## 3. I pesi

I token stanno in `src/styles/storia.css`, nel blocco della pagina, uno per peso:

- `--peso-titoli: 600` (prima 400);
- `--peso-cifre: 500` (nuovo);
- `--spaziatura-eroe: -0.01em` (nuovo): solo per il titolo della prima schermata, prima -0,005em.

Nei fogli di stile non ci sono valori sparsi: ogni regola dei titoli e dei numeri usa il token. Pesi misurati sulla pagina a 1440:

| Elemento | Prima | Dopo |
|---|---|---|
| H1 "Il tuo Studio Legale sotto controllo." | 400, -0,3 px | **600, -0,6 px (-0,01em)** |
| H2 delle sezioni (7), compliance, FAQ | 400 | **600** |
| H3: giornata tipo, spreco, scena, sistemi, "Ogni documento al suo posto.", analisi gratuita, caso, compliance, riepilogo | 400 | **600** |
| Titoletti: voci di Ordine e Governance, leve, passaggi della fascia, funzioni del giro, compliance, blocchi del riepilogo | 400 (i passaggi erano già a 600) | **600** |
| Citazioni brevi: citazione del caso SCLN, prima frase di Come funziona, chiusura della fascia Documenti, "Grazie. Ti contatteremo entro 24h." | 400 | **600** |
| Numeri: 37%, 750 €, risultato del calcolatore (anche le due cifre sotto), numeri SCLN, numeri della prima schermata, 6,5 h | 400 (6,5 h a 560) | **500** |
| Frase accanto a 37% e 750 €, seguito della frase di Come funziona, testi introduttivi, testo corrente, etichette | 400 | 400, invariati |

**Scelte da rivedere:**

1. **Numeri della prima schermata.** "€66.000 /anno", "440h" e "Dentro Outlook" non erano nell'elenco del brief. Li ho messi a 500, con gli altri numeri.
2. **Frasi accanto ai numeri.** "della giornata diventa lavoro fatturabile" e la frase sotto 750 € hanno il corpo di un sottotitolo, ma sono testo: restano a 400. Così il numero, a 500, resta più forte della frase.
3. **Come funziona.** La prima frase in grande ("Gli altri software aspettano…") è a 600 come una citazione breve. Il seguito, a 19 px, è testo e resta a 400.
4. **Riepilogo.** In ogni blocco sia la parola chiave sia la riga sotto sono a 600: insieme fanno il titolo del blocco.
5. **"Il tuo centro di comando, dentro la tua email."** Da 1024 px resta a 650, perché apre un paragrafo. Sotto i 1024 px è un titoletto e passa da 400 a 600.

## 4. La fascia Documenti

**Etichetta.** "Ordine Operativo" è il primo elemento della fascia: sta sopra il titolo, sul fondo `--carta`.

- Ho tolto il blocco che la teneva sulla crema, con la sua linea oro.
- La fascia ora parte dalla sezione precedente con lo stesso spazio della Visibilità Economica (`clamp(5rem, 11vw, 9.5rem)`). È lo stesso schema: etichetta e titolo dentro la fascia.
- Il cambio di fondo fa da stacco: non serve la linea.

**Nomi dei file nella lastra:**

- **Una riga sola.** Non vanno più a capo dopo il trattino basso.
- **Larghezze delle colonne.** Da 1280 px la colonna della pratica è larga quanto il suo nome più lungo, e Download prende il resto. Sotto i 1280 px le proporzioni restano quelle di prima.
- **Corpo dei nomi.** Nella pratica passano a 0,88 em della lastra: 13,1 px a 1440, 11,4 px a 1280, 12,3 px a 390. Non scendono mai sotto 11 px, e una prova lo controlla. In Download passano a 0,94 em, con un po' meno margine ai lati delle righe. Come prima, si accorcia solo "WhatsApp Image…": tutti gli altri nomi restano interi.
- **Cifre proporzionali.** Nei nomi dei file le cifre ora sono proporzionali, come dice già la regola del foglio per gli altri nomi di file. `.dc-nome` mancava, e le cifre tabellari allargavano i nomi.
- **Su telefono e tablet.** Se un nome non entra, si accorcia l'inizio con i puntini e la fine resta intera, dall'ultimo trattino basso in poi. Per esempio: "2026-10-28_011_Mandato-… _Rossi.pdf".
- **Testo per la lettura vocale.** La lastra è `role="img"` con la sua descrizione completa, quindi i nomi accorciati non cambiano niente. Anche l'animazione resta uguale.

## 5. Schermate (movimento ridotto)

Le schermate a 390 px sono a densità 2.

### Prima schermata

| | Prima | Dopo |
|---|---|---|
| 1440 | ![](s9/prima-schermata-1440-prima.jpg) | ![](s9/prima-schermata-1440-dopo.jpg) |
| 390 | ![](s9/prima-schermata-390-prima.jpg) | ![](s9/prima-schermata-390-dopo.jpg) |

### Intestazione di sezione (Tre sistemi)

| | Prima | Dopo |
|---|---|---|
| 1440 | ![](s9/intestazione-1440-prima.jpg) | ![](s9/intestazione-1440-dopo.jpg) |
| 390 | ![](s9/intestazione-390-prima.jpg) | ![](s9/intestazione-390-dopo.jpg) |

### Fascia Documenti

| | Prima | Dopo |
|---|---|---|
| 1440 | ![](s9/documenti-1440-prima.jpg) | ![](s9/documenti-1440-dopo.jpg) |
| 390 | ![](s9/documenti-390-prima.jpg) | ![](s9/documenti-390-dopo.jpg) |

Nelle schermate "prima" la fascia non comprende l'etichetta, che allora stava fuori, sulla crema.

### Leve della Visibilità Economica

| | Prima | Dopo |
|---|---|---|
| 1440 | ![](s9/leve-1440-prima.jpg) | ![](s9/leve-1440-dopo.jpg) |
| 390 | ![](s9/leve-390-prima.jpg) | ![](s9/leve-390-dopo.jpg) |

## 6. Verifiche

| Verifica | Esito |
|---|---|
| `node scripts/prove-home.mjs` a 1440, 1280, 1024 e 390, con e senza movimento ridotto | 909 su 909 |
| Prove nuove, a ogni larghezza | Verdi. Controllano:<br>- pesi calcolati: H1, H2 e H3 a 600 (31 titoli), titoletti e citazioni a 600 (31), numeri a 500 (8), testo a 400;<br>- `font-synthesis` a none e ogni peso dentro l'asse 380-650 del file;<br>- H1 a -0,01em;<br>- l'etichetta dentro la fascia, sopra il titolo, e nessuna "Ordine Operativo" fuori;<br>- i nomi della pratica su una riga, interi da 1280 px, con la fine sempre intera |
| Prove aggiornate | **Come funziona sotto i 1024 px:** il titoletto passa da 400 a 600.<br>**Impaginazione a 390 contro il riferimento 4add0b1:** i 73 testi in serif da 500 in su possono cambiare larghezza e numero di righe, e la pagina può scendere solo subito dopo uno di loro. Fa eccezione la citazione del caso: il suo riquadro si allunga e il logo sotto scende. Ogni altro elemento deve restare identico, ed è così |
| `node scripts/verifica-uguali.mjs` | "Nessuna differenza." I testi sono invariati |
| Rilevatore impeccable sui file toccati | Una sola segnalazione: una striscia di 4 px su `.ol-nuova::before` in `filo.css`. C'era già prima ed è in una regola che non ho toccato |
| Trattino lungo nelle righe aggiunte | Nessuno |

### Confronto pixel (78004f9 contro questo lavoro)

Ho confrontato la pagina intera, sezione per sezione, a 1440, 1280, 1024 e 390 px, con movimento ridotto. Ho fatto due passate:

1. la pagina com'è;
2. la pagina con tutto il testo in serif reso trasparente, fuori dalle lastre: restano solo forme, immagini e testo in sans.

| Dove | Cosa cambia |
|---|---|
| Prima schermata, Problema, Calcolatore, Come funziona (fino a Tre sistemi) | **Solo i titoli e i numeri in serif.** Con il serif nascosto, a 1440, 1024 e 390 le differenze sono 0 pixel |
| Calcolatore a 1280 | **Il titolo va su due righe.** "Quanto vi sta costando il "facciamo come abbiamo sempre fatto"?" passa da una riga a due e la sezione si allunga di 48 px. È l'unico titolo che cambia numero di righe su desktop |
| Tre sistemi | **La fascia Documenti** (etichetta dentro, lastra) e i titoli. La sezione si accorcia di 65 px a 1440, 50 a 1024 e 126 a 390, perché etichetta, linea e spazio sulla crema non ci sono più |
| Da Studio al piè di pagina | **Titoli e spostamenti verticali.** Con il serif nascosto, a 1440 le differenze sono 0 pixel. A 1280, 1024 e 390 lo spostamento non è un numero intero di pixel, quindi testo e loghi più in basso vengono ridisegnati con un antialiasing leggermente diverso, come nella sessione 8 |
| Risultati a 390 | **La citazione del caso.** A 600 va su una riga in più e il riquadro si allunga di 29 px |

### Budget

LCP con le condizioni della linea di base: 390 px, rete a 1,6 Mbps, CPU rallentata 4 volte, cache spenta, mediana di 3 prove.

| | Prima (78004f9) | Dopo |
|---|---|---|
| LCP mobile, mediana | 2,03 s | 1,29 s |
| LCP desktop | 0,14 s | 0,13 s |
| CLS 1440 / 390 | 0,0001 / 0,007 | 0,0001 / 0,007 |
| Font del serif | 24 756 byte | 24 756 byte |

La build "prima" è servita da un server statico Python, la build "dopo" da `astro preview`. I due LCP quindi non si confrontano tra loro. Tutti e due restano sotto i 2,5 s. Il lavoro non aggiunge byte alla prima schermata: stesso file, stesso preload.

## 7. File toccati

- **Stili:**
  - `src/styles/storia.css`: token, regole dei titoli e dei numeri, `font-synthesis`, fascia e lastra Documenti;
  - `src/styles/sezioni.css`: numeri SCLN;
  - `src/styles/filo.css`: 6,5 h.
- **Componenti:**
  - `src/components/sezioni/Sistemi.astro` e `DocumentiFascia.astro`: l'etichetta;
  - `src/components/filo/LastraDocumenti.astro`: i nomi in due parti.
- **Anteprima EB Garamond:** `src/pages/index.astro` e `astro.config.mjs` (peso 600).
- **Prove:** `scripts/prove-home.mjs`.
- **Non toccati:** main, impostazioni Vercel, App/sito-web, `api/`, i due file `eval "$(ssh-agent -s)"`, i testi.
