# Fase 4, sessione 6: larghezza dei testi, sezione Problema, due immagini di "Tutto lo studio"

Data: 28/11/2026. Ramo: rifacimento-sito. Commit di partenza: 4add0b1. Niente pubblicazione, niente merge su main.

Solo i tre punti richiesti. Testi, ordine, colori, font, lastre, scena, animazioni, giro guidato, calcolatore, form e griglia della sessione 5 restano come prima.

## 1. In breve

1. **Larghezza dei testi (da 1024 px).** La riga dei paragrafi passa da 33rem a 42rem (circa 70 caratteri). Le intestazioni di sezione sono in colonna a ogni larghezza: etichetta, titolo sulle colonne 1-10, testo sotto sulle colonne 1-8. I titoli H2 e H3 vanno a capo con `text-wrap: pretty` al posto di `balance`. Tolti gli span che spezzavano i titoli di due frasi: restano solo gli a capo già voluti nei testi del piano. Il calcolatore e la scena di Come funziona tengono la riga di prima (33rem), come chiesto.
2. **Problema: una sezione sola.** Tutta su fondo blu notte. Sopra l'intestazione in colonna, poi i due numeri alla pari in oro, stesso corpo (96 px a 1440, 64 a 390): "37%" e "750 €", ognuno con la sua frase sotto e una riga più piccola. Da 1024 px stanno sulle colonne 1-6 e 7-12, sotto i 1024 uno sopra l'altro. Poi la barra della giornata, la legenda e la fonte Clio, la giornata tipo e la timeline, come prima. Il titolo "Solo il 37% della giornata diventa lavoro fatturabile." non c'è più: la frase è ora "della giornata diventa lavoro fatturabile." sotto il 37%, marcata [28/11] nel piano e nello script di confronto. Questo punto cambia anche il telefono, solo in questa sezione.
3. **Team e Contatti** sono ridisegnati sulla struttura del prodotto, presa dai due riferimenti (che non sono nel repo).
   - **Team** è la pagina Pratiche: titolo, "48 pratiche" e "Nuova pratica"; a sinistra "Tutte le pratiche" e i sei collaboratori con ruolo e numero di pratiche; a destra la tabella con cliente, pratica, stato (In corso, Aperta, Chiusa), urgenza, ore, e le cartelle di lavoro sotto due pratiche.
   - **Contatti** è il CRM: i quattro indicatori (Lead aperti, Valore stimato in pipeline, Incarichi 12 mesi, Conversione 12 mesi), poi le cinque colonne della pipeline, ognuna con una o due schede lead. Nel Vinto la scheda dice "Pratica aperta".

   Dati fittizi e pieni, con i nomi già presenti nella pagina; nessun nome reale, nessuno zero. Stesso materiale delle altre lastre. Il ritaglio segue il palco:
   - **intero** da 38rem;
   - **a 1280** la tabella perde la colonna del cliente e la pipeline la prima colonna;
   - **a 1024** tabella con pratica e stato, tre colonne di pipeline, indicatori due per due;
   - **sul telefono** solo i collaboratori, gli indicatori e la fine della pipeline.

   Il testo dell'interfaccia è sempre almeno 11,4 px reali.

## 2. Schermate, prima e dopo

A sinistra prima, a destra dopo. Movimento ridotto.

### Intestazioni di sezione: Come funziona e Tutto lo studio

| | 1440 px | 390 px |
|---|---|---|
| Come funziona | ![Come funziona, prima e dopo, 1440](s6/testa-come-funziona-1440.jpg) | ![Come funziona, prima e dopo, 390](s6/testa-come-funziona-390.jpg) |
| Tutto lo studio | ![Tutto lo studio, prima e dopo, 1440](s6/testa-studio-1440.jpg) | ![Tutto lo studio, prima e dopo, 390](s6/testa-studio-390.jpg) |

A 390 le intestazioni non cambiano: la differenza è solo da 1024 px.

### Problema intero

![Problema, prima e dopo, 1440](s6/problema-1440.jpg)

![Problema, prima e dopo, 390](s6/problema-390.jpg)

### Le due immagini nuove

| | 1440 px | 390 px |
|---|---|---|
| Team | ![Team, prima e dopo, 1440](s6/team-1440.jpg) | ![Team, prima e dopo, 390](s6/team-390.jpg) |
| Contatti | ![Contatti, prima e dopo, 1440](s6/crm-1440.jpg) | ![Contatti, prima e dopo, 390](s6/crm-390.jpg) |

### Aggiunta dopo la revisione: Avviso al cliente

Richiesta di Federico dopo la prima consegna. Il disegno parte dalla finestra "Richiedi documenti" del prodotto (riferimento non incluso nel repo), con queste modifiche:

- il titolo è "Avvisa il cliente";
- nel campo A c'è il destinatario con la sua email (Marta Rossi, marta.rossi@rossisrl.it, dati fittizi) al posto dell'avviso "il cliente non ha un'email";
- il contenuto è quello della pratica che la pagina già racconta: Rossi Srl c. Edilvetta, fase Diffida inviata, firma di Avv. Sara Lombrici, documenti da chiedere "Quarta fattura a Edilvetta" e "Contratto di appalto firmato";
- in fondo, Annulla e Invia al cliente.

Sul telefono restano destinatario, oggetto, l'inizio della mail, la spunta e i pulsanti. Testo mai sotto 11 px. A 1440 la finestra è la scena più alta del giro, e il palco cresce di 25 px per tutte le funzioni. Sul telefono il palco resta alto come prima.

| | 1440 px | 390 px |
|---|---|---|
| Avviso al cliente | ![Avviso al cliente, prima e dopo, 1440](s6/avviso-1440.jpg) | ![Avviso al cliente, prima e dopo, 390](s6/avviso-390.jpg) |

### Aggiunta dopo la revisione: Scadenze

Anche Scadenze segue ora la scheda vera del pannello, "Scadenza rilevata" (riferimento `14b_proposta-scadenza-pannello_dettaglio`, non incluso nel repo). La scheda ha:

- l'icona del calendario e il titolo;
- la data grande in serif con l'orario "09:00 (orario non indicato)";
- la scadenza "Deposito del ricorso per decreto ingiuntivo" e la pratica sotto;
- Conferma e Rifiuta;
- il bordo oro a sinistra, come nel prodotto.

La pratica è Rossi Srl c. Edilvetta, come nel resto della pagina. La data è 12 dic 2026, dopo la diffida, invece del 21 nov del riferimento: il 21 nov è già passato e veniva prima della diffida.

| | 1440 px | 390 px |
|---|---|---|
| Scadenze | ![Scadenze, prima e dopo, 1440](s6/scadenze-1440.jpg) | ![Scadenze, prima e dopo, 390](s6/scadenze-390.jpg) |

Il test di identità a 390 esclude ora anche queste due scene. Prove: 836 su 836.

## 3. Confronto pixel, prima e dopo

Pagina intera, prima (4add0b1) e dopo, con movimento ridotto. Le righe di pixel delle due pagine sono allineate con un diff, così gli spostamenti verticali non contano. Ogni elemento che ha cambiato altezza riceve in tutte e due le pagine la stessa altezza intera: senza questo accorgimento uno spostamento di mezzo pixel cambia la resa di tutto quello che segue e sembra una differenza.

| Larghezza | Sezioni con differenze | Dove |
|---|---|---|
| 390 | solo Problema | tutta la sezione; nessun'altra differenza in nessun'altra sezione |
| 1440 | Problema, Calcolatore, Come funziona, Tre sistemi, Tutto lo studio, Riepilogo, Risultati reali, Form | Problema intero; intestazioni di sezione; paragrafi con la riga nuova (testo di Ordine, Visibilità e Governance, resto della frase di Come funziona, testo del caso SCLN, testo accanto al form); titoli con l'a capo nuovo ("Governance Operativa", titolo del form) |
| 1280 | Problema, Calcolatore, Come funziona, Tre sistemi, Tutto lo studio, Riepilogo, Risultati reali, Form | come a 1440 |

Nessuna differenza in prima schermata, lastre, scena, voci, leve, calcolatore (fuori dalla sua intestazione), giro guidato, compliance, modulo, FAQ e piè di pagina. Le immagini Team e Contatti non compaiono nel confronto perché con movimento ridotto il giro mostra la prima funzione; le loro schermate sono al punto 2.

Il test automatico a 390 (in `scripts/prove-home.mjs`) controlla 462 elementi fuori da Problema, Team e Contatti: stessa posizione orizzontale, stessa misura, stesse righe del commit 4add0b1. La pagina sale tutta insieme di 163 px dopo il Problema.

## 4. Verifiche

| Verifica | Esito |
|---|---|
| `node scripts/prove-home.mjs` a 1440, 1280, 1024 e 390, con e senza movimento ridotto | 836 su 836 |
| Prove nuove: intestazioni in colonna, Problema (fondo, due numeri alla pari, corpo, ordine), Team e Contatti (contenuto, niente zeri o nomi reali, testo almeno 11 px) | verdi |
| `node scripts/verifica-uguali.mjs` | "Nessuna differenza.", con la frase del 37% tra i modificati del 28/11 |
| Contrasti sopra soglia | verde; colori nuovi delle lastre da 5,6:1 a 14,3:1 (la pastiglia "Chiusa" è stata scurita: era 4,4:1) |
| Trattino lungo nelle righe aggiunte | nessuno |
| Rilevatore impeccable sui file toccati | una sola segnalazione, la barra laterale in `sezioni.css` riga 510, già presente nella sessione 5 |

Budget, stesso server statico per prima e dopo:

| Misura | Prima | Dopo | Limite |
|---|---|---|---|
| JavaScript (gzip) | 4,2 KB | 4,2 KB | non cresce |
| LCP mobile | 1,80 s | 1,82 s | 2,5 s |
| CLS a 390 px | 0,0059 | 0,0059 | 0,1 |
| CLS a 1440 px | 0,0001 | 0,0001 | 0,1 |

## 5. Scelte da rivedere

1. A 1280 e 1024 le immagini Team e Contatti tolgono colonne per restare leggibili nel palco: prima il cliente e la prima colonna della pipeline, poi urgenza e ore. Il palco non cambia misura.
2. I numeri di Team e Contatti sono inventati ma coerenti tra loro: i collaboratori sono le sei persone del "Valore per socio e collaboratore", il numero di pratiche di ognuno è quello delle sue "gestite", il valore in pipeline (43.500 €) è la somma dei sei lead aperti. Vanno confermati come gli altri dati fittizi.
3. Nel piano e nello script di confronto la frase del 37% è marcata [28/11]. Il testo di prima non era quello di main ("Solo il 36%") ma la correzione [≈] già approvata: lo script ora lo accetta se la riga lo dice (`era [≈]`).
4. Con la riga a 42rem il testo del riepilogo arriva a 71 caratteri; la prova che prima chiedeva 65 al massimo ora chiede 75 da 1024 px.

## 6. File toccati

- Stili: `src/styles/griglia.css` (riga 42rem, intestazione in colonna, `pretty`), `src/styles/storia.css` (Problema su una sezione sola, i due numeri), `src/styles/filo.css` (tolti gli stili del 37% da solo), `src/styles/sezioni.css` (Team e Contatti).
- Componenti: `Problema`, `Studio`, `Sistemi`, `ComeFunziona`, `Riepilogo`, `Risultati`.
- Testi: `src/content/storia.ts`, `docs/PIANO-STORYLINE.md`.
- Prove: `scripts/prove-home.mjs`, `scripts/verifica-uguali.mjs`, `scripts/griglia.mjs`; riferimento a 390 rifatto sul commit 4add0b1 (`scripts/riferimenti/impaginazione-390-4add0b1.json`, al posto di quello del 1d683d5).
- Non toccati: main, impostazioni Vercel, App/sito-web, `api/`, i due file `eval "$(ssh-agent -s)"`.
