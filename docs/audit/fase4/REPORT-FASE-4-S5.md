# Fase 4, sessione 5: griglia e gerarchia su desktop

Data: 28/11/2026. Ramo: rifacimento-sito. Commit di partenza: 1d683d5. Niente pubblicazione, niente merge su main.

Cambia solo l'impaginazione da 1024 px in su. Testi, immagini, lastre, animazioni e comportamenti sono quelli di prima. Unico testo nuovo: cinque etichette.

## 1. In breve

- Una griglia sola: il contenitore della pagina (a 1440 px il contenuto va da 48 a 1392 px), 12 colonne, 32 px tra le colonne. Le classi sono in `src/styles/griglia.css`; le sezioni non hanno più colonne proprie.
- Prima, a 1440 px, 15 blocchi principali su 63 partivano fuori dalle linee di colonna, e le colonne di destra cominciavano a nove distanze diverse (651, 658, 736, 752, 840, 845, 851, 868, 973 px). Ora nessun blocco è fuori linea e le colonne di destra cominciano a quattro: 507 (colonna 5), 621 (colonna 6), 736 (colonna 7), 965 (colonna 9).
- Il contenitore di form e FAQ non era più stretto degli altri: era già 48-1392. La differenza che si vedeva veniva dalla sua divisione 5/7 con uno spazio largo in mezzo. Ora usa le stesse colonne delle altre sezioni.
- Intestazione standard da 1280 px: etichetta e titolo sulle colonne 1-6, testo sulle colonne 7-12, allineato in alto al titolo. Tra 1024 e 1279 px in colonna sulle colonne 1-8.
- Una scala fissa, un corpo per livello (sezione 4).
- Etichetta oro sopra ogni titolo di sezione. Cinque nuove: "Tre sistemi", "La piattaforma", "In sintesi", "Sicurezza e compliance", "FAQ".
- Pulsanti: pieno blu inchiostro sui fondi chiari, pieno oro chiaro con testo blu sui fondi scuri, stessa altezza (44 px) e stesso raggio (3 px).
- Come funziona ha un solo titolo di sezione.
- Sotto i 1024 px l'impaginazione è identica a prima: lo prova un test su 517 elementi a 390 px.

## 2. Schermate, prima e dopo

Movimento ridotto, così ogni sezione è ferma nello stesso stato.

### 1440 px

| Sezione | Prima | Dopo |
|---|---|---|
| Prima schermata | ![Prima schermata, prima, 1440](s5/prima/eroe-1440.jpg) | ![Prima schermata, dopo, 1440](s5/dopo/eroe-1440.jpg) |
| Problema | ![Problema, prima, 1440](s5/prima/problema-1440.jpg) | ![Problema, dopo, 1440](s5/dopo/problema-1440.jpg) |
| Calcolatore | ![Calcolatore, prima, 1440](s5/prima/calcolatore-1440.jpg) | ![Calcolatore, dopo, 1440](s5/dopo/calcolatore-1440.jpg) |
| Come funziona | ![Come funziona, prima, 1440](s5/prima/come-funziona-1440.jpg) | ![Come funziona, dopo, 1440](s5/dopo/come-funziona-1440.jpg) |
| Tre sistemi e Ordine Operativo | ![Tre sistemi e Ordine Operativo, prima, 1440](s5/prima/sistemi-ordine-1440.jpg) | ![Tre sistemi e Ordine Operativo, dopo, 1440](s5/dopo/sistemi-ordine-1440.jpg) |
| Visibilità Economica | ![Visibilità Economica, prima, 1440](s5/prima/visibilita-economica-1440.jpg) | ![Visibilità Economica, dopo, 1440](s5/dopo/visibilita-economica-1440.jpg) |
| Governance Operativa | ![Governance Operativa, prima, 1440](s5/prima/governance-1440.jpg) | ![Governance Operativa, dopo, 1440](s5/dopo/governance-1440.jpg) |
| Tutto lo studio | ![Tutto lo studio, prima, 1440](s5/prima/studio-1440.jpg) | ![Tutto lo studio, dopo, 1440](s5/dopo/studio-1440.jpg) |
| Riepilogo | ![Riepilogo, prima, 1440](s5/prima/riepilogo-1440.jpg) | ![Riepilogo, dopo, 1440](s5/dopo/riepilogo-1440.jpg) |
| Compliance | ![Compliance, prima, 1440](s5/prima/compliance-1440.jpg) | ![Compliance, dopo, 1440](s5/dopo/compliance-1440.jpg) |
| Risultati reali | ![Risultati reali, prima, 1440](s5/prima/risultati-1440.jpg) | ![Risultati reali, dopo, 1440](s5/dopo/risultati-1440.jpg) |
| Form e FAQ | ![Form e FAQ, prima, 1440](s5/prima/contatti-1440.jpg) | ![Form e FAQ, dopo, 1440](s5/dopo/contatti-1440.jpg) |

### 1280 px

| Sezione | Prima | Dopo |
|---|---|---|
| Prima schermata | ![Prima schermata, prima, 1280](s5/prima/eroe-1280.jpg) | ![Prima schermata, dopo, 1280](s5/dopo/eroe-1280.jpg) |
| Problema | ![Problema, prima, 1280](s5/prima/problema-1280.jpg) | ![Problema, dopo, 1280](s5/dopo/problema-1280.jpg) |
| Calcolatore | ![Calcolatore, prima, 1280](s5/prima/calcolatore-1280.jpg) | ![Calcolatore, dopo, 1280](s5/dopo/calcolatore-1280.jpg) |
| Come funziona | ![Come funziona, prima, 1280](s5/prima/come-funziona-1280.jpg) | ![Come funziona, dopo, 1280](s5/dopo/come-funziona-1280.jpg) |
| Tre sistemi e Ordine Operativo | ![Tre sistemi e Ordine Operativo, prima, 1280](s5/prima/sistemi-ordine-1280.jpg) | ![Tre sistemi e Ordine Operativo, dopo, 1280](s5/dopo/sistemi-ordine-1280.jpg) |
| Visibilità Economica | ![Visibilità Economica, prima, 1280](s5/prima/visibilita-economica-1280.jpg) | ![Visibilità Economica, dopo, 1280](s5/dopo/visibilita-economica-1280.jpg) |
| Governance Operativa | ![Governance Operativa, prima, 1280](s5/prima/governance-1280.jpg) | ![Governance Operativa, dopo, 1280](s5/dopo/governance-1280.jpg) |
| Tutto lo studio | ![Tutto lo studio, prima, 1280](s5/prima/studio-1280.jpg) | ![Tutto lo studio, dopo, 1280](s5/dopo/studio-1280.jpg) |
| Riepilogo | ![Riepilogo, prima, 1280](s5/prima/riepilogo-1280.jpg) | ![Riepilogo, dopo, 1280](s5/dopo/riepilogo-1280.jpg) |
| Compliance | ![Compliance, prima, 1280](s5/prima/compliance-1280.jpg) | ![Compliance, dopo, 1280](s5/dopo/compliance-1280.jpg) |
| Risultati reali | ![Risultati reali, prima, 1280](s5/prima/risultati-1280.jpg) | ![Risultati reali, dopo, 1280](s5/dopo/risultati-1280.jpg) |
| Form e FAQ | ![Form e FAQ, prima, 1280](s5/prima/contatti-1280.jpg) | ![Form e FAQ, dopo, 1280](s5/dopo/contatti-1280.jpg) |

## 3. Griglia, prima e dopo

Misura automatica (`node scripts/griglia.mjs griglia <url> <larghezza>`): x di partenza di ogni blocco principale e scarto dalla linea di colonna più vicina. In grassetto i blocchi che prima erano fuori linea (tolleranza 2 px).

Bordi del contenitore, 18 contenitori misurati: 48-1392 a 1440 px e 48-1232 a 1280 px, uguali in tutte le sezioni sia prima sia dopo.

| | 1440 px | 1280 px |
|---|---|---|
| Blocchi fuori linea, prima | 15 su 63 | 15 su 63 |
| Blocchi fuori linea, dopo | 0 su 63 | 0 su 63 |
| Scarto massimo, dopo | 0,3 px | 0,3 px |

| Sezione | Blocco | Prima: x a 1440 | Prima: scarto | Dopo: x a 1440 | Dopo: colonna | Prima: x a 1280 | Dopo: x a 1280 |
|---|---|---|---|---|---|---|---|
| Prima schermata | titolo | 48 | in linea | 48 | 1 | 48 | 48 |
| Problema | titolo | 48 | in linea | 48 | 1 | 48 | 48 |
| Problema | 750 € | 973 | **+8 px** | 965 | 9 | 863 (**+4 px**) | 859 |
| Problema | 37% | 48 | in linea | 48 | 1 | 48 | 48 |
| Problema | frase del 37% | 752 | **+16 px** | 507 | 5 | 672 (**+16 px**) | 453 |
| Problema | barra della giornata | 48 | in linea | 48 | 1 | 48 | 48 |
| Problema | giornata tipo | 48 | in linea | 48 | 1 | 48 | 48 |
| Problema | timeline | 752 | **+16 px** | 736 | 7 | 672 (**+16 px**) | 656 |
| Calcolatore | titolo | 48 | in linea | 48 | 1 | 48 | 48 |
| Calcolatore | testo | 48 | in linea | 736 | 7 | 48 | 656 |
| Calcolatore | comandi | 48 | in linea | 48 | 1 | 48 | 48 |
| Calcolatore | risultato | 845 | **-6 px** | 736 | 7 | 752 (**-5 px**) | 656 |
| Come funziona | titolo | 48 | in linea | 48 | 1 | 48 | 48 |
| Come funziona | paragrafi | 48 | in linea | 736 | 7 | 48 | 656 |
| Come funziona | testo del pannello | 868 | **+17 px** | 736 | 7 | 771 (**+14 px**) | 656 |
| Come funziona | frase | 48 | in linea | 48 | 1 | 48 | 48 |
| Come funziona | titolo della scena | 48 | in linea | 48 | 1 | 48 | 48 |
| Come funziona | testo del passo | 48 | in linea | 48 | 1 | 48 | 48 |
| Come funziona | lastra | 651 | **+30 px** | 736 | 7 | 584 (**+29 px**) | 656 |
| Tre sistemi | titolo | 48 | in linea | 48 | 1 | 48 | 48 |
| Tre sistemi | testo | 48 | in linea | 736 | 7 | 48 | 656 |
| Ordine Operativo | titolo | 48 | in linea | 48 | 1 | 48 | 48 |
| Ordine Operativo | lastra | 851 | in linea | 736 | 7 | 757 | 656 |
| Ordine Operativo | voce 1 | 48 | in linea | 48 | 1 | 48 | 48 |
| Ordine Operativo | voce 2 | 394 | in linea | 392 | 4 | 354 | 352 |
| Ordine Operativo | voce 3 | 48 | in linea | 736 | 7 | 48 | 656 |
| Ordine Operativo | voce 4 | 394 | in linea | 1080 | 10 | 354 | 960 |
| Visibilità Economica | titolo | 48 | in linea | 48 | 1 | 48 | 48 |
| Visibilità Economica | testo | 48 | in linea | 48 | 1 | 48 | 48 |
| Visibilità Economica | scena | 736 | in linea | 736 | 7 | 656 | 656 |
| Visibilità Economica | leva 1 | 48 | in linea | 48 | 1 | 48 | 48 |
| Visibilità Economica | leva 2 | 756 | **+20 px** | 392 | 4 | 672 (**+16 px**) | 352 |
| Visibilità Economica | leva 3 | 48 | in linea | 736 | 7 | 48 | 656 |
| Visibilità Economica | leva 4 | 756 | **+20 px** | 1080 | 10 | 672 (**+16 px**) | 960 |
| Governance Operativa | titolo | 48 | in linea | 48 | 1 | 48 | 48 |
| Governance Operativa | lastra | 851 | in linea | 736 | 7 | 757 | 656 |
| Governance Operativa | voce 1 | 48 | in linea | 48 | 1 | 48 | 48 |
| Governance Operativa | voce 2 | 394 | in linea | 392 | 4 | 354 | 352 |
| Governance Operativa | voce 3 | 48 | in linea | 736 | 7 | 48 | 656 |
| Governance Operativa | voce 4 | 394 | in linea | 1080 | 10 | 354 | 960 |
| Tutto lo studio | titolo | 48 | in linea | 48 | 1 | 48 | 48 |
| Tutto lo studio | testo | 48 | in linea | 736 | 7 | 48 | 656 |
| Tutto lo studio | elenco | 48 | in linea | 48 | 1 | 48 | 48 |
| Tutto lo studio | palco | 658 | **+37 px** | 621 | 6 | 586 (**+31 px**) | 555 |
| Riepilogo | titolo | 48 | in linea | 48 | 1 | 48 | 48 |
| Riepilogo | testo | 48 | in linea | 736 | 7 | 48 | 656 |
| Riepilogo | blocco 1 | 48 | in linea | 48 | 1 | 48 | 48 |
| Riepilogo | blocco 2 | 515 | **+8 px** | 507 | 5 | 460 (**+7 px**) | 453 |
| Riepilogo | blocco 3 | 982 | **+17 px** | 965 | 9 | 871 (**+12 px**) | 859 |
| Compliance | titolo | 48 | in linea | 48 | 1 | 48 | 48 |
| Compliance | voce 1 | 48 | in linea | 48 | 1 | 48 | 48 |
| Compliance | voce 2 | 507 | in linea | 507 | 5 | 453 | 453 |
| Compliance | voce 3 | 965 | in linea | 965 | 9 | 859 | 859 |
| Risultati reali | titolo | 48 | in linea | 48 | 1 | 48 | 48 |
| Risultati reali | caso | 48 | in linea | 48 | 1 | 48 | 48 |
| Risultati reali | citazione | 840 | **-11 px** | 736 | 7 | 747 (**-10 px**) | 656 |
| Form | titolo e testo | 48 | in linea | 48 | 1 | 48 | 48 |
| Form | modulo | 658 | **+37 px** | 736 | 7 | 586 (**+31 px**) | 656 |
| FAQ | titolo | 48 | in linea | 48 | 1 | 48 | 48 |
| FAQ | domande | 658 | **+37 px** | 736 | 7 | 586 (**+31 px**) | 656 |
| Piè di pagina | marchio | 48 | in linea | 48 | 1 | 48 | 48 |
| Piè di pagina | contatti | 507 | in linea | 507 | 5 | 453 | 453 |
| Piè di pagina | compliance | 1051 | **-29 px** | 1080 | 10 | 933 (**-27 px**) | 960 |

Dopo, lo scarto è "in linea" per tutti i blocchi a tutte e due le larghezze. La prova controlla anche i 65 figli diretti delle griglie comuni, a 1440, 1280 e 1024 px.

## 4. Scala dei titoli applicata

| Livello | Dove | 1440 px | 1280 px | 1024 px |
|---|---|---|---|---|
| Titolo della prima schermata (H1) | "L'Infrastruttura Operativa..." | invariato | invariato | invariato |
| Titolo di sezione (H2) | i dieci titoli di sezione, il titolo di Visibilità Economica, la frase "Gli altri software...", la frase del 37% | 44 | 40,6 | 36 |
| Sottotitolo (H3) | Ordine Operativo, Governance Operativa, Giornata tipo, Timeline, titolo della scena, caso SCLN | 30 | 28,4 | 26 |
| Voce o leva (H4), serif | voci di Ordine e Governance, leve, funzioni dello studio, voci di compliance | 20 | 20 | 20 |
| Testo introduttivo | il testo accanto o sotto il titolo | 19 | 19 | 19 |
| Testo corrente | paragrafi delle voci, FAQ, caso | 17 | 17 | 17 |
| Note | fonti, formule, aiuti dei campi | 14 | 14 | 14 |

Ordine dei titoli: un H1, poi H2, H3, H4 senza salti (prova già esistente, verde a tutte le larghezze).

Etichette nuove, presenti anche su telefono:

| Titolo | Etichetta |
|---|---|
| Una sola infrastruttura. Tre risultati che cambiano come lavori. | Tre sistemi |
| Tutto lo studio in un posto. | La piattaforma |
| Meno lavoro manuale. Più lavoro fatturato. | In sintesi |
| La Compliance non è un dettaglio. | Sicurezza e compliance |
| Domande frequenti | FAQ |

## 5. Video dello scorrimento

- [1440](https://raw.githubusercontent.com/innovalex-lab/sito-web/b086504f62edb8ad5a2c733c734fa9c508b6634f/docs/audit/fase4/s5/scorrimento-1440.webm)

## 6. Verifiche

| Verifica | Esito |
|---|---|
| `node scripts/prove-home.mjs` a 1440, 1280, 1024 e 390 px, con e senza movimento ridotto | 804 su 804 |
| Griglia a 1440, 1280 e 1024: stessi bordi del contenitore, ogni blocco su una linea di colonna (2 px) | verde |
| 390 px identico a prima (517 elementi: stessa x, stessa larghezza, stessa altezza, stesse righe) | verde |
| Ordine dei titoli | verde |
| Contrasti sopra soglia, compreso il pulsante oro chiaro con testo blu (8,2:1) | verde |
| `node scripts/verifica-uguali.mjs` | "Nessuna differenza.", con le cinque etichette elencate a parte |
| Trattino lungo nelle righe aggiunte | nessuno |

A 390 px le sole differenze sono le cinque etichette. Ognuna sposta in giù quello che segue di 36,5 o 37 px; la pagina è più lunga di 184 px (22.965 prima, 23.149 dopo). Lo stesso confronto fatto a mano a 640, 768 e 1000 px dà lo stesso risultato.

Budget, stesso server statico per prima e dopo:

| Misura | Prima | Dopo | Limite |
|---|---|---|---|
| JavaScript (gzip) | 4,2 KB | 4,2 KB | non cresce |
| LCP mobile | 1,76 s | 1,76 s | 2,5 s |
| CLS a 390 px | 0,0059 | 0,0059 | 0,1 |
| CLS a 1440 px | 0,0001 | 0,0001 | 0,1 |

Un difetto trovato e corretto: a 1280 px, nella prima schermata, la frase "lavori dalla posta che usi già" aveva un contrasto di 3,6:1 sulla foto (soglia 4,5). C'era già nel commit di partenza, ma 1280 non era tra le larghezze provate. La velatura più fitta, che valeva fino a 1279 px, ora vale fino a 1439. L'impaginazione della prima schermata non cambia.

## 7. Scelte da rivedere

1. Il pulsante oro è pieno ovunque, anche su telefono e nella prima schermata ("Scopri il problema") e nel calcolatore ("Scopri la Soluzione"). Cambia solo il colore, non l'impaginazione, ma su telefono si vede.
2. "Prenota l'analisi gratuita" dopo le leve di Visibilità Economica c'è solo da 1024 px. Sotto l'ho nascosto per lasciare il telefono identico a prima. Se lo vuoi anche lì, è una riga.
3. I titoli di due frasi (Come funziona, Tre sistemi), a 44 px su sei colonne, vanno su quattro righe: ogni frase è bilanciata per conto suo.
4. Il calcolatore è passato da 7/5 a 6/6. Risultati reali è 6/6. Nel form il testo sta sulle colonne 1-5 e il modulo sulle 7-12; nel modulo l'etichetta "Quante persone lavorano nello studio?" va su due righe.
5. La prima frase del pannello di Come funziona ("Il tuo centro di comando, dentro la tua email.") ora è grassetto in serif dentro il paragrafo, non più un titolo.
6. Le voci di Ordine e Governance sono in serif a 20 px solo da 1024 px. Su telefono restano come prima.
7. Il titolo di Visibilità Economica, al corpo di un titolo di sezione, occupa tre righe sulle colonne 1-6. La scheda "6,5 h" sta sotto la lastra, dentro l'area della scena.
8. Nella scena fissa di Come funziona le lastre partono dalla linea della colonna 7, come nelle altre sezioni.
9. Restano aperti dalle sessioni precedenti: durata del giro (3 secondi), cifre per persona inventate, titolo "Valore per socio e collaboratore".

## 8. Cosa ha fatto ogni skill

- impeccable (layout, typeset): la griglia unica e la scala. Il suo rilevatore sui file toccati segnala due barre colorate laterali che c'erano già (`sezioni.css` riga 510, `filo.css` riga 301), fuori dal perimetro di questa sessione.
- design-taste-frontend e frontend-design: controllo visivo delle sezioni a 1440, 1280 e 1024 px. Le loro regole contro le etichette sopra i titoli sono in conflitto con la richiesta: vale la richiesta.
- unslop-ui: nessun testo riscritto. Le cinque etichette sono quelle richieste.

## 9. File toccati

- Nuovi: `src/styles/griglia.css`, `scripts/griglia.mjs`, `scripts/riferimenti/impaginazione-390-1d683d5.json`.
- Componenti (solo classi di griglia, etichette nuove, pulsante di Visibilità Economica): `Problema`, `Calcolatore`, `ComeFunziona`, `SistemaAffiancato`, `Sistemi`, `Studio`, `Riepilogo`, `Risultati`, `Diagnosi`, `PiePagina`.
- Stili: tolte da `filo.css`, `sezioni.css` e `storia.css` le colonne proprie di ogni sezione da 1024 px; pulsante oro pieno; velatura della prima schermata fino a 1439 px.
- Testi: `src/content/storia.ts` (cinque etichette), `docs/PIANO-STORYLINE.md` (impaginazione su desktop e righe [+] delle etichette).
- Prove: `scripts/prove-home.mjs` (larghezza 1280, prove nuove), `scripts/verifica-uguali.mjs` (etichette elencate a parte).
- Non toccati: main, impostazioni Vercel, App/sito-web, `api/`, i due file `eval "$(ssh-agent -s)"`.
