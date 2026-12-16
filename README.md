# INNOVALEX website

Sito Astro statico con funzioni serverless Vercel per i contatti.

## Development

Serve Node 22.23.4 o superiore.

```bash
npm ci
npm run dev
npm run build
npm run preview
```

Le funzioni in `api/` girano su Vercel. Le pagine `/contratti`, `/robots.txt` e `/sitemap.xml` non sono in questo repo: vedi `docs/PIANO-RIFACIMENTO-SITO.md`.

## Checks

```bash
npm test
```

Prove della home dal 16/12/2026 (build servita in locale): `node scripts/prove-conversione.mjs http://127.0.0.1:4329/` (form della Diagnosi, Audit delle 18:30, finestra all'uscita, barra su telefono, 375/768/1440 px, contrasto, console). `scripts/prove-home.mjs` controlla la struttura di prima del 16/12. Pubblicazione: `docs/PUBBLICAZIONE.md`.

Lead magnet "L'Audit delle 18:30": configurazione e istruzioni per il PDF in `src/content/lead-magnet.ts`. Pagina dedicata `/audit` (dal 16/12/2026): `src/pages/audit/index.astro`, testi in `src/content/storia.ts` (`auditPagina`). Dopo l'invio si va a `/audit/grazie` (`src/pages/audit/grazie/index.astro`, testi `auditGrazie`), che rilancia verso `/video` (`src/pagine-lavoro/video/index.astro`, testi `videoPagina`; in produzione quando `src/content/pagine-pubblicate.mjs` dice `video: true`): video demo, caso SCLN, compliance e form della Diagnosi con source `diagnosi_video`.

Calendario Cal.com della Diagnosi: incolla il link in `src/content/calendario.ts` (`url`); vuoto, la conferma resta "ti scrivo entro un giorno lavorativo". Finestra all'uscita in prova: aggiungi `?uscita=prova` all'indirizzo.

Le prove in `scripts/legacy` controllano il vecchio `index.html`, conservato nella stessa cartella.
