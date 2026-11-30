# Fase 8 bis: title, descrizione, sottotitolo, favicon

30/11/2026. **In produzione dalle 17:17.** Nessun ritorno indietro.

| Cosa | Valore |
|---|---|
| Commit sul ramo | 3893acf |
| Merge su main | d5cd77e |
| Deploy di produzione nuovo | https://sito-9wc75k3vd-innovalexs-projects.vercel.app |
| Deploy a cui tornare | https://sito-knqt0a16k-innovalexs-projects.vercel.app (merge 0f62634) |

## Testi letti in produzione

| Dove | Testo |
|---|---|
| title, og:title, twitter:title | INNOVALEX: Più Fatturato e Meno Lavoro per Studi Legali. |
| meta description, og, twitter, JSON-LD (SoftwareApplication) | INNOVALEX trasforma le email e le attività che oggi non segni in ore fatturate, e toglie allo studio il lavoro manuale. Più fatturato, meno carico di lavoro. |
| Sottotitolo, 1440 e 390 | INNOVALEX trasforma le email e le attività che oggi non segni in ore fatturate, e toglie allo studio il lavoro manuale. Più fatturato, meno carico di lavoro. Senza timesheet. |

I dati strutturati non usano il title. Console pulita, script delle statistiche caricato. Funzioni collegate a descrizione e sottotitolo: proforma e fatturazione al posto di report, tutte attive.

| 1440 | 390 |
|---|---|
| ![](produzione-1440.jpg) | ![](produzione-390.jpg) |

## Favicon

![](favicon-16-32.png)

- Sorgente: favicon-sito.svg delle 16:51 (2045 × 2048), usata così com'è, con una colonna trasparente nella copia. favicon.ico con angoli trasparenti, apple-touch-icon.png con fondo bianco. Il browser usa /favicon.ico.
- Leggibile a 16 e 32 px. Sulla barra scura il centro bianco e le lettere si vedono bene, gli archi blu poco.
- Nel file c'è un puntino scuro isolato in alto a sinistra, fuori dal cerchio. A 16 e 32 px non si vede; non l'ho tolto.
- Il disegno è ovale e ha un po' di margine sopra e sotto: nella scheda appare più basso che largo.

## Prove

1154 su 1154 in anteprima, 1155 su 1155 in produzione, confronto dei testi pulito, npm test e dati strutturati senza errori. Confronto con la produzione di prima: nella home cambiano solo i punti 1-3; privacy, cookie e 404 senza differenze di testo. A 390 il sottotitolo passa da 6 a 5 righe e quello che segue sale di 27 px: quel paragrafo è escluso dal confronto dell'impaginazione, il resto del riferimento è lo stesso.

## Indirizzi prima e dopo, senza cache

| Indirizzo | Prima | Dopo |
|---|---|---|
| / | 200 e2afda4d1ec9 | 200 b6bfc9dc9080 |
| /contratti | 200 271ca8a5ccee | **identico** |
| /contratti/privacy | 200 a860d25b3225 | **identico** |
| /contratti/terms | 200 7d61d92c172b | **identico** |
| /robots.txt | 200 eaf13e90c850 | **identico** |
| /sitemap.xml | 200 c2cd8280f100 | **identico** |
| /sitemap-index.xml, /sitemap-0.xml | 200 | identici |
| /privacy-policy.html, /cookie-policy.html | 200 | identici |
| /favicon.ico | 200 81f6864f39f2 | 200 69130a2310d0 |
| /apple-touch-icon.png | 200 7c5d6e4094e4 | 200 88c1bc10f504 |
| /og-innovalex.jpg | 200 ba34b69ef480 | identica |
| /pagina-che-non-esiste | 404 | identica |

I controlli a mano di Federico restano in attesa (docs/audit/fase8/REPORT-PUBBLICAZIONE.md, ora su main).
