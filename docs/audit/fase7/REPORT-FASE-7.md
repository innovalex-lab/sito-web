# Fase 7: ultimi testi, SEO, statistiche, privacy

Data: 30/11/2026. Ramo: rifacimento-sito. Niente pubblicazione, niente merge su main.

**Commit di partenza: 8a3a66a**, stato pulito. **Commit del lavoro: 1c5f7d6.**

## 1. In breve

- **La build di produzione passa**, senza nessun blocco della verifica dei contenuti.
- Prove Playwright a 1440, 1280, 1024 e 390, anche con movimento ridotto: 1153 su 1153 sulla build di anteprima, 1154 su 1154 su quella di produzione.
- Confronto dei testi: nessuna differenza. I testi nuovi sono marcati [30/11], [+30/11], [-30/11] in docs/PIANO-STORYLINE.md.
- Lighthouse sulla build di produzione: SEO 100, Accessibilità 97 sulla home e 100 su privacy e cookie.
- Da fare prima di pubblicare: punti 7 (Vercel), 8 (Avv. Cocola) e 10.

## 2. Testi

Tutti i testi dei punti 1 e 2 del brief sono esatti e hanno una prova.

| 1440 | 390 |
|---|---|
| ![](visibilita-1440.jpg) | ![](visibilita-390.jpg) |
| ![](risultati-1440.jpg) | ![](risultati-390.jpg) |

- **Scheda di conferma.** Totale 6,5 h, ore per pratica invariate (Rossi 2,0, Bianchi 3,5, Ferraro 1,0), valore da 2.775 a 3.750 €.
- **Altri testi sulle ore.** Controllati tutti: nessuno dice più che le ore non servono o che l'AI le stima sempre. Prima schermata, scena di Come funziona ("cliente, pratica, collaboratore e ore") e FAQ sui collaboratori erano già coerenti. Aggiornati anche il filo conduttore nel piano e i nomi delle due funzioni di stima in funzioni.ts.
- **Numeri SCLN.** Confermati, fonte "Federico, 30/11/2026, aggiornabili". Il dato sta in `src/content/funzioni.ts` (casoScln): verifica.ts lo legge da lì e ora li elenca tra i confermati. Nella pagina non c'è più nessun avviso.
- **Funzioni.** Solleciti, avvisi di insoluto e riconciliazione sono 'attiva'.

## 3. Font

Source Serif 4 resta. Tolti l'interruttore, il codice in astro.config.mjs, i file copiati in anteprima e il pacchetto @fontsource/eb-garamond. Una prova controlla che non ce ne sia traccia.

## 4. SEO

| Cosa | Esito |
|---|---|
| Title e meta description | invariati |
| Canonical | https://www.innovalexai.it/ sulla home; indirizzo proprio su privacy e cookie; assente sulla 404 |
| lang="it", un solo H1 | su tutte e quattro le pagine |
| robots, produzione | "index, follow" su home, privacy e cookie; noindex su 404 e pagina di lavoro |
| robots, anteprima | "noindex, nofollow" su tutte |
| Open Graph e Twitter | summary_large_image, `/og-innovalex.jpg`, 1200 × 630, 87 KB |
| Favicon | favicon.ico (16, 32, 48), brand/favicon.svg, apple-touch-icon.png 180 × 180 |
| 404 | nello stile del sito, con "Torna alla home" e "Prenota l'analisi gratuita" |

- **Logo nell'immagine.** Non esiste una versione per fondo scuro: sta su un riquadro bianco. Le immagini si rifanno con `node scripts/immagini-seo.mjs`.
- **JSON-LD.** Organization, WebSite, SoftwareApplication (senza prezzo) e FAQPage con testo identico a quello visibile (prova automatica). Validato con il vocabolario ufficiale di schema.org scaricato il 30/11 (`scripts/verifica-jsonld.mjs`): 46 proprietà controllate, **nessun errore**. Non ho usato il validatore online, che avrebbe ricevuto la pagina non ancora pubblicata. Due limiti, previsti: senza prezzo e senza recensioni Google non mostra il riquadro "software", e le FAQ oggi compaiono come risultato arricchito solo per siti istituzionali e sanitari. I dati restano utili per far capire la pagina.
- **Sitemap da inviare a Search Console: https://www.innovalexai.it/sitemap-index.xml** (contiene sitemap-0.xml con home, privacy e cookie). Nessun /robots.txt e nessun /sitemap.xml in questo sito.
- **Indirizzi.** Privacy e cookie sono ora pagine Astro e tengono /privacy-policy.html e /cookie-policy.html (`build.format: 'preserve'`).

Lighthouse 13.6, build di produzione servita in locale:

| Pagina | SEO | Accessibilità | Prestazioni mobile / desktop |
|---|---|---|---|
| Home | 100 | 97 | 98 / 100 |
| Privacy | 100 | 100 | 100 / 100 |
| Cookie | 100 | 100 | 100 / 100 |

I 3 punti di accessibilità della home sono testi dentro le immagini animate (fattura e cartella) misurati prima che l'animazione parta, quando sono attenuati. Nello stato finale sono sopra soglia (prove). Grafica invariata, quindi non toccati.

## 5. Statistiche

- `@vercel/analytics` 2.0.1, licenza MIT, 486 KB nel pacchetto npm, componente Astro in `src/layouts/Base.astro`. Solo nella build di produzione: nelle anteprime non c'è.
- **Peso:** +2,2 KB gzip di JS nella pagina (da 5,7 a 7,9), dentro il budget di 3. Lo script che Vercel serve a parte, dopo il caricamento, pesa altri 2,0 KB: contando anche quello sono 4,2.
- **Eventi:** "Clic su Prenota" (posizione: menu, prima schermata, visibilità economica, riepilogo, risultati reali, pagina 404), "Analisi inviata", "Calcolo richiesto". Nessun dato dei form, nessun cookie (prova).
- **Gli eventi personalizzati richiedono un piano a pagamento:** Vercel li offre su Pro ed Enterprise, non su Hobby (documentazione Vercel, 30/11/2026). Con Hobby si contano solo le visite, 50.000 al mese; gli eventi inviati non danno errore ma non si vedono. Con Pro costa 0,03 $ ogni 1.000 eventi, nel credito mensile. Il piano attuale non l'ho potuto vedere.

## 6. Privacy e cookie

| 1440 | 390 |
|---|---|
| ![](privacy-1440.jpg) | ![](privacy-390.jpg) |
| ![](404-1440.jpg) | ![](404-390.jpg) |

Campi esatti dei due form, finalità, base giuridica, destinatari, conservazione, diritti, titolare con i dati del piè di pagina, data visibile. Tolti: fatturato annuo, mail di ringraziamento con materiali, Google Fonts, cdn di Tailwind. Le due pagine non chiamano più servizi esterni.

**Ho aggiunto Resend tra i destinatari, oltre a Vercel e ClickUp.** api/lead.js e api/roi-lead.js mandano a Resend l'email di avviso con i dati della richiesta, quando c'è RESEND_API_KEY. Se in produzione la chiave non c'è, la riga si toglie.

## 7. Cosa deve fare Federico su Vercel

1. Vercel, progetto del sito, voce **Analytics** nella barra laterale.
2. **Enable**. Da quel momento gli indirizzi delle statistiche si attivano al deploy successivo: meglio farlo prima di pubblicare.
3. Verificare il piano in Settings, Billing: per i tre eventi serve Pro.
4. Dopo la pubblicazione: aprire la home e controllare che in Analytics compaia la visita.

## 8. Testi da far rileggere all'Avv. Cocola prima della pubblicazione

1. **/privacy-policy.html**, tutta. In particolare:
   - conservazione **"24 mesi dall'ultimo contatto"**: proposta, da confermare;
   - base giuridica dell'analisi gratuita: consenso e misure precontrattuali insieme. Se ne basta una, si toglie l'altra;
   - destinatari (Vercel, ClickUp, Resend) e trasferimento negli Stati Uniti: servono gli accordi sul trattamento con i tre fornitori;
   - statistiche senza consenso sulla base del legittimo interesse.
2. **/cookie-policy.html**: niente banner.
3. **AI Act e Legge 132/2025**, nella sezione Compliance (già previsto dal piano).
4. Due punti che non ho toccato perché stanno in api/ o nei dati inviati:
   - la casella del consenso è obbligatoria ma il suo valore non viene salvato: la prova del consenso è solo il fatto che il form sia partito;
   - api/roi-lead.js mette su ClickUp l'etichetta "da-contattare", mentre la pagina dice "Usiamo la tua email solo per inviarti il calcolo richiesto." Finché il testo è quello, quei contatti non vanno richiamati per altro.

## 9. Prova generale della pubblicazione

- Build di produzione in locale: passa. Ora controlla anche i testi di privacy, cookie e 404, e si ferma da sola se trova /contratti, /robots.txt o /sitemap.xml.
- Form dell'analisi: POST a /api/lead, 17 chiavi uguali a main e nello stesso ordine. Richiesta del calcolo: POST a /api/roi-lead, 10 chiavi uguali a main. Chiamate intercettate, nessun contatto vero. api/ identica a main.
- La build non contiene file in /contratti, né /robots.txt, né /sitemap.xml.
- Procedura in **docs/PUBBLICAZIONE.md**. Due avvertenze lì dentro: le prove leggono il vecchio sito da origin/main e vanno puntate sul tag prima del merge; non è provato che la regola di Vercel per /contratti sopravviva al primo deploy Astro.
- Oggi gli indirizzi dell'altro progetto rispondono 200.

| Budget | Prima (8a3a66a) | Produzione |
|---|---|---|
| JS gzip | 5,7 KB | 7,9 KB (+2,2) |
| LCP mobile | 1,30 s | 1,36 s |
| CLS 1440 / 390 | 0 / 0,005 | 0 / 0,005 |
| CSS della home | invariato, stesso file | |

Impaginazione a 390: identica a 8a3a66a fuori dalle parti cambiate apposta.

## 10. Da decidere

- /anteprima/sistema, la pagina di lavoro dei colori, finisce anche nella build di produzione: noindex e fuori dalla sitemap, ma raggiungibile da chi conosce l'indirizzo. È così da prima, non l'ho tolta.
- In public/assets restano i file del vecchio sito (compreso un video), serviti come oggi.
