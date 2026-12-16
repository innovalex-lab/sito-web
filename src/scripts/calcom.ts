// Calendario Cal.com incorporato nella conferma del form della Diagnosi (16/12/2026, embed di Federico).
// Lo chiama src/scripts/diagnosi.ts solo dopo un invio riuscito, sulle landing che lo prevedono (Diagnosi incorporato):
// prima dell'invio la pagina non carica nulla da Cal.com. È lo snippet ufficiale (inline embed), con nome, email e nome
// dello studio del form già compilati (lo studio nel campo calendarioIncorporato.campoStudio di Cal.com). Rispetto allo snippet manca forwardQueryParams: i parametri dell'indirizzo della pagina (per
// esempio ?invio=email) non vanno a Cal.com. Configurazione in src/content/calendario.ts (calendarioIncorporato).
import { calendarioIncorporato as c } from '../content/calendario';

/* eslint-disable @typescript-eslint/no-explicit-any, prefer-rest-params */
function caricaCal(): any {
  // Snippet di Cal.com, com'è: una coda di comandi finché embed.js non è caricato
  (function (C: any, A: string, L: string) {
    const p = function (a: any, ar: any) {
      a.q.push(ar);
    };
    const d = C.document;
    C.Cal =
      C.Cal ||
      function () {
        const cal = C.Cal;
        const ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement('script')).src = A;
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api: any = function () {
            p(api, arguments);
          };
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === 'string') {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ['initNamespace', namespace]);
          } else p(cal, ar);
          return;
        }
        p(cal, ar);
      };
  })(window, c.script, 'init');
  return (window as any).Cal;
}

export function mostraCalendario(elemento: HTMLElement, dati: { nome: string; email: string; studio: string }) {
  const Cal = caricaCal();
  // Nome, email e studio: i parametri con cui Cal.com compila il suo modulo di prenotazione
  const campi: Record<string, string> = { name: dati.nome, email: dati.email };
  if (dati.studio) campi[c.campoStudio] = dati.studio;
  Cal('init', c.namespace, { origin: c.origin });
  Cal.ns[c.namespace]('inline', {
    elementOrSelector: `#${elemento.id}`,
    config: { ...c.config, ...campi },
    calLink: c.calLink,
  });
  Cal.ns[c.namespace]('ui', c.ui);

  // Il link di riserva sotto il calendario, con nome, email e studio anche lui
  const riserva = document.querySelector<HTMLAnchorElement>('[data-cal-pagina]');
  if (riserva) {
    const link = new URL(c.pagina);
    for (const [k, v] of Object.entries(campi)) link.searchParams.set(k, v);
    riserva.href = link.href;
  }
}
