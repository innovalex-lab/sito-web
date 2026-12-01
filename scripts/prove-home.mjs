// Prove della home con Playwright, sulla build servita in locale.
// uso: node scripts/prove-home.mjs http://localhost:4329/
// Controlla a 1440, 1024 e 390 px, con e senza movimento ridotto: risposta 200, console pulita, nessuno
// scorrimento orizzontale, un solo H1 e titoli in ordine, ancore del menu, intestazione fissa con il pulsante
// sempre visibile, menu mobile con Esc, FAQ da tastiera, prima schermata (anche la versione sotto i 768 px),
// timeline del problema, calcolatore (calcolo, nomi e percentuali, invio con chiamata intercettata), riepilogo,
// lastra del nuovo contatto, lastre leggibili su telefono, form dell'analisi gratuita (campi mancanti, errore del
// server, invio riuscito, doppio clic, contenuto uguale a main), ritratti, contrasti, testi [=], testi cambiati
// per decisione di Federico e testi vietati (dal 25/11/2026 anche "diagnosi", in ogni pagina del sito).
// Dal 26/11/2026 (leve commerciali, sessione 4): sesto orario della timeline, frase in evidenza di Come funziona,
// Visibilità Economica come fascia principale con quattro leve, testo e citazione di Cocola in Chi siamo.
// Dal 27/11/2026 Chi siamo è tolta dalla pagina per il momento: le prove controllano che non ci sia (sezione, voce
// del menu, pulsante, avviso della citazione). Per rimetterla: true qui e chiSiamoInPagina in src/content/storia.ts.
// Dal 28/11/2026 (sessione 5, griglia e gerarchia su desktop) le larghezze sono quattro: 1440, 1280, 1024 e 390.
// Prove nuove: contenitori con gli stessi bordi, ogni blocco principale su una linea di colonna (scripts/griglia.mjs),
// scala dei titoli e dei testi, etichetta oro sopra ogni titolo di sezione, pulsanti con uno stile per tipo,
// Come funziona con un solo titolo, risultato del calcolatore che resta in vista.
// Dal 28/11, sessione 6: intestazioni in colonna con la riga dei paragrafi a 42rem, la sezione Problema in una sola
// fascia blu notte con i due numeri alla pari, Team e Contatti ridisegnati sulla struttura del prodotto; a 390 px
// il resto della pagina è identico al commit 4add0b1 (scripts/riferimenti/).
// Dal 28/11, sessione 7: nessuna etichetta sopra i titoli di sezione e nessuna linea oro davanti alle etichette.
// Restano cinque etichette, senza linea: i tre sistemi, il caso SCLN e il risultato del calcolatore.
// Dal 29/11, sessione 8: la fascia Documenti apre Ordine Operativo (testi, quattro passaggi, impaginazione, grafica
// prima e dopo con la sua animazione); la voce "Archiviazione PDF automatica" non c'è più, Ordine ha tre voci.
// Dal 29/11, sessione 9: titoli a 600 e numeri grandi a 500, senza grassetto sintetizzato; l'etichetta "Ordine
// Operativo" dentro la fascia Documenti; nella lastra i nomi della pratica su una riga.
// Dal 29/11, sessione 10: prima schermata nuova (titolo, due pulsanti, tre numeri del costo, nota), calcolatore
// prudente (50%, 8%, 7%, massimo 65%, 5 avvocati, mensile = annuale / 12), richiesta via email senza "analisi",
// compliance e Risultati reali con i testi nuovi.
// Dal 29/11, sessione 12 (il filo del fatturato): H1, sottotitolo, meta description nuovi, pulsanti visibili a
// 390 × 844; timeline con sette orari; Visibilità Economica con il meccanismo (Includi, Stima, Conferma), la richiesta
// di conferma nella scena (6,5 h) e tre leve; ciclo "Dal report all'incasso"; apertura della parte organizzativa
// dentro la fascia Documenti; riepilogo e FAQ aggiornati. L'impaginazione a 390 si confronta con aff8a19.
// Dal 29/11, sessione 11 (il controllo economico al centro): H1, sottotitolo, title, meta e Open Graph nuovi; ordine
// delle sezioni nuovo, con la Visibilità Economica subito dopo Come funziona e il ciclo economico (cinque passaggi,
// fattura che avanza fino a "Riconciliata", stato finale con movimento ridotto); "E intanto lo studio si mette in
// ordine" al posto di "Una sola infrastruttura", Governance senza "Pipeline delle pratiche"; calcolatore con la
// Visibilità Economica prima e al 50%; riepilogo con Fatturato primo; FAQ nuova; avvisi delle funzioni in rilascio.
// (sessione 11: l'impaginazione a 390 si confrontava con 85fb87f)
// Fase 7 (30/11): testi nuovi sulle ore, Risultati reali, nessun avviso, meta, JSON-LD, sitemap, favicon, pagine privacy,
// cookie e 404, statistiche. uso completo: node scripts/prove-home.mjs <url> [cartella della build] [produzione]
// Nessun contatto vero: /api/roi-lead e /api/lead sono sempre intercettate e non escono dal browser.
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { misuraGriglia, misuraImpaginazione, confrontaImpaginazione } from './griglia.mjs';
import { verificaTesti, testoVisibile } from './verifica-testi.mjs';
import { confrontaUguali, leggiPagina } from './verifica-uguali.mjs';

const url = process.argv[2] ?? 'http://localhost:4329/';
const esiti = [];
const ok = (nome, vero, dettaglio = '') => esiti.push({ nome, vero: Boolean(vero), dettaglio });
const CHI_SIAMO = false; // come chiSiamoInPagina in src/content/storia.ts

// Il form di main (index.html sul ramo main, letto con git show): chiavi inviate a /api/lead e valori delle tendine.
const htmlMain = execFileSync('git', ['show', 'sito-pre-rifacimento:index.html'], { cwd: new URL('..', import.meta.url), encoding: 'utf8', maxBuffer: 2e7 });
const formMain = (() => {
  const corpo = htmlMain.match(/const payload = \{([\s\S]*?)\};\s*const response = await fetch\('\/api\/lead'/)[1];
  const chiavi = [...corpo.matchAll(/^\s*(\w+):/gm)].map((m) => m[1]);
  const opzioni = (id) => [...htmlMain.match(new RegExp(`<select id="${id}"[\\s\\S]*?</select>`))[0].matchAll(/value="([^"]*)"/g)].map((m) => m[1]);
  const priorita = [...htmlMain.matchAll(/name="urgentProblem" value="([^"]*)"/g)].map((m) => m[1]);
  const nomi = [...htmlMain.match(/<form id="lead-form"[\s\S]*?<\/form>/)[0].matchAll(/ name="(\w+)"/g)].map((m) => m[1]);
  return { chiavi, ruolo: opzioni('role'), persone: opzioni('teamSize'), priorita, nomi: [...new Set(nomi)] };
})();
const spazi = (t) => (t ?? '').replace(/[  ]/g, ' ').trim();

// Contrasto in pagina: testo contro il primo fondo pieno risalendo gli antenati (con le velature composte).
// Gli elementi sopra un'immagine o un gradiente senza fondo pieno vanno a parte; la prima schermata si misura sui pixel.
function misuraContrasti() {
  const leggi = (s) => {
    let m = s.match(/^rgba?\(([^)]+)\)/);
    if (m) {
      const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
      return { c: p.slice(0, 3), a: p.length > 3 ? p[3] : 1 };
    }
    m = s.match(/^color\(srgb ([^)]+)\)/);
    if (m) {
      const p = m[1].split(/[\s/]+/).filter(Boolean).map(Number);
      return { c: p.slice(0, 3).map((v) => v * 255), a: p.length > 3 ? p[3] : 1 };
    }
    return null;
  };
  const lum = (c) => {
    const [r, g, b] = c.map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const sopra = (f, d) => f.c.map((v, i) => v * f.a + d[i] * (1 - f.a));
  // Restituisce i fondi possibili dietro l'elemento. Con un gradiente (senza immagini) conta ogni colore del
  // gradiente composto sul colore di fondo: si tiene il caso peggiore. Con un'immagine restituisce null.
  const fondo = (el) => {
    // strati dall'elemento verso il basso: colori semitrasparenti e gradienti, fino al primo colore pieno
    const strati = [];
    let base = [255, 255, 255];
    for (let e = el; e; e = e.parentElement) {
      // Fondi disegnati con ::after e ::before che coprono l'elemento (le pastiglie della scena)
      let pieno = false;
      for (const ps of ['::after', '::before']) {
        const q = getComputedStyle(e, ps);
        const c = leggi(q.backgroundColor);
        const r = e.getBoundingClientRect();
        const copre = parseFloat(q.width) >= r.width - 2 && parseFloat(q.height) >= r.height - 2;
        if (q.content === 'none' || q.position !== 'absolute' || !copre || Number(q.opacity) < 0.5 || !c || !c.a) continue;
        if (c.a >= 1) {
          base = c.c;
          pieno = true;
          break;
        }
        strati.push({ colore: c });
      }
      if (pieno) break;
      const s = getComputedStyle(e);
      const b = leggi(s.backgroundColor);
      if (s.backgroundImage !== 'none') {
        if (/url\(/.test(s.backgroundImage)) return null;
        strati.push({ fermate: [...s.backgroundImage.matchAll(/(rgba?\([^)]+\)|color\(srgb [^)]+\))/g)].map((m) => leggi(m[1])).filter(Boolean) });
      }
      if (b && b.a >= 1) {
        base = b.c;
        break;
      }
      if (b && b.a > 0) strati.push({ colore: b });
    }
    // Ogni combinazione con un solo colore per gradiente: si compongono dal basso verso l'alto
    let fondi = [base];
    for (const st of strati.slice().reverse()) {
      if (st.colore) fondi = fondi.map((d) => sopra(st.colore, d));
      else fondi = [...fondi, ...fondi.flatMap((d) => st.fermate.map((f) => sopra(f, d)))];
    }
    return fondi;
  };
  const risultati = [];
  let saltati = 0;
  for (const el of document.querySelectorAll('body *')) {
    if (!['P', 'SPAN', 'A', 'LI', 'H1', 'H2', 'H3', 'H4', 'DT', 'DD', 'LABEL', 'LEGEND', 'BUTTON', 'SUMMARY', 'B', 'TIME', 'OUTPUT', 'FIGCAPTION', 'SMALL', 'STRONG', 'EM'].includes(el.tagName)) continue;
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim())) continue;
    if (el.closest('[aria-hidden="true"], .eroe, .avvisi-anteprima, .sr-only, [hidden]')) continue;
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    if (!r.width || !r.height || s.visibility !== 'visible') continue;
    const fondi = fondo(el);
    if (!fondi) {
      saltati++;
      continue;
    }
    const t = leggi(s.color);
    const rapporto = Math.min(
      ...fondi.map((d) => {
        const [a, b] = [lum(sopra(t, d)), lum(d)];
        return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      }),
    );
    const grande = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && Number(s.fontWeight) >= 700);
    const soglia = grande ? 3 : 4.5;
    risultati.push({ testo: el.textContent.trim().slice(0, 40), rapporto: Math.round(rapporto * 100) / 100, soglia });
  }
  const sotto = risultati.filter((r) => r.rapporto < r.soglia);
  const minimo = risultati.reduce((m, r) => (r.rapporto / r.soglia < m.rapporto / m.soglia ? r : m), risultati[0]);
  return { misurati: risultati.length, saltati, sotto, minimo };
}

// Prima schermata: il testo si nasconde, si fotografa la foto con la velatura e per ogni riga di testo si prende
// il pixel più chiaro dietro di lei (caso peggiore). Il contrasto si calcola con il colore del testo.
async function contrastiEroe(pagina, browser) {
  const caselle = await pagina.evaluate(() => {
    // Dal 29/11 si misura anche il pulsante a filo (testo bianco sulla foto); il pulsante pieno oro ha il suo fondo
    // e si misura con gli altri pulsanti. La riga dei pulsanti non conta come testo suo.
    const els = [...document.querySelectorAll('.eroe-interno :is(p, h1, dt, dd, a)')].filter((e) => !e.matches('.btn:not(.btn-filo-chiaro), .eroe-pulsanti'));
    // Le righe di testo vere (Range), non il riquadro del blocco: un paragrafo largo quanto la pagina
    // finirebbe per misurare zone della foto dove non c'è testo.
    const out = els.flatMap((e) => {
      const g = document.createRange();
      g.selectNodeContents(e);
      const s = getComputedStyle(e);
      return [...g.getClientRects()]
        .filter((r) => r.width > 2 && r.height > 2)
        .map((r) => ({ testo: e.textContent.trim().slice(0, 30), colore: s.color, x: r.left, y: r.top + scrollY, w: r.width, h: r.height, grande: parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && Number(s.fontWeight) >= 700) }));
    });
    const stile = document.createElement('style');
    stile.id = 'nascondi-testo';
    stile.textContent = '.eroe-interno *, .eroe-scorri { color: transparent !important; border-color: transparent !important; text-decoration-color: transparent !important; } .eroe-scorri { background: none !important; box-shadow: none !important; } .eroe-scorri svg { opacity: 0 }';
    document.head.append(stile);
    return out;
  });
  await pagina.waitForTimeout(100);
  const foto = await pagina.locator('.eroe').screenshot();
  await pagina.evaluate(() => document.getElementById('nascondi-testo').remove());
  const tela = await browser.newPage();
  const misure = await tela.evaluate(
    async ({ b64, caselle, alto }) => {
      const img = new Image();
      img.src = `data:image/png;base64,${b64}`;
      await img.decode();
      const c = new OffscreenCanvas(img.width, img.height);
      const x = c.getContext('2d');
      x.drawImage(img, 0, 0);
      const lum = (r, g, b) => [r, g, b].map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
      return caselle.map((k) => {
        const d = x.getImageData(Math.max(0, Math.floor(k.x)), Math.max(0, Math.floor(k.y - alto)), Math.max(1, Math.ceil(k.w)), Math.max(1, Math.ceil(k.h))).data;
        let max = 0;
        for (let i = 0; i < d.length; i += 4) max = Math.max(max, lum(d[i], d[i + 1], d[i + 2]));
        const t = k.colore.match(/[\d.]+/g).map(Number);
        const lt = lum(t[0], t[1], t[2]);
        // testo semitrasparente: caso peggiore sul pixel più chiaro
        const a = t.length > 3 ? t[3] : 1;
        const ltEff = a < 1 ? lum(...t.slice(0, 3).map((v, i) => v * a + 255 * Math.sqrt(max) * (1 - a))) : lt;
        const rapporto = (Math.max(ltEff, max) + 0.05) / (Math.min(ltEff, max) + 0.05);
        return { testo: k.testo, rapporto: Math.round(rapporto * 100) / 100, soglia: k.grande ? 3 : 4.5 };
      });
    },
    { b64: foto.toString('base64'), caselle, alto: await pagina.evaluate(() => document.querySelector('.eroe').getBoundingClientRect().top + scrollY) },
  );
  await tela.close();
  return misure;
}

const browser = await chromium.launch();
for (const ridotto of [false, true]) {
  for (const [w, h] of [
    [1440, 900],
    [1280, 800],
    [1024, 768],
    [390, 844],
  ]) {
    const tag = `${w}${ridotto ? ' ridotto' : ''}`;
    const pagina = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: ridotto ? 'reduce' : 'no-preference' });

    // Le chiamate ai moduli non escono mai dal browser. Il modo cambia nelle prove del calcolatore.
    const chiamate = [];
    let modo = 'blocca';
    await pagina.route(/\/api\/(roi-lead|lead)(\?|$)/, async (r) => {
      chiamate.push({ url: r.request().url(), corpo: r.request().postDataJSON() });
      if (modo === 'ok') {
        await new Promise((f) => setTimeout(f, 700));
        return r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
      }
      if (modo === 'errore') return r.fulfill({ status: 502, contentType: 'application/json', body: '{"ok":false,"error":"prova"}' });
      return r.abort('blockedbyclient');
    });

    const console_ = [];
    pagina.on('console', (m) => {
      // la risposta 502 e l'avviso della prova d'errore del calcolatore sono voluti
      if (modo === 'errore' && /status of 502|Richiesta del calcolo dettagliato non inviata|Richiesta di diagnosi non inviata/.test(m.text())) return;
      console_.push(`${m.type()}: ${m.text()}`);
    });
    pagina.on('pageerror', (e) => console_.push(`errore: ${e.message}`));
    const r = await pagina.goto(url, { waitUntil: 'networkidle' });
    ok(`${tag} risposta 200`, r.status() === 200, String(r.status()));

    // ---- Prima schermata (prima di scorrere) ----
    const eroe = await pagina.evaluate(() => {
      const img = document.querySelector('.eroe-foto img');
      const pre = document.querySelector('link[rel="preload"][as="image"]');
      const r = document.querySelector('.eroe').getBoundingClientRect();
      return {
        h1: document.querySelector('h1').innerText.replace(/\s+/g, ' ').trim(),
        priorita: img.getAttribute('fetchpriority'),
        lazy: img.getAttribute('loading'),
        misure: img.getAttribute('width') && img.getAttribute('height'),
        srcset: document.querySelectorAll('.eroe-foto source[srcset*="960w"][srcset*="1600w"]').length,
        preload: pre?.getAttribute('imagesrcset')?.includes('1600w') && pre.getAttribute('fetchpriority') === 'high',
        numeri: document.querySelectorAll('.eroe-numeri > div').length,
        sottotitolo: document.querySelector('.eroe-lead').textContent.trim(),
        coppie: [...document.querySelectorAll('.eroe-numeri > div')].map((d) => [d.querySelector('dt').textContent.trim(), d.querySelector('dd').textContent.trim()]),
        nota: document.querySelector('.eroe-nota').textContent.replace(/\s+/g, ' ').trim(),
        link: (() => { const a = document.querySelector('.eroe-nota a'); return [a.textContent.trim(), a.getAttribute('href')]; })(),
        pulsanti: [...document.querySelectorAll('.eroe-pulsanti .btn')].map((b) => ({ t: b.textContent.trim(), href: b.getAttribute('href'), cta: b.dataset.cta, fondo: getComputedStyle(b).backgroundColor, x: Math.round(b.getBoundingClientRect().left), y: Math.round(b.getBoundingClientRect().top) })),
        title: document.title,
        descrizione: document.querySelector('meta[name="description"]').content,
        og: ['og:title', 'og:description', 'twitter:title', 'twitter:description'].map((k) => document.querySelector(`meta[property="${k}"], meta[name="${k}"]`)?.content ?? ''),
        altezza: Math.round(r.height),
        pila: !document.querySelector('.eroe .lastra'),
      };
    });
    ok(`${tag} prima schermata: foto come elemento LCP (priorità alta, preload, srcset, misure)`, eroe.priorita === 'high' && eroe.lazy !== 'lazy' && eroe.misure && eroe.srcset === 2 && eroe.preload, JSON.stringify(eroe));
    ok(`${tag} prima schermata: titolo, tre numeri, nessuna lastra`, eroe.h1 === 'Recupera il fatturato che il tuo studio legale oggi non vede.' && eroe.numeri === 3 && eroe.pila, JSON.stringify(eroe));
    // Sessione 10: numeri, nota e pulsanti nuovi. Sessione 11: H1, sottotitolo, title, meta description e Open Graph nuovi.
    // Sessione 12 (il filo del fatturato): H1, sottotitolo, meta description e Open Graph di nuovo nuovi; title invariato
    ok(
      `${tag} prima schermata (30/11, fase 8 bis): sottotitolo nuovo; tre numeri del costo in ordine, nota con il link al calcolatore invariati`,
      eroe.sottotitolo === 'INNOVALEX trasforma le email e le attività che oggi non segni in ore fatturate, e toglie allo studio il lavoro manuale. Più fatturato, meno carico di lavoro. Senza timesheet.' &&
        JSON.stringify(eroe.coppie) === JSON.stringify([['440 h', 'l’anno assorbite dalla posta, per avvocato'], ['66.000 €', 'di lavoro svolto che ogni anno non arriva in fattura, per avvocato'], ['Dentro Outlook', 'lavori dalla posta che usi già, PEC comprese']]) &&
        eroe.nota === 'Esempio per un avvocato che passa 2 ore al giorno sulla posta, a 150 € l’ora, per 220 giorni lavorativi. Quanto puoi recuperare lo calcoli qui sotto.' &&
        eroe.link[0] === 'lo calcoli qui sotto' && eroe.link[1] === '#calcolatore',
      JSON.stringify({ sottotitolo: eroe.sottotitolo, coppie: eroe.coppie, nota: eroe.nota, link: eroe.link }),
    );
    // Sessione 12: a 390 × 844 i due pulsanti si vedono interi senza scorrere (pagina appena aperta, in cima)
    if (w === 390) {
      const fondoPulsanti = await pagina.evaluate(() => {
        scrollTo(0, 0);
        return { fondo: Math.max(...[...document.querySelectorAll('.eroe-pulsanti .btn')].map((b) => b.getBoundingClientRect().bottom)), alto: innerHeight };
      });
      ok(`390 × 844${ridotto ? ' ridotto' : ''} prima schermata: i due pulsanti visibili senza scorrere`, fondoPulsanti.fondo <= fondoPulsanti.alto, JSON.stringify(fondoPulsanti));
    }
    const [pp, ps] = eroe.pulsanti;
    ok(
      `${tag} prima schermata (29/11): principale "Prenota l’analisi del tuo studio" al form, pieno oro; accanto "Scopri il problema", a filo; title, descrizione e Open Graph della fase 8 bis (30/11)`,
      eroe.pulsanti.length === 2 && pp.t === 'Prenota l’analisi del tuo studio' && pp.href === '#contatti' && pp.fondo === 'rgb(210, 176, 114)' &&
        ps.t === 'Scopri il problema' && ps.href === '#problema' && ps.cta === 'hero-demo' && ps.fondo === 'rgba(0, 0, 0, 0)' && (ps.y === pp.y ? ps.x > pp.x : ps.y > pp.y) &&
        eroe.title === 'INNOVALEX: Più Fatturato e Meno Lavoro per Studi Legali.' &&
        eroe.descrizione === 'INNOVALEX trasforma le email e le attività che oggi non segni in ore fatturate, e toglie allo studio il lavoro manuale. Più fatturato, meno carico di lavoro.' &&
        eroe.og.join(' | ') === [eroe.title, eroe.descrizione, eroe.title, eroe.descrizione].join(' | '),
      JSON.stringify({ pulsanti: eroe.pulsanti, title: eroe.title, descrizione: eroe.descrizione, og: eroe.og }),
    );
    const lcp = await pagina.evaluate(
      () =>
        new Promise((f) => {
          new PerformanceObserver((l) => {
            const e = l.getEntries().at(-1);
            f(e?.element ? `${e.element.tagName}.${e.element.className || e.element.parentElement.className}` : 'nessuno');
          }).observe({ type: 'largest-contentful-paint', buffered: true });
          setTimeout(() => f('scaduto'), 2000);
        }),
    );
    ok(`${tag} prima schermata: l'elemento LCP è la foto`, lcp.startsWith('IMG'), lcp);
    const eroeContrasti = await contrastiEroe(pagina, browser);
    const eroeSotto = eroeContrasti.filter((c) => c.rapporto < c.soglia);
    const eroeMin = eroeContrasti.reduce((m, c) => (c.rapporto < m.rapporto ? c : m), eroeContrasti[0]);
    ok(`${tag} prima schermata: testo sulla foto sopra soglia in ogni punto`, eroeSotto.length === 0, `minimo ${eroeMin.rapporto} (${eroeMin.testo})${eroeSotto.length ? ' sotto: ' + JSON.stringify(eroeSotto) : ''}`);

    // Numeri: le cifre non vanno mai a capo; sotto i 768 px due sopra e uno sotto, la foto in alto dove non c'è testo
    const numeri = await pagina.evaluate(() => {
      // Righe = altezza del blocco diviso l'interlinea (l'unità più piccola sta sulla stessa riga)
      const righe = (el) => {
        const cs = getComputedStyle(el);
        return Math.round(el.getBoundingClientRect().height / parseFloat(cs.lineHeight));
      };
      const blocchi = [...document.querySelectorAll('.eroe-numeri > div')].map((d) => Math.round(d.getBoundingClientRect().top));
      const foto = document.querySelector('.eroe-foto').getBoundingClientRect();
      const eroe = document.querySelector('.eroe').getBoundingClientRect();
      const marchio = document.querySelector('.eroe-titolo').getBoundingClientRect();
      return {
        righe: [...document.querySelectorAll('.eroe-cifra')].map(righe),
        blocchi,
        foto: Math.round(foto.height),
        eroe: Math.round(eroe.height),
        testo: Math.round(marchio.top - foto.top),
        velo: getComputedStyle(document.querySelector('.eroe-velo')).backgroundImage.match(/0\.\d+/)?.[0],
      };
    });
    ok(`${tag} prima schermata: le cifre dei tre numeri non vanno a capo`, numeri.righe.every((n) => n === 1), JSON.stringify(numeri.righe));
    if (w < 768) {
      ok(`${tag} prima schermata (telefono): numeri su due righe, due sopra e uno sotto`, numeri.blocchi[0] === numeri.blocchi[1] && numeri.blocchi[2] > numeri.blocchi[0], JSON.stringify(numeri.blocchi));
      ok(`${tag} prima schermata (telefono): foto in alto con velatura leggera, testo sotto`, numeri.foto < numeri.eroe * 0.5 && Number(numeri.velo) <= 0.3 && numeri.testo > numeri.foto * 0.6, JSON.stringify(numeri));
    } else {
      ok(`${tag} prima schermata: foto a tutta altezza e numeri in fila, come nella sessione 1`, numeri.foto === numeri.eroe && new Set(numeri.blocchi).size === 1, JSON.stringify(numeri));
    }

    // Movimento della foto: solo transform, spento con movimento ridotto
    await pagina.evaluate(() => window.scrollTo(0, 400));
    await pagina.waitForTimeout(200);
    const parallasse = await pagina.evaluate(() => getComputedStyle(document.querySelector('[data-parallasse]')).transform);
    if (ridotto) ok(`${tag} prima schermata: foto ferma con movimento ridotto`, parallasse === 'none', parallasse);
    else ok(`${tag} prima schermata: la foto scende con lo scorrimento (32 px a 400)`, /matrix\(1, 0, 0, 1, 0, 32\)/.test(parallasse), parallasse);

    // ---- Timeline del problema ----
    const luci = () => pagina.evaluate(() => [...document.querySelectorAll('.spreco-ora')].map((l) => Number(getComputedStyle(l).getPropertyValue('--luce')).toFixed(2)));
    await pagina.evaluate(() => {
      const t = document.querySelector('.spreco-ore').getBoundingClientRect().top + scrollY;
      window.scrollTo(0, t - innerHeight + 10);
    });
    await pagina.waitForTimeout(250);
    const prima = await luci();
    await pagina.evaluate(() => {
      const t = document.querySelector('.spreco-ora:last-child').getBoundingClientRect().top + scrollY;
      window.scrollTo(0, t - innerHeight * 0.25);
    });
    await pagina.waitForTimeout(250);
    const dopo = await luci();
    if (ridotto) ok(`${tag} timeline: tutta accesa con movimento ridotto`, [...prima, ...dopo].every((v) => v === '1.00'), `${prima} / ${dopo}`);
    else ok(`${tag} timeline: gli orari si accendono scorrendo`, prima.every((v) => v === '0.00') && dopo.every((v) => v === '1.00'), `${prima} / ${dopo}`);

    // Scorre tutta la pagina per far idratare le isole e partire gli ingressi
    const alto = await pagina.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < alto; y += h * 0.7) {
      await pagina.evaluate((y) => window.scrollTo(0, y), y);
      await pagina.waitForTimeout(120);
    }
    await pagina.waitForTimeout(1500);

    const largo = await pagina.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok(`${tag} nessuno scorrimento orizzontale`, largo <= 0, `${largo}px`);

    const titoli = await pagina.evaluate(() => [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((t) => Number(t.tagName[1])));
    const salti = titoli.filter((l, i) => i > 0 && l > titoli[i - 1] + 1);
    ok(`${tag} un solo H1 e titoli in ordine`, titoli.filter((l) => l === 1).length === 1 && titoli[0] === 1 && !salti.length, titoli.join(''));

    // Ordine delle sezioni come il piano
    const ordine = await pagina.evaluate(() => [...document.querySelectorAll('main > section, main > div > section')].map((s) => s.id).filter(Boolean).join(' '));
    // Dal 29/11 (sessione 11): Visibilità Economica subito dopo Come funziona, poi "E intanto lo studio si mette in ordine" (#sistemi)
    ok(`${tag} ordine delle sezioni come il piano`, ordine === `home problema calcolatore come-funziona visibilita-economica sistemi studio riepilogo compliance risultati contatti${CHI_SIAMO ? ' chi-siamo' : ''}`, ordine);
    const fine = await pagina.evaluate(() => {
      const f = document.querySelector('#faq');
      const sezioni = [...document.querySelectorAll('main section')];
      return { faqUltima: f && sezioni.at(-1).contains(f) && !f.nextElementSibling, infrastruttura: /Una sola infrastruttura/.test(document.body.innerText) };
    });
    ok(`${tag} FAQ in fondo alla pagina; la sezione "Una sola infrastruttura" non c'è più`, fine.faqUltima && !fine.infrastruttura, JSON.stringify(fine));

    // Il passaggio alla parte organizzativa (sessione 12): niente fascia a sé. Titolo (H2) e testo aprono la fascia
    // Documenti, sullo stesso fondo e nello stesso blocco, sopra l'etichetta "Ordine Operativo"; la fascia comincia
    // subito dopo il blu della Visibilità Economica. Sotto Documenti, Ordine Operativo, Governance Operativa;
    // Governance con tre voci senza "Pipeline delle pratiche"; nessun pulsante nella sezione.
    const ord = await pagina.evaluate(() => {
      const sez = document.querySelector('#sistemi');
      const t = (e) => (e?.textContent ?? '').replace(/\s+/g, ' ').trim();
      const fascia = sez.querySelector('.df-fascia');
      const ve = document.querySelector('#visibilita-economica');
      const r = (e) => e.getBoundingClientRect();
      const testa = sez.querySelector('.sistemi-testa');
      return {
        dentro: fascia.contains(testa) && fascia.contains(sez.querySelector('#t-sistemi')),
        primaFascia: sez.firstElementChild === fascia && Math.abs(r(fascia).top - r(ve).bottom) <= 1,
        stessoFondo: getComputedStyle(testa).backgroundColor === 'rgba(0, 0, 0, 0)' && getComputedStyle(fascia).backgroundColor === 'rgb(246, 247, 249)',
        sopraEtichetta: r(testa).bottom <= r(fascia.querySelector('.df-testa > .etichetta')).top,
        spazioSopra: Math.round(r(testa).top - r(fascia).top),
        spazioSezione: Math.round(parseFloat(getComputedStyle(fascia).paddingTop)),
        crema: [...sez.children].filter((e) => e !== fascia && e.getClientRects().length && r(e).bottom <= r(fascia).top + 1).length,
        vecchio: /E intanto lo studio si mette in ordine/.test(document.body.innerText),
        titolo: t(sez.querySelector('h2')),
        testo: t(sez.querySelector('.sistemi-testa .lead')),
        ordine: [...sez.querySelectorAll('#documenti, #ordine-operativo, #governance-operativa')].map((e) => e.id).join(' '),
        governance: [...sez.querySelectorAll('#governance-operativa .sv-nome')].map(t),
        pipeline: /Pipeline delle pratiche|dalla prima mail alla chiusura/.test(sez.textContent),
        pulsanti: sez.querySelectorAll('a.btn').length,
      };
    });
    ok(
      `${tag} passaggio alla parte organizzativa: titolo e testo esatti; nessuna fascia separata, aprono la fascia Documenti sullo stesso fondo, subito dopo la Visibilità e con lo spazio normale sopra; Documenti, Ordine Operativo, Governance Operativa; Governance con tre voci, senza "Pipeline delle pratiche"; nessun pulsante`,
      ord.titolo === 'E le ore che oggi spendi in lavoro manuale tornano fatturabili.' && ord.testo === 'Archiviare, cercare documenti, scrivere recap, rincorrere i collaboratori: ore che non fatturi a nessuno. INNOVALEX le fa al posto tuo.' &&
        ord.dentro && ord.primaFascia && ord.stessoFondo && ord.sopraEtichetta && ord.crema === 0 && Math.abs(ord.spazioSopra - ord.spazioSezione) <= 1 &&
        !ord.vecchio &&
        ord.ordine === 'documenti ordine-operativo governance-operativa' && ord.governance.join('|') === 'Assegnazione dal pannello|Dashboard collaboratori|Avviso al cliente' && !ord.pipeline && ord.pulsanti === 0,
      JSON.stringify(ord),
    );

    // Tutto lo studio: il blocco "Valore per socio e collaboratore" con il testo del 29/11
    const testoSoci = await pagina.evaluate(() => document.querySelector('#giro-testo-soci .blocco-testo')?.textContent.trim());
    ok(`${tag} Tutto lo studio: "Valore per socio e collaboratore" con il testo del 29/11`, testoSoci === 'Per ogni persona: pratiche, ore, valore generato e costo interno.', testoSoci);

    // Menu come il piano, ancore esistenti
    const menu = await pagina.evaluate(() => [...document.querySelectorAll('[data-menu] nav a')].map((a) => a.textContent.trim()).join(' · '));
    ok(`${tag} voci del menu come il piano`, menu === `Il Problema · Calcola il Tuo Costo · Come Funziona · Risultati Reali · FAQ${CHI_SIAMO ? ' · Chi Siamo' : ''}`, menu);
    const voci = await pagina.evaluate(() => [...document.querySelectorAll('header nav a')].map((a) => a.getAttribute('href')));
    const uniche = [...new Set(voci), '#contatti'];
    for (const href of uniche) {
      const esiste = await pagina.evaluate((h) => Boolean(document.querySelector(h)), href);
      ok(`${tag} ancora ${href} esiste`, esiste);
    }
    // #founder stava in Chi siamo: senza la sezione, un link vecchio a #founder apre la pagina dall'inizio
    const ancore = ['#roi', '#metodo', ...(CHI_SIAMO ? ['#founder'] : [])];
    const vecchie = await pagina.evaluate((a) => a.every((h) => document.querySelector(h)), ancore);
    ok(`${tag} le ancore del sito attuale (${ancore.join(', ')}) esistono`, vecchie);
    if (!ridotto) {
      for (const href of uniche) {
        await pagina.evaluate(() => window.scrollTo(0, 0));
        if (w < 1280 && href !== '#contatti') {
          await pagina.locator('[data-menu] summary').click();
          await pagina.locator(`[data-menu] nav a[href="${href}"]`).click();
        } else {
          await pagina.locator(`header a[href="${href}"]`).first().click();
        }
        await pagina.waitForTimeout(href === '#contatti' ? 2600 : 2200);
        const pos = await pagina.evaluate((h) => {
          const barra = document.querySelector('[data-barra]').getBoundingClientRect().bottom;
          const t = document.querySelector(h).getBoundingClientRect().top;
          return { barra, t, hash: location.hash };
        }, href);
        ok(`${tag} clic su ${href}`, pos.hash === href && pos.t >= pos.barra - 2 && pos.t < pos.barra + 60, `top ${Math.round(pos.t)}, barra ${Math.round(pos.barra)}`);
        const pulsante = await pagina.locator('header a[href="#contatti"]').isVisible();
        ok(`${tag} pulsante "Prenota l’analisi" del menu visibile dopo ${href}`, pulsante);
      }
    }

    // Menu mobile (sotto i 1280 px): si apre, Esc lo chiude e il fuoco torna sul pulsante
    if (w < 1280) {
      await pagina.evaluate(() => window.scrollTo(0, 0));
      await pagina.locator('[data-menu] summary').focus();
      await pagina.keyboard.press('Enter');
      const aperto = await pagina.evaluate(() => document.querySelector('[data-menu]').open);
      await pagina.keyboard.press('Tab');
      await pagina.keyboard.press('Escape');
      const stato = await pagina.evaluate(() => ({
        aperto: document.querySelector('[data-menu]').open,
        fuoco: document.activeElement === document.querySelector('[data-menu] summary'),
      }));
      ok(`${tag} menu mobile: Invio apre, Esc chiude e riporta il fuoco`, aperto && !stato.aperto && stato.fuoco, JSON.stringify({ aperto, ...stato }));
    }

    // Nome nuovo dell'offerta (decisione di Federico del 25/11): pulsante del menu, pulsanti "Prenota l'analisi gratuita"
    // (dal 29/11 alla fine della Visibilità Economica, nessuno in "E intanto lo studio si mette in ordine"; in fondo al
    // riepilogo, dopo Risultati reali, in Chi siamo se c'è), titolo, consenso e pulsante del form
    const nome = await pagina.evaluate((chi) => {
      const t = (el) => (el?.innerText ?? '').replace(/\s+/g, ' ').trim();
      return {
        menu: t(document.querySelector('header a[data-cta="menu-diagnosi"]')),
        prenota: ['#visibilita-economica', '.sistemi', '.riepilogo', '.risultati', ...(chi ? ['.chi'] : [])].map((s) => [...document.querySelectorAll(`${s} a[href="#contatti"]`)].filter((a) => a.getClientRects().length).map((a) => a.textContent.trim()).join('+')),
        titolo: t(document.querySelector('#contatti h2')),
        consenso: t(document.querySelector('.mo-consenso label')),
        pulsante: t(document.querySelector('[data-diagnosi-form] button[type="submit"]')),
        dopoInvio: document.querySelector('[data-diagnosi-form] button[type="submit"]').dataset.testo,
        sotto: t(document.querySelector('.mo-sotto')),
        // i valori interni restano quelli di prima
        cta: [...document.querySelectorAll('a[data-cta][href$="#contatti"]')].filter((a) => a.getClientRects().length).map((a) => a.dataset.cta).join(','),
      };
    }, CHI_SIAMO);
    ok(`${tag} menu: pulsante "Prenota l’analisi" (1/12)`, nome.menu === 'Prenota l’analisi', nome.menu);
    ok(`${tag} pulsante "Prenota l’analisi del tuo studio" alla fine della Visibilità Economica (nessuno dopo Governance), in fondo al riepilogo, in Risultati${CHI_SIAMO ? ' e in Chi siamo' : ''}`, nome.prenota.every((x, i) => x === (i === 1 ? '' : 'Prenota l’analisi del tuo studio')), nome.prenota.join(' | '));
    ok(
      `${tag} form: titolo "Analisi del tuo studio, in 30 minuti", consenso e pulsante con il nome nuovo`,
      nome.titolo === 'Analisi del tuo studio, in 30 minuti' &&
        nome.consenso === 'Ho letto la Privacy Policy e accetto di essere ricontattato per l’analisi gratuita.' &&
        nome.pulsante === 'Prenota l’analisi del tuo studio' &&
        nome.dopoInvio === nome.pulsante &&
        nome.sotto === 'Partiamo dai tuoi numeri reali.',
      JSON.stringify(nome),
    );
    ok(`${tag} origine del clic dei pulsanti verso il form identica a prima`, nome.cta === `menu-diagnosi,hero-diagnosi,visibilita-diagnosi,riepilogo-diagnosi,risultati-diagnosi${CHI_SIAMO ? ',founder-demo' : ''}`, nome.cta);

    // Proporzioni: nei blocchi affiancati la grafica sta entro metà larghezza
    const proporzioni = await pagina.evaluate(() =>
      [...document.querySelectorAll('.sistema')].map((s) => {
        const c = s.closest('.contenitore').getBoundingClientRect().width;
        return Math.round((s.querySelector('.sistema-scena').getBoundingClientRect().width / c) * 100);
      }),
    );
    if (w >= 1024) ok(`${tag} tre sistemi: scena entro metà larghezza`, proporzioni.every((p) => p <= 50), proporzioni.join('%, ') + '%');

    // FAQ da tastiera
    const primaFaq = pagina.locator('.faq-voce summary').first();
    await primaFaq.focus();
    await pagina.keyboard.press('Enter');
    const faqAperta = await pagina.evaluate(() => document.querySelector('.faq-voce').open);
    await pagina.keyboard.press('Enter');
    const faqChiusa = await pagina.evaluate(() => !document.querySelector('.faq-voce').open);
    ok(`${tag} FAQ apre e chiude da tastiera`, faqAperta && faqChiusa);
    // Dal 29/11 (sessione 11): sei domande, la nuova sui collaboratori dopo quella sull'AI; due risposte nuove
    const faq = await pagina.evaluate(() => ({
      n: document.querySelectorAll('.faq-voce').length,
      sotto: document.querySelector('.faq-sottotitolo')?.textContent,
      voci: [...document.querySelectorAll('.faq-voce')].map((d) => [d.querySelector('summary').textContent.trim(), d.querySelector('p').textContent.trim()]),
    }));
    const faqR = Object.fromEntries(faq.voci);
    const faqD = faq.voci.map((v) => v[0]);
    ok(
      `${tag} FAQ: sei domande con sottotitolo; gestionale (29/11) e parcella (30/11) con le risposte nuove; "I collaboratori si sentiranno controllati?" dopo quella sull'AI`,
      faq.n === 6 && faq.sotto?.startsWith('Le domande reali') &&
        faqR['Dobbiamo cambiare gestionale?'] === 'No. INNOVALEX si affianca agli strumenti che usi e ti dà i numeri che mancano. Se vuoi, pratiche, clienti e scadenze li gestisci anche qui.' &&
        faqR['Posso preparare la parcella direttamente da INNOVALEX?'] === 'Sì. Prima rivedi le eventuali ore stimate; poi la proforma parte da sola verso il cliente, e da lì fattura, solleciti e incasso riconciliato.' &&
        faqD.indexOf('I collaboratori si sentiranno controllati?') === faqD.indexOf('L’AI decide al posto dell’avvocato?') + 1 &&
        faqR['I collaboratori si sentiranno controllati?'] === 'INNOVALEX misura il valore del lavoro, non le persone. Le ore le conferma chi le ha lavorate, e ognuno vede solo ciò che il suo ruolo consente.' &&
        faqR['L’AI decide al posto dell’avvocato?'] === 'No. L’AI propone, l’avvocato conferma.',
      JSON.stringify(faq.voci.map((v) => v[0])),
    );

    // Riepilogo al posto della sezione AI: testi esatti, tre blocchi, un solo pulsante in fondo, nessun segnaposto video.
    // Dal 25/11 (sessione 2.2) niente conto in oro e niente pulsante "Calcola il tuo studio".
    const riep = await pagina.evaluate(() => {
      const t = (el) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
      const sez = document.querySelector('#riepilogo');
      const blocchi = [...sez.querySelectorAll('.riepilogo-blocco')];
      const link = [...sez.querySelectorAll('a')].map((a) => `${t(a)} > ${a.getAttribute('href')}`);
      const azione = sez.querySelector('.riepilogo-azione');
      const bottone = azione.querySelector('a');
      const [ra, rb, rs] = [sez.querySelector('.riepilogo-blocchi'), bottone, sez].map((e) => e.getBoundingClientRect());
      const sb = getComputedStyle(bottone);
      return {
        titolo: t(sez.querySelector('h2')),
        testo: t(sez.querySelector('.riepilogo-testo')),
        blocchi: blocchi.map((b) => `${t(b.querySelector('h3')).split(':')[0]}`),
        cime: blocchi.map((b) => Math.round(b.getBoundingClientRect().top)),
        // Sessione 2.1: ordine di lettura, riga del testo, parola chiave in oro su una riga sua, icone
        ordine: ['.riepilogo-titolo', '.riepilogo-testo', '.riepilogo-blocchi', '.riepilogo-azione'].map((q) => {
          const r = sez.querySelector(q).getBoundingClientRect();
          return { cima: Math.round(r.top), fondo: Math.round(r.bottom), sinistra: Math.round(r.left) };
        }),
        righe: (() => {
          const nodo = sez.querySelector('.riepilogo-testo').firstChild;
          const r = document.createRange();
          const out = [];
          let cima = null;
          let inizio = 0;
          for (let i = 0; i < nodo.length; i++) {
            r.setStart(nodo, i);
            r.setEnd(nodo, i + 1);
            const c = r.getClientRects()[0];
            if (!c) continue;
            if (cima === null) cima = c.top;
            if (Math.abs(c.top - cima) > 4) {
              out.push(nodo.data.slice(inizio, i).trim().length);
              inizio = i;
              cima = c.top;
            }
          }
          out.push(nodo.data.slice(inizio).trim().length);
          return out;
        })(),
        titoli: blocchi.map((b) => {
          const [chiave, resto, punti, p] = ['.rb-chiave', '.rb-resto', '.rb-due-punti', '.rb-testo'].map((q) => b.querySelector(q));
          const [sc, sr] = [getComputedStyle(chiave), getComputedStyle(resto)];
          const [rc, rr, rp] = [chiave, resto, punti].map((e) => e.getBoundingClientRect());
          const righe = (e) => new Set([...e.getClientRects()].map((c) => Math.round(c.top))).size;
          return {
            intero: t(b.querySelector('h3')),
            chiave: chiave.firstChild.data,
            resto: t(resto),
            coloreChiave: sc.color,
            coloreResto: sr.color,
            corpoChiave: parseFloat(sc.fontSize),
            corpoResto: parseFloat(sr.fontSize),
            aCapo: rr.top >= rc.bottom - 1,
            unaRiga: Math.round(rc.height) <= Math.round(parseFloat(sc.fontSize) * 1.2),
            duePuntiNascosti: rp.width <= 1 && rp.height <= 1,
            cimaResto: Math.round(rr.top),
            cimaTesto: Math.round(p.getBoundingClientRect().top),
            sinistra: Math.round(rc.left),
          };
        }),
        icone: blocchi.map((b) => {
          const svg = b.firstElementChild;
          const s = getComputedStyle(svg);
          const r = svg.getBoundingClientRect();
          const tracciati = [...svg.querySelectorAll('*')];
          return {
            svg: svg.tagName.toLowerCase() === 'svg' && tracciati.length > 0 && tracciati.every((e) => e.tagName.toLowerCase() === 'path'),
            nascosta: svg.getAttribute('aria-hidden') === 'true' && !svg.querySelector('title, desc'),
            lato: [Math.round(r.width), Math.round(r.height)],
            sinistra: Math.round(r.left),
            fondo: Math.round(r.bottom),
            tratto: s.stroke,
            spessore: parseFloat(s.strokeWidth),
            fisso: tracciati.every((e) => getComputedStyle(e).vectorEffect === 'non-scaling-stroke'),
            estremi: `${s.strokeLinecap} ${s.strokeLinejoin}`,
            pieni: tracciati.filter((e) => getComputedStyle(e).fill !== 'none').length,
            dietro: s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.backgroundImage !== 'none' || s.borderTopWidth !== '0px' || s.boxShadow !== 'none',
            mossa: [svg, ...tracciati].some((e) => {
              const c = getComputedStyle(e);
              return c.animationName !== 'none' || parseFloat(c.transitionDuration) > 0;
            }),
            disegno: tracciati.map((e) => e.getAttribute('d')).join(' '),
          };
        }),
        immagini: sez.querySelectorAll('img, use, picture, [class*="emoji"]').length,
        // Sessione 2.2: la sezione finisce con il pulsante oro.
        // Sessione 5: sul fondo scuro il pulsante è pieno oro chiaro con il testo blu notte, angoli da 3 px.
        tutto: t(sez),
        tolti: sez.querySelectorAll('.riepilogo-chiusura, .riepilogo-azioni, .btn-chiaro, [data-cta="riepilogo-calcola"]').length,
        bottone: {
          oro: bottone.classList.contains('btn-oro') && [sb.borderTopColor, sb.color, sb.backgroundColor, sb.borderTopWidth, sb.borderTopLeftRadius, sb.boxShadow].join(' / '),
          cta: bottone.dataset.cta,
          ultimo: azione === sez.querySelector('.riepilogo-interno').lastElementChild && !azione.nextElementSibling,
          sopra: Math.round(rb.top - ra.bottom),
          sotto: Math.round(rs.bottom - rb.bottom),
          sinistra: Math.round(rb.left - sez.querySelector('.riepilogo-titolo').getBoundingClientRect().left),
          largo: Math.round(rb.width),
          interno: Math.round(azione.getBoundingClientRect().width),
          alto: Math.round(rb.height),
        },
        link,
        video: Boolean(sez.querySelector('.riepilogo-video')),
        ai: Boolean(document.querySelector('#ai, .ai, astro-island')),
        compliance: sez.nextElementSibling?.id,
      };
    });
    ok(`${tag} riepilogo: titolo e testo come il brief`, riep.titolo === 'Meno lavoro manuale. Più lavoro fatturato.' && riep.testo === 'Il lavoro il tuo studio lo fa già. INNOVALEX ti restituisce il tempo che se ne va tra archiviazione, ricerche, recap e rincorse, e porta in fattura il lavoro che oggi non vedi. Un’azione sola: qualifichi la mail dal pannello, il sistema fa il resto.', JSON.stringify({ t: riep.titolo }));
    ok(`${tag} riepilogo: tolti il conto in oro e il pulsante "Calcola il tuo studio"`, riep.tolti === 0 && !/Fai il conto|440 ore|66\.000|Calcola il tuo studio/.test(riep.tutto), `${riep.tolti} elementi`);
    ok(`${tag} riepilogo: tre blocchi ${w >= 1024 ? 'in fila' : 'in colonna'}`, riep.blocchi.join(',') === 'Fatturato,Tempo,Organizzazione' && (w >= 1024 ? new Set(riep.cime).size === 1 : riep.cime[0] < riep.cime[1] && riep.cime[1] < riep.cime[2]), JSON.stringify(riep.cime));
    {
      const o = riep.ordine;
      if (false) ok(`${tag} riepilogo: testo accanto al titolo, allineato in alto; sotto i blocchi, poi il pulsante`, o[1].sinistra > o[0].sinistra && Math.abs(o[1].cima - o[0].cima) <= 12 && o[2].cima >= Math.max(o[0].fondo, o[1].fondo) && o[3].cima >= o[2].fondo, JSON.stringify(o));
      else ok(`${tag} riepilogo: titolo, testo, blocchi e pulsante uno sotto l'altro, testo sotto il titolo`, o.every((e, i) => i === 0 || e.cima >= o[i - 1].fondo) && o[1].sinistra === o[0].sinistra, JSON.stringify(o));
      // Dal 28/11 (sessione 6) da 1024 px la riga dei paragrafi è 42rem: circa 70 caratteri al corpo del testo introduttivo
      // Fase 9 (1/12): stesso riquadro di 42rem, ma il testo di Federico ha lettere più strette e arriva a 78
      const massimo = w >= 1024 ? 80 : 65;
      ok(`${tag} riepilogo: riga del testo di ${massimo} caratteri al massimo`, Math.max(...riep.righe) <= massimo + 1, riep.righe.join(', '));
      const ti = riep.titoli;
      ok(
        `${tag} riepilogo: parola chiave su una riga sua, in oro chiaro e più grande; resto sotto in bianco; due punti non a schermo`,
        ti.map((x) => x.chiave).join(',') === 'Fatturato,Tempo,Organizzazione' &&
          ti.map((x) => x.resto).join(' | ') === 'il lavoro che non vedevi arriva in fattura. | il lavoro manuale lo fa INNOVALEX. | lo studio lavora in ordine.' &&
          ti.map((x) => x.intero).join(' | ') === 'Fatturato: il lavoro che non vedevi arriva in fattura. | Tempo: il lavoro manuale lo fa INNOVALEX. | Organizzazione: lo studio lavora in ordine.' &&
          ti.every((x) => x.coloreChiave === 'rgb(210, 176, 114)' && x.coloreResto === 'rgb(255, 255, 255)' && x.corpoChiave >= 24 && x.corpoChiave >= x.corpoResto * (w >= 1024 ? 1.25 : 1.5) && x.aCapo && x.unaRiga && x.duePuntiNascosti),
        JSON.stringify(ti.map((x) => ({ c: x.chiave, colore: x.coloreChiave, corpo: `${x.corpoChiave}/${x.corpoResto}`, aCapo: x.aCapo, unaRiga: x.unaRiga, punti: x.duePuntiNascosti }))),
      );
      if (w >= 1024) ok(`${tag} riepilogo: resto del titolo e testo sulla stessa riga nei tre blocchi`, new Set(ti.map((x) => x.cimaResto)).size === 1 && new Set(ti.map((x) => x.cimaTesto)).size === 1, JSON.stringify(ti.map((x) => [x.cimaResto, x.cimaTesto])));
      const ic = riep.icone;
      const lato = w >= 768 ? 40 : 32;
      ok(
        `${tag} riepilogo: tre icone SVG in linea da ${lato} px, tratto oro da 1,5 px, a sinistra sopra la parola chiave, nascoste ai lettori di schermo`,
        ic.length === 3 &&
          new Set(ic.map((x) => x.disegno)).size === 3 &&
          riep.immagini === 0 &&
          ic.every((x, i) => x.svg && x.nascosta && x.lato[0] === lato && x.lato[1] === lato && x.tratto === 'rgb(210, 176, 114)' && x.spessore === 1.5 && x.fisso && x.estremi === 'round round' && x.sinistra === ti[i].sinistra && x.fondo <= ti[i].cimaResto),
        JSON.stringify(ic.map((x) => ({ lato: x.lato, tratto: x.tratto, spessore: x.spessore, estremi: x.estremi, nascosta: x.nascosta, sinistra: x.sinistra }))),
      );
      ok(`${tag} riepilogo: icone senza fondo, cerchio o riquadro dietro, senza riempimenti e senza animazioni`, ic.every((x) => !x.dietro && x.pieni === 0 && !x.mossa), JSON.stringify(ic.map((x) => ({ dietro: x.dietro, pieni: x.pieni, mossa: x.mossa }))));
    }
    ok(`${tag} riepilogo: un solo pulsante, al form, nessun segnaposto video, sezione AI tolta, compliance subito dopo`, riep.link.join(' | ') === 'Prenota l’analisi del tuo studio > #contatti' && !riep.video && !riep.ai && riep.compliance === 'compliance', JSON.stringify(riep.link));
    {
      // Il pulsante chiude la sezione: oro come quello della prima schermata (filo e testo oro chiaro dalla sessione 3), a filo sinistro con il titolo,
      // staccato dai tre blocchi (almeno 48 px) e con sotto lo spazio di fine sezione, più largo di quello sopra
      const b = riep.bottone;
      ok(
        `${tag} riepilogo: la sezione finisce con il pulsante oro, con lo spazio giusto sopra e sotto`,
        b.oro === 'rgb(210, 176, 114) / rgb(20, 26, 61) / rgb(210, 176, 114) / 1px / 3px / none' && b.cta === 'riepilogo-diagnosi' && b.ultimo && b.sinistra === 0 && b.sopra >= 48 && b.sopra <= 80 && b.sotto >= 64 && b.sotto > b.sopra && b.alto >= 44 && (w < 480 ? b.largo === b.interno : b.largo < b.interno),
        JSON.stringify(b),
      );
    }

    // Ordine Operativo: la lastra nuova del nuovo contatto, non più la cartella della scena
    const contatto = await pagina.evaluate(() => {
      const s = document.querySelector('#ordine-operativo .sistema-scena');
      return { lastra: Boolean(s.querySelector('.bn-contatto .nc')), cartella: Boolean(s.querySelector('.ct')), testo: s.textContent.replace(/\s+/g, ' ') };
    });
    ok(`${tag} Ordine Operativo: lastra del nuovo contatto (segnalazione, Apri pratica, cliente, pratica, cartella)`, contatto.lastra && !contatto.cartella && ['Mittente non in anagrafica', 'Possibile nuovo cliente', 'Apri pratica', 'Cliente creato', 'Pratica aperta', 'Cartella pronta'].every((x) => contatto.testo.includes(x)), JSON.stringify({ lastra: contatto.lastra, cartella: contatto.cartella }));

    // ---- Leve commerciali del 26/11 ----
    const norm = (t) => (t ?? '').replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
    const serif = (f) => /Source Serif|Georgia|serif/i.test(f) && !/^Inter/.test(f);

    // Timeline (sessione 12): sette orari nell'ordine, titolo nuovo; tutti stesso elemento e stessa accensione
    const tl = await pagina.evaluate(() => {
      const righe = [...document.querySelectorAll('.spreco-ora')];
      const r = (e) => e.getBoundingClientRect();
      return {
        n: righe.length,
        titolo: document.querySelector('.spreco-titolo').textContent.trim(),
        voci: righe.map((l) => [l.querySelector('.so-ora').textContent.trim(), l.querySelector('.so-testo').textContent.trim()]),
        stesse: righe.every((l) => getComputedStyle(l).animationName === getComputedStyle(righe[0]).animationName && l.querySelector('.so-ora').tagName === 'TIME'),
        ore: righe.map((l) => l.querySelector('.so-ora').textContent.trim()),
        ultimo: righe.at(-1).querySelector('.so-testo').textContent.trim(),
        tag: righe.at(-1).querySelector('.so-ora').tagName,
        animazione: getComputedStyle(righe.at(-1)).animationName === getComputedStyle(righe[0]).animationName,
        colore: getComputedStyle(righe.at(-1).querySelector('.so-ora')).color === getComputedStyle(righe[0].querySelector('.so-ora')).color,
        sinistreTesto: [...new Set(righe.map((l) => Math.round(r(l.querySelector('.so-testo')).left)))],
        // righe vere del testo (Range), non il riquadro: nella griglia il <time> si allunga all'altezza della riga
        oraUnaRiga: (() => {
          const g = document.createRange();
          g.selectNodeContents(righe.at(-1).querySelector('.so-ora'));
          return new Set([...g.getClientRects()].map((x) => Math.round(x.top))).size === 1;
        })(),
        oraSopra: (() => {
          const g = document.createRange();
          g.selectNodeContents(righe.at(-1).querySelector('.so-ora'));
          return g.getBoundingClientRect().bottom <= r(righe.at(-1).querySelector('.so-testo')).top + 1;
        })(),
      };
    });
    const vociTimeline = [
      ['8:00', 'Arriva un contratto da analizzare. Ci lavori due ore. Non le segni.'],
      ['9:30', 'Un cliente cerca un allegato di tre mesi fa.'],
      ['11:00', 'Cinque messaggi WhatsApp per sapere a che punto siete.'],
      ['13:00', 'Quattro ore lavorate. Una e mezza fatturabili.'],
      ['15:00', 'Videocall di due ore con il cliente. Non finirà in fattura.'],
      ['18:00', 'Telefonata di un’ora. Nessuno la segna.'],
      ['Venerdì, 18:30', 'Il timesheet della settimana, ricostruito a memoria.'],
    ];
    ok(
      `${tag} timeline: titolo "La giornata scorre. Il lavoro fatturabile sparisce."; sette orari nell'ordine, senza 8:42 e 10:04; stesso stile e stessa accensione`,
      tl.titolo === 'La giornata scorre. Il lavoro fatturabile sparisce.' && tl.n === 7 && JSON.stringify(tl.voci) === JSON.stringify(vociTimeline) &&
        tl.stesse && tl.tag === 'TIME' && tl.animazione && tl.colore && tl.oraUnaRiga,
      JSON.stringify({ titolo: tl.titolo, voci: tl.voci }),
    );
    if (w >= 640) ok(`${tag} timeline: i sette testi allineati sulla stessa colonna`, tl.sinistreTesto.length === 1, JSON.stringify(tl.sinistreTesto));
    else ok(`${tag} timeline (telefono): l'orario sta sopra il testo`, tl.oraSopra && tl.sinistreTesto.length === 1, JSON.stringify(tl));

    // Gerarchia visiva dei titoli (27/11; l'ordine dei livelli è nella prova "titoli in ordine"): H1 più grande di ogni H2, ogni H2 di ogni H3;
    // in ogni sezione ogni titolo più piccolo di quelli di livello superiore. La misura di un titolo è il corpo
    // più grande del suo testo (in Riepilogo la parola chiave è più grande del resto).
    // Dalla sessione 5, da 1024 px il titolo della Visibilità Economica (un H3) ha il corpo di un titolo di sezione: qui conta come tale.
    // Dalla sessione 8 vale lo stesso per il titolo della fascia Documenti.
    const ger = await pagina.evaluate(() => {
      const corpo = (h) => {
        let m = 0;
        const giro = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
        while (giro.nextNode()) if (giro.currentNode.nodeValue.trim()) m = Math.max(m, parseFloat(getComputedStyle(giro.currentNode.parentElement).fontSize));
        return m;
      };
      const titoli = [...document.querySelectorAll('main h1, main h2, main h3, main h4')]
        .filter((h) => h.getClientRects().length)
        .map((h) => ({ l: h.matches('.sp-titolo, .df-titolo') && innerWidth >= 1024 ? 2 : Number(h.tagName[1]), c: corpo(h), s: h.closest('section')?.id ?? '', t: h.textContent.trim().slice(0, 30) }));
      return titoli;
    });
    const perLivello = (l) => ger.filter((h) => h.l === l).map((h) => h.c);
    const fuoriOrdine = [];
    for (const a of ger) for (const b of ger) if (a.s === b.s && a.l < b.l && a.c <= b.c) fuoriOrdine.push(`${a.s}: H${a.l} "${a.t}" ${a.c} <= H${b.l} "${b.t}" ${b.c}`);
    ok(
      `${tag} gerarchia visiva dei titoli: H1 > H2 > H3, e in ogni sezione ogni livello più piccolo del precedente`,
      Math.min(...perLivello(1)) > Math.max(...perLivello(2)) && Math.min(...perLivello(2)) > Math.max(...perLivello(3)) && !fuoriOrdine.length,
      JSON.stringify({ fuoriOrdine: fuoriOrdine.slice(0, 4), h2: [Math.min(...perLivello(2)), Math.max(...perLivello(2))], h3: [Math.min(...perLivello(3)), Math.max(...perLivello(3))] }),
    );

    // Tutto lo studio: il sottotesto sta sotto il titolo, allineato a sinistra, mai a fianco
    const st = await pagina.evaluate(() => {
      const h = document.querySelector('#t-studio').getBoundingClientRect();
      const p = document.querySelector('#studio .studio-intro');
      const r = p.getBoundingClientRect();
      return { testo: p.textContent.trim(), sotto: Math.round(r.top - h.bottom), cima: Math.round(r.top - h.top), sinistra: [Math.round(h.left), Math.round(r.left)] };
    });
    ok(
      `${tag} tutto lo studio: sottotesto sotto il titolo, allineato al titolo`,
      st.testo === 'Quello che qualifichi dalla posta alimenta il resto: pratiche, clienti, scadenze e team.' &&
        st.sotto >= 16 && st.sotto <= 48 && st.sinistra[0] === st.sinistra[1],
      JSON.stringify(st),
    );

    // Come funziona: frase in evidenza tra l'apertura e la scena, grande, in serif, isolata
    const cf = await pagina.evaluate(() => {
      const p = document.querySelector('#come-funziona .come-frase');
      if (!p) return null;
      const [a, b] = [p.querySelector('.cf-prima'), p.querySelector('.cf-resto')];
      const prec = document.querySelector('#come-funziona .come-pannello').getBoundingClientRect();
      const scena = document.querySelector('#come-funziona .scena-titolo').getBoundingClientRect();
      const r = p.getBoundingClientRect();
      return {
        tag: p.tagName,
        testo: p.textContent,
        font: [getComputedStyle(a).fontFamily, getComputedStyle(b).fontFamily],
        corpi: [parseFloat(getComputedStyle(a).fontSize), parseFloat(getComputedStyle(b).fontSize)],
        titolo: parseFloat(getComputedStyle(document.querySelector('#t-come')).fontSize),
        h3: parseFloat(getComputedStyle(document.querySelector('#come-funziona .scena-titolo')).fontSize),
        sopra: Math.round(r.top - prec.bottom),
        sotto: Math.round(scena.top - r.bottom),
        primaDellaScena: Boolean(p.compareDocumentPosition(document.querySelector('#come-funziona .scena-pista')) & Node.DOCUMENT_POSITION_FOLLOWING),
      };
    });
    ok(
      `${tag} come funziona: frase in evidenza, testo esatto, un solo paragrafo prima della scena`,
      cf && cf.tag === 'P' && cf.primaDellaScena &&
        norm(cf.testo) === norm('Gli altri software aspettano che tu inserisca i dati. INNOVALEX lavora in background mentre gestisci la posta. Un click dal pannello e parte tutto: archivio, cartella al collaboratore con il riepilogo, scadenza in calendario, ore nel riepilogo della pratica, fino alla proforma.'),
      JSON.stringify(cf && { testo: cf.testo.slice(0, 50), tag: cf.tag }),
    );
    ok(
      `${tag} come funziona: frase in serif su due livelli, ${w >= 1024 ? 'la prima al corpo del titolo' : "sotto l'H2"} e sopra l'H3 della scena, con molto spazio intorno`,
      cf && cf.font.every(serif) && (w >= 1024 ? cf.corpi[0] === cf.titolo : cf.corpi[0] < cf.titolo) && cf.corpi[0] > cf.h3 && cf.corpi[0] >= cf.corpi[1] * 1.3 && cf.corpi[1] >= 18 && cf.sopra >= 64 && cf.sotto >= 64,
      JSON.stringify(cf && { corpi: cf.corpi, titolo: cf.titolo, h3: cf.h3, sopra: cf.sopra, sotto: cf.sotto }),
    );

    // Visibilità Economica: dal 29/11 (sessione 11) sezione sua, subito dopo Come funziona. Fascia a tutta larghezza,
    // titolo (H2), testo, scena del valore, quattro leve nuove; sotto il ciclo economico e alla fine il pulsante.
    const ve = await pagina.evaluate(() => {
      const f = document.querySelector('section#visibilita-economica');
      if (!f) return null;
      const leve = [...f.querySelectorAll('.sp-leva')];
      const r = (e) => e.getBoundingClientRect();
      return {
        largo: Math.round(r(f).width),
        pagina: document.documentElement.clientWidth,
        fondo: getComputedStyle(f).backgroundColor,
        dopo: f.previousElementSibling?.id === 'come-funziona' && f.nextElementSibling?.id === 'sistemi',
        etichetta: f.querySelector('.etichetta').textContent.trim(),
        titolo: f.querySelector('h2').innerText,
        righeTitolo: [...f.querySelectorAll('h2 span')].map((x) => Math.round(r(x).top)),
        testo: f.querySelector('.sp-intro').textContent.trim(),
        scena: Boolean(f.querySelector('.sistema-scena .bn-valore')),
        leve: leve.map((l) => ({
          titolo: l.querySelector('h3').textContent.trim(),
          testo: l.querySelector('p').textContent.trim(),
          font: getComputedStyle(l.querySelector('h3')).fontFamily,
          corpo: parseFloat(getComputedStyle(l.querySelector('h3')).fontSize),
          x: Math.round(r(l).left),
          y: Math.round(r(l).top),
        })),
        voceVecchia: f.querySelectorAll('.sistema-voci, .sv-nome').length,
        tutto: f.textContent,
      };
    });
    // Sessione 12: tre leve, invariate; "Niente timesheet." non è più una leva (al suo posto il meccanismo)
    const leveAttese = [
      ['Quanto rende ogni cliente e ogni pratica.', 'Valore del lavoro e costo interno, pratica per pratica: sai quali clienti ti fanno guadagnare e quali no. Anche a forfait vedi se il compenso copre il lavoro.'],
      ['Quanto vale e quanto costa ogni persona.', 'Per ogni socio e collaboratore: pratiche originate e gestite, ore, valore generato e costo interno. La base oggettiva per dividere gli utili e organizzare il team.'],
      ['Numeri che puoi mostrare al cliente.', 'Ogni euro del riepilogo è collegato alle mail e agli appuntamenti da cui nasce.'],
    ];
    ok(
      `${tag} visibilità economica: sezione blu notte a tutta larghezza, subito dopo Come funziona e prima di "E intanto lo studio si mette in ordine"`,
      ve && ve.largo === ve.pagina && ve.fondo === 'rgb(20, 26, 61)' && ve.dopo && ve.scena,
      JSON.stringify(ve && { largo: ve.largo, pagina: ve.pagina, fondo: ve.fondo, dopo: ve.dopo, scena: ve.scena }),
    );
    ok(
      `${tag} visibilità economica: etichetta, titolo (H2) su due righe e testo esatti`,
      ve && ve.etichetta === 'Visibilità Economica' && norm(ve.titolo) === 'Il controllo economico dei grandi studi internazionali. Senza timesheet.' && ve.righeTitolo[1] > ve.righeTitolo[0] &&
        ve.testo === 'I grandi studi sanno quanto vale ogni cliente, ogni pratica, ogni professionista. Lo sanno perché hanno un ufficio finance e chiedono il timesheet ogni venerdì. INNOVALEX ti dà gli stessi numeri partendo dalle mail che gestisci già.',
      JSON.stringify(ve && { titolo: ve.titolo, righe: ve.righeTitolo }),
    );
    const posizioni = ve ? { x: new Set(ve.leve.map((l) => l.x)).size, y: new Set(ve.leve.map((l) => l.y)).size } : {};
    ok(
      `${tag} visibilità economica: tre leve esatte, senza "Niente timesheet." come leva, titolo in serif, ${w >= 1024 ? 'tre in fila' : 'in colonna'}`,
      ve && ve.leve.length === 3 && ve.leve.every((l, i) => l.titolo === leveAttese[i][0] && l.testo === leveAttese[i][1] && serif(l.font) && l.corpo >= 20) && ve.voceVecchia === 0 &&
        !ve.leve.some((l) => l.titolo === 'Niente timesheet.') &&
        (w >= 1024 ? posizioni.x === 3 && posizioni.y === 1 : posizioni.x === 1 && posizioni.y === 3),
      JSON.stringify({ ...posizioni, leve: ve?.leve.map((l) => [l.titolo, l.corpo, l.x, l.y]) }),
    );
    ok(
      `${tag} visibilità economica: nessun preventivo o "ogni lunedì", nessun testo di prima (dal 29/11 costo e margine si scrivono)`,
      ve && !/preventiv|ogni lunedì|Il lavoro che fai diventa valore|Questo report normalmente non esiste|Quanto vale ogni persona dello studio|Dal report nasce la proforma\./i.test(ve.tutto),
      '',
    );

    // Il meccanismo (sessione 12): H3 e tre passaggi numerati, Includi, Stima, Conferma, con cifra piccola, titolo in
    // serif 600 e testo; a sinistra della scena da 1024 px, prima della scena sotto
    const mc = await pagina.evaluate(() => {
      const f = document.querySelector('section#visibilita-economica');
      const m = f.querySelector('.meccanismo');
      if (!m) return null;
      const r = (e) => e.getBoundingClientRect();
      const passi = [...m.querySelectorAll('.meccanismo-passo')];
      const sc = f.querySelector('.sistema-scena');
      return {
        h3: m.querySelector('h3')?.textContent.trim(),
        passi: passi.map((p) => [p.querySelector('.meccanismo-numero').textContent.trim(), p.querySelector('.meccanismo-passo-titolo').textContent.trim(), p.querySelector('.meccanismo-passo-testo').textContent.trim()]),
        serif: passi.every((p) => /Serif/.test(getComputedStyle(p.querySelector('.meccanismo-passo-titolo')).fontFamily) && getComputedStyle(p.querySelector('.meccanismo-passo-titolo')).fontWeight === '600'),
        cifraPiccola: passi.every((p) => parseFloat(getComputedStyle(p.querySelector('.meccanismo-numero')).fontSize) < parseFloat(getComputedStyle(p.querySelector('.meccanismo-passo-titolo')).fontSize)),
        sottoTesto: r(m).top >= r(f.querySelector('.sp-intro')).bottom,
        aSinistra: r(m).right <= r(sc).left,
        primaDellaScena: r(m).bottom <= r(sc).top,
        sopraLeve: r(m).bottom <= r(f.querySelector('.sp-leve')).top,
      };
    });
    ok(
      `${tag} visibilità economica, meccanismo: "Dall’attività alla parcella, senza timesheet." e tre passaggi (30/11) Includi, Stima, se serve, Conferma esatti, numerati, titolo in serif 600; ${w >= 1024 ? 'a sinistra della scena' : 'prima della scena'}`,
      mc && mc.h3 === 'Dall’attività alla parcella, senza timesheet.' &&
        JSON.stringify(mc.passi) === JSON.stringify([
          ['1', 'Includi.', 'Dalla mail o dal calendario includi l’attività nel riepilogo del cliente, con un click. Se sai quanto tempo ti ha preso, scrivi le ore: la videocall di due ore entra con le sue due ore.'],
          ['2', 'Stima, se serve.', 'Se ancora non lo sai, lascia il campo vuoto: l’AI legge l’attività e stima il tempo. Il contratto da analizzare entra subito nel riepilogo.'],
          ['3', 'Conferma.', 'Prima del riepilogo o della proforma rivedi le ore stimate e le correggi se serve. L’ultima parola è tua.'],
        ]) && mc.serif && mc.cifraPiccola && mc.sottoTesto && mc.sopraLeve && (w >= 1024 ? mc.aSinistra : mc.primaDellaScena),
      JSON.stringify(mc),
    );

    // La richiesta di conferma nella scena (sessione 12): titolo, riga, quattro attività, totale 6,5 h, "Conferma";
    // ore per pratica coerenti con la scena (Rossi 2,0, Bianchi 3,5, Ferraro 1,0) e valore da 2.775 a 3.750 €
    const statoConferma = (p) =>
      p.evaluate(() => {
        const sc = document.querySelector('#visibilita-economica .bn-palco-valore');
        const c = sc.querySelector('.bn-conferma');
        const vis = (e) => Number(getComputedStyle(e).opacity) > 0.95;
        const testi = [...c.querySelectorAll('.carta *')].filter((e) => e.childElementCount === 0 && e.textContent.trim() && e.getClientRects().length);
        const cifre = [...sc.querySelectorAll('.bv-cifre > span')];
        return {
          titolo: c.querySelector('.bc-titolo').textContent.trim(),
          riga: c.querySelector('.bc-riga').textContent.trim(),
          attivita: [...c.querySelectorAll('.bc-voce')].map((v) => [v.querySelector('.bc-cosa b').textContent.trim(), v.querySelector('.bc-cosa small').textContent.trim(), v.querySelector('.bc-ore').textContent.trim()]),
          totale: c.querySelector('.bc-cifra').textContent.trim(),
          pulsante: c.querySelector('.bc-pulsante').textContent.trim(),
          scheda: vis(c),
          segnati: [...c.querySelectorAll('.bc-segno')].filter((g) => Number(getComputedStyle(g, '::before').opacity) > 0.95 && vis(g.querySelector('svg'))).length,
          valore: cifre.filter(vis).map((e) => e.textContent.trim()).join(),
          prima: cifre[0].textContent.trim(),
          ritardi: {
            segno: parseFloat(getComputedStyle(c.querySelector('.bc-segno svg')).transitionDelay),
            oro: parseFloat(getComputedStyle(sc.querySelector('.bv-stim-oro')).transitionDelay),
            valore: parseFloat(getComputedStyle(cifre[1]).transitionDelay),
          },
          minimo: Math.min(...testi.map((e) => parseFloat(getComputedStyle(e).fontSize))),
          dentro: (() => { const a = c.getBoundingClientRect(), b = sc.closest('.sistema-scena').getBoundingClientRect(); return a.left >= b.left - 24 && a.right <= b.right + 24; })(),
          visto: sc.classList.contains('visto'),
        };
      });
    const cf0 = await statoConferma(pagina);
    const perPratica = {};
    for (const [, pr, o] of cf0.attivita) perPratica[pr] = (perPratica[pr] ?? 0) + Number(o.replace(' h', '').replace(',', '.'));
    ok(
      `${tag} visibilità economica, richiesta di conferma: "Prima della proforma", quattro attività esatte, totale 6,5 h, "Conferma"; ore per pratica coerenti con la scena, valore da 2.775 a 3.750 €${w < 768 ? '; testo mai sotto 11 px' : ''}`,
      cf0.titolo === 'Prima della proforma' && cf0.riga === '4 attività con ore stimate da confermare' &&
        JSON.stringify(cf0.attivita) === JSON.stringify([
          ['Bozza di risposta alla diffida', 'Rossi Srl c. Edilvetta', '2,0 h'],
          ['Analisi del contratto', 'Appalto Bianchi', '2,5 h'],
          ['Revisione della relazione tecnica', 'Appalto Bianchi', '1,0 h'],
          ['Ricerca giurisprudenziale', 'Locazione Ferraro', '1,0 h'],
        ]) &&
        cf0.totale === '6,5 h' && cf0.pulsante === 'Conferma' && JSON.stringify(perPratica) === JSON.stringify({ 'Rossi Srl c. Edilvetta': 2, 'Appalto Bianchi': 3.5, 'Locazione Ferraro': 1 }) &&
        cf0.prima === '2.775 €' && cf0.dentro && (w >= 768 || cf0.minimo >= 11),
      JSON.stringify({ attivita: cf0.attivita, perPratica, minimo: cf0.minimo, dentro: cf0.dentro }),
    );
    if (ridotto) {
      ok(
        `${tag} visibilità economica, richiesta di conferma: con movimento ridotto lo stato confermato (quattro attività segnate, 3.750 €)`,
        cf0.scheda && cf0.segnati === 4 && cf0.valore === '3.750 €',
        JSON.stringify(cf0),
      );
    } else if (w === 1440 || w === 390) {
      // Pagina nuova, ferma in cima: prima dell'ingresso la scheda non c'è e il valore è 2.775 €; poi la conferma
      // (pulsante premuto, attività segnate) viene prima dell'oro sulle ore stimate e del valore che sale
      const nuova = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'no-preference' });
      await nuova.goto(url, { waitUntil: 'networkidle' });
      const a0 = await statoConferma(nuova);
      await nuova.evaluate(() => { const e = document.querySelector('#visibilita-economica .bn-palco-valore'); scrollTo(0, e.getBoundingClientRect().top + scrollY - innerHeight * 0.15); });
      await nuova.waitForFunction(() => document.querySelector('#visibilita-economica .bn-palco-valore').classList.contains('visto'), null, { timeout: 5000 });
      await nuova.waitForTimeout(100);
      const premi = await nuova.evaluate(() => document.querySelector('.bc-pulsante').getAnimations().map((a) => a.animationName));
      await nuova.waitForTimeout(3800);
      const a1 = await statoConferma(nuova);
      await nuova.close();
      ok(
        `${tag} visibilità economica, richiesta di conferma: prima dell'ingresso scheda nascosta e 2.775 €; poi il pulsante si preme, le attività si segnano e solo dopo il valore sale a 3.750 €`,
        !a0.visto && !a0.scheda && a0.segnati === 0 && a0.valore === '2.775 €' &&
          premi.includes('premi') && a1.scheda && a1.segnati === 4 && a1.valore === '3.750 €' &&
          a1.ritardi.segno < a1.ritardi.oro && a1.ritardi.oro < a1.ritardi.valore,
        JSON.stringify({ prima: { scheda: a0.scheda, segnati: a0.segnati, valore: a0.valore }, premi, dopo: { segnati: a1.segnati, valore: a1.valore, ritardi: a1.ritardi } }),
      );
    }

    // Ciclo economico (sessione 11): titolo H3, testo, cinque passaggi (in fila da 1280 px, in colonna sotto) con cifra,
    // titolo in serif 600 e testo; la lastra della fattura; il pulsante chiude la sezione, dopo il ciclo, a ogni larghezza.
    const ciclo = await pagina.evaluate(() => {
      const f = document.querySelector('section#visibilita-economica');
      const c = f?.querySelector('.ciclo');
      if (!c) return null;
      const r = (e) => e.getBoundingClientRect();
      const passi = [...c.querySelectorAll('.ciclo-passo')];
      const az = f.querySelector('.sp-azione');
      const a = az?.querySelector('a');
      return {
        titolo: c.querySelector('h3')?.textContent.trim(),
        testo: c.querySelector('.ciclo-testo').textContent.trim(),
        passi: passi.map((p) => [p.querySelector('.ciclo-numero').textContent.trim(), p.querySelector('.ciclo-passo-titolo').textContent.trim(), p.querySelector('.ciclo-passo-testo').textContent.trim()]),
        serif: passi.every((p) => /Serif/.test(getComputedStyle(p.querySelector('.ciclo-passo-titolo')).fontFamily) && getComputedStyle(p.querySelector('.ciclo-passo-titolo')).fontWeight === '600'),
        x: new Set(passi.map((p) => Math.round(r(p).left))).size,
        y: new Set(passi.map((p) => Math.round(r(p).top))).size,
        cifra: parseFloat(getComputedStyle(passi[0].querySelector('.ciclo-numero')).fontSize),
        corpoTitolo: parseFloat(getComputedStyle(passi[0].querySelector('.ciclo-passo-titolo')).fontSize),
        lastra: Boolean(c.querySelector('.ciclo-scena .bn-fattura')),
        pulsante: a?.textContent.trim(),
        cta: a?.dataset.cta,
        dopoCiclo: az && r(az).top >= r(c).bottom - 1 && az === f.querySelector('.contenitore').lastElementChild,
        visibile: Boolean(a?.getClientRects().length),
      };
    });
    const passiAttesi = [
      ['1', 'Riepilogo', 'Comprende tutto: mail, appuntamenti, ore confermate.'],
      ['2', 'Proforma', 'Parte da sola verso il cliente, appena confermi il riepilogo.'],
      ['3', 'Fattura', 'Emessa dalla proforma, senza ricopiare nulla.'],
      ['4', 'Solleciti', 'Se il cliente non paga, gli avvisi partono da soli, con i tempi che decidi tu.'],
      ['5', 'Incasso', 'Il pagamento si riconcilia con l’estratto conto e la pratica si chiude.'],
    ];
    ok(
      `${tag} ciclo economico: titolo e testo esatti (sessione 12: "Dal lavoro svolto all’incasso", Riepilogo e Proforma nuovi), cinque passaggi numerati in ordine, titolo in serif 600, ${w >= 1280 ? 'in fila su una riga' : 'in colonna'}`,
      ciclo && ciclo.titolo === 'Dal lavoro svolto all’incasso, in automatico.' && ciclo.testo === 'Il ciclo che oggi richiede segreteria, commercialista e telefonate, dentro un solo sistema.' &&
        JSON.stringify(ciclo.passi) === JSON.stringify(passiAttesi) && ciclo.serif && ciclo.cifra < ciclo.corpoTitolo && ciclo.lastra &&
        (w >= 1280 ? ciclo.x === 5 && ciclo.y === 1 : ciclo.x === 1 && ciclo.y === 5),
      JSON.stringify(ciclo && { passi: ciclo.passi.map((p) => p[1]), x: ciclo.x, y: ciclo.y, serif: ciclo.serif, cifra: ciclo.cifra }),
    );
    ok(
      `${tag} visibilità economica: il pulsante "Prenota l’analisi del tuo studio" chiude la sezione, dopo il ciclo, visibile`,
      ciclo && ciclo.pulsante === 'Prenota l’analisi del tuo studio' && ciclo.cta === 'visibilita-diagnosi' && ciclo.dopoCiclo && ciclo.visibile,
      JSON.stringify(ciclo && { pulsante: ciclo.pulsante, dopo: ciclo.dopoCiclo, visibile: ciclo.visibile }),
    );

    // La fattura della lastra: dati, cinque stati e testo mai sotto 11 px reali sul telefono (a ogni larghezza qui sotto
    // i 768 px). Con movimento ridotto lo stato finale si vede subito, con i cinque passaggi segnati.
    const statoFattura = (p) =>
      p.evaluate(() => {
        const l = document.querySelector('[data-fattura]');
        const vis = (e) => Number(getComputedStyle(e).opacity) > 0.95;
        const pastiglie = [...l.querySelectorAll('.ft-pastiglia')];
        // la pastiglia in cima è l'ultima visibile: coprono le precedenti
        const ora = pastiglie.filter(vis).at(-1)?.textContent.trim();
        const testi = [...l.querySelectorAll('.carta *')].filter((e) => e.childElementCount === 0 && e.textContent.trim() && e.getClientRects().length);
        return {
          cliente: l.querySelector('.ft-chi b').textContent.trim(),
          numero: l.querySelector('.ft-quanto small').textContent.trim(),
          importo: l.querySelector('.ft-importo').textContent.trim(),
          stati: [...l.querySelectorAll('.ft-nome')].map((e) => e.textContent.trim()),
          segnati: [...l.querySelectorAll('.ft-riga')].filter((r) => vis(r) && vis(r.querySelector('.ft-segno'))).length,
          binario: getComputedStyle(l.querySelector('.ft-binario-pieno')).transform,
          ora,
          minimo: Math.min(...testi.map((e) => parseFloat(getComputedStyle(e).fontSize))),
          visto: l.classList.contains('visto'),
        };
      });
    if (ridotto) {
      const fa = await statoFattura(pagina);
      ok(
        `${tag} ciclo economico, fattura: con movimento ridotto lo stato finale si vede subito ("Riconciliata", cinque stati segnati), Rossi Srl, Fattura 2026/118, 3.750 €${w < 768 ? ', testo mai sotto 11 px' : ''}`,
        fa.cliente === 'Rossi Srl' && fa.numero === 'Fattura 2026/118' && fa.importo === '3.750 €' && fa.stati.join() === 'Proforma,Emessa,Sollecito inviato,Pagata,Riconciliata' &&
          fa.segnati === 5 && fa.ora === 'Riconciliata' && (fa.binario === 'none' || fa.binario === 'matrix(1, 0, 0, 1, 0, 0)') && (w >= 768 || fa.minimo >= 11),
        JSON.stringify(fa),
      );
    } else if (w === 1440 || w === 390) {
      // Pagina nuova, ferma in cima: prima dell'ingresso solo la proforma; poi una sola animazione fino a "Riconciliata"
      const nuova = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'no-preference' });
      await nuova.goto(url, { waitUntil: 'networkidle' });
      const f0 = await statoFattura(nuova);
      await nuova.evaluate(() => { const e = document.querySelector('[data-fattura]'); scrollTo(0, e.getBoundingClientRect().top + scrollY - innerHeight * 0.2); });
      await nuova.waitForFunction(() => document.querySelector('[data-fattura]').classList.contains('visto'), null, { timeout: 5000 });
      await nuova.waitForTimeout(120);
      const an = await nuova.evaluate(() =>
        document.querySelector('[data-fattura]').getAnimations({ subtree: true }).map((a) => ({
          prop: a.transitionProperty ?? a.animationName,
          fine: (a.effect.getTiming().delay ?? 0) + Number(a.effect.getTiming().duration ?? 0),
          curva: a.effect.getTiming().easing,
        })),
      );
      await nuova.waitForTimeout(2600);
      const f1 = await statoFattura(nuova);
      await nuova.close();
      const fineAn = Math.max(...an.map((a) => a.fine));
      const rimbalzo = an.some((a) => (a.curva.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(',').map(Number) ?? [0, 0, 1, 1]).some((v, i) => i % 2 === 1 && (v < 0 || v > 1)));
      ok(
        `${tag} ciclo economico, fattura: prima dell'ingresso solo la proforma; poi una sola animazione (${Math.round(fineAn)} ms), solo transform e opacity, senza rimbalzo, fino a "Riconciliata"${w < 768 ? '; testo mai sotto 11 px' : ''}`,
        !f0.visto && f0.ora === 'Proforma' && f0.segnati === 1 &&
          an.length >= 10 && an.every((a) => a.prop === 'transform' || a.prop === 'opacity') && fineAn >= 1500 && fineAn <= 2600 && !rimbalzo &&
          f1.ora === 'Riconciliata' && f1.segnati === 5 && (w >= 768 || f1.minimo >= 11),
        JSON.stringify({ prima: { ora: f0.ora, segnati: f0.segnati }, animazioni: an.length, prop: [...new Set(an.map((a) => a.prop))], fine: fineAn, rimbalzo, dopo: { ora: f1.ora, segnati: f1.segnati, minimo: f1.minimo } }),
      );
    }

    // Riepilogo: dal 29/11 (sessione 11) il blocco Fatturato è il primo, con il testo nuovo
    const fatt = await pagina.evaluate(() => [...document.querySelectorAll('.riepilogo-blocco')][0].querySelector('.rb-testo').textContent.trim());
    ok(
      `${tag} riepilogo: primo blocco Fatturato, con il testo del 29/11 (sessione 12)`,
      fatt === 'Niente timesheet. Ogni email e ogni appuntamento che conta diventano ore e valore: le ore le scrivi tu, oppure le stima INNOVALEX e tu le rivedi prima della proforma. Poi la proforma parte da sola, e se il cliente non paga partono i solleciti.',
      fatt,
    );

    // Dal 27/11 Chi siamo è tolta: nessuna sezione, nessun link che porta lì, nessun ritratto caricato per lei
    if (!CHI_SIAMO) {
      const via = await pagina.evaluate(() => ({
        sezione: document.querySelectorAll('#chi-siamo, .chi, .persona-cofondatore').length,
        link: document.querySelectorAll('a[href$="#chi-siamo"]').length,
        testo: /INNOVALEX nasce dentro uno studio legale/.test(document.body.innerText),
      }));
      ok(`${tag} chi siamo tolta: nessuna sezione, nessun link, nessun testo`, !via.sezione && !via.link && !via.testo, JSON.stringify(via));
    }

    // Chi siamo: testo sotto il titolo; per Cocola la citazione, in serif, come una vera citazione, con l'avviso in anteprima
    if (CHI_SIAMO) {
    const chiNuovo = await pagina.evaluate(() => {
      const c = document.querySelector('.persona-cofondatore');
      const q = c.querySelector('blockquote p');
      const t = document.querySelector('#t-chi');
      const p = document.querySelector('.chi-testa .chi-testo');
      return {
        titolo: t.textContent.trim(),
        testo: p?.textContent.trim(),
        sottoTitolo: p ? p.getBoundingClientRect().top >= t.getBoundingClientRect().bottom && p.previousElementSibling === t : false,
        citazione: q?.textContent.trim(),
        font: q ? getComputedStyle(q).fontFamily : '',
        dentroFigura: Boolean(q?.closest('figure.persona-citazione')),
        rigaVecchia: c.textContent.includes('Segue ogni fase dello sviluppo'),
        avviso: c.querySelector('.avviso-anteprima')?.textContent.trim(),
        nome: c.querySelector('.persona-nome').textContent.trim(),
        ruolo: c.querySelector('.persona-ruolo').textContent.trim(),
        federico: document.querySelectorAll('.persona-fondatore .persona-testo p').length,
      };
    });
    ok(
      `${tag} chi siamo: titolo invariato e testo nuovo sotto il titolo`,
      chiNuovo.titolo === 'INNOVALEX nasce dentro uno studio legale.' && chiNuovo.sottoTitolo &&
        norm(chiNuovo.testo) === norm('Un avvocato con quasi trent’anni di professione e un esperto di automazione e intelligenza artificiale, fianco a fianco ogni giorno per un anno. Gli altri software lavorano a pezzi: uno per le pratiche, uno per i documenti, uno per le fatture, e i dati da reinserire a mano in ognuno. Noi siamo partiti da dove nasce il lavoro, la posta, e abbiamo costruito un solo sistema che il lavoro lo fa al posto tuo.'),
      JSON.stringify({ sotto: chiNuovo.sottoTitolo, testo: chiNuovo.testo?.slice(0, 40) }),
    );
    ok(
      `${tag} chi siamo: citazione di Cocola in serif, in blockquote, al posto della riga di prima, con l'avviso "da confermare"`,
      norm(chiNuovo.citazione) === norm('“In quasi trent’anni di professione ho comprato, usato e lasciato quasi tutti i software per studi legali. Ognuno risolveva un pezzo e mi costringeva a reinserire i dati a mano. Nessuno partiva dalla posta. INNOVALEX l’abbiamo costruito su questo.”') &&
        serif(chiNuovo.font) && chiNuovo.dentroFigura && !chiNuovo.rigaVecchia && chiNuovo.avviso === 'Citazione da confermare' &&
        chiNuovo.nome === 'Avv. Francesco Cocola' && chiNuovo.ruolo === 'Co-fondatore' && chiNuovo.federico === 4,
      JSON.stringify({ font: chiNuovo.font, avviso: chiNuovo.avviso, vecchia: chiNuovo.rigaVecchia, federico: chiNuovo.federico }),
    );
    }

    // Lastre: sotto i 768 px solo il dettaglio, testo dell'interfaccia mai sotto 11 px; da 768 px come prima
    const lastre = await pagina.evaluate(() => {
      const piccoli = [];
      let minimo = 99;
      for (const l of document.querySelectorAll('.passo > .lastra, .sistema-scena .lastra')) {
        const giro = document.createTreeWalker(l, NodeFilter.SHOW_TEXT);
        while (giro.nextNode()) {
          const el = giro.currentNode.parentElement;
          if (!giro.currentNode.nodeValue.trim() || !el.getClientRects().length) continue;
          const fs = parseFloat(getComputedStyle(el).fontSize);
          minimo = Math.min(minimo, fs);
          if (fs < 11) piccoli.push(`${fs} ${giro.currentNode.nodeValue.trim().slice(0, 20)}`);
        }
      }
      const carta = document.querySelector('.passo > .lastra > .carta');
      return { minimo: +minimo.toFixed(1), piccoli, posizione: getComputedStyle(carta).position, lista: getComputedStyle(document.querySelector('.ol-lista')).display };
    });
    if (w < 768) ok(`${tag} lastre (telefono): solo il dettaglio, testo dell'interfaccia almeno 11 px`, !lastre.piccoli.length && lastre.lista === 'none', `minimo ${lastre.minimo} px ${lastre.piccoli.join(' | ')}`);
    else ok(`${tag} lastre: intere come nella sessione 1`, lastre.posizione === 'absolute' && lastre.lista !== 'none', JSON.stringify({ minimo: lastre.minimo, posizione: lastre.posizione, lista: lastre.lista }));

    // Tutto lo studio (dal 27/11): il giro guidato al posto della griglia di sei riquadri. Una funzione alla volta,
    // un solo palco; da 1024 px elenco a sinistra e palco a destra, sotto palco, funzione attiva e comandi.
    // Parte da solo, 3 secondi per funzione; indietro e avanti portano lì e lo fermano; pausa lo fa ripartire.
    // Con movimento ridotto non parte mai da solo.
    await pagina.evaluate(() => document.querySelector('.giro-palco').scrollIntoView({ block: 'center' }));
    await pagina.waitForTimeout(400);
    const leggiGiro = () =>
      pagina.evaluate(() => {
        const g = document.querySelector('[data-giro]');
        const voci = [...g.querySelectorAll('.giro-voce')];
        const r = (e) => e.getBoundingClientRect();
        return {
          attivo: voci.findIndex((v) => v.hasAttribute('data-attivo')),
          attivi: voci.filter((v) => v.hasAttribute('data-attivo')).length + g.querySelectorAll('.giro-scena[data-attivo]').length,
          scenaVisibile: [...g.querySelectorAll('.giro-scena')].filter((x) => getComputedStyle(x).visibility === 'visible').map((x) => x.id),
          auto: g.hasAttribute('data-auto'),
          titoli: voci.map((v) => v.querySelector('h3 button').textContent.trim()),
          testi: voci.map((v) => v.querySelector('.blocco-testo').textContent.trim()),
          vociVisibili: voci.filter((v) => v.getClientRects().length).length,
          espanso: voci.map((v) => v.querySelector('h3 button').getAttribute('aria-expanded')).join(''),
          palco: r(g.querySelector('.giro-palco')),
          elenco: r(g.querySelector('.giro-voci')),
          pipeline: Boolean(document.querySelector('#studio-pratiche .bn-pipeline')),
          griglia: document.querySelectorAll('.studio-griglia, .studio-punto, .blocco').length,
          pausa: g.querySelector('[data-giro-pausa]').hidden,
          tacche: [...g.querySelectorAll('.giro-tacca')].filter((t) => t.getClientRects().length).length,
        };
      });
    const g0 = await leggiGiro();
    ok(
      `${tag} studio: sei funzioni nel giro, una sola aperta, la pipeline in Pratiche, niente più griglia`,
      g0.titoli.join(' | ') === 'Pratiche | Avviso al cliente | Scadenze | Valore per socio e collaboratore | Team | Contatti' && g0.testi.every((t) => t.length > 20) &&
        g0.attivi === 2 && g0.scenaVisibile.length === 1 && g0.espanso.split('true').length === 2 && g0.pipeline && g0.griglia === 0,
      JSON.stringify({ attivo: g0.attivo, attivi: g0.attivi, scene: g0.scenaVisibile, espanso: g0.espanso, griglia: g0.griglia }),
    );
    if (w >= 1024) ok(`${tag} studio: elenco delle funzioni a sinistra, palco a destra, senza tacche`, g0.elenco.right <= g0.palco.left && g0.vociVisibili === 6 && g0.tacche === 0, JSON.stringify({ elenco: g0.elenco.right, palco: g0.palco.left, voci: g0.vociVisibili }));
    else ok(`${tag} studio: palco sopra, sotto solo la funzione attiva e sei tacche`, g0.palco.bottom <= g0.elenco.top && g0.vociVisibili === 1 && g0.tacche === 6, JSON.stringify({ palco: g0.palco.bottom, elenco: g0.elenco.top, voci: g0.vociVisibili, tacche: g0.tacche }));
    await pagina.waitForTimeout(3400);
    const g1 = await leggiGiro();
    if (ridotto) {
      ok(`${tag} studio: con movimento ridotto il giro non parte da solo e non c'è la pausa`, !g1.auto && g1.attivo === g0.attivo && g1.pausa, JSON.stringify({ prima: g0.attivo, dopo: g1.attivo, auto: g1.auto }));
    } else {
      ok(`${tag} studio: il giro parte da solo e passa alla funzione successiva entro 3 secondi e mezzo`, g0.auto && g1.auto && g1.attivo !== g0.attivo && !g1.pausa, JSON.stringify({ prima: g0.attivo, dopo: g1.attivo, auto: g1.auto }));
    }
    await pagina.locator('[data-giro-indietro]').click();
    const g2 = await leggiGiro();
    await pagina.waitForTimeout(3400);
    const g3 = await leggiGiro();
    ok(
      `${tag} studio: "indietro" torna alla funzione precedente e ferma il giro`,
      g2.attivo === (g1.attivo + 5) % 6 && !g2.auto && g3.attivo === g2.attivo && g2.attivi === 2,
      JSON.stringify({ da: g1.attivo, a: g2.attivo, dopo: g3.attivo, auto: g2.auto }),
    );
    // Valore per socio e collaboratore (dal 28/11): sei persone, soci e collaboratori, ognuna con il suo valore in
    // euro; il totale è la somma. Sul palco stretto restano persona, pratiche gestite e valore.
    const soci = await pagina.evaluate(() => {
      const m = document.querySelector('#studio-soci .mini-soci');
      const euro = (t) => Number(t.replace(/[^0-9]/g, ''));
      const righe = [...m.querySelectorAll('.vs-riga')].map((r) => ({ ruolo: r.querySelector('small').textContent, valore: euro(r.querySelector('.vs-valore').textContent) }));
      return {
        righe,
        totale: euro(m.querySelector('.vs-totale b').textContent),
        colonne: [...m.querySelectorAll('.vs-testa > span')].filter((s) => getComputedStyle(s).display !== 'none').map((s) => s.textContent).join(' '),
      };
    });
    ok(
      `${tag} studio: valore generato in euro per ogni socio e collaboratore, il totale torna`,
      soci.righe.length === 6 && soci.righe.filter((r) => /^Soci[oa]$/.test(r.ruolo)).length === 3 && soci.righe.filter((r) => /^Collaborat/.test(r.ruolo)).length === 3 &&
        soci.righe.every((r) => r.valore > 0) && soci.totale === soci.righe.reduce((t, r) => t + r.valore, 0) &&
        soci.colonne === (w >= 1024 ? 'Persona Originate Gestite Ore Valore' : 'Persona Gestite Valore'),
      JSON.stringify({ totale: soci.totale, colonne: soci.colonne, valori: soci.righe.map((r) => r.valore) }),
    );
    await pagina.locator('[data-giro-avanti]').click();
    const g4 = await leggiGiro();
    ok(`${tag} studio: "avanti" passa alla successiva`, g4.attivo === (g2.attivo + 1) % 6, `${g2.attivo} > ${g4.attivo}`);
    if (!ridotto) {
      await pagina.locator('[data-giro-pausa]').click();
      const g5 = await leggiGiro();
      ok(`${tag} studio: il pulsante di pausa fa ripartire il giro`, g5.auto, JSON.stringify({ auto: g5.auto }));
    }

    // Scene dei sistemi: a fine ingresso sono compiute (con movimento ridotto subito)
    const scene = await pagina.evaluate(() => ({
      cartella: getComputedStyle(document.querySelector('.bp-cartella')).transform,
      lastra: document.querySelector('.bn-contatto').dataset.stato,
    }));
    ok(`${tag} sistemi: la cartella è arrivata da Paolo e la lastra di Ordine Operativo è attiva`, scene.cartella === 'none' && scene.lastra === 'attiva', JSON.stringify(scene));

    // Ritratti: stessa cornice e stessa misura, 4:5, caricati. Accanto alla citazione, dal 26/11, il logo di SCLN Legal Network.
    const ritratti = await pagina.evaluate(() =>
      [...document.querySelectorAll('.ritratto img, .voce img')].map((i) => {
        const r = i.getBoundingClientRect();
        return { dove: i.closest('.voce') ? 'citazione' : 'chi', w: Math.round(r.width), h: Math.round(r.height), caricata: i.complete && i.naturalWidth > 0, attr: Boolean(i.getAttribute('width') && i.getAttribute('height')), alt: i.closest('.voce') ? i.alt : Boolean(i.alt) };
      }),
    );
    const chi = ritratti.filter((r) => r.dove === 'chi');
    const atteso = w >= 560 ? [240, 300] : [104, 130];
    if (CHI_SIAMO) ok(`${tag} chi siamo: due ritratti nella stessa cornice ${atteso.join(' x ')}`, chi.length === 2 && chi.every((r) => r.w === atteso[0] && r.h === atteso[1] && r.caricata && r.attr && r.alt), JSON.stringify(chi));
    const cit = ritratti.filter((r) => r.dove === 'citazione');
    ok(`${tag} risultati: accanto alla citazione solo il logo di SCLN Legal Network, 120 x 73`, cit.length === 1 && cit[0].w === 120 && cit[0].h === 73 && cit[0].caricata && cit[0].attr && cit[0].alt === 'Logo SCLN Legal Network', JSON.stringify(cit));
    const testiChi = await pagina.evaluate(() => ({
      ruolo: document.querySelector('.persona-fondatore .persona-ruolo')?.textContent ?? null,
      citazione: document.querySelector('.voce-citazione').textContent,
      email: document.querySelector('.caso-numeri').textContent.includes('600+'),
      piede: document.querySelector('footer').textContent.includes('Federico Garau, Fondatore') && !document.querySelector('footer').textContent.includes('amministratore'),
    }));
    ok(`${tag} ${CHI_SIAMO ? 'ruolo, ' : ''}citazione, 600+ e piè di pagina`, testiChi.ruolo === (CHI_SIAMO ? 'Fondatore' : null) && testiChi.citazione.includes('Il valore non è stato aggiungere') && testiChi.email && testiChi.piede, JSON.stringify(testiChi));

    // Sessione 10: compliance e Risultati reali con i testi decisi dopo la verifica
    const cr = await pagina.evaluate(() => {
      const voci = Object.fromEntries([...document.querySelectorAll('#compliance .cv-nome')].map((h) => [h.textContent.trim(), h.parentElement.textContent.replace(h.textContent, '').replace(/\s+/g, ' ').trim()]));
      return {
        voci,
        corpo: document.body.textContent.replace(/\s+/g, ' '),
        titolo: document.querySelector('#t-risultati').textContent.trim(),
        casoTitolo: document.querySelector('#t-caso').textContent.trim(),
        avvisi: document.querySelectorAll('.avviso-anteprima, .avvisi-anteprima').length,
        caso: document.querySelector('.caso-testo').textContent.trim(),
        firma: [...document.querySelectorAll('.voce-firma > *')].map((e) => e.textContent.trim()),
        logo: document.querySelector('.voce-logo')?.getAttribute('src'),
        numeri: [...document.querySelectorAll('.caso-numeri > div > dd:not(.avviso-anteprima)')].map((d) => d.textContent.trim()),
      };
    });
    ok(
      `${tag} compliance (29/11): GDPR e segreto professionale nuovi, AI Act e DPA invariati, nessun "Tutto il processo"`,
      cr.voci['GDPR']?.startsWith('I dati dello studio restano su server in Europa e non vengono usati per addestrare modelli AI.') &&
        cr.voci['Segreto professionale']?.startsWith('Nomi dei clienti, contenuto delle pratiche e comunicazioni riservate: dentro lo studio ognuno vede solo ciò che il suo ruolo consente.') &&
        cr.voci['AI Act e Legge 132/2025']?.startsWith('L’Infrastruttura Operativa di INNOVALEX è progettata in coerenza') && cr.corpo.includes('DPA disponibile in fase contrattuale.') &&
        !cr.corpo.includes('Tutto il processo'),
      JSON.stringify(cr.voci),
    );
    ok(
      `${tag} Risultati reali (29/11): titolo, testo con lo studio del co-fondatore, senza "Il valore è stato misurato", firma nuova, logo e numeri invariati; titolo H3 del 30/11, nessun avviso, ore scritte a mano di norma`,
      cr.titolo === 'Non una demo. Uno studio reale, con numeri reali, su flussi reali.' &&
        cr.caso === 'SCLN Legal Network è lo studio del nostro co-fondatore, l’Avv. Francesco Cocola: qui INNOVALEX è nato e qui lavora ogni giorno. Il progetto ha lavorato su archiviazione automatica di tutte le comunicazioni, riepiloghi economici per pratica e cliente, dashboard collaboratori in tempo reale.' &&
        !cr.corpo.includes('Il valore è stato misurato') && cr.firma.join(', ') === 'Avv. Francesco Cocola, co-fondatore di INNOVALEX, SCLN Legal Network' &&
        cr.logo === '/clienti/scln-legal-network.webp' && cr.numeri.join() === '600+,8,80,41' &&
        // 30/11: titolo H3 nuovo, numeri confermati, nessun avviso nella pagina
        cr.casoTitolo === 'Il controllo economico che usiamo ogni giorno, prima di proporlo a te.' && cr.avvisi === 0 && !/Da confermare/i.test(cr.corpo.replace(/Stimate, da confermare|ore stimate da confermare/g, '')) &&
        // nessun testo dice che le ore non servono o che l'AI le stima sempre
        !/ore non servono|stima quanto tempo ha richiesto|INNOVALEX li stima|anche quelli che non avevi segnato/i.test(cr.corpo),
      JSON.stringify({ titolo: cr.titolo, caso: cr.caso, firma: cr.firma, numeri: cr.numeri }),
    );

    // ---- Calcolatore ----
    const leggiCalc = () =>
      pagina.evaluate(() => {
        const t = (s) => document.querySelector(`[data-esito="${s}"]`).textContent.replace(/[  ]/g, ' ').trim();
        return { annuale: t('annuale'), oreMese: t('oreMese'), mensile: t('mensile'), oreGiorno: t('oreGiorno'), formula: t('formula'), dettaglio: t('mensileDettaglio'), analisi: !document.querySelector('[data-analisi]').hidden };
      });
    await pagina.locator('#calcolatore').scrollIntoViewIfNeeded();
    const iniziale = await leggiCalc();
    // Sessione 10: calcolo prudente. Di partenza 2 h, 150 €, 5 avvocati, solo Ordine Operativo (50%):
    // 2 × 220 × 5 × 50% = 1.100 h l'anno × 150 € = 165.000 €; al mese 1.100 / 12 = 91,7 h e 165.000 / 12 = 13.750 €.
    const cifra = (t) => Number(t.replace(/[^\d,]/g, '').replace(',', '.'));
    ok(
      `${tag} calcolatore: valori di partenza prudenti (165.000 €, 91,7 h, 13.750 €, 1,0 h al giorno), richiesta via email nascosta`,
      iniziale.annuale === '165.000 €' && iniziale.oreMese === '91,7 h' && iniziale.mensile === '13.750 €' && iniziale.oreGiorno === '1,0 h al giorno restituite a ogni avvocato' &&
        iniziale.formula === '2 h al giorno × 220 giorni × 5 avvocati × 50% × 150 €/h' && iniziale.dettaglio === '165.000 € ÷ 12 mesi' && !iniziale.analisi,
      JSON.stringify(iniziale),
    );
    const partenza = await pagina.evaluate(() => ({
      ore: document.querySelector('#calc-ore').value, tariffa: document.querySelector('#calc-tariffa').value, avvocati: document.querySelector('#calc-avvocati').value,
      ipotesi: document.querySelector('.calc-ipotesi')?.textContent.trim(),
      massimo: document.querySelector('.cs-massimo').textContent.trim(),
    }));
    ok(
      `${tag} calcolatore: 2 h, 150 €, 5 avvocati di partenza; ipotesi prudente sotto la nota; massimo 65%`,
      partenza.ore === '2' && partenza.tariffa === '150' && partenza.avvocati === '5' &&
        partenza.ipotesi === 'Ipotesi prudente: metà delle ore che oggi passi sulla posta arriva in fattura.' && partenza.massimo === 'Con tutti e tre: 65%, il massimo del calcolo.',
      JSON.stringify(partenza),
    );
    ok(`${tag} calcolatore: mensile × 12 = annuale con i valori di partenza (13.750 € × 12 = 165.000 €; 91,7 h ≈ 1.100 h / 12)`, cifra(iniziale.mensile) * 12 === cifra(iniziale.annuale) && Math.abs(cifra(iniziale.oreMese) * 12 - 1100) < 0.6, JSON.stringify(iniziale));
    const sistemi = await pagina.evaluate(() =>
      [...document.querySelectorAll('.cs-voce')].map((v) => {
        const i = v.querySelector('input');
        return { nome: v.querySelector('.cs-nome').textContent.trim(), quota: v.querySelector('.cs-quota').textContent, dataQuota: i.dataset.quota, invio: i.dataset.invio, scelto: i.checked };
      }),
    );
    const coerenti = sistemi.every((s) => s.invio === s.nome.toUpperCase() && s.quota.includes(`${Math.round(Number(s.dataQuota) * 100)}%`));
    const quote = Object.fromEntries(sistemi.map((s) => [s.nome, Number(s.dataQuota)]));
    // Dal 29/11 (sessione 11): Visibilità Economica prima, selezionata alla partenza, 50%; Ordine 8%; Governance 7%
    ok(
      `${tag} calcolatore: Visibilità Economica prima e selezionata alla partenza (50%), poi Ordine Operativo (8%) e Governance Operativa (7%); nome, percentuale e dato inviato coerenti`,
      coerenti && sistemi.map((x) => x.nome).join(',') === 'Visibilità Economica,Ordine Operativo,Governance Operativa' && sistemi.map((x) => x.scelto).join() === 'true,false,false' &&
        quote['Visibilità Economica'] === 0.5 && quote['Ordine Operativo'] === 0.08 && quote['Governance Operativa'] === 0.07 &&
        sistemi.map((x) => x.quota.trim()).join(' | ') === 'recupera il 50% delle ore sulla posta | recupera l’8% delle ore sulla posta | recupera il 7% delle ore sulla posta',
      JSON.stringify(sistemi),
    );

    await pagina.locator('#calc-tariffa-numero').fill('150');
    for (const n of ['Ordine Operativo', 'Governance Operativa']) await pagina.locator('.cs-voce', { hasText: n }).locator('input').check();
    const tutti = await leggiCalc();
    ok(`${tag} calcolatore: con i tre sistemi 65% (214.500 €, 119,2 h, 17.875 €) e richiesta via email visibile`, tutti.annuale === '214.500 €' && tutti.oreMese === '119,2 h' && tutti.mensile === '17.875 €' && tutti.formula.includes('× 65% ×') && tutti.oreGiorno === '1,3 h al giorno restituite a ogni avvocato' && tutti.analisi, JSON.stringify(tutti));
    // Mensile × 12 = annuale anche con altri valori (gli euro sono arrotondati all'unità: al più 6 € di scarto)
    const coerenza = [];
    for (const [o, t, a] of [['0.5', '100', '3'], ['3.5', '220', '7'], ['6', '300', '20'], ['1.5', '180', '12']]) {
      for (const [id, v] of [['ore', o], ['tariffa', t], ['avvocati', a]]) await pagina.locator(`#calc-${id}-numero`).fill(v);
      const r = await leggiCalc();
      const oreAnno = Number(o) * 220 * Number(a) * 0.65;
      coerenza.push({ v: [o, t, a], ok: Math.abs(cifra(r.mensile) * 12 - cifra(r.annuale)) <= 6 && Math.abs(cifra(r.annuale) - oreAnno * Number(t)) <= 0.5 && Math.abs(cifra(r.oreMese) - oreAnno / 12) <= 0.05, r: [r.annuale, r.mensile, r.oreMese] });
    }
    ok(`${tag} calcolatore: mensile × 12 = annuale e ore al mese = ore annue / 12 con altri valori (${coerenza.length} casi)`, coerenza.every((x) => x.ok), JSON.stringify(coerenza.filter((x) => !x.ok)));
    for (const [id, v] of [['ore', '2'], ['tariffa', '150'], ['avvocati', '5']]) await pagina.locator(`#calc-${id}-numero`).fill(v);
    for (const n of ['Visibilità Economica', 'Ordine Operativo']) await pagina.locator('.cs-voce', { hasText: n }).locator('input').uncheck();
    const governance = await leggiCalc();
    ok(`${tag} calcolatore: Governance da sola usa il 7% (23.100 €)`, governance.annuale === '23.100 €', JSON.stringify(governance));
    await pagina.locator('.cs-voce', { hasText: 'Governance Operativa' }).locator('input').uncheck();
    const nessuno = await leggiCalc();
    ok(`${tag} calcolatore: nessun sistema, 0 € e invito a sceglierne uno`, nessuno.annuale === '0 €' && nessuno.oreGiorno === 'Seleziona almeno un modulo' && !nessuno.analisi, JSON.stringify(nessuno));
    for (const n of ['Visibilità Economica', 'Ordine Operativo', 'Governance Operativa']) await pagina.locator('.cs-voce', { hasText: n }).locator('input').check();

    // Invio: email non valida, errore con i dati ancora nel campo, riuscito con doppio clic bloccato
    const email = pagina.locator('#ca-email');
    const invia = pagina.locator('[data-analisi-form] button[type="submit"]');
    const errore = pagina.locator('#ca-errore');
    await email.fill('nonvalida');
    await invia.click();
    ok(`${tag} calcolatore: email non valida, errore visibile e nessuna chiamata`, (await errore.isVisible()) && chiamate.length === 0, spazi(await errore.textContent()));

    modo = 'errore';
    await email.fill('prova@esempio.it');
    await invia.click();
    await pagina.waitForTimeout(400);
    const dopoErrore = { testo: spazi(await errore.textContent()), visibile: await errore.isVisible(), email: await email.inputValue(), abilitato: await invia.isEnabled() };
    ok(`${tag} calcolatore: errore visibile, email ancora nel campo, si può riprovare`, dopoErrore.visibile && dopoErrore.testo === 'Invio non riuscito. Riprova tra pochi minuti.' && dopoErrore.email === 'prova@esempio.it' && dopoErrore.abilitato && chiamate.length === 1, JSON.stringify(dopoErrore));

    modo = 'ok';
    chiamate.length = 0;
    await invia.dblclick();
    await invia.click({ force: true }).catch(() => {});
    await pagina.waitForTimeout(1200);
    const fatto = await pagina.locator('[data-analisi-fatto]').isVisible();
    ok(`${tag} calcolatore: doppio clic bloccato, una sola chiamata, esito visibile`, chiamate.length === 1 && fatto, `${chiamate.length} chiamate, esito ${fatto}`);
    const p = chiamate[0]?.corpo ?? {};
    const chiavi = 'email,ore_giorno,tariffa_oraria,numero_avvocati,modulo_simulato,valore_annuale_calcolato,ore_mese_recuperate,risparmio_mensile,source,timestamp';
    const payloadOk =
      Object.keys(p).join(',') === chiavi &&
      p.email === 'prova@esempio.it' &&
      p.ore_giorno === '2' &&
      p.tariffa_oraria === '150' &&
      p.numero_avvocati === '5' &&
      // dal 29/11 nell'ordine della pagina: Visibilità Economica per prima
      p.modulo_simulato === 'VISIBILITÀ ECONOMICA, ORDINE OPERATIVO, GOVERNANCE OPERATIVA' &&
      spazi(p.valore_annuale_calcolato) === '214.500 €' &&
      p.ore_mese_recuperate === '119h' &&
      spazi(p.risparmio_mensile) === '17.875 €' &&
      p.source === 'calcolatore_roi' &&
      !Number.isNaN(Date.parse(p.timestamp));
    ok(`${tag} calcolatore: payload con gli stessi campi e lo stesso formato di main`, payloadOk, JSON.stringify(p));
    ok(`${tag} calcolatore: chiamata solo a /api/roi-lead`, chiamate.every((c) => new URL(c.url).pathname === '/api/roi-lead'));
    // Sessione 10: la richiesta via email non dice mai "analisi" (testo visibile, esiti nascosti e attributi che diventano testo)
    const bloccoEmail = await pagina.evaluate(() => {
      const b = document.querySelector('[data-analisi]');
      const attributi = [...b.querySelectorAll('*')].flatMap((e) => [...e.attributes].filter((a) => /^(aria-label|title|placeholder|data-testo|data-invio|data-errore-.*)$/.test(a.name)).map((a) => a.value));
      return {
        testi: [b.textContent.replace(/\s+/g, ' ').trim(), ...attributi].join(' | '),
        titolo: b.querySelector('h3.ca-titolo').textContent.trim(),
        pulsante: b.querySelector('button[type="submit"]').dataset.testo,
        conferma: [...b.querySelectorAll('[data-analisi-fatto] p')].map((x) => x.textContent.trim()).join(' '),
      };
    });
    ok(
      `${tag} calcolatore: richiesta via email senza "analisi" ("Vuoi il calcolo dettagliato per il tuo studio?", "Ricevi il calcolo dettagliato", conferma entro 24 ore)`,
      !/analisi/i.test(bloccoEmail.testi) && bloccoEmail.titolo === 'Vuoi il calcolo dettagliato per il tuo studio?' && bloccoEmail.pulsante === 'Ricevi il calcolo dettagliato' &&
        bloccoEmail.conferma === 'Perfetto. Riceverai il calcolo dettagliato entro 24 ore.',
      JSON.stringify(bloccoEmail),
    );

    // ---- Form dell'analisi gratuita (i nomi interni restano "diagnosi") ----
    chiamate.length = 0;
    modo = 'blocca';
    // Origine del clic: il pulsante del riepilogo porta al form
    await pagina.locator('.riepilogo a[data-cta="riepilogo-diagnosi"]').click();
    await pagina.waitForTimeout(ridotto ? 200 : 1200);
    const form = pagina.locator('[data-diagnosi-form]');
    const struttura = await pagina.evaluate(() => {
      const f = document.querySelector('[data-diagnosi-form]');
      const campi = [...f.querySelectorAll('input:not([type=checkbox]), select, textarea')];
      const etichette = campi.every((c) => {
        const l = f.querySelector(`label[for="${c.id}"]`);
        return l && l.getClientRects().length && l.textContent.trim();
      });
      const opzioni = (id) => [...f.querySelectorAll(`#${id} option`)].map((o) => o.value);
      const consenso = f.querySelector('#consenso');
      return {
        etichette,
        legenda: Boolean(f.querySelector('#urgentProblem legend')?.getClientRects().length),
        ruolo: opzioni('role'),
        persone: opzioni('teamSize'),
        priorita: [...f.querySelectorAll('input[name="urgentProblem"]')].map((i) => i.value),
        nomi: [...new Set([...f.querySelectorAll('[name]')].map((i) => i.name))],
        consenso: !consenso.checked && consenso.closest('label').querySelector('a')?.getAttribute('href'),
        segnaposto: !document.querySelector('.form-segnaposto'),
      };
    });
    ok(`${tag} form: etichette sempre visibili, segnaposto della fase 3 tolto`, struttura.etichette && struttura.legenda && struttura.segnaposto, JSON.stringify(struttura));
    ok(`${tag} form: valori delle tendine e delle priorità identici a main`, JSON.stringify([struttura.ruolo, struttura.persone, struttura.priorita]) === JSON.stringify([formMain.ruolo, formMain.persone, formMain.priorita]), JSON.stringify(struttura.priorita));
    const nomiMain = formMain.nomi.filter((n) => !/^(emailsPerDay|selectedFeatures|estimatedAnnualValue|estimatedMonthlyHours|selectedLawyers|selectedRate|sourceCta)$/.test(n));
    ok(`${tag} form: nomi dei campi come main, più il consenso`, JSON.stringify(struttura.nomi.filter((n) => n !== 'consenso').sort()) === JSON.stringify(nomiMain.sort()), `${struttura.nomi.join(',')} / main ${nomiMain.join(',')}`);
    ok(`${tag} form: consenso privacy non preselezionato, con link alla Privacy Policy`, struttura.consenso === '/privacy-policy.html', String(struttura.consenso));

    // Campi mancanti: errore accanto a ogni campo, fuoco sul primo, nessuna chiamata
    const inviaForm = form.locator('button[type="submit"]');
    await inviaForm.click();
    const vuoto = await pagina.evaluate(() => ({
      errori: [...document.querySelectorAll('[data-diagnosi-form] .mo-errore')].filter((e) => !e.hidden).map((e) => e.id.replace('err-', '')),
      fuoco: document.activeElement?.id,
      invalidi: document.querySelectorAll('[data-diagnosi-form] [aria-invalid="true"]').length,
    }));
    ok(`${tag} form: campi mancanti, errori accanto ai campi, fuoco sul primo, nessuna chiamata`, vuoto.errori.length === 9 && vuoto.fuoco === 'name' && vuoto.invalidi === 9 && chiamate.length === 0, JSON.stringify(vuoto));

    await form.locator('#name').fill('Prova Automatica');
    await form.locator('#studio').fill('Studio di Prova');
    await form.locator('#email').fill('prova@esempio.it');
    await form.locator('#phone').fill('+39 000 0000000');
    await form.locator('#role').selectOption('Managing Partner');
    await form.locator('#teamSize').selectOption('4-10 persone');
    await form.locator('input[name="urgentProblem"][value="Email, PEC"]').check();
    await form.locator('input[name="urgentProblem"][value="Collaboratori"]').check();
    await form.locator('#dailyEmailVolume').fill('40 email + 12 PEC');
    await form.locator('#currentTools').fill('Outlook, PEC');
    await inviaForm.click();
    const senzaConsenso = await pagina.evaluate(() => [...document.querySelectorAll('[data-diagnosi-form] .mo-errore')].filter((e) => !e.hidden).map((e) => e.id));
    ok(`${tag} form: senza consenso resta solo quell'errore, nessuna chiamata`, senzaConsenso.join() === 'err-consenso' && chiamate.length === 0, senzaConsenso.join());
    await form.locator('#consenso').check();

    // Errore del server: messaggio visibile, dati ancora nel form, si può riprovare
    modo = 'errore';
    await inviaForm.click();
    await pagina.waitForTimeout(400);
    const erroreForm = await pagina.evaluate(() => ({
      testo: document.querySelector('[data-diagnosi-errore]').textContent.trim(),
      visibile: !document.querySelector('[data-diagnosi-errore]').hidden,
      nome: document.querySelector('#name').value,
      ruolo: document.querySelector('#role').value,
      priorita: document.querySelectorAll('input[name="urgentProblem"]:checked').length,
      consenso: document.querySelector('#consenso').checked,
      abilitato: !document.querySelector('[data-diagnosi-form] button[type="submit"]').disabled,
    }));
    ok(`${tag} form: errore del server visibile, dati ancora nel form, si può riprovare`, erroreForm.visibile && erroreForm.testo === 'Invio non riuscito. Riprova tra pochi minuti.' && erroreForm.nome === 'Prova Automatica' && erroreForm.ruolo === 'Managing Partner' && erroreForm.priorita === 2 && erroreForm.consenso && erroreForm.abilitato && chiamate.length === 1, JSON.stringify(erroreForm));

    // Invio riuscito con doppio clic: una sola chiamata, la conferma al posto del form
    modo = 'ok';
    chiamate.length = 0;
    await inviaForm.dblclick();
    await inviaForm.click({ force: true }).catch(() => {});
    await pagina.waitForTimeout(1200);
    const conferma = await pagina.evaluate(() => {
      const f = document.querySelector('[data-diagnosi-fatto]');
      return {
        visibile: !f.hidden && !!f.getClientRects().length,
        formNascosto: document.querySelector('[data-diagnosi-form]').hidden,
        testo: f.innerText.replace(/\s+/g, ' ').trim(),
        fuoco: f.contains(document.activeElement),
      };
    });
    ok(`${tag} form: doppio clic bloccato, una sola chiamata, conferma visibile`, chiamate.length === 1 && conferma.visibile && conferma.formNascosto && conferma.fuoco, `${chiamate.length} chiamate ${JSON.stringify(conferma)}`);
    ok(`${tag} form: conferma come il piano, senza mail di conferma, caso studio o whitepaper`, conferma.testo === 'Grazie. Ti contatteremo entro 24h. Analizziamo i dati che hai inviato nel form. In call partiamo dai flussi reali dello studio, non da una demo generica.' && !/mail di conferma|caso studio|whitepaper/i.test(conferma.testo), conferma.testo);
    const pf = chiamate[0]?.corpo ?? {};
    const attesoForm = {
      name: 'Prova Automatica', studio: 'Studio di Prova', email: 'prova@esempio.it', phone: '+39 000 0000000', role: 'Managing Partner', teamSize: '4-10 persone',
      dailyEmailVolume: '40 email + 12 PEC', currentTools: 'Outlook, PEC', urgentProblem: 'Email, PEC, Collaboratori',
      // il calcolatore è stato usato poco sopra: tre sistemi, 2 ore, 5 avvocati, 150 € (dal 29/11 al massimo 65%)
      hoursPerDay: '2.0', lawyers: '5', hourlyRate: '150', selectedFeatures: 'Visibilità Economica, Ordine Operativo, Governance Operativa',
      estimatedAnnualValue: '214500', estimatedMonthlyHours: '119', sourceCta: 'riepilogo-diagnosi',
    };
    const diversi = Object.entries(attesoForm).filter(([k, v]) => pf[k] !== v).map(([k]) => `${k}=${JSON.stringify(pf[k])}`);
    ok(`${tag} form: chiavi inviate uguali a main, nello stesso ordine (${formMain.chiavi.length})`, Object.keys(pf).join(',') === formMain.chiavi.join(','), `${Object.keys(pf).join(',')} / main ${formMain.chiavi.join(',')}`);
    ok(`${tag} form: contenuto inviato nel formato di main, con i dati del calcolatore e l'origine del clic`, !diversi.length && !Number.isNaN(Date.parse(pf.timestamp)), diversi.join(' '));
    ok(`${tag} form: chiamata solo a /api/lead`, chiamate.every((c) => new URL(c.url).pathname === '/api/lead'));

    // ---- Contrasti ----
    const contrasti = await pagina.evaluate(misuraContrasti);
    ok(`${tag} contrasti sopra soglia (${contrasti.misurati} testi misurati)`, contrasti.sotto.length === 0, `minimo ${contrasti.minimo.rapporto} su ${contrasti.minimo.soglia} (${contrasti.minimo.testo}), su immagine (non misurati qui) ${contrasti.saltati}${contrasti.sotto.length ? ' sotto: ' + JSON.stringify(contrasti.sotto.slice(0, 6)) : ''}`);

    // ---------- Sessione 5: una griglia sola e una scala fissa da 1024 px in su ----------
    {
      const gr = await misuraGriglia(pagina);
      const bordi = [...new Set(gr.contenitori.map((c) => c.bordi.join('-')))];
      ok(`${tag} griglia: tutti i contenitori hanno gli stessi bordi (${gr.contenitori.length} contenitori)`, gr.contenitori.length >= 14 && bordi.length === 1, bordi.join(' | '));
      if (w >= 1024) {
        const fuori = [
          ...gr.blocchi.filter((b) => Math.abs(b.scarto) > 2).map((b) => `${b.sezione}, ${b.nome}: x ${b.x}, scarto ${b.scarto}`),
          ...gr.figli.filter((f) => Math.abs(f.scarto) > 2).map((f) => `${f.chi}: scarto ${f.scarto}`),
        ];
        ok(`${tag} griglia: ogni blocco principale parte da una linea di colonna (${gr.blocchi.length} blocchi, ${gr.figli.length} figli di griglia, tolleranza 2 px)`, gr.blocchi.length >= 60 && gr.figli.length >= 40 && !fuori.length, fuori.slice(0, 6).join(' | '));
      }

      // La scala: un solo corpo per livello
      const sc = await pagina.evaluate(() => {
        const visti = (s) => [...document.querySelectorAll(s)].filter((e) => e.getClientRects().length);
        const corpi = (s) => [...new Set(visti(s).map((e) => Math.round(parseFloat(getComputedStyle(e).fontSize) * 10) / 10))];
        return {
          titoli: corpi('main h2, .sp-titolo, .df-titolo, .cf-prima, .notte-frase-grande'),
          sottotitoli: corpi('.sistema-titolo:not(.sp-titolo, .df-titolo), .gt-titolo, .spreco-titolo, .scena-titolo, .caso-titolo, .rb-chiave, .df-chiusura, .ciclo-titolo'),
          voci: corpi('.sv-nome, .sp-leva-titolo, .giro-scegli, .cv-nome, .rb-resto, .df-passo-titolo, .ciclo-passo-titolo'),
          vociFont: [...new Set(visti('.sv-nome, .sp-leva-titolo, .giro-scegli, .cv-nome, .rb-resto, .df-passo-titolo, .ciclo-passo-titolo').map((e) => getComputedStyle(e).fontFamily))],
          intro: corpi('main .lead, .sistema-intro, .studio-intro, .riepilogo-testo, .chiusura-testo, .faq-sottotitolo, .gt-testo, .notte-frase-resto, .cf-resto, .ciclo-testo'),
          corrente: corpi('.sv-testo, .sp-leva-testo, .blocco-testo, .rb-testo, .cv-testo, .compliance-dpa, .caso-testo, .faq-voce p, .cp-resto, .so-testo, .pn-calcolo, .df-passo-testo, .ciclo-passo-testo'),
          note: corpi('main .fonte, .calc-nota, .cr-formula, .cr-stima, .cr-sotto, .mo-aiuto'),
        };
      });
      if (w >= 1024) {
        const uno = ['titoli', 'sottotitoli', 'voci', 'intro', 'corrente', 'note'].every((k) => sc[k].length === 1);
        const attesi = { titoli: 44, sottotitoli: 30, voci: 20, intro: 19, corrente: 17, note: 14 };
        ok(
          `${tag} scala: un solo corpo per livello${w === 1440 ? ' (44, 30, 20 in serif, 19, 17, 14)' : ''}, in ordine`,
          uno && sc.vociFont.every(serif) && sc.titoli[0] > sc.sottotitoli[0] && sc.sottotitoli[0] > sc.voci[0] && sc.voci[0] > sc.intro[0] && sc.intro[0] > sc.corrente[0] && sc.corrente[0] > sc.note[0] &&
            (w !== 1440 || Object.entries(attesi).every(([k, v]) => Math.abs(sc[k][0] - v) <= 0.6)),
          JSON.stringify(sc),
        );
      }

      // Sessione 7: nessuna etichetta sopra i titoli di sezione (il titolo è il primo elemento della sua intestazione).
      // Le etichette che restano sono cinque, in oro, e nessuna ha la linea.
      const et = await pagina.evaluate(() => {
        const visibile = (e) => e.getClientRects().length > 0;
        const maiuscolo = (e) => getComputedStyle(e).textTransform === 'uppercase';
        const titoli = [...document.querySelectorAll('main h2, .eroe h1')].filter(visibile);
        return {
          titoli: titoli.length,
          // Dal 29/11 il titolo della Visibilità Economica è un H2: la sua etichetta "Visibilità Economica" resta, è il nome del sistema
          conEtichetta: titoli.filter((h) => { const p = h.previousElementSibling; return p && visibile(p) && maiuscolo(p) && h.id !== 't-visibilita-economica'; }).map((h) => h.textContent.trim().slice(0, 30)),
          etichette: [...document.querySelectorAll('main *, .eroe *')].filter((e) => visibile(e) && e.children.length === 0 && maiuscolo(e) && e.closest('.contenitore') && !e.closest('.lastra, .giro-palco, .modulo, .calc-campi, nav')).map((e) => e.textContent.trim()),
          colori: [...new Set([...document.querySelectorAll('.etichetta, .cr-etichetta, .caso-cliente')].filter(visibile).map((e) => getComputedStyle(e).color))],
        };
      });
      ok(
        `${tag} etichette: nessuna sopra i titoli di sezione (${et.titoli}); restano le cinque dei sistemi, del caso e del risultato, in oro`,
        et.titoli === 12 && !et.conEtichetta.length &&
          // dal 29/11 la Visibilità Economica viene prima di Ordine Operativo
          et.etichette.join(' | ') === 'Risultato | Visibilità Economica | Ordine Operativo | Governance Operativa | SCLN Legal Network' &&
          et.colori.every((c) => c === 'rgb(125, 94, 38)' || c === 'rgb(210, 176, 114)'),
        JSON.stringify(et),
      );

      // Nessuna linea decorativa: nessun ::before o ::after sottile (al massimo 2 px) e largo come un trattino, in oro,
      // in tutta la pagina; nessuna etichetta con un ::before o un ::after visibile
      const linee = await pagina.evaluate(() => {
        const ori = ['rgb(125, 94, 38)', 'rgb(210, 176, 114)', 'rgb(158, 122, 53)', 'rgb(176, 141, 74)'];
        const trovate = [];
        for (const e of document.querySelectorAll('body *')) {
          if (!e.getClientRects().length) continue;
          for (const p of ['::before', '::after']) {
            const s = getComputedStyle(e, p);
            if (s.content === 'none' || s.content === 'normal' || s.display === 'none') continue;
            const h = parseFloat(s.height);
            const w = parseFloat(s.width);
            const linea = h > 0 && h <= 2 && w >= 12 && w <= 80 && (ori.includes(s.backgroundColor) || ori.includes(s.borderTopColor) && parseFloat(s.borderTopWidth) > 0);
            const suEtichetta = getComputedStyle(e).textTransform === 'uppercase' && w > 0 && h > 0;
            if (linea || suEtichetta) trovate.push(`${e.className || e.tagName}${p} ${w}x${h}`);
          }
        }
        return trovate;
      });
      ok(`${tag} nessuna linea decorativa davanti o sopra le etichette (controllo su tutto il DOM)`, linee.length === 0, linee.join(' | '));

      // Pulsanti: stessa altezza e stesso raggio; pieno blu sui fondi chiari, pieno oro chiaro con testo blu sui fondi scuri
      const pu = await pagina.evaluate(() => {
        const lum = (c) => {
          const [r, g, b] = c.match(/[\d.]+/g).slice(0, 3).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        return [...document.querySelectorAll('.pagina-filo .btn')]
          .filter((b) => b.getClientRects().length && !b.disabled)
          .map((b) => {
            const s = getComputedStyle(b);
            const [a, z] = [lum(s.color), lum(s.backgroundColor)].sort((x, y) => y - x);
            return {
              t: b.textContent.trim(),
              scuro: Boolean(b.closest('.eroe, .notte, .sistema-fascia, .riepilogo, .compliance, .calc-risultato')),
              filo: b.classList.contains('btn-filo-chiaro'),
              bordo: s.borderTopColor,
              alto: Math.round(b.getBoundingClientRect().height),
              raggio: s.borderTopLeftRadius,
              fondo: s.backgroundColor,
              testo: s.color,
              contrasto: Math.round(((a + 0.05) / (z + 0.05)) * 10) / 10,
            };
          });
      });
      ok(
        `${tag} pulsanti: uno stile per tipo, stessa altezza e stesso raggio (${pu.length} a schermo)`,
        // Dal 29/11 sui fondi scuri c'è anche il secondario a filo (prima schermata): trasparente, testo bianco, bordo chiaro.
        // Il suo contrasto si misura sui pixel della prima schermata, non qui (il fondo è la foto velata).
        pu.length >= 5 && pu.every((b) => b.alto === 44 && b.raggio === '3px' && (b.filo ? b.scuro && b.fondo === 'rgba(0, 0, 0, 0)' && b.testo === 'rgb(255, 255, 255)' && b.bordo === 'rgba(255, 255, 255, 0.72)' : b.contrasto >= 4.5 && (b.scuro ? b.fondo === 'rgb(210, 176, 114)' && b.testo === 'rgb(20, 26, 61)' : b.fondo === 'rgb(30, 38, 86)' && b.testo === 'rgb(255, 255, 255)'))) && pu.some((b) => b.scuro),
        JSON.stringify(pu.map((b) => [b.t, b.scuro ? 'scuro' : 'chiaro', b.alto, b.raggio, b.contrasto])),
      );

      // Come funziona: un solo titolo di sezione; la prima frase del pannello apre il suo paragrafo, non è un titolo
      const cm = await pagina.evaluate(() => {
        const sez = document.querySelector('#come-funziona');
        const [a, b] = [sez.querySelector('.cp-titolo'), sez.querySelector('.cp-resto')];
        const sa = getComputedStyle(a);
        return {
          h2: sez.querySelectorAll('h2').length,
          h3: [...sez.querySelectorAll('h3')].map((h) => h.className),
          tag: a.tagName,
          testo: a.textContent,
          font: sa.fontFamily,
          peso: Number(sa.fontWeight),
          stessaRiga: Math.abs(a.getClientRects()[0].top - b.getClientRects()[0].top) <= 6,
          sopra: a.getBoundingClientRect().bottom <= b.getBoundingClientRect().top + 1,
          linea: getComputedStyle(sez.querySelector('.come-pannello')).borderTopWidth,
          dopoParagrafi: sez.querySelector('.come-testo').getBoundingClientRect().bottom <= sez.querySelector('.come-pannello').getBoundingClientRect().top,
        };
      });
      ok(
        `${tag} come funziona: un solo titolo di sezione, ${w >= 1024 ? 'la prima frase del pannello in serif grassetto sulla riga del testo, senza linea oro' : 'il pannello come prima'}`,
        cm.h2 === 1 && cm.h3.join() === 'scena-titolo' && cm.tag === 'STRONG' && cm.testo === 'Il tuo centro di comando, dentro la tua email.' && serif(cm.font) && cm.dopoParagrafi &&
          (w >= 1024 ? cm.peso >= 600 && cm.stessaRiga && cm.linea === '0px' : cm.peso === 600 && cm.sopra && cm.linea === '1px'), // sotto i 1024 è un titoletto: 600 dalla sessione 9
        JSON.stringify(cm),
      );

      if (w >= 1024) {
        // Ordine e Governance: titolo e testo accanto alla lastra, le voci sotto a tutta larghezza
        // (dalla sessione 8 Ordine ha tre voci, su tre colonne)
        const vo = await pagina.evaluate(() =>
          ['#ordine-operativo', '#governance-operativa'].map((id) => {
            const a = document.querySelector(id);
            const r = (s) => a.querySelector(s).getBoundingClientRect();
            const voci = [...a.querySelectorAll('.sistema-voci > li')].map((li) => li.getBoundingClientRect());
            const c = a.closest('.contenitore');
            const sc = getComputedStyle(c);
            const cr = c.getBoundingClientRect();
            return {
              x: new Set(voci.map((v) => Math.round(v.left))).size,
              y: new Set(voci.map((v) => Math.round(v.top))).size,
              tutta: Math.abs(voci[0].left - (cr.left + parseFloat(sc.paddingLeft))) <= 2 && Math.abs(voci.at(-1).right - (cr.right - parseFloat(sc.paddingRight))) <= 2,
              sotto: Math.min(...voci.map((v) => v.top)) >= Math.max(r('.sistema-capo').bottom, r('.sistema-scena').bottom) - 1,
              affiancati: r('.sistema-scena').left > r('.sistema-capo').right && Math.abs(r('.sistema-scena').top - r('.sistema-capo').top) <= 2,
            };
          }),
        );
        ok(
          `${tag} Ordine e Governance: testo e lastra affiancati; tre voci ciascuno in una riga (Governance senza "Pipeline delle pratiche" dal 29/11); a tutta larghezza`,
          vo.every((v) => v.tutta && v.sotto && v.affiancati && v.x === 3 && v.y === 1),
          JSON.stringify(vo),
        );

        // Visibilità Economica: titolo al corpo di un H2 (dal 29/11 è un H2), richiesta di conferma dentro l'area della scena, pulsante dopo le leve
        const vp = await pagina.evaluate(() => {
          const a = document.querySelector('#visibilita-economica');
          const r = (s) => a.querySelector(s).getBoundingClientRect();
          const scheda = a.querySelector('.bn-conferma');
          const b = a.querySelector('.sp-azione a');
          return {
            titolo: parseFloat(getComputedStyle(a.querySelector('.sp-titolo')).fontSize),
            h2: parseFloat(getComputedStyle(document.querySelector('#t-sistemi')).fontSize),
            schedaDentro: scheda.offsetTop + scheda.offsetHeight <= scheda.offsetParent.offsetHeight + 1,
            scenaSopraLeve: r('.sistema-scena').bottom <= r('.sp-leve').top,
            testoASinistra: r('.sp-intro').right <= r('.sistema-scena').left,
            pulsante: b.textContent.trim(),
            dopoLeve: b.getBoundingClientRect().top >= r('.sp-leve').bottom,
            cta: b.dataset.cta,
          };
        });
        ok(
          `${tag} visibilità economica: titolo al corpo di un titolo di sezione, richiesta di conferma dentro la scena, pulsante dopo le leve`,
          vp.titolo === vp.h2 && vp.schedaDentro && vp.scenaSopraLeve && vp.testoASinistra && vp.pulsante === 'Prenota l’analisi del tuo studio' && vp.dopoLeve && vp.cta === 'visibilita-diagnosi',
          JSON.stringify(vp),
        );

        // Calcolatore: il risultato resta in vista mentre si scorrono i comandi, dentro la sua colonna
        const fisso = await pagina.evaluate(async () => {
          const campi = document.querySelector('.calc-campi');
          const col = document.querySelector('.calc-colonna');
          scrollTo(0, campi.getBoundingClientRect().top + scrollY + 260);
          await new Promise((f) => setTimeout(f, 250));
          const [c, k] = [col.getBoundingClientRect(), campi.getBoundingClientRect()];
          return { cima: Math.round(c.top), attesa: Math.round(parseFloat(getComputedStyle(col).top)), posizione: getComputedStyle(col).position, dentro: c.bottom <= k.bottom + 1, aDestra: c.left > k.right };
        });
        ok(`${tag} calcolatore: il risultato resta in vista accanto ai comandi`, fisso.posizione === 'sticky' && Math.abs(fisso.cima - fisso.attesa) <= 2 && fisso.dentro && fisso.aDestra, JSON.stringify(fisso));
      }
    }

    // ---------- Sessione 6: intestazioni in colonna, Problema in una sezione sola, Team e Contatti nuovi ----------
    {
      // Intestazioni: titolo e testo uno sotto l'altro, allineati a sinistra (dalla sessione 7 senza etichetta); da 1024 px titolo sulle
      // colonne 1-10, testo sulle colonne 1-8 e mai oltre 42rem
      const te = await pagina.evaluate(() =>
        [...document.querySelectorAll('.testa-sezione')].filter((t) => t.getClientRects().length).map((t) => {
          const [ti, ...resto] = [...t.children].map((e) => e.getBoundingClientRect());
          const et = ti;
          const intro = t.querySelector('.testa-intro');
          const c = t.closest('.contenitore');
          const sc = getComputedStyle(c);
          const largo = c.getBoundingClientRect().width - parseFloat(sc.paddingLeft) - parseFloat(sc.paddingRight);
          const colonna = (largo - 11 * 32) / 12;
          return {
            id: t.closest('section')?.id,
            primoTitolo: t.firstElementChild.matches('h2'),
            colonna: t.firstElementChild.matches('h2') && resto.every((r) => r.top >= ti.bottom - 1) && [et, ti, ...resto].every((r) => Math.abs(r.left - et.left) <= 1),
            titolo: Math.round(ti.width - (10 * colonna + 9 * 32)),
            intro: intro ? Math.round(intro.getBoundingClientRect().width) : null,
            introMax: intro ? Math.round(Math.min(8 * colonna + 7 * 32, 42 * 16)) : null,
            capo: getComputedStyle(t.querySelector('h2')).textWrap,
          };
        }),
      );
      ok(
        `${tag} intestazioni di sezione in colonna: titolo, testo sotto, nessuna etichetta (${te.length})`,
        te.length >= 8 && te.every((t) => t.colonna) &&
          (w < 1024 || te.every((t) => Math.abs(t.titolo) <= 1 && (t.intro === null || t.intro <= t.introMax + 1) && t.capo.includes('pretty'))),
        JSON.stringify(te.filter((t) => !t.colonna || (w >= 1024 && (Math.abs(t.titolo) > 1 || t.intro > t.introMax + 1 || !t.capo.includes('pretty'))))),
      );

      // Problema: una sezione sola su fondo blu notte; i due numeri alla pari, stesso corpo, in oro
      const pr = await pagina.evaluate(() => {
        const sez = document.querySelector('#problema');
        const dati = [...sez.querySelectorAll('.dato')];
        const r = dati.map((d) => d.querySelector('.dato-cifra').getBoundingClientRect());
        const fondi = new Set([sez, ...sez.querySelectorAll('div:not([class^="giornata"]), figure')].map((e) => getComputedStyle(e).backgroundColor).filter((c) => c !== 'rgba(0, 0, 0, 0)'));
        return {
          fondo: getComputedStyle(sez).backgroundColor,
          altriFondi: [...fondi].filter((c) => c !== getComputedStyle(sez).backgroundColor && !c.startsWith('rgba(255, 255, 255')),
          titolo: getComputedStyle(sez.querySelector('h2')).color,
          numeri: dati.map((d) => d.querySelector('.dato-cifra').textContent),
          frasi: dati.map((d) => d.querySelector('.dato-frase').textContent),
          resti: dati.map((d) => d.querySelector('.dato-resto').textContent),
          corpi: dati.map((d) => parseFloat(getComputedStyle(d.querySelector('.dato-cifra')).fontSize)),
          colori: dati.map((d) => getComputedStyle(d.querySelector('.dato-cifra')).color),
          affiancati: Math.abs(r[0].top - r[1].top) <= 1 && r[1].left > r[0].right,
          impilati: r[1].top > r[0].bottom,
          vecchio: /Solo il 37%/.test(sez.textContent),
          ordine: ['.problema-testa', '.dato', '.giornata', '.fonte', '.giornata-tipo'].map((q) => Math.round(sez.querySelector(q).getBoundingClientRect().top)),
        };
      });
      const corpo = { 1440: 96, 390: 64 }[w];
      ok(
        `${tag} problema: una sezione sola su fondo blu notte, due numeri alla pari in oro${corpo ? ` (${corpo} px)` : ''}, ${w >= 1024 ? 'affiancati' : 'uno sopra l’altro'}`,
        pr.fondo === 'rgb(20, 26, 61)' && !pr.altriFondi.length && pr.titolo === 'rgb(255, 255, 255)' && !pr.vecchio &&
          pr.numeri.join() === '37%,750 €' &&
          pr.frasi.join(' | ') === 'della giornata, in media, diventa lavoro fatturato negli studi legali. | al giorno di lavoro che resta fuori dalla fattura, per avvocato.' &&
          pr.resti.join(' | ') === 'Il resto si disperde in coordinamento, ricerca materiale e gestione manuale. | Cinque ore a 150 €: lavoro che lo studio fa già, ma non vede.' &&
          pr.corpi[0] === pr.corpi[1] && (!corpo || Math.abs(pr.corpi[0] - corpo) <= 0.5) && pr.colori.every((c) => c === 'rgb(210, 176, 114)') &&
          (w >= 1024 ? pr.affiancati : pr.impilati) && pr.ordine.every((y, i) => i === 0 || y > pr.ordine[i - 1]),
        JSON.stringify(pr),
      );

      // Team e Contatti: la pagina Pratiche e il CRM del prodotto, pieni, con il testo dell'interfaccia mai sotto 11 px
      const scene = await pagina.evaluate(async () => {
        const fuori = [];
        const esito = {};
        for (const id of ['team', 'crm']) {
          const i = [...document.querySelectorAll('.giro-scena')].findIndex((s) => s.id === `studio-${id}`);
          document.querySelectorAll('[data-giro-tacca]')[i].click();
          await new Promise((f) => setTimeout(f, 80));
          const sc = document.querySelector(`#studio-${id}`);
          const palco = document.querySelector('.giro-palco').getBoundingClientRect();
          const testi = [];
          const giro = document.createTreeWalker(sc, NodeFilter.SHOW_TEXT);
          let minimo = 99;
          while (giro.nextNode()) {
            const el = giro.currentNode.parentElement;
            if (!giro.currentNode.nodeValue.trim() || !el.getClientRects().length || getComputedStyle(el).display === 'none') continue;
            testi.push(giro.currentNode.nodeValue.trim());
            minimo = Math.min(minimo, parseFloat(getComputedStyle(el).fontSize));
            const r = el.getBoundingClientRect();
            if (r.right > palco.right + 1 || r.left < palco.left - 1) fuori.push(`${id}: ${giro.currentNode.nodeValue.trim().slice(0, 20)}`);
          }
          esito[id] = { testo: testi.join(' | '), minimo };
        }
        document.querySelectorAll('[data-giro-tacca]')[0].click();
        return { ...esito, fuori };
      });
      const vietati = /Nessun lead|login test|Federico|Garau|\b0,00 €|n\.d\./;
      const tt = scene.team.testo;
      const cc = scene.crm.testo;
      ok(
        `${tag} tutto lo studio, Team: pagina Pratiche con i collaboratori${w >= 640 ? ' e la tabella delle pratiche' : ''}, testo almeno 11 px`,
        /Pratiche/.test(tt) && /48 pratiche/.test(tt) && /Nuova pratica/.test(tt) && /6 collaboratori/.test(tt) && /Sara Lombrici \| Collaboratrice \| 4/.test(tt) &&
          (w < 640 || (/Stato/.test(tt) && /In corso/.test(tt) && /Aperta/.test(tt) && /Chiusa/.test(tt) && /Diffida a Edilvetta/.test(tt) && /Cartella di Sara Lombrici/.test(tt))) &&
          !vietati.test(tt) && scene.team.minimo >= 11 && !scene.fuori.length,
        JSON.stringify({ minimo: scene.team.minimo, fuori: scene.fuori, testo: tt.slice(0, 200) }),
      );
      ok(
        `${tag} tutto lo studio, Contatti: i quattro indicatori e la pipeline con le schede dei lead, testo almeno 11 px`,
        ['Lead aperti', 'Valore stimato in pipeline', 'Incarichi, 12 mesi', 'Conversione, 12 mesi', '43.500 €', 'In trattativa', 'Vinto', 'Pratica aperta'].every((x) => cc.includes(x)) &&
          (w < 1280 || ['Primo colloquio', 'Preventivo inviato'].every((x) => cc.includes(x))) &&
          !vietati.test(cc) && scene.crm.minimo >= 11,
        JSON.stringify({ minimo: scene.crm.minimo, testo: cc.slice(0, 200) }),
      );
    }

    // ---------- Sessione 9: titoli in semi-grassetto, numeri a 500, mai grassetto sintetizzato ----------
    {
      const pesi = await pagina.evaluate(() => {
        const vis = (e) => e.getClientRects().length > 0;
        const dati = (sel) => [...document.querySelectorAll(sel)].filter(vis).map((e) => { const s = getComputedStyle(e); return { t: e.textContent.trim().slice(0, 24), peso: Number(s.fontWeight), font: s.fontFamily, sintesi: s.fontSynthesisWeight, ls: parseFloat(s.letterSpacing) / parseFloat(s.fontSize) }; });
        // Il serif: l'asse dei pesi dichiarato nel @font-face (380-650) deve contenere ogni peso chiesto
        const facce = [...document.fonts].filter((f) => f.family.replace(/"/g, '') === 'Filo Serif' && f.style === 'normal').map((f) => f.weight.split(' ').map(Number));
        return {
          h1: dati('main h1'), h2: dati('main h2'), h3: dati('main h3'),
          titoletti: dati('.sv-nome, .sp-leva-titolo, .df-passo-titolo, .cv-nome, .rb-titolo, .giro-titolo, .gt-titolo, .voce-citazione p, .df-chiusura, .mo-fatto-titolo'),
          numeri: dati('.dato-cifra, .cr-annuale, .caso-numeri dd:not(.avviso-anteprima), .bc-cifra'),
          testo: dati('.testa-intro, .sv-testo, .sp-leva-testo, .df-passo-testo, .df-intro, .dato-frase, .cf-resto'),
          facce,
          serifCaricato: document.fonts.check('600 20px "Filo Serif"'),
        };
      });
      const serifF = (f) => f.includes('Filo Serif');
      const titoli = [...pesi.h1, ...pesi.h2, ...pesi.h3];
      const inAsse = (x) => pesi.facce.some(([a, b = a]) => x >= a && x <= b);
      ok(
        `${tag} titoli: H1, H2 e H3 a peso 600 (${titoli.length}), titoletti di voci, leve, passaggi e citazioni brevi a 600 (${pesi.titoletti.length}), numeri grandi a 500 (${pesi.numeri.length}), testo a 400`,
        titoli.length >= 15 && titoli.every((x) => x.peso === 600) && pesi.titoletti.length >= 20 && pesi.titoletti.every((x) => x.peso === 600) &&
          pesi.numeri.length >= 6 && pesi.numeri.every((x) => x.peso === 500) && pesi.testo.length >= 10 && pesi.testo.every((x) => x.peso === 400),
        JSON.stringify([...titoli, ...pesi.titoletti, ...pesi.numeri, ...pesi.testo].filter((x) => ![600, 500, 400].includes(x.peso)).slice(0, 5)),
      );
      ok(
        `${tag} titoli: nessun grassetto sintetizzato (font-synthesis none; ogni peso nel file variabile del serif, asse ${JSON.stringify(pesi.facce)}); titolo della prima schermata a -0,01em`,
        [...titoli, ...pesi.titoletti, ...pesi.numeri].every((x) => x.sintesi === 'none' && (!serifF(x.font) || inAsse(x.peso))) && pesi.serifCaricato &&
          Math.abs(pesi.h1[0].ls + 0.01) < 0.001,
        JSON.stringify({ facce: pesi.facce, sintesi: [...titoli, ...pesi.titoletti, ...pesi.numeri].filter((x) => x.sintesi !== 'none').map((x) => x.t).slice(0, 5), ls: pesi.h1[0]?.ls }),
      );
    }

    // ---------- Sessione 8: fascia Documenti in Ordine Operativo ----------
    {
      const df = await pagina.evaluate(() => {
        const r = (e) => e.getBoundingClientRect();
        const f = document.querySelector('.df-fascia');
        const a = document.querySelector('#documenti');
        const c = f.querySelector('.contenitore');
        const sc = getComputedStyle(c);
        const largo = r(c).width - parseFloat(sc.paddingLeft) - parseFloat(sc.paddingRight);
        const colonna = (largo - 11 * 32) / 12;
        const sinistra = r(c).left + parseFloat(sc.paddingLeft);
        const passi = [...a.querySelectorAll('.df-passo')];
        return {
          // Sessione 9: l'etichetta sta dentro la fascia, sopra il titolo, sullo stesso fondo
          etichetta: f.querySelector('.df-testa > .etichetta:first-child')?.textContent.trim(),
          etichettaSopra: (() => { const e = f.querySelector('.df-testa > .etichetta'); return !!e && r(e).top >= r(f).top && r(e).bottom <= r(a.querySelector('h3')).top; })(),
          etichettaFuori: [...document.querySelectorAll('#sistemi .etichetta')].filter((e) => e.textContent.trim() === 'Ordine Operativo' && !f.contains(e)).length,
          // dalla sessione 12 l'apertura della sezione sta dentro la fascia, sopra l'etichetta
          ordine: [f.contains(document.querySelector('#sistemi .sistemi-testa')), r(f).bottom <= r(document.querySelector('#t-ordine-operativo')).top],
          largo: Math.round(r(f).width) === document.documentElement.clientWidth,
          fondo: getComputedStyle(f).backgroundColor,
          crema: getComputedStyle(document.querySelector('#sistemi')).backgroundColor,
          titolo: a.querySelector('h3').innerText.replace(/\s+/g, ' ').trim(),
          righeTitolo: [...a.querySelectorAll('h3 span')].map((x) => Math.round(r(x).top)),
          corpoTitolo: parseFloat(getComputedStyle(a.querySelector('h3')).fontSize),
          corpoVe: parseFloat(getComputedStyle(document.querySelector('.sp-titolo')).fontSize),
          testo: a.querySelector('.df-intro').textContent.trim(),
          corpoTesto: parseFloat(getComputedStyle(a.querySelector('.df-intro')).fontSize),
          passi: passi.map((p) => ({
            n: p.querySelector('.df-numero').textContent.trim(),
            corpoNumero: parseFloat(getComputedStyle(p.querySelector('.df-numero')).fontSize),
            titolo: p.querySelector('h4').textContent.trim(),
            font: getComputedStyle(p.querySelector('h4')).fontFamily,
            peso: Number(getComputedStyle(p.querySelector('h4')).fontWeight),
            testo: p.querySelector('.df-passo-testo').textContent.trim(),
          })),
          chiusura: a.querySelector('.df-chiusura').textContent.trim(),
          chiusuraFont: getComputedStyle(a.querySelector('.df-chiusura')).fontFamily,
          corpoChiusura: parseFloat(getComputedStyle(a.querySelector('.df-chiusura')).fontSize),
          // Impaginazione
          testa: { x: Math.round(r(a.querySelector('.df-testa')).left - sinistra), w: Math.round(r(a.querySelector('.df-testa')).width) },
          col10: Math.round(10 * colonna + 9 * 32),
          col5: Math.round(5 * colonna + 4 * 32),
          col6: Math.round(6 * colonna + 5 * 32),
          xCol7: Math.round(6 * colonna + 6 * 32),
          largoContenuto: Math.round(largo),
          passiBox: (() => { const b = r(a.querySelector('.df-passi')); return { x: Math.round(b.left - sinistra), w: Math.round(b.width), top: Math.round(b.top), bottom: Math.round(b.bottom) }; })(),
          scenaBox: (() => { const b = r(a.querySelector('.df-scena')); return { x: Math.round(b.left - sinistra), w: Math.round(b.width), top: Math.round(b.top), bottom: Math.round(b.bottom) }; })(),
          testaBottom: Math.round(r(a.querySelector('.df-testa')).bottom),
          chiusuraTop: Math.round(r(a.querySelector('.df-chiusura')).top),
          // Ordine Operativo dopo la fascia
          voci: [...document.querySelectorAll('#ordine-operativo .sv-nome')].map((h) => h.textContent.trim()),
          archiviazione: document.body.innerText.includes('Archiviazione PDF automatica'),
        };
      });
      const passiAttesi = [
        ['Salvi la mail dal pannello.', 'Scegli cliente e pratica. È l’unico gesto che fai.'],
        ['Gli allegati vengono letti.', 'INNOVALEX analizza ogni documento: che cos’è e se contiene un termine da non perdere.'],
        ['Prendono un nome chiaro.', 'scan_0042.pdf diventa 2026-11-12_015_Diffida_Edilvetta.pdf: data, numero progressivo, tipo di documento, controparte.'],
        ['Finiscono nella cartella della pratica.', 'La mail in PDF e i suoi allegati, in ordine, nella cartella del cliente e della pratica. Se assegni la pratica, il collaboratore li trova anche nella sua cartella di lavoro, con il riepilogo.'],
      ];
      ok(
        `${tag} fascia Documenti: apre Ordine Operativo (prima di "Ogni email al posto giusto."), a tutta larghezza su fondo chiaro diverso dalla crema, con l'etichetta "Ordine Operativo" dentro, sopra il titolo`,
        df.etichetta === 'Ordine Operativo' && df.etichettaSopra && df.etichettaFuori === 0 && df.ordine.every(Boolean) && df.largo && df.fondo === 'rgb(246, 247, 249)' && df.fondo !== df.crema,
        JSON.stringify({ etichetta: df.etichetta, sopra: df.etichettaSopra, fuori: df.etichettaFuori, ordine: df.ordine, largo: df.largo, fondo: df.fondo }),
      );
      ok(
        // Dal 29/11 (sessione 11) il titolo della Visibilità Economica è un H2: sotto i 1024 px è più grande del titolo
        // dei Documenti, che resta com'era e sta sotto l'H2 "E intanto lo studio si mette in ordine"
        `${tag} fascia Documenti: titolo su due righe ${w >= 1024 ? 'al corpo della Visibilità Economica' : 'invariato (22 px), sotto il corpo degli H2'}, testo e chiusura esatti`,
        df.titolo === 'Ogni documento al suo posto. Con un nome che si capisce.' && df.righeTitolo[1] > df.righeTitolo[0] && (w >= 1024 ? df.corpoTitolo === df.corpoVe : df.corpoTitolo === 22 && df.corpoTitolo < df.corpoVe) &&
          df.testo === 'Cercare un documento è una delle perdite di tempo più grandi di uno studio: allegati sparsi tra mail, cartelle e computer diversi, con nomi come scan_0042.pdf. Con INNOVALEX salvi la mail dal pannello e il resto lo fa il sistema.' &&
          df.chiusura === 'Tre mesi dopo, sai esattamente dove cercarlo.' && serif(df.chiusuraFont) && df.corpoChiusura > df.corpoTesto,
        JSON.stringify({ titolo: df.titolo, corpi: [df.corpoTitolo, df.corpoVe, df.corpoChiusura, df.corpoTesto] }),
      );
      ok(
        `${tag} fascia Documenti: quattro passaggi esatti, cifra piccola 1-4, titolo in grassetto serif`,
        df.passi.length === 4 && df.passi.every((p, i) => p.n === String(i + 1) && p.corpoNumero <= 16 && p.titolo === passiAttesi[i][0] && p.testo === passiAttesi[i][1] && serif(p.font) && p.peso >= 600),
        JSON.stringify(df.passi.map((p) => [p.n, p.corpoNumero, p.titolo, p.peso])),
      );
      const { passiBox: pb, scenaBox: sb } = df;
      const impaginazione =
        w >= 1280
          ? Math.abs(df.testa.x) <= 1 && Math.abs(df.testa.w - df.col10) <= 1 && Math.abs(pb.x) <= 1 && Math.abs(pb.w - df.col5) <= 1 && Math.abs(sb.x - df.xCol7) <= 1 && Math.abs(sb.w - df.col6) <= 1 && sb.top < pb.bottom && pb.top >= df.testaBottom && df.chiusuraTop >= Math.max(pb.bottom, sb.bottom)
          : w >= 1024
            ? Math.abs(df.testa.w - df.col10) <= 1 && sb.top >= pb.bottom && Math.abs(sb.x) <= 1 && Math.abs(sb.w - df.largoContenuto) <= 1 && df.chiusuraTop >= sb.bottom
            : pb.top >= df.testaBottom && sb.top >= pb.bottom && df.chiusuraTop >= sb.bottom && Math.abs(sb.x) <= 1;
      ok(
        `${tag} fascia Documenti: ${w >= 1280 ? 'titolo e testo sulle colonne 1-10, passaggi sulle 1-5, grafica sulle 7-12' : w >= 1024 ? 'grafica sotto i passaggi, a tutta larghezza' : 'tutto in colonna'}`,
        impaginazione,
        JSON.stringify({ testa: df.testa, passi: pb, scena: sb, col10: df.col10, col5: df.col5, col6: df.col6, xCol7: df.xCol7, chiusura: df.chiusuraTop }),
      );
      ok(
        `${tag} Ordine Operativo dopo la fascia: tre voci (Classificazione AI, Scadenzario, Nuovo contatto), nessuna "Archiviazione PDF automatica"`,
        df.voci.join(' | ') === 'Classificazione AI | Scadenzario | Nuovo contatto' && !df.archiviazione,
        JSON.stringify(df.voci),
      );

      // La grafica. Con movimento ridotto lo stato finale si vede subito, prima ancora di arrivarci;
      // con movimento l'animazione parte quando la lastra entra nello schermo, una volta sola, solo transform e opacity.
      const statoGrafica = (p = pagina) =>
        p.evaluate(() => {
          const l = document.querySelector('[data-documenti]');
          const op = (e) => Number(getComputedStyle(e).opacity);
          let minimo = 99;
          const giro = document.createTreeWalker(l, NodeFilter.SHOW_TEXT);
          while (giro.nextNode()) if (giro.currentNode.nodeValue.trim()) minimo = Math.min(minimo, parseFloat(getComputedStyle(giro.currentNode.parentElement).fontSize));
          return {
            fatto: l.hasAttribute('data-fatto'),
            download: l.querySelector('.dc-prima .dc-testa').textContent.trim(),
            vecchi: [...l.querySelectorAll('.dc-prima .dc-nome')].map((e) => e.textContent.trim()),
            percorso: l.querySelector('.dc-percorso').textContent.replace(/\s+/g, ' ').trim(),
            nuovi: [...l.querySelectorAll('.dc-nuovo')].map((e) => e.textContent.trim()),
            numeri: [...l.querySelectorAll('.dc-numero')].map((e) => e.textContent.trim()),
            piede: l.querySelector('.dc-piede').textContent.trim(),
            visibili: [...l.querySelectorAll('.dc-dopo .dc-riga, .dc-nuovo, .dc-numero, .dc-piede')].every((e) => op(e) === 1),
            vecchiNascosti: [...l.querySelectorAll('.dc-vecchio')].every((e) => op(e) === 0),
            attenuato: [...l.querySelectorAll('.dc-prima .dc-riga')].every((e) => op(e) < 0.6),
            // Sessione 9: ogni nome della pratica su una riga; da 1280 px interi, sotto con i puntini a metà se serve
            unaRiga: [...l.querySelectorAll('.dc-nuovo')].every((e) => e.getBoundingClientRect().height < parseFloat(getComputedStyle(e).fontSize) * 1.6),
            accorciati: [...l.querySelectorAll('.dc-nuovo .dc-inizio')].filter((e) => e.scrollWidth > e.clientWidth + 0.5).length,
            fineIntera: [...l.querySelectorAll('.dc-nuovo .dc-fine')].every((e) => e.scrollWidth <= e.clientWidth + 0.5 && /\.pdf$/.test(e.textContent)),
            ferma: l.getAnimations({ subtree: true }).length === 0,
            minimo,
            affiancati: (() => { const [p, d] = [l.querySelector('.dc-prima'), l.querySelector('.dc-dopo')].map((e) => e.getBoundingClientRect()); return d.left >= p.right - 1 && Math.abs(d.top - p.top) <= 1; })(),
            sopraSotto: (() => { const [p, d] = [l.querySelector('.dc-prima'), l.querySelector('.dc-dopo')].map((e) => e.getBoundingClientRect()); return d.top >= p.bottom - 1; })(),
          };
        });
      const finaleGiusto = (g) =>
        g.download === 'Download' && g.vecchi.join() === 'scan_0042.pdf,WhatsApp Image 2026-11-02.jpeg,IMG_2231.jpg,documento (3).pdf,Allegato (1).pdf,Allegato.pdf' &&
        g.percorso === 'Clienti › Rossi Srl › Rossi Srl c. Edilvetta' &&
        g.nuovi.join() === '2026-10-28_011_Mandato-professionale_Rossi.pdf,2026-11-04_012_Contratto-appalto_Edilvetta.pdf,2026-11-07_013_Foto-cantiere_Rossi.pdf,2026-11-12_014_Email_Diffida_Edilvetta.pdf,2026-11-12_015_Diffida_Edilvetta.pdf' &&
        g.numeri.join() === '011,012,013,014,015' && g.piede === 'Anche nella cartella di lavoro di Avv. Paolo Neri' &&
        g.visibili && g.vecchiNascosti && g.attenuato && g.ferma && g.minimo >= 11 && (w >= 768 ? g.affiancati : g.sopraSotto) &&
        g.unaRiga && g.fineIntera && (w >= 1280 ? g.accorciati === 0 : true);
      if (ridotto) {
        const g = await statoGrafica();
        ok(`${tag} fascia Documenti, grafica: con movimento ridotto lo stato finale si vede subito (file nella pratica, Download attenuato), testo mai sotto 11 px, nomi della pratica su una riga${w >= 1280 ? ' e interi' : ', puntini a metà se non entrano'}`, finaleGiusto(g), JSON.stringify(g));
      } else {
        // Pagina nuova: le prove di sopra hanno già fatto scorrere la pagina oltre la fascia
        const nuova = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'no-preference' });
        await nuova.goto(url, { waitUntil: 'networkidle' });
        const g0 = await statoGrafica(nuova);
        await nuova.evaluate(() => { const e = document.querySelector('[data-documenti]'); scrollTo(0, e.getBoundingClientRect().top + scrollY - innerHeight * 0.25); });
        await nuova.waitForFunction(() => document.querySelector('[data-documenti]').hasAttribute('data-fatto'), null, { timeout: 5000 });
        const an = await nuova.evaluate(() =>
          document.querySelector('[data-documenti]').getAnimations({ subtree: true }).map((a) => {
            const t = a.effect.getTiming();
            return {
              prop: [...new Set(a.effect.getKeyframes().flatMap((k) => Object.keys(k).filter((x) => !['offset', 'computedOffset', 'easing', 'composite'].includes(x))))],
              fine: t.delay + t.duration,
              curva: t.easing,
            };
          }),
        );
        await nuova.waitForTimeout(2300);
        const g1 = await statoGrafica(nuova);
        await nuova.close();
        const fine = Math.max(...an.map((a) => a.fine));
        const prop = [...new Set(an.flatMap((a) => a.prop))];
        // Una curva con un valore y fuori da 0-1 rimbalza
        const rimbalzo = an.some((a) => (a.curva.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(',').map(Number) ?? [0, 0, 1, 1]).some((v, i) => i % 2 === 1 && (v < 0 || v > 1)));
        ok(
          `${tag} fascia Documenti, grafica: prima di entrare nello schermo la pratica è vuota; poi un'animazione sola, ${Math.round(fine)} ms, solo transform e opacity, senza rimbalzo, e lo stato finale giusto`,
          !g0.fatto && an.length >= 10 && prop.every((p) => p === 'transform' || p === 'opacity') && fine >= 1500 && fine <= 2000 && !rimbalzo && finaleGiusto(g1),
          JSON.stringify({ prima: g0.fatto, animazioni: an.length, prop, fine, rimbalzo, finale: g1 }),
        );
      }
    }

    ok(`${tag} console pulita`, console_.length === 0, console_.join(' | '));

    if (w === 1440 && !ridotto) {
      const html = await pagina.content();
      const testi = verificaTesti(html);
      ok('testi vietati: nessuno (eccezione esatta: "Posta in arrivo")', testi.length === 0, testi.map((t) => `${t.regola}: ${t.contesto}`).join(' | '));
      const uguali = confrontaUguali(await leggiPagina(pagina));
      ok(`testi [=] uguali a main (${uguali.frasi} frasi del piano, ${uguali.elementi} elementi)`, uguali.differenze.length === 0, uguali.differenze.join(' | '));
      // Non errori: testi che erano [=] e che Federico ha deciso di cambiare. Il confronto li elenca a parte.
      ok(
        `testi modificati per decisione di Federico del 26/11, del 29/11, del 30/11 e dell'1/12 (fase 9), non errori (${uguali.modifiche.length} testi del piano, ${uguali.elementiModificati} elementi)`,
        // fase 9 (1/12): pulsanti, titolo del form e 37% passano a [1/12]
          uguali.modifiche.filter((m) => m.data === '25/11').length === 0 &&
          // dal 29/11 (sessione 11) la leva "Quanto vale ogni persona" passa da [26/11] a [29/11]
          uguali.modifiche.filter((m) => m.data === '26/11').length === 1 &&
          uguali.modifiche.filter((m) => m.data === '28/11').length === 0 &&
          // sessione 12: in più il titolo della timeline
          uguali.modifiche.filter((m) => m.data === '29/11').length === 9 &&
          // fase 7: il titolo H3 di Risultati reali; fase 8: la frase sotto l'email del calcolo; fase 8 bis: il sottotitolo
          uguali.modifiche.filter((m) => m.data === '30/11').length === 3 &&
          uguali.modifiche.filter((m) => m.data === '1/12').length === 12 &&
          // fase 10: caso, segretaria, aspettative, domanda sulla parcella, richiesta del calcolo
          uguali.modifiche.filter((m) => m.data === '1/12-b').length === 5 &&
          uguali.modifiche.length === 30 &&
          uguali.elementiModificati === (CHI_SIAMO ? 7 : 6) + 19 &&
          uguali.modifiche.every((m) => m.era) &&
          uguali.differenze.length === 0,
        uguali.modifiche.map((m) => `"${m.era}" > "${m.ora}"`).join(' | '),
      );
      ok(
        `etichette tolte il 28/11 (sessione 7), voce tolta il 29/11 (sessione 8), apertura "Una sola infrastruttura" e voce "Pipeline delle pratiche" tolte il 29/11 (sessione 11), orari 8:42 e 10:04, leva "Niente timesheet." e apertura "E intanto…" tolti il 29/11 (sessione 12) elencati a parte, non errori (${uguali.tolte.length}); nessuna etichetta aggiunta rimasta`,
        uguali.tolte.filter((t) => t.tipo === 'etichetta').length === 13 && uguali.tolte.filter((t) => t.tipo === 'etichetta').every((t) => t.data === '28/11') && uguali.tolte.filter((t) => t.daMain).length === 8 &&
          // sessione 12: in più gli orari 8:42 e 10:04, il testo della leva "Niente timesheet." e l'apertura "E intanto…"
          uguali.tolte.filter((t) => t.tipo === 'voce').map((t) => t.testo.slice(0, 24)).join(' | ') ===
            "L'email è già piena. | Il collaboratore dice: ' | Le ore non servono. | Le ore nascono dalle mai | Videocall con il cliente | E intanto lo studio si m | Una sola infrastruttura. | Archiviazione PDF automa | Pipeline delle pratiche | INNOVALEX li stima, tu l" &&
          uguali.tolte.filter((t) => t.tipo === 'voce').every((t) => t.data === '29/11' || t.data === '30/11') && uguali.aggiunte.length === 0,
        uguali.tolte.map((t) => t.testo).join(' | '),
      );
      ok(
        `testi nuovi del 29/11, dell'1/12 (fase 9) e del 30/11 (fase 7: tre passaggi, due attività, Fatturato, parcella) (fascia Documenti; sessione 10 prima schermata, calcolatore e firma; sessione 11 leve, ciclo, riepilogo, Tutto lo studio e FAQ; sessione 12 timeline, meccanismo, apertura della parte organizzativa) elencati a parte, non errori (${uguali.nuovi.length} testi del piano, ${uguali.elementiNuovi} elementi)`,
        uguali.nuovi.length === 60 && uguali.nuovi.filter((t) => t.data === '1/12-b').length === 17 && uguali.nuovi.filter((t) => t.data === '1/12').length === 6 && uguali.nuovi.filter((t) => t.data === '29/11').length === 35 && uguali.nuovi.filter((t) => t.data === '30/11').length === 2 && uguali.elementiNuovi === 48 && uguali.differenze.length === 0,
        uguali.nuovi.map((t) => t.testo.slice(0, 30)).join(' | '),
      );
      // Dal 30/11 (fase 7) ogni funzione citata è attiva e ogni dato è confermato: nessun avviso
      const avvisi = await pagina.locator('.avvisi-anteprima li').allTextContents();
      ok('nessun avviso di anteprima (fase 7)', avvisi.length === 0 && !CHI_SIAMO, avvisi.join(' | '));
    }
    await pagina.close();
  }
}

// Form senza aver usato il calcolatore: le chiavi del calcolatore ci sono ma vuote, origine 'direct'
{
  const pagina = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const chiamate = [];
  await pagina.route(/\/api\/(roi-lead|lead)(\?|$)/, (r) => {
    chiamate.push(r.request().postDataJSON());
    return r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  await pagina.goto(url, { waitUntil: 'networkidle' });
  const f = pagina.locator('[data-diagnosi-form]');
  await f.locator('#name').fill('Prova Automatica');
  await f.locator('#studio').fill('Studio di Prova');
  await f.locator('#email').fill('prova@esempio.it');
  await f.locator('#role').selectOption('Partner');
  await f.locator('#teamSize').selectOption('1-3 persone');
  await f.locator('input[name="urgentProblem"]').first().check();
  await f.locator('#dailyEmailVolume').fill('20');
  await f.locator('#currentTools').fill('Gmail');
  await f.locator('#consenso').check();
  await f.locator('button[type="submit"]').click();
  await pagina.waitForTimeout(600);
  const p = chiamate[0] ?? {};
  const vuoti = ['hoursPerDay', 'lawyers', 'hourlyRate', 'selectedFeatures', 'estimatedAnnualValue', 'estimatedMonthlyHours'].every((k) => p[k] === '');
  ok('form senza calcolatore: chiavi del calcolatore vuote, telefono vuoto, origine direct', chiamate.length === 1 && vuoti && p.phone === '' && p.sourceCta === 'direct' && p.urgentProblem === 'Email, PEC', JSON.stringify(p));
  await pagina.close();
}
// A 390 px, fuori dalle parti cambiate apposta, l'impaginazione è quella del commit 8a3a66a (fine della sessione 12):
// ogni testo e ogni elemento grafico ha la stessa posizione orizzontale, la stessa misura e le stesse righe.
// Dalla fase 7 il riferimento è 8a3a66a (prima aff8a19, 85fb87f, 070c15e e 4add0b1: la catena è nei report).
// Cambiate apposta nella fase 7: Visibilità Economica (tre passaggi e richiesta di conferma), riepilogo, FAQ e la
// scheda di Risultati reali (titolo, via gli avvisi); nella fase 8 bis il sottotitolo (.eroe-lead); nella fase 9 pulsanti, numeri, nota, testi del calcolatore e del form; nella fase 10 le quote dei moduli e la frase in evidenza. Fuori anche interruttore dei font e avvisi di 8a3a66a, e il piè
// di pagina, che si sposta dopo di loro. La pagina può solo scendere o salire tutta insieme, dopo una parte esclusa.
// Il riferimento si rigenera sulla build di 8a3a66a con:
//   node scripts/griglia.mjs impaginazione <url> 390 ".eroe-lead, #visibilita-economica, #riepilogo, #faq, .caso, .interruttore-titoli, .avvisi-anteprima, .piede, .barra-fissa .btn, .eroe-pulsanti, .eroe-numeri, .eroe-nota, .dato, .calc-testa, .calc-ipotesi, label[for='calc-ore'], .cr-dettagli, .risultati-azione, .diagnosi-testo, .modulo button, .cs-quota, .come-frase"
{
  const pagina = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await pagina.goto(url, { waitUntil: 'networkidle' });
  const prima = JSON.parse(readFileSync(new URL('riferimenti/impaginazione-390-8a3a66a.json', import.meta.url), 'utf8'));
  const dopo = await misuraImpaginazione(pagina, prima.escludi);
  const fondi = await pagina.evaluate((sel) => [...document.querySelectorAll(sel)].map((e) => e.getBoundingClientRect().bottom + scrollY), prima.escludi);
  // Il riquadro di una riga di testo può cominciare qualche pixel sopra il suo elemento (interlinea): 8 px di margine
  const ammessi = new Set(fondi.map((b) => dopo.voci.find((v) => v.y >= b - 8)?.t).filter(Boolean));
  const c = confrontaImpaginazione(prima, dopo);
  ok(
    `390 impaginazione identica alla sessione 12 (${prima.voci.length} elementi) fuori dalle parti cambiate apposta (fasi 7, 8 bis, 9 e 10); si sposta solo dopo una parte esclusa`,
    !c.diversi.length && c.scalini.every((x) => ammessi.has(x.prima)),
    JSON.stringify({ diversi: c.diversi.slice(0, 5), scalini: c.scalini.filter((x) => !ammessi.has(x.prima)), alto: c.alto }),
  );
  await pagina.close();
}

// Nome dell'offerta: nessun testo visibile con "diagnosi" in nessuna pagina costruita, compresi title, meta description
// e attributi che diventano testo. Dalla fase 7 vale anche per la Privacy Policy, riscritta il 30/11. `dist` è la
// cartella della build servita a `url`.
const dist = new URL(`../${process.argv[3] ?? 'dist'}/`, import.meta.url);
{
  const pagine = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => '/' + f.replace(/(^|\/)index\.html$/, '$1'));
  const trovati = [];
  for (const percorso of pagine) {
    const risposta = await fetch(new URL(percorso, url));
    const testo = risposta.ok || percorso === '/404.html' ? testoVisibile(await risposta.text()) : `pagina non servita (${risposta.status}): diagnosi`;
    for (const m of testo.matchAll(/diagnos\w*/gi)) trovati.push(`${percorso}: "${testo.slice(Math.max(0, m.index - 40), m.index + 40).trim()}"`);
  }
  ok(`nessun testo visibile con "diagnosi" nelle ${pagine.length} pagine del sito (${pagine.join(', ')})`, pagine.length === (process.argv[4] === 'produzione' ? 4 : 5) && trovati.length === 0, trovati.join(' | '));
}

// ---- Fase 7: pronto per la pubblicazione ----
// Con `produzione` come quarto argomento la build servita è quella di produzione (VERCEL_ENV=production).
const PRODUZIONE = process.argv[4] === 'produzione';
const leggi = (f) => readFileSync(new URL(f, dist), 'utf8');
const SITO = 'https://www.innovalexai.it';
{
  const file = readdirSync(dist, { recursive: true });
  ok('build: niente /contratti, /robots.txt, /sitemap.xml', !file.some((f) => /^(contratti(\/|\.html|$)|robots\.txt$|sitemap\.xml$)/.test(f)));
  const testi = file.filter((f) => /\.(html|css|js|xml)$/.test(f) && !f.startsWith('assets/'));
  ok('font di confronto: né interruttore né EB Garamond nella build, nel codice e nei pacchetti', !file.some((f) => /garamond|anteprima\/titoli/i.test(f)) && testi.every((f) => !/garamond|titoli-classico|interruttore-titoli/i.test(leggi(f))) && !/garamond/i.test(readFileSync(new URL('../package.json', import.meta.url), 'utf8') + readFileSync(new URL('../package-lock.json', import.meta.url), 'utf8')));
  ok('nessun trattino lungo nelle pagine', file.filter((f) => f.endsWith('.html')).every((f) => !leggi(f).includes('\u2014')));
  const loc = [...leggi('sitemap-0.xml').matchAll(/<loc>([^<]+)/g)].map((m) => m[1]).sort();
  ok('sitemap-index.xml: home, privacy e cookie, nient’altro', leggi('sitemap-index.xml').includes(`${SITO}/sitemap-0.xml`) && loc.join() === [`${SITO}/`, `${SITO}/cookie-policy.html`, `${SITO}/privacy-policy.html`].join(), loc.join(' '));
  ok(`statistiche: ${PRODUZIONE ? 'nella build di produzione' : 'assenti dalle anteprime'}`, testi.some((f) => /_vercel\/insights/.test(leggi(f))) === PRODUZIONE);
  const ico = readFileSync(new URL('favicon.ico', dist));
  const og = readFileSync(new URL('og-innovalex.jpg', dist));
  ok('favicon ico (16, 32, 48), apple-touch-icon, nessun link al vecchio SVG; immagine Open Graph sotto 200 KB', ico.readUInt16LE(4) === 3 && !/controllo di gestione/i.test(leggi('index.html').split('</head>')[0]) && file.filter((f) => f.endsWith('.html')).every((f) => !leggi(f).includes('favicon.svg')) && file.includes('apple-touch-icon.png') && og.length < 200 * 1024, `${Math.round(og.length / 1024)} KB`);
}
for (const ridotto of [false, true]) {
  for (const [w, h] of [[1440, 900], [1280, 800], [1024, 768], [390, 844]]) {
    const tag = `${w}${ridotto ? ' ridotto' : ''}`;
    const pagina = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: ridotto ? 'reduce' : 'no-preference' });
    let attesi404 = false;
    const console_ = [];
    pagina.on('console', (m) => attesi404 || console_.push(m.text()));
    pagina.on('pageerror', (e) => console_.push(e.message));
    for (const [percorso, h1] of [['/', 'Recupera il fatturato che il tuo studio legale oggi non vede.'], ['/privacy-policy.html', 'Informativa sul trattamento dei dati personali'], ['/cookie-policy.html', 'Informativa sui cookie'], ['/pagina-che-non-esiste', 'Questa pagina non esiste.']]) {
      const errore = percorso === '/pagina-che-non-esiste';
      attesi404 = errore;
      const r = await pagina.goto(new URL(percorso, url).href, { waitUntil: 'networkidle' });
      const d = await pagina.evaluate(() => {
        const m = (k) => document.querySelector(`meta[property="${k}"], meta[name="${k}"]`)?.content;
        return {
          lang: document.documentElement.lang,
          h1: [...document.querySelectorAll('h1')].map((e) => e.textContent.trim()),
          canonical: document.querySelector('link[rel="canonical"]')?.href,
          robots: m('robots'),
          og: [m('og:image'), m('og:image:width'), m('og:image:height'), m('twitter:card'), m('twitter:image'), m('og:url')],
          icone: [...document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]')].map((l) => l.getAttribute('href')),
          largo: document.documentElement.scrollWidth - innerWidth,
          azioni: [...document.querySelectorAll('.pag-azioni a')].map((a) => a.getAttribute('href')),
          data: document.querySelector('.pag-data time')?.textContent,
          esterni: [...document.querySelectorAll('script[src], link[rel="stylesheet"], link[rel="preconnect"]')].map((e) => e.src || e.href).filter((u) => !u.startsWith(location.origin)),
        };
      });
      ok(`${tag} ${percorso}: ${errore ? '404 nello stile del sito, con home e analisi gratuita' : '200'}, lang it, un solo H1, nessuno scorrimento orizzontale, nessuna risorsa esterna`,
        r.status() === (errore ? 404 : 200) && d.lang === 'it' && d.h1.join() === h1 && d.largo <= 0 && !d.esterni.length && (!errore || d.azioni.join() === '/,/#contatti') && (!/policy/.test(percorso) || d.data === '30 novembre 2026'), JSON.stringify(d));
      ok(`${tag} ${percorso}: canonical, robots ${PRODUZIONE && !errore ? 'index' : 'noindex'}, Open Graph 1200 × 630 e icone`,
        d.robots === (PRODUZIONE && !errore ? 'index, follow' : 'noindex, nofollow') && d.canonical === (errore ? undefined : SITO + percorso) &&
        (errore || d.og.join() === [`${SITO}/og-innovalex.jpg`, '1200', '630', 'summary_large_image', `${SITO}/og-innovalex.jpg`, SITO + percorso].join()) &&
        d.icone.join() === '/favicon.ico?v=20261130,/apple-touch-icon.png?v=20261130', JSON.stringify(d));
      const contrasti = await pagina.evaluate(misuraContrasti);
      if (percorso !== '/') ok(`${tag} ${percorso}: contrasti sopra soglia (${contrasti.misurati} testi)`, contrasti.sotto.length === 0, JSON.stringify(contrasti.sotto));
      if (percorso === '/') {
        const j = await pagina.evaluate(() => ({
          ld: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent),
          faq: [...document.querySelectorAll('.faq-voce')].map((v) => [v.querySelector('summary').textContent.trim(), v.querySelector('p').textContent.trim()]),
        }));
        const per = Object.fromEntries(j.ld['@graph'].map((x) => [x['@type'], x]));
        ok(`${tag} JSON-LD: Organization, WebSite, SoftwareApplication senza prezzo, FAQPage con testo identico alle FAQ visibili`,
          Object.keys(per).join() === 'Organization,WebSite,SoftwareApplication,FAQPage' && per.Organization.vatID === 'IT01283740957' && per.SoftwareApplication.applicationCategory === 'BusinessApplication' && per.SoftwareApplication.description === 'INNOVALEX trasforma le email e le attività che oggi non segni in ore fatturate, e toglie allo studio il lavoro manuale. Più fatturato, meno carico di lavoro.' &&
          per.SoftwareApplication.operatingSystem === 'Web, Microsoft Outlook' && !/price|offers/i.test(JSON.stringify(j.ld)) &&
          JSON.stringify(per.FAQPage.mainEntity.map((q) => [q.name, q.acceptedAnswer.text])) === JSON.stringify(j.faq), JSON.stringify(per.FAQPage.mainEntity.length));
      }
    }
    ok(`${tag} pagine della fase 7: console pulita`, console_.length === 0, console_.join(' | '));
    await pagina.close();
  }
}
// Fase 8: frase sotto l'email del calcolo e privacy allineate; Resend non è tra i destinatari
{
  const testo = (f) => testoVisibile(leggi(f)).replace(/<[^>]+>/g, '');
  ok('calcolo dettagliato: frase del 30/11, senza "solo per inviarti"; la privacy ha la stessa finalità e non cita Resend',
    testo('index.html').includes('Usiamo la tua email per inviarti il calcolo dettagliato e per ricontattarti su questo calcolo. Privacy Policy') && !testo('index.html').includes('solo per inviarti') &&
      testo('privacy-policy.html').includes('Inviarti il calcolo dettagliato e ricontattarti su questo calcolo.') && !/resend|solo per questo/i.test(testo('privacy-policy.html')));
}
// Fase 9 (1/12): tono sul target. Frasi vecchie sparite, frasi nuove esatte, pulsanti su una riga a ogni larghezza
for (const w of [1440, 1280, 1024, 768, 390, 360]) {
  const pagina = await browser.newPage({ viewport: { width: w, height: 844 }, reducedMotion: 'reduce' });
  await pagina.goto(url, { waitUntil: 'networkidle' });
  const d = await pagina.evaluate(() => {
    const t = (q) => [...document.querySelectorAll(q)].map((e) => e.textContent.trim());
    const righe = (e) => {
      const g = document.createRange();
      g.selectNodeContents(e);
      return new Set([...g.getClientRects()].map((r) => Math.round(r.top))).size;
    };
    const visibili = [...document.querySelectorAll('a[href="#contatti"].btn, [data-diagnosi-form] button[type="submit"]')].filter((e) => e.getClientRects().length);
    const barra = [...document.querySelectorAll('header .btn, header summary, header img')].filter((e) => e.getClientRects().length).map((e) => e.getBoundingClientRect()).sort((a, b) => a.left - b.left);
    return {
      pulsanti: visibili.map((e) => e.textContent.trim()).filter((x) => x !== 'Prenota l’analisi'),
      unaRiga: visibili.every((e) => righe(e) === 1),
      barra: barra.every((r, i) => r.right <= innerWidth && (i === 0 || r.left >= barra[i - 1].right)),
      largo: document.documentElement.scrollWidth - innerWidth,
      calcolo: [...t('.calc-testa .testa-intro'), ...t('label[for="calc-ore"]'), ...t('.cr-dettagli dt')],
      righeCalcolo: [...document.querySelectorAll('.cr-dettagli dt')].map(righe),
      form: t('.diagnosi-testo .chiusura-testo'),
      segretaria: t('.faq-voce p')[0],
      tutto: document.body.innerText,
    };
  });
  ok(`${w} fase 9: pulsanti su una riga, menu senza sovrapposizioni, etichette del calcolo al massimo su due righe da 390 px`,
    d.pulsanti.length === 5 && d.pulsanti.every((x) => x === 'Prenota l’analisi del tuo studio') && d.unaRiga && d.barra && d.largo <= 0 && (w < 390 || d.righeCalcolo.every((n) => n <= 2)), JSON.stringify({ ...d, tutto: undefined }));
  ok(`${w} fase 9: calcolatore, form e FAQ con i testi dell'1/12, nessuna frase vecchia`,
    d.calcolo.join(' | ') === 'Anche uno studio che funziona lascia sul tavolo tempo e fatturato. Inserisci i dati del tuo studio: il calcolo parte dai tuoi numeri e mostra quanto lavoro già svolto può arrivare in fattura. | Ore/giorno sulla posta | Ore/mese restituite allo studio | Valore recuperabile al mese' &&
      d.form[0] === 'L’analisi è gratuita e riservata.' && d.form.length === 3 && d.form[2] === 'Alla fine dei 30 minuti sai quanto tempo puoi restituire allo studio e quanto lavoro già svolto può arrivare in fattura.' &&
      d.segretaria.endsWith('INNOVALEX libera quella persona per fare il lavoro che vale davvero.') &&
      !/valore bruciato|quanto ti sta già costando|sta costando il tuo metodo|Prenota l’analisi gratuita|Risparmio mensile|perse su email|diventa lavoro fatturabile|serve davvero assumerla/.test(d.tutto), JSON.stringify({ ...d, tutto: undefined }));
  await pagina.close();
}
// Gli eventi delle statistiche, nella build di produzione: lo script di Vercel è intercettato, gli eventi restano in coda
if (PRODUZIONE) {
  const pagina = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await pagina.route('**/_vercel/insights/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
  await pagina.route(/\/api\/(roi-lead|lead)(\?|$)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
  await pagina.goto(url, { waitUntil: 'networkidle' });
  for (const cta of ['menu-diagnosi', 'hero-diagnosi', 'visibilita-diagnosi', 'riepilogo-diagnosi', 'risultati-diagnosi']) await pagina.evaluate((c) => document.querySelector(`a[data-cta="${c}"]`).click(), cta);
  await pagina.locator('[data-numero="ore"]').fill('3');
  await pagina.locator('#ca-email').fill('prova@esempio.it');
  await pagina.locator('[data-analisi-form] button').click();
  const f = pagina.locator('[data-diagnosi-form]');
  for (const [id, v] of [['name', 'Prova Automatica'], ['studio', 'Studio di Prova'], ['email', 'prova@esempio.it'], ['dailyEmailVolume', '20'], ['currentTools', 'Outlook']]) await f.locator(`#${id}`).fill(v);
  await f.locator('#role').selectOption('Partner');
  await f.locator('#teamSize').selectOption('1-3 persone');
  await f.locator('input[name="urgentProblem"]').first().check();
  await f.locator('#consenso').check();
  await f.locator('button[type="submit"]').click();
  await pagina.waitForTimeout(700);
  const coda = await pagina.evaluate(() => (window.vaq ?? []).map(([tipo, d]) => [tipo, d?.name ?? '', d?.data?.posizione ?? '']));
  const eventi = coda.filter((c) => c[0] === 'event').map((c) => c[1] + (c[2] ? `: ${c[2]}` : ''));
  ok('statistiche: pagina vista e tre eventi, con la posizione dei pulsanti e senza dati dei form',
    coda.some((c) => c[0] === 'pageview') && eventi.join(' | ') === ['menu', 'prima schermata', 'visibilità economica', 'riepilogo', 'risultati reali'].map((p) => `Clic su Prenota: ${p}`).concat('Calcolo richiesto', 'Analisi inviata').join(' | ') &&
    !(await pagina.evaluate(() => JSON.stringify(window.vaq))).includes('prova@esempio.it') && (await pagina.context().cookies()).length === 0, eventi.join(' | '));
  await pagina.close();
}

// Fase 10 (1/12): via "report" dai testi, quote e ore del calcolatore, pagina di lavoro solo nelle anteprime
{
  const html = readFileSync(new URL('index.html', dist), 'utf8');
  const resto = html.replace('Clio, Legal Trends Report 2024', '').replace('inclusa nel report. Si preme Conferma.', '').replace('class="pn-report"', '').replace('Includi nel report', '').replace('clio.com/resources/legal-trends', '');
  ok('fase 10: "report" solo nella fonte Clio e nel pannello; mai "ore perse", "bruciato", "Risparmio" nella home', !/report|ore perse|bruciato|risparmio/i.test(resto), resto.match(/.{30}(report|ore perse|bruciato|risparmio).{20}/i)?.[0]);
  const lavoro = await fetch(new URL('/anteprima/sistema', url));
  ok('fase 10: /anteprima/sistema 404 in produzione, presente in anteprima', lavoro.status === (process.argv[4] === 'produzione' ? 404 : 200), String(lavoro.status));
}
for (const w of [1440, 1280, 1024, 768, 390, 360]) {
  const pagina = await browser.newPage({ viewport: { width: w, height: 844 }, reducedMotion: 'reduce' });
  await pagina.goto(url, { waitUntil: 'networkidle' });
  const d = await pagina.evaluate(() => {
    const righe = (e) => { const g = document.createRange(); g.selectNodeContents(e); return new Set([...g.getClientRects()].map((r) => Math.round(r.top))).size; };
    const q = [...document.querySelectorAll('.cs-quota')];
    return { testi: q.map((e) => e.textContent.trim()), righe: q.map(righe), ultima: q.map((e) => { const g = document.createRange(); g.selectNodeContents(e); const r = [...g.getClientRects()]; return Math.round((r.at(-1).width / Math.max(...r.map((x) => x.width))) * 100); }), sotto: righe(document.querySelector('[data-esito="oreGiorno"]')), largo: document.documentElement.scrollWidth - innerWidth,
      faq: JSON.stringify([...document.querySelectorAll('.faq-voce')].map((v) => [v.querySelector('summary').textContent.trim(), v.querySelector('p').textContent.trim()])),
      ld: JSON.stringify(JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@graph'].find((x) => x['@type'] === 'FAQPage').mainEntity.map((x) => [x.name, x.acceptedAnswer.text])) };
  });
  ok(`${w} fase 10: quote dei moduli su una riga (sotto 768 px due, mai una parola da sola), ore al giorno al massimo su tre come prima, FAQ uguali al JSON-LD`, d.righe.every((n) => n <= (w < 768 ? 2 : 1)) && d.ultima.every((x) => x >= 60) && d.sotto <= (w < 768 ? 3 : 2) && d.largo <= 0 && d.faq === d.ld, JSON.stringify({ righe: d.righe, ultima: d.ultima, sotto: d.sotto, largo: d.largo }));
  await pagina.close();
}

const falliti = esiti.filter((e) => !e.vero);
for (const e of esiti) console.log(`${e.vero ? 'OK  ' : 'NO  '} ${e.nome}${e.dettaglio ? `  (${e.dettaglio})` : ''}`);
console.log(`\n${esiti.length - falliti.length}/${esiti.length} prove superate`);
process.exit(falliti.length ? 1 : 0);
