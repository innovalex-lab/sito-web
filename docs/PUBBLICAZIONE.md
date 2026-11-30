# Pubblicazione del sito nuovo

Procedura per la sessione di pubblicazione. Si esegue solo con l'ok di Federico. Preparata il 30/11/2026 (fase 7), niente è stato pubblicato.

## Prima (servono tutti)

- [ ] Ok di Federico alla pagina e ai testi.
- [ ] Privacy e cookie policy rilette dall'Avv. Cocola (elenco in docs/audit/fase7/REPORT-FASE-7.md, punto 8), compresi i 24 mesi di conservazione.
- [ ] Vercel Web Analytics attivata da Federico (stesso report, punto 7). Se manca, il sito funziona lo stesso ma non conta le visite e la console segnala lo script mancante.
- [ ] Nel pannello Vercel, trovare la regola che manda /contratti, /robots.txt e /sitemap.xml all'altro progetto e annotare percorsi e destinazione. Non si modifica (docs/PIANO-RIFACIMENTO-SITO.md, B.6). Non è provato che la regola sopravviva al primo deploy con Astro: è il controllo più importante dopo il deploy.
- [ ] Nelle variabili del progetto, ambiente Production: CLICKUP_TOKEN, CLICKUP_LIST_ID, CLICKUP_ROI_LIST_ID presenti (niente Resend: Federico non ha un account) (si guarda che ci siano, non si leggono i valori).

## 1. Fotografia di com'è adesso

```bash
mkdir -p /tmp/prima && cd /tmp/prima
for p in / /contratti /contratti/privacy /contratti/terms /robots.txt /sitemap.xml /privacy-policy.html /cookie-policy.html; do
  n=$(echo "$p" | tr '/' '_')
  curl -s -D "$n.testa" -o "$n.corpo" -H 'Cache-Control: no-cache' "https://www.innovalexai.it$p?v=$(date +%s)"
  echo "$p $(head -1 "$n.testa")"
done
```

Il 30/11/2026: gli otto indirizzi rispondono 200. Un indirizzo inesistente risponde 404 con una pagina di testo di Vercel.

## 2. Tag del main attuale

```bash
git fetch origin
git tag -a sito-pre-rifacimento origin/main -m "Sito prima del rifacimento"
git push origin sito-pre-rifacimento
```

Il 30/11/2026 origin/main è f9fa073.

**Subito dopo il tag**, sul ramo: `scripts/prove-home.mjs` e `scripts/verifica-uguali.mjs` leggono il vecchio sito da `origin/main:index.html`. Dopo il merge quel file non c'è più: in tutti e due sostituire `origin/main:index.html` con `sito-pre-rifacimento:index.html`, commit sul ramo.

## 3. Build e prove, un'ultima volta

Node 22.23.4 o superiore.

```bash
npm ci
VERCEL_ENV=production npx astro build
node scripts/verifica-jsonld.mjs dist/index.html <schemaorg-current-https.jsonld>
node scripts/prove-home.mjs http://localhost:<porta>/ dist produzione   # con dist servita in locale e 404.html come pagina d'errore
```

La build si ferma da sola se un dato è da confermare, se una funzione citata non è attiva, se c'è un testo vietato o se contiene /contratti, /robots.txt o /sitemap.xml.

## 4. Merge

```bash
git checkout main && git pull --ff-only
git merge --no-ff rifacimento-sito -m "Sito nuovo in produzione"
git push origin main
```

Vercel costruisce e pubblica da sola. Annotare l'indirizzo del deploy di produzione precedente: serve per tornare indietro.

## 5. Controlli subito dopo il deploy (senza cache)

Rifare il giro del punto 1 in /tmp/dopo e confrontare.

| Indirizzo | Deve essere |
|---|---|
| / | 200, sito nuovo, `robots` "index, follow", canonical https://www.innovalexai.it/ |
| /contratti, /contratti/privacy, /contratti/terms | 200, identici a prima |
| /robots.txt, /sitemap.xml | 200, identici a prima, byte per byte |
| /sitemap-index.xml, /sitemap-0.xml | 200, tre indirizzi: home, privacy, cookie |
| /privacy-policy.html, /cookie-policy.html | 200, data 30 novembre 2026 o quella della rilettura |
| /favicon.ico, /apple-touch-icon.png, /og-innovalex.jpg | 200 |
| /pagina-che-non-esiste | 404 nello stile del sito |

Poi, a mano:

- [ ] Home a 1440 e 390 nel browser, console pulita.
- [ ] Form dell'analisi: un invio vero, di Federico. Arriva su ClickUp.
- [ ] Richiesta del calcolo: un invio vero, di Federico. Arriva su ClickUp.
- [ ] Vercel, Analytics: compare la visita. Se il piano è Pro, anche i tre eventi.
- [ ] Google Search Console: inviare https://www.innovalexai.it/sitemap-index.xml e chiedere l'indicizzazione della home.
- [ ] Anteprima del link in una chat: immagine nuova 1200 × 630.

## 6. Tornare indietro in un minuto

Se /contratti, /robots.txt, /sitemap.xml o un form non vanno, si torna indietro subito e si cerca la causa dopo.

1. Vercel, progetto del sito, Deployments, il deploy di produzione precedente, menu con i tre punti, **Instant Rollback** (o Promote to Production). Vale in pochi secondi, senza build.
2. Rifare il giro del punto 1 e confrontare con /tmp/prima.
3. Finché il rollback è attivo i push su main non vanno in produzione da soli: si torna alla normalità promuovendo un deploy nuovo.

Solo se il pannello non è raggiungibile, da git: `git revert -m 1 <commit del merge>` e push su main. Richiede una build, qualche minuto.
