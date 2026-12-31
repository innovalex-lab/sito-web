import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { verificaTesti } from './scripts/verifica-testi.mjs';
import { pubblicate } from './src/content/pagine-pubblicate.mjs';

const produzione = process.env.VERCEL_ENV === 'production';
// /video in produzione solo quando Federico la dà per pronta (src/content/pagine-pubblicate.mjs); nelle anteprime sempre
const conVideo = pubblicate.video || !produzione;

// Controllo dei testi delle pagine pubbliche a fine build: in produzione ferma il deploy, in anteprima avvisa.
// Lo stato delle funzioni e i dati "da confermare" si controllano già nella pagina (src/content/verifica.ts).
const verificaContenuti = {
  name: 'verifica-contenuti',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      // Dal 27/12/2026 landing /codice e /codice/grazie (al posto di /audit, rediretto 301) e /video
      const landing = ['codice/index.html', 'codice/grazie/index.html', ...(conVideo ? ['video/index.html'] : [])];
      const conRegoleHome = ['index.html', '404.html', ...landing];
      const trovati = ['index.html', 'privacy-policy.html', 'cookie-policy.html', 'termini-di-servizio.html', '404.html', ...landing].flatMap((nome) => {
        const file = fileURLToPath(new URL(nome, dir));
        if (!fs.existsSync(file)) throw new Error(`Verifica contenuti: manca ${nome}`);
        // Home, 404 e /audit anche con le parole vietate dalla fase 11 (scripts/verifica-testi.mjs, regoleHome)
        return verificaTesti(fs.readFileSync(file, 'utf8'), { home: conRegoleHome.includes(nome) }).map((t) => ({ ...t, nome }));
      });
      // Questi indirizzi del dominio sono di un altro progetto (docs/PIANO-RIFACIMENTO-SITO.md, B.6): un file qui li coprirebbe.
      for (const nome of ['contratti', 'contratti.html', 'robots.txt', 'sitemap.xml']) {
        if (fs.existsSync(fileURLToPath(new URL(nome, dir)))) throw new Error(`Verifica contenuti: la build contiene ${nome}, che copre un altro progetto`);
      }
      if (!trovati.length) return logger.info('Testi delle pagine: nessun problema.');
      const elenco = trovati.map((t) => `- ${t.nome}, ${t.regola}: "...${t.contesto}..."`).join('\n');
      if (produzione) {
        throw new Error(`Testi delle pagine: ${trovati.length} problemi, la build di produzione si ferma.\n${elenco}`);
      }
      logger.warn(`Testi delle pagine: ${trovati.length} avvisi (in produzione fermerebbero la build).\n${elenco}`);
    },
  },
};

// Pagina di lavoro dei colori: solo nelle anteprime. Dall'1/12/2026 (fase 10) in produzione non esiste.
const paginaDiLavoro = {
  name: 'pagina-di-lavoro',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      if (!produzione) injectRoute({ pattern: '/anteprima/sistema/index', entrypoint: './src/pagine-lavoro/anteprima/sistema/index.astro' });
      // La landing /video (16/12/2026): nelle anteprime sempre, in produzione quando è pubblicata (pagine-pubblicate.mjs)
      if (conVideo) injectRoute({ pattern: '/video/index', entrypoint: './src/pagine-lavoro/video/index.astro' });
    },
  },
};

// Sitemap: home, pagine /codice e /video (dal 27/12/2026; /codice/grazie no), privacy, cookie e termini, con i loro indirizzi pubblici. Le pagine di lavoro e
// la 404 restano fuori.
const inSitemap = { '/': '/', '/codice': '/codice', '/video': '/video', '/privacy-policy': '/privacy-policy.html', '/cookie-policy': '/cookie-policy.html', '/termini-di-servizio': '/termini-di-servizio.html' };
const percorso = (url) => new URL(url).pathname.replace(/(\.html|\/)$/, '') || '/';

export default defineConfig({
  site: 'https://www.innovalexai.it',
  output: 'static',
  // preserve: privacy-policy.astro diventa /privacy-policy.html, l'indirizzo che ha sempre avuto
  build: { format: 'preserve' },
  integrations: [
    sitemap({
      filter: (url) => percorso(url) in inSitemap,
      serialize: (voce) => ({ ...voce, url: new URL(inSitemap[percorso(voce.url)], voce.url).href }),
    }),
    verificaContenuti,
    paginaDiLavoro,
  ],
  vite: {
    plugins: [tailwindcss()],
    // Le statistiche sono solo nella build di produzione (src/scripts/statistiche.ts)
    define: { __STATISTICHE__: JSON.stringify(produzione) },
    // 16/12/2026: con Vite 8 il CSS cambiava contenuto ma non nome (index.Bwv1TJ5F.css uguale prima e dopo), e Vercel
    // serve /_astro/ come immutabile per un anno: i browser che avevano già visto il sito tenevano il foglio vecchio e
    // la pagina nuova usciva sformata. Il nome ora viene dall'impronta del contenuto: cambia il CSS, cambia il file.
    build: {
      rollupOptions: {
        output: {
          assetFileNames: (asset) => {
            const sorgente = asset.source ?? '';
            if (!sorgente.length) return '_astro/[name].[hash][extname]';
            const impronta = createHash('sha256').update(sorgente).digest('hex').slice(0, 10);
            const nome = (asset.names?.[0] ?? 'file').replace(/\.[^.]+$/, '').replace(/[^a-z0-9_-]+/gi, '-').replace(/^-+|-+$/g, '') || 'file';
            return `_astro/${nome}.${impronta}[extname]`;
          },
        },
      },
    },
  },
});
