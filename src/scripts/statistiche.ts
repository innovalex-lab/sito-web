// Statistiche delle visite (Vercel Web Analytics, senza cookie), solo nella build di produzione:
// con __STATISTICHE__ false (astro.config.mjs) questo file si riduce a niente.
// Tre eventi: il clic sui pulsanti che portano al form (con la posizione), l'invio riuscito dell'analisi gratuita e
// l'invio riuscito della richiesta del calcolo. Mai i dati scritti nei form.
import { track } from '@vercel/analytics';

declare const __STATISTICHE__: boolean;

export function evento(nome: 'Analisi inviata' | 'Calcolo richiesto' | 'Clic su Prenota', dati?: Record<string, string>) {
  if (__STATISTICHE__) track(nome, dati);
}

// Posizione del pulsante a partire dal suo data-cta (che non cambia: va a /api/lead come sourceCta)
const posizioni: Record<string, string> = {
  'menu-diagnosi': 'menu',
  'come-diagnosi': 'come funziona',
  'collaboratori-diagnosi': 'collaboratori',
  'documenti-diagnosi': 'documenti',
  'compliance-diagnosi': 'compliance',
  'faq-diagnosi': 'domande frequenti',
  'visibilita-diagnosi': 'visibilità economica',
  'riepilogo-diagnosi': 'riepilogo',
  'risultati-diagnosi': 'risultati reali',
  'pagina-404': 'pagina 404',
};

if (__STATISTICHE__) {
  document.addEventListener('click', (ev) => {
    const link = (ev.target as Element | null)?.closest?.<HTMLAnchorElement>('a[data-cta][href$="#contatti"]');
    if (link) evento('Clic su Prenota', { posizione: posizioni[link.dataset.cta!] ?? link.dataset.cta! });
  });
}
