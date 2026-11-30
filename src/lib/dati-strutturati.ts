// Dati strutturati della home (JSON-LD, schema.org). Le domande e le risposte sono quelle visibili, testo identico.
// Dati societari: quelli del piè di pagina (src/components/sezioni/PiePagina.astro). Nessun prezzo.
// Controllo: node scripts/verifica-jsonld.mjs dist/index.html <schemaorg-current-https.jsonld>
import { faq } from '../content/funzioni';
import { pagina } from '../content/storia';

export function datiStrutturati(sito: URL) {
  const url = new URL('/', sito).href;
  const azienda = `${url}#organizzazione`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': azienda,
        name: 'INNOVALEX',
        url,
        logo: { '@type': 'ImageObject', url: new URL('/brand/innovalex-logo.png', sito).href },
        email: 'federico.garau@innovalexai.it',
        vatID: 'IT01283740957',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Via San Giovanni 6',
          addressLocality: 'Ales',
          addressRegion: 'OR',
          addressCountry: 'IT',
        },
        founder: { '@type': 'Person', name: 'Federico Garau', jobTitle: 'Fondatore', sameAs: 'https://linkedin.com/in/federicogarau' },
      },
      { '@type': 'WebSite', '@id': `${url}#sito`, name: 'INNOVALEX', url, inLanguage: 'it', publisher: { '@id': azienda } },
      {
        '@type': 'SoftwareApplication',
        '@id': `${url}#software`,
        name: 'INNOVALEX',
        url,
        description: pagina.descrizione.testo,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, Microsoft Outlook',
        inLanguage: 'it',
        publisher: { '@id': azienda },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: 'it',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.d, acceptedAnswer: { '@type': 'Answer', text: f.r } })),
      },
    ],
  };
}
