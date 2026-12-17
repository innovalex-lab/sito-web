// Finestra all'uscita (computer) e barra in basso (telefono) per l'Audit delle 18:30. Regole: src/content/lead-magnet.ts.
// Computer, cioè puntatore fine con hover: la finestra si apre solo con `mouseleave` sul bordo alto (clientY <= 0:
// il mouse va verso schede, indirizzo o chiusura), mai nei primi 12 secondi, mai se in questo browser la Diagnosi o
// l'Audit sono già stati inviati, al massimo una volta ogni 7 giorni (innovalex_exit_shown_at in localStorage), mai
// mentre si sta scrivendo in un form.
// Telefono e tablet: nessuna finestra improvvisa. Dopo il 65% della pagina compare una barra in basso (stesse regole
// di frequenza e di conversione), nascosta quando sono in vista il form della Diagnosi o quello dell'Audit.
// Prova in locale: ?uscita=prova ignora attesa, frequenza e conversioni.
import { leadMagnet } from '../content/lead-magnet';
import { giaConvertito, segnaComparsa, ultimaComparsa } from './conversione';
import { evento } from './statistiche';

const finestra = document.querySelector<HTMLDialogElement>('[data-uscita]');
const barra = document.querySelector<HTMLElement>('[data-barra-audit]');
const prova = new URLSearchParams(location.search).get(leadMagnet.parametroProva) === 'prova';
const inizio = performance.now();
const settimana = leadMagnet.frequenzaGiorni * 24 * 60 * 60 * 1000;
const computer = matchMedia('(hover: hover) and (pointer: fine)');

const puoComparire = () => prova || (!giaConvertito() && Date.now() - ultimaComparsa() >= settimana);

const focalizzabili = (dentro: HTMLElement) =>
  [...dentro.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])')].filter(
    (el) => !el.closest('[hidden]') && el.getClientRects().length > 0,
  );

if (finestra) {
  let fuocoPrima: HTMLElement | null = null;
  let ripristinaFuoco = true;

  const apri = () => {
    segnaComparsa();
    fuocoPrima = document.activeElement as HTMLElement | null;
    ripristinaFuoco = true;
    finestra.showModal();
    document.documentElement.classList.add('uscita-aperta');
    // Il fuoco sul primo campo: dal 17/12/2026 il nome (prima l'email)
    finestra.querySelector<HTMLInputElement>('[data-audit-nome]')?.focus();
    evento('Audit mostrato', { origine: leadMagnet.sorgenti.uscita });
  };

  const chiudi = () => finestra.open && finestra.close();

  finestra.addEventListener('close', () => {
    document.documentElement.classList.remove('uscita-aperta');
    if (ripristinaFuoco) fuocoPrima?.focus?.({ preventScroll: true });
  });

  // X e "No grazie, chiudi"; Esc lo gestisce il <dialog> (evento cancel, poi close)
  finestra.querySelectorAll('[data-uscita-chiudi]').forEach((b) => b.addEventListener('click', chiudi));

  // Clic fuori dalla scatola: il bersaglio è il <dialog> stesso (lo sfondo)
  finestra.addEventListener('click', (e) => {
    if (e.target === finestra) chiudi();
  });

  // Link interni (invito alla Diagnosi dopo l'invio): si chiude e la pagina scende al form, senza tornare indietro
  finestra.addEventListener('click', (e) => {
    const link = (e.target as Element).closest?.('a[href^="#"]');
    if (!link) return;
    ripristinaFuoco = false;
    chiudi();
  });

  // Il fuoco resta dentro la finestra
  finestra.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const el = focalizzabili(finestra);
    if (!el.length) return;
    const primo = el[0];
    const ultimo = el[el.length - 1];
    if (e.shiftKey && (document.activeElement === primo || !finestra.contains(document.activeElement))) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primo.focus();
    }
  });

  document.documentElement.addEventListener('mouseleave', (e) => {
    if (!computer.matches || e.clientY > 0 || finestra.open) return;
    if (!prova && performance.now() - inizio < leadMagnet.ritardoSecondi * 1000) return;
    if (!puoComparire()) return;
    if (document.activeElement?.closest('form') && !prova) return;
    apri();
  });

  // Dopo un invio riuscito dentro la finestra resta aperta con la conferma; non si riapre più (giaConvertito).
}

if (barra) {
  const vai = barra.querySelector<HTMLAnchorElement>('[data-barra-vai]')!;
  let chiusa = false;
  let inVista = false;

  const mostra = (si: boolean) => {
    barra.hidden = !si;
    document.documentElement.classList.toggle('barra-audit-aperta', si);
  };

  const nascondiPerSempre = () => {
    chiusa = true;
    mostra(false);
  };

  // I form della Diagnosi e dell'Audit in vista: la barra non li copre
  const forms = [...document.querySelectorAll('#contatti, #audit')];
  const visibili = new Set<Element>();
  let comparsa = false;
  if ('IntersectionObserver' in window) {
    const osserva = new IntersectionObserver((voci) => {
      for (const v of voci) v.isIntersecting ? visibili.add(v.target) : visibili.delete(v.target);
      inVista = visibili.size > 0;
      if (comparsa && !chiusa) mostra(!inVista);
    });
    forms.forEach((f) => osserva.observe(f));
  }

  const controlla = () => {
    if (computer.matches || comparsa || chiusa) return;
    const pagina = document.documentElement.scrollHeight;
    if ((scrollY + innerHeight) / pagina < leadMagnet.sogliaScorrimento) return;
    removeEventListener('scroll', controlla);
    if (!puoComparire()) return;
    comparsa = true;
    segnaComparsa();
    evento('Audit mostrato', { origine: 'barra_mobile' });
    if (!inVista) mostra(true);
  };
  addEventListener('scroll', controlla, { passive: true });

  barra.querySelector('[data-barra-chiudi]')!.addEventListener('click', nascondiPerSempre);

  // Porta al form dell'Audit in fondo alla pagina e mette il fuoco sul primo campo (il nome, dal 17/12/2026)
  vai.addEventListener('click', () => {
    nascondiPerSempre();
    setTimeout(() => document.querySelector<HTMLInputElement>('#audit [data-audit-nome]')?.focus({ preventScroll: true }), 400);
  });

  document.addEventListener('innovalex:convertito', nascondiPerSempre);
}
