import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { verificaTesti } from './scripts/verifica-testi.mjs';

const produzione = process.env.VERCEL_ENV === 'production';

// Controllo dei testi delle pagine pubbliche a fine build: in produzione ferma il deploy, in anteprima avvisa.
// Lo stato delle funzioni e i dati "da confermare" si controllano già nella pagina (src/content/verifica.ts).
const verificaContenuti = {
  name: 'verifica-contenuti',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const trovati = ['index.html', 'privacy-policy.html', 'cookie-policy.html', '404.html'].flatMap((nome) => {
        const file = fileURLToPath(new URL(nome, dir));
        if (!fs.existsSync(file)) throw new Error(`Verifica contenuti: manca ${nome}`);
        // Home e 404 anche con le parole vietate dalla fase 11 (scripts/verifica-testi.mjs, regoleHome)
        return verificaTesti(fs.readFileSync(file, 'utf8'), { home: nome === 'index.html' || nome === '404.html' }).map((t) => ({ ...t, nome }));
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
    },
  },
};

// Sitemap: solo home, privacy e cookie, con i loro indirizzi pubblici. Le pagine di lavoro e la 404 restano fuori.
const inSitemap = { '/': '/', '/privacy-policy': '/privacy-policy.html', '/cookie-policy': '/cookie-policy.html' };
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
  },
});
