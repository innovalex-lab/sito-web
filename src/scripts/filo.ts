// Home: movimento della foto della prima schermata, scena fissata, ingressi.
// Nessuna dipendenza. Scrive solo transform, attributi e classi.

const ridotto = matchMedia('(prefers-reduced-motion: reduce)');
const fissata = matchMedia('(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)');

const scena = document.querySelector<HTMLElement>('[data-scena]');
const pista = scena?.querySelector<HTMLElement>('.scena-pista') ?? null;
const passi = scena ? [...scena.querySelectorAll<HTMLElement>('[data-passo]')] : [];
const lastre = passi.map((p) => p.querySelector<HTMLElement>(':scope > .lastra')!);

let attivo = -1;
let inAttesa = false;

// L'intestazione è fissa: la scena si ferma sotto di lei e ha a disposizione il resto dello schermo.
const barra = () => document.querySelector<HTMLElement>('[data-barra]')?.offsetHeight ?? 0;

function impostaPasso(i: number) {
  attivo = i;
  passi.forEach((passo, k) => {
    const lastra = lastre[k];
    lastra.dataset.stato = k < i ? 'posata' : k === i ? 'attiva' : 'futura';
    lastra.style.setProperty('--d', String(i - k));
    passo.toggleAttribute('data-attivo', k === i);
    passo.toggleAttribute('data-dopo', k > i);
  });
}

// Le pastiglie portano al loro passaggio
passi.forEach((passo, k) => {
  passo.querySelector('.pastiglia')?.addEventListener('click', () => {
    const comportamento: ScrollBehavior = ridotto.matches ? 'auto' : 'smooth';
    if (fissata.matches && pista) {
      const b = barra();
      const corsa = pista.offsetHeight - (window.innerHeight - b);
      const y = pista.getBoundingClientRect().top + window.scrollY - b + corsa * ((k + 0.5) / passi.length);
      window.scrollTo({ top: y, behavior: comportamento });
    } else {
      passo.scrollIntoView({ behavior: comportamento, block: 'start' });
    }
  });
});

function aggiornaScena(vh: number) {
  if (!pista || !fissata.matches) return;
  const r = pista.getBoundingClientRect();
  const b = barra();
  const corsa = r.height - (vh - b);
  const t = Math.min(0.9999, Math.max(0, (b - r.top) / corsa));
  const i = Math.floor(t * passi.length);
  if (i !== attivo) impostaPasso(i);
}

function misura() {
  inAttesa = false;
  const vh = window.innerHeight;
  aggiornaScena(vh);
  muoviFoto();
}

function richiedi() {
  if (inAttesa) return;
  inAttesa = true;
  requestAnimationFrame(misura);
}

// Versione in sequenza (mobile o movimento ridotto): ogni lastra si anima quando entra.
const osservaLastre = new IntersectionObserver(
  (voci) => {
    for (const v of voci) {
      if (!v.isIntersecting || fissata.matches) continue;
      (v.target as HTMLElement).dataset.stato = 'attiva';
      osservaLastre.unobserve(v.target);
    }
  },
  { rootMargin: '0px 0px -18% 0px', threshold: 0.25 },
);

function preparaModo() {
  if (fissata.matches) {
    attivo = -1;
    richiedi();
    return;
  }
  passi.forEach((passo) => {
    passo.setAttribute('data-attivo', '');
    passo.removeAttribute('data-dopo');
  });
  for (const lastra of lastre) {
    lastra.style.removeProperty('--d');
    if (ridotto.matches) {
      lastra.dataset.stato = 'attiva';
    } else {
      lastra.dataset.stato = 'futura';
      osservaLastre.observe(lastra);
    }
  }
}

// Prima schermata: la foto scende piano mentre scorri, come su main (velocità 0,08).
// Solo transform, solo mentre la prima schermata è visibile, spento con movimento ridotto.
const foto = document.querySelector<HTMLElement>('[data-parallasse]');
let fotoVisibile = true;
if (foto) {
  new IntersectionObserver(([v]) => {
    fotoVisibile = v.isIntersecting;
  }).observe(foto.closest('section')!);
}
function muoviFoto() {
  if (!foto || !fotoVisibile) return;
  foto.style.transform = ridotto.matches ? '' : `translate3d(0, ${(window.scrollY * 0.08).toFixed(1)}px, 0)`;
}

// Elementi che si completano una volta sola quando entrano nello schermo.
const osservaIngressi = new IntersectionObserver(
  (voci) => {
    for (const v of voci) {
      if (!v.isIntersecting) continue;
      v.target.classList.add('visto');
      osservaIngressi.unobserve(v.target);
    }
  },
  { rootMargin: '0px 0px -15% 0px', threshold: 0.3 },
);
document.querySelectorAll('[data-entra]').forEach((el) => osservaIngressi.observe(el));

// Lastre singole fuori dalla scena (Ordine Operativo): passano da "futura" ad "attiva" entrando nello schermo.
const osservaLastreSingole = new IntersectionObserver(
  (voci) => {
    for (const v of voci) {
      if (!v.isIntersecting) continue;
      v.target.querySelectorAll<HTMLElement>('.lastra').forEach((l) => (l.dataset.stato = 'attiva'));
      osservaLastreSingole.unobserve(v.target);
    }
  },
  { rootMargin: '0px 0px -15% 0px', threshold: 0.3 },
);
document.querySelectorAll('[data-lastra-entra]').forEach((el) => osservaLastreSingole.observe(el));

// Fascia Documenti (sessione 8): quando la lastra entra nello schermo, una volta sola, ogni file passa dalla
// cartella Download alla cartella della pratica e il vecchio nome diventa il nuovo. Prima la mail in PDF, poi
// i quattro file uno dopo l'altro (il vecchio nome vola, atterra e diventa il nuovo), poi la riga della cartella
// di lavoro: 1,9 s in tutto. Solo transform e opacity.
// Lo stato finale è quello del CSS: data-fatto lo mostra, le animazioni partono dallo stato iniziale (fill backwards).
const curva = 'cubic-bezier(0.22, 0.61, 0.36, 1)';
function animaDocumenti(lastra: HTMLElement) {
  const righe = [...lastra.querySelectorAll<HTMLElement>('.dc-dopo .dc-riga')];
  const sorgente = (id: string) => lastra.querySelector<HTMLElement>(`.dc-prima [data-file="${id}"]`);
  const misure = righe.map((r) => {
    const s = r.dataset.da ? sorgente(r.dataset.da) : null;
    if (!s) return null;
    // Dal nome al nome: il vecchio nome in volo parte esattamente da dove sta in Download
    const [a, b] = [s.querySelector('.dc-nome')!.getBoundingClientRect(), r.querySelector('.dc-vecchio')!.getBoundingClientRect()];
    return { s, dx: a.left - b.left, dy: a.top - b.top };
  });
  lastra.dataset.fatto = '';
  const conDa = (ritardo: number, durata: number) => ({ delay: ritardo, duration: durata, easing: curva, fill: 'backwards' as const });
  let k = 0;
  righe.forEach((r, i) => {
    const m = misure[i];
    if (!m) {
      // La mail in PDF: non viene da Download, compare per prima
      r.animate([{ opacity: 0, transform: 'translateY(0.6em)' }, { opacity: 1, transform: 'none' }], conDa(0, 500));
      return;
    }
    const ritardo = 250 + k++ * 280;
    // Vola solo il nome, senza fondo: la riga resta al suo posto e aspetta
    r.querySelector('.dc-nomi')?.animate(
      [
        { opacity: 0, transform: `translate(${m.dx}px, ${m.dy}px)` },
        { opacity: 1, transform: `translate(${m.dx}px, ${m.dy}px)`, offset: 0.01 },
        { opacity: 1, transform: 'none' },
      ],
      conDa(ritardo, 700),
    );
    // Il cambio di nome avviene all'arrivo, nella cartella della pratica
    // prima sparisce il vecchio, poi compare il nuovo: i due nomi non sono mai visibili insieme
    const lin = { easing: 'linear' };
    r.querySelector('.dc-vecchio')?.animate([{ opacity: 1 }, { opacity: 1, offset: 0.76, ...lin }, { opacity: 0, offset: 0.86 }, { opacity: 0 }], conDa(ritardo, 850));
    const entra = [{ opacity: 0 }, { opacity: 0, offset: 0.86, ...lin }, { opacity: 1 }];
    r.querySelector('.dc-nuovo')?.animate(entra, conDa(ritardo, 850));
    r.querySelector('.dc-numero')?.animate(entra, conDa(ritardo, 850));
    // In Download il file c'è finché parte; mentre vola il suo posto resta vuoto, poi ne resta l'ombra (CSS)
    m.s.animate([{ opacity: 1 }, { opacity: 1 }], conDa(0, ritardo));
    m.s.animate([{ opacity: 0 }, { opacity: 0, offset: 0.6 }, { opacity: 0.3 }], { ...conDa(ritardo, 700), fill: 'none' });
  });
  lastra.querySelectorAll<HTMLElement>('.dc-prima .dc-riga:not(.dc-via)').forEach((r) => r.animate([{ opacity: 1, offset: 0 }], conDa(1100, 700)));
  lastra.querySelector('.dc-piede')?.animate([{ opacity: 0 }, { opacity: 1 }], conDa(1550, 350));
}
const osservaDocumenti = new IntersectionObserver(
  (voci) => {
    for (const v of voci) {
      if (!v.isIntersecting) continue;
      osservaDocumenti.unobserve(v.target);
      const lastra = v.target as HTMLElement;
      if (ridotto.matches || !lastra.animate) lastra.dataset.fatto = '';
      else animaDocumenti(lastra);
    }
  },
  { rootMargin: '0px 0px -15% 0px', threshold: 0.4 },
);
document.querySelectorAll('[data-documenti]').forEach((el) => osservaDocumenti.observe(el));

preparaModo();
fissata.addEventListener('change', preparaModo);
ridotto.addEventListener('change', preparaModo);

misura();

window.addEventListener('scroll', richiedi, { passive: true });
window.addEventListener('resize', richiedi);
