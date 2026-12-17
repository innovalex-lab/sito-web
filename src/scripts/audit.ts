// Form dell'Audit delle 18:30 (fascia in fondo alla pagina, finestra all'uscita e pagina /audit).
// Sulla pagina /audit (data-grazie) dopo l'invio si va a /audit/grazie, con ?invio=email se l'Audit è partito davvero.
// - POST JSON a leadMagnet.endpoint (src/content/lead-magnet.ts): { firstName, lastName, name, email, consenso, source,
//   page, timestamp }. Nome e cognome, obbligatori, dal 17/12/2026 (name: i due insieme).
//   `source` è "lead_magnet_footer" o "lead_magnet_exit_intent": dice da dove converte di più.
// - Errori accanto al campo; con un errore di rete l'email resta nel form. Doppio invio bloccato, limite di 25 s.
// - Dopo l'invio: la conferma al posto del form, il fuoco sulla conferma, e da questo browser la finestra all'uscita
//   non compare più (src/scripts/conversione.ts).
import { leadMagnet, erroreEmailNonRaggiungibile } from '../content/lead-magnet';
import { evento } from './statistiche';
import { segnaConvertito } from './conversione';

const emailValida = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

for (const area of document.querySelectorAll<HTMLElement>('[data-audit]')) avvia(area);

function avvia(area: HTMLElement) {
  const form = area.querySelector<HTMLFormElement>('[data-audit-form]')!;
  const fatto = area.querySelector<HTMLElement>('[data-audit-fatto]')!;
  const nome = form.querySelector<HTMLInputElement>('[data-audit-nome]')!;
  const cognome = form.querySelector<HTMLInputElement>('[data-audit-cognome]')!;
  const email = form.querySelector<HTMLInputElement>('[data-audit-email]')!;
  const consenso = form.querySelector<HTMLInputElement>('[data-audit-consenso]')!;
  // Facoltativa: le mail dopo l'Audit (dal 17/12/2026)
  const consensoEmail = form.querySelector<HTMLInputElement>('[data-audit-consenso-email]');
  const pulsante = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const testoPulsante = pulsante.querySelector<HTMLElement>('[data-audit-testo]')!;
  const erroreRete = form.querySelector<HTMLElement>('[data-audit-errore]')!;
  const source = area.dataset.source!;
  let tentato = false;
  let inVolo = false;
  // Pagina /audit: dopo l'invio si passa alla pagina di conferma (data-grazie), senza riattivare il pulsante
  const grazie = area.dataset.grazie;
  let uscita = false;

  const segna = (campo: HTMLInputElement, sbagliato: boolean, testo?: string) => {
    const messaggio = document.getElementById(campo.getAttribute('aria-describedby')!)!;
    // Il messaggio dell'indirizzo che non riceve mail sostituisce per un momento quello solito, che poi torna
    messaggio.dataset.testo ??= messaggio.textContent ?? '';
    messaggio.textContent = testo ?? messaggio.dataset.testo;
    messaggio.hidden = !sbagliato;
    if (sbagliato) campo.setAttribute('aria-invalid', 'true');
    else campo.removeAttribute('aria-invalid');
  };

  // Controlla tutti i campi e restituisce il primo sbagliato, nell'ordine in cui si vedono
  const controlla = () => {
    const sbagliati = [
      [nome, nome.value.trim() === ''],
      [cognome, cognome.value.trim() === ''],
      [email, !emailValida(email.value)],
      [consenso, !consenso.checked],
    ] as const;
    for (const [campo, errato] of sbagliati) segna(campo, errato);
    return sbagliati.find(([, errato]) => errato)?.[0] ?? null;
  };

  form.addEventListener('input', () => tentato && controlla());
  form.addEventListener('change', () => tentato && controlla());

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (inVolo) return;
    tentato = true;
    erroreRete.hidden = true;
    const sbagliato = controlla();
    if (sbagliato) {
      sbagliato.focus();
      return;
    }

    inVolo = true;
    pulsante.disabled = true;
    testoPulsante.textContent = pulsante.dataset.invio!;
    form.setAttribute('aria-busy', 'true');
    const controllo = new AbortController();
    const limite = setTimeout(() => controllo.abort(), 25000);

    try {
      const risposta = await fetch(leadMagnet.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: nome.value.trim(),
          lastName: cognome.value.trim(),
          name: `${nome.value.trim()} ${cognome.value.trim()}`,
          email: email.value.trim(),
          consenso: true,
          consensoEmail: Boolean(consensoEmail?.checked),
          source,
          page: location.pathname,
          timestamp: new Date().toISOString(),
        }),
        signal: controllo.signal,
      });
      const dati = await risposta.json().catch(() => ({}));
      if (!risposta.ok || !dati.ok) throw new Error(dati?.error || 'Richiesta non riuscita');
      evento('Audit richiesto', { origine: source });
      segnaConvertito();
      if (grazie) {
        uscita = true;
        location.assign(dati.sent ? `${grazie}?invio=email` : grazie);
        return;
      }
      form.reset();
      form.hidden = true;
      // La conferma dice solo il vero: "inviato" se l'email con l'Audit è partita, altrimenti il PDF da scaricare
      // se c'è, altrimenti l'invio a mano (src/components/audit/AuditForm.astro)
      const stato =
        (dati.sent && fatto.querySelector<HTMLElement>('[data-stato="inviato"]')) ||
        fatto.querySelector<HTMLElement>('[data-stato="pdf"]') ||
        fatto.querySelector<HTMLElement>('[data-stato="mano"]')!;
      stato.hidden = false;
      fatto.hidden = false;
      stato.querySelector<HTMLElement>('[tabindex="-1"]')!.focus();
    } catch (e) {
      console.warn('Richiesta dell’Audit non inviata:', e);
      if ((e as Error).message === 'email_non_raggiungibile') {
        segna(email, true, erroreEmailNonRaggiungibile);
        email.focus();
      } else erroreRete.hidden = false;
    } finally {
      clearTimeout(limite);
      if (uscita) return;
      inVolo = false;
      pulsante.disabled = false;
      testoPulsante.textContent = pulsante.dataset.testo!;
      form.removeAttribute('aria-busy');
    }
  });
}
