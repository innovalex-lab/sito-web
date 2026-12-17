// Prove della home nuova (16/12/2026, spec di Federico: conversione), con Playwright sulla build servita in locale.
// uso: node scripts/prove-conversione.mjs http://127.0.0.1:4329/
// Nessun contatto vero: /api/lead è sempre intercettata e non esce dal browser.
// Controlla a 375, 768 e 1440 px: risposta 200, console pulita, nessuno scorrimento orizzontale, un solo H1, ancore
// del menu, title e description, parole vietate, contrasto dei testi delle sezioni nuove (WCAG AA), logo e favicon.
// Poi: form della Diagnosi (errori, invio, chiavi inviate), fascia dell'Audit, finestra all'uscita su computer
// (attesa di 12 s, bordo alto, Esc, clic fuori, X, limite dei 7 giorni, esclusione dopo una conversione, fuoco
// intrappolato, invio con source giusto) e barra su telefono (65%, X, limite).
// (scripts/prove-home.mjs controlla la pagina com'era fino al 15/12 e non vale più per questa struttura.)
import { chromium } from 'playwright';

const url = process.argv[2] ?? 'http://127.0.0.1:4329/';
const esiti = [];
const ok = (nome, vero, dettaglio = '') => esiti.push({ nome, vero: Boolean(vero), dettaglio });
const browser = await chromium.launch();

// Ogni invio a /api/lead resta nel browser: si registra il corpo e si risponde ok. Come l'API vera dal 17/12/2026, un
// indirizzo @tafmail.com (dominio che non riceve mail) è rifiutato con error "email_non_raggiungibile" e non si registra.
const NON_RAGGIUNGIBILE = 'Questo indirizzo non riceve email: controlla che sia scritto giusto.';
const rifiutaDominio = async (r) => {
  if (!/@tafmail\.com$/.test(JSON.parse(r.request().postData() || '{}').email ?? '')) return false;
  await r.fulfill({ status: 400, contentType: 'application/json', body: '{"ok":false,"error":"email_non_raggiungibile"}' });
  return true;
};
async function intercetta(pagina, inviati, stato = 200) {
  await pagina.route('**/api/lead', async (r) => {
    if (await rifiutaDominio(r)) return;
    inviati.push(JSON.parse(r.request().postData() || '{}'));
    await r.fulfill({ status: stato, contentType: 'application/json', body: JSON.stringify(stato === 200 ? { ok: true } : { ok: false }) });
  });
}

function contrasti() {
  const lum = ([r, g, b]) => {
    const f = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const leggi = (s) => {
    const m = s.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return { c: p.slice(0, 3), a: p.length > 3 ? p[3] : 1 };
  };
  const fondo = (el) => {
    const strati = [];
    for (let e = el; e; e = e.parentElement) {
      const b = leggi(getComputedStyle(e).backgroundColor);
      if (b && b.a > 0) {
        strati.push(b);
        if (b.a >= 1) break;
      }
    }
    let c = [255, 255, 255];
    for (const s of strati.reverse()) c = c.map((v, i) => v * (1 - s.a) + s.c[i] * s.a);
    return c;
  };
  const sezioni = '#home, #problema, #come-funziona, #risultati, #calcolatore, #compliance, #pilastri, #prima-dopo, #faq, #contatti, #chi-siamo, #audit';
  const bassi = [];
  for (const el of document.querySelectorAll(`:is(${sezioni}) :is(p, li, h1, h2, h3, dt, dd, label, a, button, th, td, span, code, summary)`)) {
    if (!el.offsetParent || !el.textContent.trim() || [...el.childNodes].every((n) => n.nodeType !== 3 || !n.textContent.trim())) continue;
    if (el.closest('[data-ui], .lastra, video, .vetro')) continue;
    const st = getComputedStyle(el);
    const t = leggi(st.color);
    if (!t) continue;
    const b = fondo(el);
    const c = t.c.map((v, i) => v * t.a + b[i] * (1 - t.a));
    const [l1, l2] = [lum(c), lum(b)].sort((x, y) => y - x);
    const r = (l1 + 0.05) / (l2 + 0.05);
    const grande = parseFloat(st.fontSize) >= 24 || (parseFloat(st.fontSize) >= 18.66 && Number(st.fontWeight) >= 700);
    if (r < (grande ? 3 : 4.5)) bassi.push(`${el.tagName}.${el.className} "${el.textContent.trim().slice(0, 30)}" ${r.toFixed(2)}`);
  }
  return bassi;
}

// ---------- Pagina a tre larghezze ----------
for (const w of [375, 768, 1440]) {
  const p = await browser.newPage({ viewport: { width: w, height: w < 500 ? 812 : 900 } });
  const errori = [];
  p.on('console', (m) => m.type() === 'error' && errori.push(m.text()));
  p.on('pageerror', (e) => errori.push(String(e)));
  await intercetta(p, []);
  const r = await p.goto(url, { waitUntil: 'networkidle' });
  ok(`${w}: risposta 200`, r.status() === 200);
  // Scorre tutta la pagina: immagini differite e osservatori partono
  await p.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      scrollTo(0, y);
      await new Promise((f) => setTimeout(f, 40));
    }
  });
  await p.waitForTimeout(300);
  ok(`${w}: nessuno scorrimento orizzontale`, (await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0);
  ok(`${w}: un solo H1`, (await p.locator('h1').count()) === 1);
  const contr = await p.evaluate(contrasti);
  ok(`${w}: contrasto AA dei testi nelle sezioni nuove`, contr.length === 0, contr.slice(0, 6).join(' | '));
  // Online le immagini differite partono durante lo scorrimento e possono non aver finito: si aspetta il caricamento
  // di ognuna (al massimo 10 s), poi si contano quelle mancanti
  const immagini = await p.evaluate(async () => {
    const tutte = [...document.images].filter((i) => !i.closest('dialog'));
    await Promise.all(tutte.filter((i) => !i.complete).map((i) => new Promise((f) => {
      i.addEventListener('load', f, { once: true });
      i.addEventListener('error', f, { once: true });
      setTimeout(f, 10000);
    })));
    return tutte.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src);
  });
  ok(`${w}: immagini caricate (logo, ritratti, SCLN)`, immagini.length === 0, immagini.join(', '));
  ok(`${w}: console pulita`, errori.length === 0, errori.join(' | '));
  await p.close();
}

// ---------- Contenuti, meta, menu, logo ----------
{
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(url);
  ok('title', (await p.title()) === 'INNOVALEX — Tu fai solo l’avvocato. Al resto ci pensa INNOVALEX');
  const desc = await p.getAttribute('meta[name="description"]', 'content');
  ok('meta description', desc?.startsWith('Dalla mail al pagamento, partendo dalla tua casella email.'), desc);
  ok('H1', (await p.textContent('h1')).trim() === 'Tu fai solo l’avvocato. Al resto ci pensa INNOVALEX.');
  const voci = await p.$$eval('nav[aria-label="Principale"] a', (a) => a.map((x) => [x.textContent.trim(), x.getAttribute('href')]));
  ok('menu: quattro voci', voci.length === 4 && voci.map((v) => v[0]).join('|') === 'Come funziona|I 3 pilastri|Studio di Roma|FAQ', JSON.stringify(voci));
  for (const [, h] of voci) ok(`ancora ${h}`, (await p.locator(h).count()) === 1);
  ok('pulsante del menu visibile', await p.locator('header [data-cta="menu-diagnosi"]').isVisible());
  ok('logo originale', (await p.getAttribute('header img', 'src')) === '/brand/innovalex-logo.svg');
  ok('favicon', (await p.getAttribute('link[rel="icon"]', 'href'))?.startsWith('/favicon.ico'));
  const testo = (await p.evaluate(() => document.body.innerText)).toLowerCase();
  for (const parola of ['gestional', 'timesheet', 'sotto il tuo controllo', 'scopri di più', 'discovery', '30 minuti', 'trenta minuti', 'sede fiscale'])
    ok(`nessun "${parola}"`, !testo.includes(parola));
  ok('scan_0042.pdf citato una volta sola nel testo', (testo.match(/scan_0042\.pdf diventa/g) || []).length === 1);
  const html = await (await p.request.get(url)).text();
  ok('nessun attributo di revisione', !/data-(aggiunto|modificato|uguale)/.test(html));
  ok('niente dopo </html>', html.trimEnd().endsWith('</html>'));
  ok('pulsante hero verso il video', (await p.getAttribute('[data-guarda-video]', 'href')) === '#come-funziona');
  await p.click('[data-guarda-video]');
  await p.waitForTimeout(400);
  const video = await p.evaluate(() => {
    const r = document.querySelector('[data-video-demo]').getBoundingClientRect();
    return r.top >= 0 && r.top < innerHeight;
  });
  ok('"Guarda come funziona" porta al video', video);
  await p.close();
}

// ---------- Ordine delle sezioni (Federico, 16/12/2026) ----------
{
  const p = await browser.newPage();
  await p.goto(url);
  const ordine = await p.$$eval('main > section[id]', (s) => s.map((x) => x.id).join(' '));
  ok('ordine: caso studio e calcolatore dopo il video', /come-funziona risultati calcolatore /.test(ordine), ordine);
  ok('ordine: Compliance, Chi siamo, form, Audit', /compliance chi-siamo contatti audit$/.test(ordine), ordine);
  // Seconda spec del 16/12: pulsanti per la Diagnosi solo nei punti chiave
  const conPulsante = await p.$$eval('main > section', (s) => s.filter((x) => [...x.querySelectorAll('a[href="#contatti"]')].some((a) => !a.closest('[hidden]'))).map((x) => x.id || x.className).join(' '));
  ok('pulsanti per la Diagnosi solo nei punti chiave', conPulsante === 'home calcolatore prima-dopo', conPulsante);
  ok('il calcolatore porta alla Diagnosi', (await p.getAttribute('.cr-pulsante', 'href')) === '#contatti');
  ok('logo SCLN nel caso studio', await p.locator('#risultati img[src="/clienti/scln-legal-network.webp"]').count() === 1);
  await p.close();
}

// ---------- Form della Diagnosi ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const inviati = [];
  await intercetta(p, inviati);
  // Cal.com: lo script vero non serve qui, basta la coda dei comandi dello snippet; si conta quando viene chiesto
  const chiamateCal = [];
  await p.route('https://app.cal.com/**', (r) => (chiamateCal.push(r.request().url()), r.fulfill({ contentType: 'text/javascript', body: '' })));
  await p.goto(url);
  const campi = await p.$$eval('#lead-form :is(input, select)', (c) => c.map((x) => x.name));
  ok('Diagnosi: sette campi (nome e cognome separati, studio, cellulare) più il consenso e la casella facoltativa per le email', campi.join(',') === 'firstName,lastName,studio,email,phone,teamSize,emailSystem,consenso,consensoEmail', campi.join(','));
  ok('Diagnosi: casella per le email non spuntata e non obbligatoria', !(await p.isChecked('#consensoEmail')) && !(await p.getAttribute('#consensoEmail', 'required')) && (await p.textContent('label:has(#consensoEmail)')).trim() === 'Acconsento a ricevere analisi personalizzate, casi studio e consigli via email.');
  ok('Diagnosi: opzioni dei professionisti', (await p.$$eval('#teamSize option', (o) => o.map((x) => x.value).filter(Boolean).join('|'))) === '1–3|4–10|11–20|20+');
  ok('Diagnosi: opzioni del sistema email', (await p.$$eval('#emailSystem option', (o) => o.map((x) => x.value).filter(Boolean).join('|'))) === 'Outlook / Microsoft 365|Gmail / Google Workspace|Altro IMAP / Webmail');
  await p.click('#lead-form button[type="submit"]');
  ok('Diagnosi: errori con il form vuoto', (await p.locator('#lead-form .mo-errore:visible').count()) === 8 && inviati.length === 0);
  ok('Diagnosi: nessuna chiamata a Cal.com prima dell’invio', chiamateCal.length === 0, chiamateCal.join(' '));
  ok('Diagnosi: fuoco sul primo campo sbagliato', (await p.evaluate(() => document.activeElement.id)) === 'firstName');
  await p.fill('#firstName', 'Prova');
  await p.fill('#lastName', 'Test');
  await p.fill('#email', 'prova@studio.it');
  await p.fill('#phone', '12');
  await p.selectOption('#teamSize', '4–10');
  await p.selectOption('#emailSystem', 'Gmail / Google Workspace');
  await p.check('#consenso');
  await p.click('#lead-form button[type="submit"]');
  ok('Diagnosi: nome dello studio obbligatorio', inviati.length === 0 && (await p.isVisible('#err-studio')) && (await p.evaluate(() => document.activeElement.id)) === 'studio');
  await p.fill('#studio', 'Studio Legale Bianchi');
  await p.click('#lead-form button[type="submit"]');
  ok('Diagnosi: cellulare troppo corto rifiutato', inviati.length === 0 && (await p.isVisible('#err-phone')) && (await p.evaluate(() => document.activeElement.id)) === 'phone');
  await p.fill('#phone', '+39 333 123 4567');
  await p.selectOption('#emailSystem', 'Gmail / Google Workspace');
  await p.check('#consenso');
  await p.fill('#email', 'avv.marino@tafmail.com');
  await p.click('#lead-form button[type="submit"]');
  await p.waitForFunction(() => document.querySelector('#err-email') && !document.querySelector('#err-email').hidden && document.activeElement?.id === 'email');
  ok('Diagnosi: indirizzo che non riceve mail, messaggio sotto l’email e dati nel form', (await p.textContent('#err-email')).trim() === NON_RAGGIUNGIBILE && (await p.inputValue('#firstName')) === 'Prova' && (await p.isHidden('[data-diagnosi-errore]')));
  await p.fill('#email', 'prova@studio.it');
  await p.check('#consensoEmail');
  ok('Diagnosi: corretto l’indirizzo torna il messaggio solito', (await p.isHidden('#err-email')) && (await p.textContent('#err-email')).trim() !== NON_RAGGIUNGIBILE);
  await p.click('#lead-form button[type="submit"]');
  await p.waitForSelector('[data-diagnosi-fatto]:not([hidden])');
  const d = inviati[0] ?? {};
  ok('Diagnosi: chiavi inviate', d.source === 'diagnosi' && d.emailSystem === 'Gmail / Google Workspace' && d.teamSize === '4–10' && d.name === 'Prova Test' && d.firstName === 'Prova' && d.lastName === 'Test' && d.email && d.phone === '+39 333 123 4567' && d.studio === 'Studio Legale Bianchi' && d.consensoEmail === true, JSON.stringify(d));
  // calcom.ts arriva con un import dinamico: online ci mette un attimo
  await p.waitForFunction(() => window.Cal?.ns?.innovalex?.q?.length, null, { timeout: 15000 }).catch(() => {});
  const cal = await p.evaluate(() => {
    const q = window.Cal?.ns?.innovalex?.q ?? [];
    const inline = [...q].map((a) => [...a]).find((a) => a[0] === 'inline')?.[1];
    return { titolo: document.querySelector('[data-diagnosi-fatto] .mo-fatto-titolo')?.textContent, inline, riserva: document.querySelector('[data-cal-pagina]')?.href };
  });
  ok('Diagnosi: dopo l’invio la riga del calendario', cal.titolo === 'Richiesta ricevuta. Scegli direttamente giorno e ora per i 20 minuti di Diagnosi:', cal.titolo);
  ok('Diagnosi: Cal.com caricato solo dopo l’invio, con nome, email e studio', chiamateCal.length === 1 && chiamateCal[0].endsWith('/embed/embed.js') && cal.inline?.calLink === 'federico-garau-innovalex/innovalex' && cal.inline?.config?.name === 'Prova Test' && cal.inline?.config?.email === 'prova@studio.it' && cal.inline?.config?.['Studio-legale'] === 'Studio Legale Bianchi', JSON.stringify({ chiamateCal, inline: cal.inline }));
  ok('Diagnosi: link di riserva a Cal.com con nome, email e studio', /^https:\/\/cal\.com\/federico-garau-innovalex\/innovalex\?name=Prova\+Test&email=prova%40studio\.it&Studio-legale=Studio\+Legale\+Bianchi$/.test(cal.riserva ?? ''), cal.riserva);
  ok('Diagnosi: conversione salvata', await p.evaluate(() => Boolean(localStorage.getItem('innovalex_converted_at'))));
  await ctx.close();
}

// ---------- Calcolo dettagliato (calcolatore): nome e cognome obbligatori dal 17/12/2026 ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const inviati = [];
  await p.route('**/api/roi-lead', async (r) => {
    if (await rifiutaDominio(r)) return;
    inviati.push(JSON.parse(r.request().postData() || '{}'));
    await r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"sent":true}' });
  });
  await p.goto(url);
  await p.locator('[data-campo="ore"]').fill('3');
  await p.waitForSelector('[data-analisi]:not([hidden])');
  await p.fill('#ca-email', 'calcolo@studio.it');
  await p.click('[data-analisi-form] button[type="submit"]');
  ok('Calcolo: senza nome e cognome non parte, fuoco sul nome', inviati.length === 0 && (await p.isVisible('#ca-errore')) && (await p.evaluate(() => document.activeElement.id)) === 'ca-nome');
  await p.fill('#ca-nome', 'Sara');
  await p.fill('#ca-cognome', 'Gialli');
  await p.click('[data-analisi-form] button[type="submit"]');
  ok('Calcolo: senza nome dello studio non parte, fuoco sullo studio', inviati.length === 0 && (await p.textContent('#ca-errore')).trim() === 'Scrivi il nome dello studio legale.' && (await p.evaluate(() => document.activeElement.id)) === 'ca-studio');
  await p.fill('#ca-studio', 'Studio Legale Gialli');
  ok('Calcolo: casella per le email non spuntata e non obbligatoria', !(await p.isChecked('[data-analisi-form] input[name="consensoEmail"]')) && !(await p.getAttribute('[data-analisi-form] input[name="consensoEmail"]', 'required')));
  await p.fill('#ca-email', 'avv.marino@tafmail.com');
  await p.click('[data-analisi-form] button[type="submit"]');
  await p.waitForFunction(() => document.activeElement?.id === 'ca-email' && !document.querySelector('#ca-errore').hidden);
  ok('Calcolo: indirizzo che non riceve mail, messaggio e fuoco sull’email', inviati.length === 0 && (await p.textContent('#ca-errore')).trim() === NON_RAGGIUNGIBILE && (await p.getAttribute('#ca-email', 'aria-invalid')) === 'true');
  await p.fill('#ca-email', 'calcolo@studio.it');
  await p.click('[data-analisi-form] button[type="submit"]');
  await p.waitForSelector('[data-analisi-fatto]:not([hidden])');
  ok('Calcolo: nome, cognome ed email inviati', inviati[0]?.firstName === 'Sara' && inviati[0]?.lastName === 'Gialli' && inviati[0]?.email === 'calcolo@studio.it' && inviati[0]?.studio === 'Studio Legale Gialli' && inviati[0]?.consensoEmail === false, JSON.stringify(inviati[0]));
  ok('Calcolo: con l’invio automatico la conferma dice che il calcolo è partito', (await p.textContent('[data-analisi-fatto] [data-inviato]')).startsWith('Ti abbiamo inviato il calcolo dettagliato'));
  await ctx.close();
}

// ---------- Fascia dell'Audit ----------
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 } });
  const p = await ctx.newPage();
  const inviati = [];
  await intercetta(p, inviati);
  await p.goto(url);
  const f = p.locator('#audit');
  await f.locator('button[type="submit"]').click();
  ok('Audit fascia: errori senza nome, cognome, email e consenso', (await f.locator('.audit-errore:visible').count()) === 4 && inviati.length === 0);
  ok('Audit fascia: fuoco sul nome', await p.evaluate(() => document.activeElement?.hasAttribute('data-audit-nome')));
  await f.locator('[data-audit-nome]').fill('Anna');
  await f.locator('[data-audit-cognome]').fill('Verdi');
  await f.locator('input[type="email"]').fill('avv.marino@tafmail.com');
  await f.locator('[data-audit-consenso]').check();
  await f.locator('button[type="submit"]').click();
  const errEmail = f.locator('input[type="email"]').evaluate((e) => e.getAttribute('aria-describedby'));
  await p.waitForFunction((id) => !document.getElementById(id).hidden, await errEmail);
  ok('Audit fascia: indirizzo che non riceve mail, messaggio e fuoco sull’email', inviati.length === 0 && (await p.textContent(`#${await errEmail}`)).trim() === NON_RAGGIUNGIBILE && (await p.evaluate(() => document.activeElement?.hasAttribute('data-audit-email'))) && (await f.locator('[data-audit-errore]').isHidden()));
  await f.locator('input[type="email"]').fill('audit@studio.it');
  await f.locator('button[type="submit"]').click();
  await p.waitForSelector('#audit [data-audit-fatto]:not([hidden])');
  ok('Audit fascia: source lead_magnet_footer, nome e cognome, senza la casella per le email', inviati[0]?.source === 'lead_magnet_footer' && inviati[0]?.email === 'audit@studio.it' && inviati[0]?.firstName === 'Anna' && inviati[0]?.lastName === 'Verdi' && inviati[0]?.name === 'Anna Verdi' && inviati[0]?.consensoEmail === false, JSON.stringify(inviati[0]));
  ok('Audit fascia: invito alla Diagnosi nella conferma', await p.locator('#audit [data-audit-fatto] a[href="#contatti"]').isVisible());
  ok('Audit fascia: senza invio automatico niente "inviato"', !(await p.locator('#audit [data-stato="inviato"]').isVisible()) && (await p.locator('#audit [data-stato="pdf"], #audit [data-stato="mano"]').filter({ visible: true }).count()) === 1);
  await ctx.close();

  // Errore del server: messaggio e email ancora nel form
  const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p2 = await ctx2.newPage();
  await intercetta(p2, [], 500);
  await p2.goto(url);
  await p2.fill('#audit [data-audit-nome]', 'Anna');
  await p2.fill('#audit [data-audit-cognome]', 'Verdi');
  await p2.fill('#audit input[type="email"]', 'audit@studio.it');
  await p2.check('#audit [data-audit-consenso]');
  await p2.click('#audit button[type="submit"]');
  await p2.waitForSelector('#audit [data-audit-errore]:not([hidden])');
  ok('Audit fascia: errore del server visibile, email conservata', (await p2.inputValue('#audit input[type="email"]')) === 'audit@studio.it');
  await ctx2.close();
}

// Con l'invio automatico attivo (sent: true) la conferma dice che l'Audit è partito
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.route('**/api/lead', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"sent":true}' }));
  await p.goto(url);
  await p.fill('#audit [data-audit-nome]', 'Anna');
  await p.fill('#audit [data-audit-cognome]', 'Verdi');
  await p.fill('#audit input[type="email"]', 'audit@studio.it');
  await p.check('#audit [data-audit-consenso]');
  await p.click('#audit button[type="submit"]');
  await p.waitForSelector('#audit [data-stato="inviato"]:not([hidden])');
  ok('Audit: conferma "in arrivo tra pochi secondi" solo con sent: true', (await p.innerText('#audit [data-stato="inviato"]')).includes('in arrivo tra pochi secondi'));
  await ctx.close();
}

// ---------- Finestra all'uscita (computer) ----------
const esci = (p) => p.evaluate(() => document.documentElement.dispatchEvent(new MouseEvent('mouseleave', { clientY: -1, bubbles: false })));
const aperta = (p) => p.evaluate(() => document.querySelector('[data-uscita]').open);
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const inviati = [];
  await intercetta(p, inviati);
  await p.clock.install();
  await p.goto(url);
  await esci(p);
  ok('Uscita: non prima di 12 secondi', !(await aperta(p)));
  await p.clock.fastForward(13000);
  await p.evaluate(() => document.documentElement.dispatchEvent(new MouseEvent('mouseleave', { clientY: 200 })));
  ok('Uscita: non se il mouse esce di lato o in basso', !(await aperta(p)));
  await esci(p);
  ok('Uscita: si apre dal bordo alto dopo 12 secondi', await aperta(p));
  const attr = await p.evaluate(() => { const d = document.querySelector('[data-uscita]'); return [d.getAttribute('role'), d.getAttribute('aria-modal')]; });
  ok('Uscita: role="dialog" e aria-modal', attr[0] === 'dialog' && attr[1] === 'true');
  ok('Uscita: data salvata', await p.evaluate(() => Boolean(localStorage.getItem('innovalex_exit_shown_at'))));
  ok('Uscita: fuoco sul nome', await p.evaluate(() => document.activeElement?.hasAttribute('data-audit-nome') && document.activeElement.closest('dialog')));
  for (let i = 0; i < 8; i++) await p.keyboard.press('Tab');
  ok('Uscita: il fuoco resta dentro', await p.evaluate(() => Boolean(document.activeElement.closest('dialog'))));
  await p.keyboard.press('Escape');
  ok('Uscita: si chiude con Esc', !(await aperta(p)));
  await esci(p);
  ok('Uscita: non riappare entro 7 giorni', !(await aperta(p)));

  // Clic fuori, X e "No grazie, chiudi": si azzera il limite a ogni prova
  for (const [nome, azione] of [
    ['clic fuori', () => p.mouse.click(10, 450)],
    ['X', () => p.click('.uscita-x')],
    ['No grazie, chiudi', () => p.click('.uscita-no')],
  ]) {
    await p.evaluate(() => localStorage.removeItem('innovalex_exit_shown_at'));
    await esci(p);
    await azione();
    ok(`Uscita: si chiude con ${nome}`, !(await aperta(p)));
  }

  // Invio dalla finestra
  await p.evaluate(() => localStorage.removeItem('innovalex_exit_shown_at'));
  await esci(p);
  await p.fill('[data-uscita] [data-audit-nome]', 'Luca');
  await p.fill('[data-uscita] [data-audit-cognome]', 'Neri');
  await p.fill('[data-uscita] input[type="email"]', 'uscita@studio.it');
  await p.check('[data-uscita] [data-audit-consenso]');
  await p.click('[data-uscita] button[type="submit"]');
  await p.waitForSelector('[data-uscita] [data-audit-fatto]:not([hidden])');
  ok('Uscita: source lead_magnet_exit_intent', inviati[0]?.source === 'lead_magnet_exit_intent' && inviati[0]?.name === 'Luca Neri', JSON.stringify(inviati[0]));
  await p.click('[data-uscita] [data-audit-fatto] a[href="#contatti"]');
  ok('Uscita: l’invito alla Diagnosi chiude la finestra', !(await aperta(p)));

  // Dopo una conversione non compare più, nemmeno passata la settimana
  await p.evaluate(() => localStorage.removeItem('innovalex_exit_shown_at'));
  await p.reload();
  await p.clock.fastForward(13000);
  await esci(p);
  ok('Uscita: mai dopo una conversione', !(await aperta(p)));
  await ctx.close();
}

// ---------- Barra su telefono ----------
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  await intercetta(p, []);
  await p.goto(url);
  await esci(p);
  ok('Telefono: nessuna finestra all’uscita', !(await aperta(p)));
  const vista = () => p.locator('[data-barra-audit]').isVisible();
  await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight * 0.4));
  await p.waitForTimeout(200);
  ok('Telefono: niente barra prima del 65%', !(await vista()));
  await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight * 0.66));
  await p.waitForTimeout(300);
  ok('Telefono: barra dopo il 65%', await vista());
  await p.click('[data-barra-chiudi]');
  ok('Telefono: la X chiude la barra', !(await vista()));
  await p.reload();
  await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight * 0.7));
  await p.waitForTimeout(300);
  ok('Telefono: la barra non torna entro 7 giorni', !(await vista()));
  await ctx.close();
}

await browser.close();
const falliti = esiti.filter((e) => !e.vero);
for (const e of esiti) console.log(`${e.vero ? 'ok  ' : 'NO  '} ${e.nome}${!e.vero && e.dettaglio ? ` (${e.dettaglio})` : ''}`);
console.log(`\n${esiti.length - falliti.length}/${esiti.length} prove superate`);
process.exit(falliti.length ? 1 : 0);
