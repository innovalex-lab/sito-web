// Calcolatore: stesso comportamento di main (index.html), con la grafica nuova e, dal 29/11 (sessione 10),
// il calcolo prudente di src/lib/calcolo.ts (mensile = annuale / 12).
// - I campi a cursore e numerici restano allineati; il calcolo usa il cursore, come in main.
// - La richiesta del calcolo dettagliato via email compare dopo il primo intervento, se c'è un risultato.
// - Invio a /api/roi-lead con gli stessi campi e lo stesso formato di main (api/roi-lead.js non cambia).
// - Esiti sempre visibili: riuscito, errore con l'email ancora nel campo, doppio invio bloccato.
import { calcola, euro, formula, testiEsito, type Esito } from '../lib/calcolo';
import { evento } from './statistiche';
// Dal 16/12/2026: una richiesta riuscita conta come conversione (niente finestra all'uscita né barra dell'Audit)
import { segnaConvertito } from './conversione';
import { erroreEmailNonRaggiungibile } from '../content/lead-magnet';

const radice = document.querySelector<HTMLElement>('[data-calcolatore]');
if (radice) avvia(radice);

function avvia(radice: HTMLElement) {
  const cursore = (id: string) => radice.querySelector<HTMLInputElement>(`[data-campo="${id}"]`)!;
  const numero = (id: string) => radice.querySelector<HTMLInputElement>(`[data-numero="${id}"]`)!;
  const esito = (id: string) => radice.querySelector<HTMLElement>(`[data-esito="${id}"]`)!;
  // Dal 16/12/2026 il mensile non è più a schermo: si scrive solo nei campi che ci sono
  const metti = (id: string, testo: string) => {
    const el = radice.querySelector<HTMLElement>(`[data-esito="${id}"]`);
    if (el) el.textContent = testo;
  };
  const sistemi = [...radice.querySelectorAll<HTMLInputElement>('[data-sistema]')];
  const campi = ['ore', 'tariffa', 'avvocati'];

  const analisi = radice.querySelector<HTMLElement>('[data-analisi]')!;
  const modulo = analisi.querySelector<HTMLElement>('[data-analisi-modulo]')!;
  const form = analisi.querySelector<HTMLFormElement>('[data-analisi-form]')!;
  const fatto = analisi.querySelector<HTMLElement>('[data-analisi-fatto]')!;
  const email = form.querySelector<HTMLInputElement>('input[type="email"]')!;
  const nome = form.querySelector<HTMLInputElement>('#ca-nome')!;
  const cognome = form.querySelector<HTMLInputElement>('#ca-cognome')!;
  const studio = form.querySelector<HTMLInputElement>('#ca-studio')!;
  const consensoEmail = form.querySelector<HTMLInputElement>('input[name="consensoEmail"]');
  const pulsante = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const errore = form.querySelector<HTMLElement>('#ca-errore')!;
  const stima = esito('stima').textContent ?? '';

  let toccato = false;
  let ultimo: Esito | undefined;
  let inviata = false;
  let inVolo = false;

  const scelti = () => sistemi.filter((s) => s.checked);

  function aggiorna() {
    const ore = parseFloat(cursore('ore').value) || 0;
    const tariffa = parseFloat(cursore('tariffa').value) || 0;
    const avvocati = parseFloat(cursore('avvocati').value) || 1;
    const e = calcola({ ore, tariffa, avvocati, quote: scelti().map((s) => Number(s.dataset.quota)) });
    const t = testiEsito(e, avvocati);
    ultimo = e;

    metti('annuale', t.annuale);
    metti('formula', formula(e, ore, tariffa, avvocati));
    metti('stima', e.sistemi ? stima : 'Seleziona almeno un modulo.');
    metti('oreMese', t.oreMese);
    metti('oreGiorno', e.sistemi ? t.oreGiorno : 'Seleziona almeno un modulo');

    // Per il form della diagnosi (src/scripts/diagnosi.ts): i dati che main passava a /api/lead,
    // nello stesso formato di main, e i sistemi scelti con le etichette corrette.
    radice.dataset.usato = toccato ? 'si' : 'no';
    radice.dataset.sistemiLead = scelti().map((s) => s.dataset.etichettaLead).join(', ');
    radice.dataset.oreGiorno = ore.toFixed(1);
    radice.dataset.avvocati = String(avvocati);
    radice.dataset.tariffa = String(tariffa);
    radice.dataset.valoreAnnuo = Math.round(Math.max(0, e.annuale)).toString();
    radice.dataset.oreMese = Math.round(e.oreMese).toString();

    mostraAnalisi((toccato && e.annuale > 0 && e.oreMese > 0 && e.mensile > 0) || inviata);
  }

  function mostraAnalisi(vero: boolean) {
    if (vero === !analisi.hidden) return;
    analisi.hidden = !vero;
    if (vero) requestAnimationFrame(() => analisi.classList.add('aperta'));
    else analisi.classList.remove('aperta');
  }

  for (const id of campi) {
    const c = cursore(id);
    const n = numero(id);
    c.addEventListener('input', () => {
      toccato = true;
      n.value = c.value;
      aggiorna();
    });
    n.addEventListener('input', () => {
      toccato = true;
      c.value = n.value;
      aggiorna();
    });
    // Fuori intervallo il cursore si ferma al limite: il numero torna a dire il valore usato.
    n.addEventListener('change', () => {
      n.value = c.value;
    });
  }
  sistemi.forEach((s) =>
    s.addEventListener('input', () => {
      toccato = true;
      aggiorna();
    }),
  );

  // La scheda di un modulo è un'etichetta alta, con la casella nell'angolo in alto. Toccare la scheda dà il fuoco alla
  // casella: se la casella era già sotto la barra fissa, il browser la riportava al centro dello schermo e la pagina
  // saltava di circa 400 px, portando via risultato e campo email (fase 11, 02/12/2026). Il tocco sulla scheda ora
  // cambia la casella e le dà il fuoco senza spostare la pagina. Il tocco sulla casella e la tastiera restano quelli
  // del browser.
  sistemi.forEach((s) =>
    s.closest('label')?.addEventListener('click', (ev) => {
      if (ev.target === s) return;
      ev.preventDefault();
      s.focus({ preventScroll: true });
      s.click();
    }),
  );

  const mostraErrore = (testo: string) => {
    errore.textContent = testo;
    errore.hidden = false;
  };

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (inVolo) return; // doppio clic o Invio ripetuto
    errore.hidden = true;
    for (const c of [nome, cognome, studio, email]) c.removeAttribute('aria-invalid');

    // Nome e cognome obbligatori (dal 17/12/2026): il fuoco va al primo che manca
    const mancante = [nome, cognome].find((c) => c.value.trim() === '');
    if (mancante) {
      for (const c of [nome, cognome]) if (c.value.trim() === '') c.setAttribute('aria-invalid', 'true');
      mostraErrore(errore.dataset.erroreNome!);
      mancante.focus();
      return;
    }
    // Nome dello studio obbligatorio (dal 17/12/2026): personalizza il PDF e la mail del calcolo
    if (studio.value.trim() === '') {
      studio.setAttribute('aria-invalid', 'true');
      mostraErrore(errore.dataset.erroreStudio!);
      studio.focus();
      return;
    }

    const indirizzo = email.value.trim();
    if (!/\S+@\S+\.\S+/.test(indirizzo)) {
      email.setAttribute('aria-invalid', 'true');
      mostraErrore(errore.dataset.erroreEmail!);
      email.focus();
      return;
    }

    // Stessi campi e formato di main: valori dei cursori come testo, euro come mostrati a schermo,
    // ore al mese intere seguite da "h" (come main, anche se a schermo ora hanno un decimale).
    const payload = {
      firstName: nome.value.trim(),
      lastName: cognome.value.trim(),
      studio: studio.value.trim(),
      email: indirizzo,
      consensoEmail: Boolean(consensoEmail?.checked),
      ore_giorno: cursore('ore').value,
      tariffa_oraria: cursore('tariffa').value,
      numero_avvocati: cursore('avvocati').value,
      modulo_simulato: scelti().map((s) => s.dataset.invio).join(', ') || '-',
      valore_annuale_calcolato: esito('annuale').textContent!.trim(),
      ore_mese_recuperate: `${Math.round(ultimo?.oreMese ?? 0)}h`,
      risparmio_mensile: euro(ultimo?.mensile ?? 0),
      source: 'calcolatore_roi',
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
      const risposta = await fetch('/api/roi-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controllo.signal,
      });
      const dati = await risposta.json().catch(() => ({}));
      if (!risposta.ok || !dati.ok) throw new Error(dati?.error || 'Richiesta non riuscita');
      inviata = true;
      evento('Calcolo richiesto');
      segnaConvertito();
      // Con l'invio automatico (Brevo, dal 17/12/2026) la conferma dice che il calcolo è già partito
      if (dati.sent) {
        const testo = fatto.querySelector<HTMLElement>('[data-inviato]');
        if (testo) testo.textContent = testo.dataset.inviato!;
      }
      form.reset();
      modulo.hidden = true;
      fatto.hidden = false;
    } catch (e) {
      console.warn('Richiesta del calcolo dettagliato non inviata:', e);
      // L'email resta nel campo: basta premere di nuovo, o correggerla se il suo dominio non riceve mail.
      if ((e as Error).message === 'email_non_raggiungibile') {
        email.setAttribute('aria-invalid', 'true');
        mostraErrore(erroreEmailNonRaggiungibile);
        email.focus();
      } else mostraErrore(errore.dataset.erroreRete!);
    } finally {
      clearTimeout(limite);
      inVolo = false;
      pulsante.disabled = false;
      pulsante.textContent = pulsante.dataset.testo!;
      form.removeAttribute('aria-busy');
    }
  });

  aggiorna();
}
