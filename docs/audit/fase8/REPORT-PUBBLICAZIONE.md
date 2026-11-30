# Fase 8: pubblicazione

Data: 30/11/2026. **Il sito nuovo è in produzione dalle 13:08.** Nessun ritorno indietro.

## 1. Riferimenti

| Cosa | Valore |
|---|---|
| Commit pubblicato (merge su main) | 0f62634 (genitori f9fa073 e 9c40ffd) |
| Tag del sito di prima | sito-pre-rifacimento, oggetto 349458f, commit f9fa073 |
| Deploy di produzione nuovo | C3AsboMufeMWTsQ4MPvgsGieM57h, https://sito-knqt0a16k-innovalexs-projects.vercel.app |
| Deploy di produzione precedente | FBKzVjGXq, https://sito-27nxr0dvi-innovalexs-projects.vercel.app |
| Privacy senza Resend, frase del calcolo | 686c050 |
| Favicon | d7a6849 |
| Prove lette dal tag | 9c40ffd |

Il merge è uguale al ramo, file per file. I file `eval` non esistono né in main né nel ramo, quindi il merge non li ha toccati. api/ è identica a prima. Merge fatto in una cartella di lavoro separata, perché main conteneva node_modules.

Privacy e cookie: Federico ha indicato la rilettura dell'Avv. Cocola come fatta.

## 2. Favicon

![](favicon-16-32.png)

Barra chiara a sinistra, scura a destra; 16 px sopra, 32 px sotto, a grandezza vera e ingrandite.

- **Sorgente cambiata.** In Downloads favicon-sito.png non c'era più: alle 12:21 è arrivato favicon-sito.svg. È lo stesso disegno, controllato a vista, con le stesse proporzioni (2045 × 2048). L'originale non è stato toccato.
- Copia a 1024 × 1024 con una colonna trasparente a destra, senza deformazioni: `scripts/sorgenti/favicon-1024.png`.
- favicon.ico (16, 32, 48) e apple-touch-icon.png (180) con fondo bianco.
- **L'SVG non è vettoriale:** contiene due PNG e pesa 219 KB. Tolto quindi il link a brand/favicon.svg. Il vecchio file resta nella cartella, ma nessuna pagina lo cita.
- **Icona usata dal browser:** la pagina dichiara una sola icona, /favicon.ico, quindi i browser usano quella (iPhone usa apple-touch-icon.png). La scheda di un browser vero non l'ho fotografata.
- Icone 192 e 512 per il manifest non fatte: il sito non ha un manifest e l'ultimo brief non le chiedeva.

## 3. Prove prima del merge

| Prova | Esito |
|---|---|
| Playwright, build di anteprima | 1154 su 1154 |
| Playwright, build di produzione | 1155 su 1155 |
| Playwright, build finale dopo il tag (npm ci) | 1155 su 1155 |
| Confronto dei testi | nessuna differenza |
| Dati strutturati con schema.org | nessun errore |
| npm test | passa |
| Build di produzione | nessun blocco |

## 4. Indirizzi prima e dopo, senza cache

Prima 12:50, dopo 13:08. Impronta: primi 12 caratteri SHA-256.

| Indirizzo | Prima | Dopo | Esito |
|---|---|---|---|
| / | 200 d6d8eeb4d0e3 | 200 e2afda4d1ec9 | sito nuovo, index, canonical giusto |
| /contratti | 200 271ca8a5ccee | 200 271ca8a5ccee | **identico** |
| /contratti/privacy | 200 a860d25b3225 | 200 a860d25b3225 | **identico** |
| /contratti/terms | 200 7d61d92c172b | 200 7d61d92c172b | **identico** |
| /robots.txt | 200 eaf13e90c850 | 200 eaf13e90c850 | **identico** |
| /sitemap.xml | 200 c2cd8280f100 | 200 c2cd8280f100 | **identico** |
| /sitemap-index.xml | 404 | 200 1d669ddf048a | nuovo |
| /sitemap-0.xml | 404 | 200 1228c1e4fdf2 | home, privacy, cookie |
| /privacy-policy.html | 200 f49ad1c004fc | 200 2f6279d72a42 | data 30 novembre 2026 |
| /cookie-policy.html | 200 4ffabfd29741 | 200 0858ca28f800 | data 30 novembre 2026 |
| /favicon.ico | 404 | 200 81f6864f39f2 | nuova |
| /apple-touch-icon.png | 404 | 200 7c5d6e4094e4 | nuova |
| /og-innovalex.jpg | 404 | 200 ba34b69ef480 | nuova |
| /pagina-che-non-esiste | 404 testo di Vercel | 404 | nello stile del sito |

## 5. Intestazioni (curl -I)

Su tutti e cinque, prima e dopo: HTTP 200, `server: Vercel`, `x-vercel-cache: HIT`, nessun reindirizzamento, stesso etag.

| Indirizzo | x-matched-path | x-vercel-id prima | x-vercel-id dopo |
|---|---|---|---|
| /contratti | / | fra1:fra1:fra1::wdh9b-1796039441963-72aa2dfef5b4 | fra1:fra1:fra1::vpqq7-1796040535996-551d1cf665f0 |
| /contratti/privacy | /privacy | fra1:fra1:fra1::475lp-1796039442155-43da45d8807b | fra1:fra1:fra1::d4xnd-1796040536166-852d7b2be22d |
| /contratti/terms | /terms | fra1:fra1:fra1::m94jh-1796039442381-72a916e0a8aa | fra1:fra1:fra1::gqdhm-1796040536372-29d9aadf3bff |
| /robots.txt | /robots.txt | fra1:fra1:fra1::752qb-1796039442573-52f1c05a1b94 | fra1:fra1:fra1::s8kpq-1796040536548-36e9a4ad19b2 |
| /sitemap.xml | /sitemap.xml | fra1:fra1:fra1::4p89s-1796039442772-e480ac45d318 | fra1:fra1:fra1::w6mqf-1796040536723-fb4b1555add4 |

x-matched-path senza /contratti (per esempio /privacy) e il proseguire dell'età della cache mostrano che risponde l'altro progetto, e che la regola ha retto il deploy. Dove sia scritta resta da scoprire.

## 6. Home in produzione

| 1440 | 390 |
|---|---|
| ![](produzione-1440.jpg) | ![](produzione-390.jpg) |

- 1440 e 390: console pulita, nessuna richiesta fallita, nessuno scorrimento orizzontale, nessun cookie. Anche /contratti: console pulita.
- **Statistiche:** lo script si carica (200) da un percorso assegnato da Vercel, /d1b47bcd11f689fc/script.js. La visita di prova resta in coda, non l'ho vista partire: il browser è automatico. Che arrivi si vede solo in Vercel.
- Form non inviati: le chiamate erano bloccate.

## 7. Da sapere

- **Difetto minore, non corretto:** saltando in un istante da metà pagina in cima, la foto della prima schermata resta spostata in basso fino a 400 px, e torna a posto al primo scorrimento. Succede solo con un salto fatto da codice: con rotella, tasto Home, clic sul logo e salita dolce non succede. Non provato su un iPhone vero.
- /anteprima/sistema è raggiungibile anche in produzione, con noindex.

## 8. Stato di Instant Rollback

**In attesa.** Da verificare con Federico: deve comparire nel menu dei tre punti del deploy FBKzVjGXq.

## 9. Controlli a mano di Federico: in attesa

Nessun esito ricevuto al 30/11/2026. Favicon, title, descrizione e sottotitolo sono poi cambiati nella fase 8 bis (docs/audit/fase8bis).

- [ ] In attesa: Instant Rollback compare su FBKzVjGXq (guardare, non premere).
- [ ] In attesa: Home sul computer e sul telefono.
- [ ] In attesa: Un invio vero dell'analisi, con TEST nel nome: arriva su ClickUp.
- [ ] In attesa: Un invio vero del calcolo, con test nell'email: arriva su ClickUp.
- [ ] In attesa: Vercel, Analytics: la visita e i tre eventi.
- [ ] In attesa: Anteprima del link in una chat: immagine nuova.
- [ ] In attesa: Cancellare le due attività TEST su ClickUp.
