// Form della Diagnosi di 20 minuti.
// - Dal 16/12/2026 (spec di Federico, CRO) i campi sono Nome, Cognome (due campi dal 17/12/2026), Nome studio legale, Email dello studio,
//   Cellulare, Professionisti in studio, Sistema email e il consenso privacy. Errori accanto al campo, fuoco sul primo.
// - POST a /api/lead con le chiavi di prima (studio, ruolo, priorità, volume di mail e strumenti partono
//   vuoti) più emailSystem e source ("diagnosi"). Il server richiede nome ed email.
// - I dati del calcolatore si aggiungono solo se il visitatore l'ha usato; altrimenti le chiavi restano vuote.
// - sourceCta: l'ultimo link con data-cta cliccato, come su main ('direct' se nessuno).
// - Esiti sempre visibili: conferma al posto del form, oppure errore con i dati ancora nel form. Doppio invio bloccato.

import { evento } from './statistiche';
import { segnaConvertito } from './conversione';
import { leadMagnet, erroreEmailNonRaggiungibile } from '../content/lead-magnet';
import { linkCalendario } from '../content/calendario';

let ultimoCta = 'direct';
document.addEventListener('click', (ev) => {
  const link = (ev.target as Element | null)?.closest?.<HTMLAnchorElement>('a[data-cta]');
  if (link) ultimoCta = link.dataset.cta!;
});

const area = document.querySelector<HTMLElement>('[data-diagnosi]');
if (area) avvia(area);

function avvia(area: HTMLElement) {
  const form = area.querySelector<HTMLFormElement>('[data-diagnosi-form]')!;
  const fatto = area.querySelector<HTMLElement>('[data-diagnosi-fatto]')!;
  const erroreRete = form.querySelector<HTMLElement>('[data-diagnosi-errore]')!;
  const pulsante = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const consenso = form.querySelector<HTMLInputElement>('#consenso')!;
  const campo = (id: string) => form.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(`#${id}`)!;

  // Obbligatori: nome, cognome, studio, email, cellulare, professionisti e sistema email; poi il consenso.
  // Cellulare: da 9 a 15 cifre, con spazi, punti, trattini, parentesi e un + iniziale ammessi (+39 333 123 4567).
  const testi = ['firstName', 'lastName', 'studio', 'email', 'phone', 'teamSize', 'emailSystem'];
  const telefonoValido = (v: string) => /^\+?[\d\s.()\-\/]+$/.test(v.trim()) && (v.match(/\d/g) ?? []).length >= 9 && (v.match(/\d/g) ?? []).length <= 15;
  const regole: { id: string; valido: () => boolean; fuoco: () => HTMLElement }[] = [
    ...testi.map((id) => ({
      id,
      valido: () =>
        id === 'email' ? /\S+@\S+\.\S+/.test(campo(id).value) : id === 'phone' ? telefonoValido(campo(id).value) : campo(id).value.trim() !== '',
      fuoco: () => campo(id) as HTMLElement,
    })),
    { id: 'consenso', valido: () => consenso.checked, fuoco: () => consenso },
  ];
  // Ordine visivo del form: il fuoco va al primo campo sbagliato dall'alto.
  const ordine = ['firstName', 'lastName', 'studio', 'email', 'phone', 'teamSize', 'emailSystem', 'consenso'];

  let tentato = false;
  let inVolo = false;

  function segna(id: string, sbagliato: boolean, testo?: string) {
    const messaggio = form.querySelector<HTMLElement>(`#err-${id}`)!;
    // Il messaggio dell'indirizzo che non riceve mail sostituisce per un momento quello solito, che poi torna
    messaggio.dataset.testo ??= messaggio.textContent ?? '';
    messaggio.textContent = testo ?? messaggio.dataset.testo;
    messaggio.hidden = !sbagliato;
    const b = form.querySelector<HTMLElement>(`#${id}`)!;
    if (sbagliato) b.setAttribute('aria-invalid', 'true');
    else b.removeAttribute('aria-invalid');
  }

  function controlla() {
    const sbagliati = regole.filter((r) => !r.valido()).map((r) => r.id);
    for (const r of regole) segna(r.id, sbagliati.includes(r.id));
    return ordine.filter((id) => sbagliati.includes(id));
  }

  // Dopo il primo tentativo l'errore sparisce appena il campo è a posto.
  form.addEventListener('input', () => {
    if (tentato) controlla();
  });
  form.addEventListener('change', () => {
    if (tentato) controlla();
  });

  function datiCalcolatore() {
    const c = document.querySelector<HTMLElement>('[data-calcolatore]')?.dataset;
    const usato = c?.usato === 'si';
    const v = (x: string | undefined) => (usato ? (x ?? '') : '');
    return {
      hoursPerDay: v(c?.oreGiorno),
      lawyers: v(c?.avvocati),
      hourlyRate: v(c?.tariffa),
      selectedFeatures: v(c?.sistemiLead),
      estimatedAnnualValue: v(c?.valoreAnnuo),
      estimatedMonthlyHours: v(c?.oreMese),
    };
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (inVolo) return; // doppio clic o Invio ripetuto
    tentato = true;
    erroreRete.hidden = true;

    const sbagliati = controlla();
    if (sbagliati.length) {
      regole.find((r) => r.id === sbagliati[0])!.fuoco().focus();
      return;
    }

    const calc = datiCalcolatore();
    // Le chiavi di prima, nello stesso ordine, più emailSystem e source. Studio e cellulare dal form (16/12/2026).
    const payload = {
      // name: nome e cognome insieme, come prima (ClickUp, mail, Cal.com); firstName e lastName per le email
      name: `${campo('firstName').value.trim()} ${campo('lastName').value.trim()}`,
      firstName: campo('firstName').value.trim(),
      lastName: campo('lastName').value.trim(),
      studio: campo('studio').value.trim(),
      email: campo('email').value.trim(),
      phone: campo('phone').value.trim(),
      role: '',
      teamSize: campo('teamSize').value,
      dailyEmailVolume: '',
      currentTools: '',
      urgentProblem: '',
      hoursPerDay: calc.hoursPerDay,
      lawyers: calc.lawyers,
      hourlyRate: calc.hourlyRate,
      selectedFeatures: calc.selectedFeatures,
      estimatedAnnualValue: calc.estimatedAnnualValue,
      estimatedMonthlyHours: calc.estimatedMonthlyHours,
      sourceCta: ultimoCta,
      emailSystem: campo('emailSystem').value,
      // Casella facoltativa per le email (dal 17/12/2026)
      consensoEmail: Boolean(form.querySelector<HTMLInputElement>('#consensoEmail')?.checked),
      // Sulla pagina /video "diagnosi_video" (data-source, src/components/sezioni/Diagnosi.astro)
      source: area.dataset.source || leadMagnet.sorgenti.diagnosi,
      timestamp: new Date().toISOString(),
    };

    inVolo = true;
    pulsante.disabled = true;
    pulsante.textContent = pulsante.dataset.invio!;
    form.setAttribute('aria-busy', 'true');
    // Senza un limite, una rete bloccata lascerebbe la persona senza esito.
    const controllo = new AbortController();
    const limite = setTimeout(() => controllo.abort(), 25000);

    try {
      const risposta = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controllo.signal,
      });
      const dati = await risposta.json().catch(() => ({}));
      if (!risposta.ok || !dati.ok) throw new Error(dati?.error || 'Richiesta non riuscita');
      // Richiesta ricevuta: la conferma prende il posto del form.
      evento('Analisi inviata');
      segnaConvertito();
      // Calendario Cal.com collegato (src/content/calendario.ts): il pulsante della conferma apre il calendario con
      // nome ed email già compilati
      const cal = fatto.querySelector<HTMLAnchorElement>('[data-calendario]');
      if (cal) cal.href = linkCalendario({ nome: payload.name, email: payload.email });
      // Landing con il calendario incorporato: Cal.com si carica adesso, non prima (src/scripts/calcom.ts)
      const inline = fatto.querySelector<HTMLElement>('[data-cal-inline]');
      if (inline) {
        area.classList.add('con-calendario');
        import('./calcom').then((m) => m.mostraCalendario(inline, { nome: payload.name, email: payload.email, studio: payload.studio }));
      }
      form.reset();
      form.hidden = true;
      fatto.hidden = false;
      fatto.querySelector<HTMLElement>('[tabindex="-1"]')!.focus();
    } catch (e) {
      console.warn('Richiesta di diagnosi non inviata:', e);
      // I dati restano nel form: basta premere di nuovo, o correggere l'email se il suo dominio non riceve mail.
      if ((e as Error).message === 'email_non_raggiungibile') {
        segna('email', true, erroreEmailNonRaggiungibile);
        campo('email').focus();
      } else erroreRete.hidden = false;
    } finally {
      clearTimeout(limite);
      inVolo = false;
      pulsante.disabled = false;
      pulsante.textContent = pulsante.dataset.testo!;
      form.removeAttribute('aria-busy');
    }
  });
}
