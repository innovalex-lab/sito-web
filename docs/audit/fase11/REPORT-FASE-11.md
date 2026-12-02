# Report fase 11: nuova struttura della homepage (2/12/2026)

## Stato iniziale
- Ramo `rifacimento-sito` a `d75fcd4` (report fase 10). Main a `3975e83` (merge fase 10).
- Produzione: deploy 8193832560, `sito-88wz67snu-innovalexs-projects.vercel.app` (commit 3975e83).

## Commit e anteprima
- `14786e1` Fase 11: nuova struttura della homepage. Anteprima: https://sito-er3cunf2v-innovalexs-projects.vercel.app
- `8ec2544` Testo di Federico e ordine finale, dopo l'anteprima. Anteprima: https://sito-kldp0tg5o-innovalexs-projects.vercel.app
- Ok di Federico in chat dopo l'anteprima ("Mi piace tutto", poi "metti tutto online"), con due richieste applicate nel secondo commit:
  - testo nuovo della sua sezione;
  - ordine Risultati, Compliance, form, Chi siamo, FAQ, fascia finale, piè di pagina.

## Merge e deploy
- Merge `4472fab` su main (`--no-ff`), push il 2/12/2026.
- Nessun file di `api/`, nessuno dei due file `eval "$(ssh-agent -s)"`, nessun `vercel.json` nel merge.
- Nuovo deploy di produzione: 8224942604, `sito-lb6os5973-innovalexs-projects.vercel.app`.
- Deploy precedente: 8193832560, `sito-88wz67snu-innovalexs-projects.vercel.app`.
- Pagine confrontate prima e dopo il deploy (senza cache, byte per byte), tutte identiche:

  | Pagina | Esito |
  |---|---|
  | /contratti | identica |
  | /contratti/privacy | identica |
  | /contratti/terms | identica |
  | /robots.txt | identica |
  | /sitemap.xml | identica |
- **Console** su www.innovalexai.it, a 1440 e 390 px: pulita.
- **Statistiche:** sul sito pubblicato la pagina vista è in coda e le origini dei pulsanti sono quelle di prima. Il codice delle statistiche non è cambiato. Nella build di produzione la prova controlla gli stessi eventi di prima: menu, prima schermata, visibilità economica, riepilogo, risultati reali, "Calcolo richiesto", "Analisi inviata". Il pulsante della fascia finale tiene l'origine `riepilogo-diagnosi` del riepilogo che sostituisce.

## Testi, prima e dopo (principali)
| Dove | Prima (fase 10) | Dopo |
|---|---|---|
| Titolo | Recupera il fatturato che il tuo studio legale oggi non vede. | Tutto lo studio legale sotto il tuo controllo. |
| Riga sotto il titolo | (nessuna) | Da un clic sulla mail al pagamento. |
| Sottotitolo | INNOVALEX trasforma le email e le attività che oggi non segni... | Collaboratori, documenti, scadenze e redditività in un solo sistema, che parte dalla posta che usi già. ... Senza timesheet. |
| Pulsante secondario | Scopri il problema | Guarda come funziona |
| Menu | Il Problema, Come Funziona, Calcola il Tuo Costo, Risultati Reali, Chi Siamo... | Come funziona, Collaboratori, Documenti, Redditività, Risultati, Chi siamo, FAQ |
| Tre pilastri | (sezione nuova) | Tre cose che oggi ti portano via la settimana. Un solo sistema. |
| Problema, apertura | Ogni giorno, il tuo studio produce valore che non riesce a misurare... | Il diritto lo fai tu. Ma la settimana se la prendono altre cose: ... |
| Calcolatore, titolo | Quanto vi sta costando il 'facciamo come sempre'? | Quanto vale il tempo che INNOVALEX può restituire al tuo studio? |
| Calcolatore, sotto il risultato | (nessuna) | Stima basata sui dati che inserisci. |
| Ciclo economico | cinque passi, fino a solleciti e incasso | Proforma. Fatturata. Pagata. |
| Risultati, titolo del caso | Il controllo economico che usiamo ogni giorno, prima di proporlo a te. | Il sistema che usiamo ogni giorno, prima di proporlo a te. |
| Chi siamo, Federico | Ho costruito INNOVALEX perché il problema che risolve non ha una soluzione sul mercato italiano. (più il paragrafo sul primo cliente) | Ho deciso di costruire INNOVALEX perché, dopo due anni a fianco degli studi legali, ho visto che il problema che risolve non aveva una soluzione sul mercato. (tre paragrafi) |
| Fascia finale | riepilogo "Meno lavoro manuale. Più lavoro fatturato." | Tutto lo studio legale sotto il tuo controllo. / Da un clic sulla mail al pagamento. |

Tutti gli altri testi sono in `docs/PIANO-STORYLINE.md` con le date [2/12], [+2/12] e [-2/12]. Il confronto dei testi (`scripts/verifica-uguali.mjs`) dà "Nessuna differenza." Nel testo di Federico ho fatto due ritocchi: una virgola prima di "dopo due anni" e "studi legali" in minuscolo.

## Parole vietate
Ho cercato nell'HTML di produzione: report, automazione, automatizzato, recupera il fatturato, fatturato invisibile, ore fatturate, più fatturato, solleciti, riconciliazione, riconcilia.
- Compare solo "report", nella grafica del pannello: "Includi nel report" e la sua descrizione accessibile ("inclusa nel report. Si preme Conferma.").
- La fonte Clio non c'è più.
- La build di produzione ora si ferma se una di queste parole compare nella home o nella 404 (`scripts/verifica-testi.mjs`, `regoleHome`).

## Difetto del calcolatore sul telefono
- **Causa:** la scheda di un modulo è un'etichetta alta con la casella in alto. Toccando la scheda, il browser dà il fuoco alla casella. Se la casella era sotto la barra fissa (72 px), il browser la riportava al centro dello schermo e la pagina saltava di circa 400 px, portando via risultato e campo email.
- **Correzione** (`src/scripts/calcolatore.ts`): il tocco sulla scheda cambia la casella e le dà il fuoco con `preventScroll`. Il tocco diretto sulla casella e la tastiera restano quelli del browser.
- **Prova nuova**, a 390 × 844 e 360 × 740, con tocco vero:

  | Misura | 390 × 844 | 360 × 740 |
  |---|---|---|
  | Spostamento della pagina, senza correzione | −397 px | −345 px |
  | Spostamento della pagina, con correzione | 0 | 0 |

  Anche il tocco sul pulsante del calcolo dettagliato non sposta la pagina, e il campo email resta nello schermo.

## Prove
- `scripts/prove-home.mjs`: 1097/1097 in anteprima, 1098/1098 in produzione.
- `npm test` passa. JSON-LD senza errori (Organization, WebSite, SoftwareApplication, FAQPage con 8 domande).
- Prove nuove:
  - tocco sul calcolatore, a 390 × 844 e 360 × 740;
  - menu senza sovrapposizioni a 1440, 1366, 1280, 1279, 1024, 768, 390 e 360 px;
  - parole vietate nella home;
  - tre pilastri, fascia finale, ordine delle sezioni.
- Soglie abbassate:

  | Prova | Prima | Ora | Perché |
  |---|---|---|---|
  | Animazioni della fattura | almeno 10 | almeno 6 | il ciclo ha 3 stati invece di 5 |
  | Blocchi sulla griglia | almeno 60 | almeno 40 | via riepilogo, Tutto lo studio e numeri della prima schermata |
  | Intestazioni di sezione | almeno 8 | almeno 7 | via Studio e riepilogo |
- Prove cambiate:
  - **Prima schermata a 390 px:** si chiede solo il pulsante principale nel primo schermo. Il secondario finisce a 872 px su 844.
  - **Impaginazione a 390 px:** prima si confrontava in sequenza su tutta la pagina. Ora si confronta sezione per sezione con la build della fase 10 (`scripts/riferimenti/sezioni-390-fase10.json`, `SEZIONI_FASE11` in `scripts/griglia.mjs`), perché l'ordine delle sezioni è cambiato. Le parti cambiate apposta sono escluse e sono elencate lì.
  - **Gerarchia dei titoli:** la fascia Documenti e "Ogni email al posto giusto" si confrontano come due blocchi distinti.
- Screenshot a 1440 e 390 px, in `foto/`: prima schermata, tre pilastri, Redditività, calcolatore prima e dopo il tocco, Chi siamo, fascia finale.
