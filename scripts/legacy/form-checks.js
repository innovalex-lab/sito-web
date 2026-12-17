const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '../..');
const publicDir = path.join(root, 'public');
const assetsDir = path.join(publicDir, 'assets');
const baseUrl = 'http://sito.test/';
const contentTypes = {
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif'
};
const expectedKeys = [
  'name', 'studio', 'email', 'phone', 'role', 'teamSize', 'dailyEmailVolume', 'currentTools',
  'urgentProblem', 'hoursPerDay', 'lawyers', 'hourlyRate', 'selectedFeatures',
  'estimatedAnnualValue', 'estimatedMonthlyHours', 'sourceCta', 'timestamp'
];
const okBody = JSON.stringify({ ok: true, taskId: 'task-prova' });

// Le pagine sono servite dalla route: nessuna richiesta esce verso la rete o verso le API vere.
const openPage = async (browser, viewport, leadHandler) => {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const calls = [];
  const problems = [];
  page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`console: ${message.text()}`);
  });
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.host !== 'sito.test') return route.fulfill({ status: 200, contentType: 'text/css', body: '' });
    if (url.pathname === '/') {
      return route.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.join(__dirname, 'index.html')) });
    }
    if (url.pathname === '/api/lead') {
      calls.push(route.request().postDataJSON());
      return leadHandler(route);
    }
    const file = path.resolve(publicDir, `.${decodeURIComponent(url.pathname)}`);
    if (file.startsWith(assetsDir + path.sep) && fs.existsSync(file)) {
      return route.fulfill({
        contentType: contentTypes[path.extname(file)] || 'application/octet-stream',
        body: fs.readFileSync(file)
      });
    }
    return route.fulfill({ status: 404, body: '' });
  });
  await page.goto(baseUrl, { waitUntil: 'load' });
  return { context, page, calls, problems };
};

const fillForm = async (page) => {
  await page.locator('#lead-form').scrollIntoViewIfNeeded();
  await page.fill('#name', 'Prova Nome');
  await page.fill('#studio', 'Studio Prova');
  await page.fill('#email', 'prova@example.com');
  await page.fill('#phone', '3330000000');
  await page.selectOption('#role', { index: 1 });
  await page.selectOption('#teamSize', { index: 1 });
  await page.click('#urgentProblemToggle');
  await page.locator('input[name="urgentProblem"]').first().check({ force: true });
  await page.click('#site-header', { position: { x: 1, y: 1 } }).catch(() => {});
  await page.fill('#dailyEmailVolume', '10');
  await page.fill('#currentTools', 'Outlook');
};

const submit = (page) => page.locator('#lead-form button[type="submit"]').click();
const jsonRoute = (status, body) => (route) => route.fulfill({ status, contentType: 'application/json', body });

const browserChecks = async (browser) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const { context, page, calls, problems } = await openPage(browser, viewport, jsonRoute(200, okBody));
    await fillForm(page);
    await submit(page);
    await page.locator('#thank-you-modal').waitFor({ state: 'visible' });
    assert.strictEqual(calls.length, 1, 'una sola chiamata');
    assert.deepStrictEqual(Object.keys(calls[0]).sort(), [...expectedKeys].sort(), 'campi del corpo');
    assert.strictEqual(calls[0].name, 'Prova Nome');
    assert.strictEqual(calls[0].studio, 'Studio Prova');
    assert.strictEqual(calls[0].email, 'prova@example.com');
    assert.ok(calls[0].urgentProblem, 'priorità presente');
    assert.strictEqual(await page.locator('#form-success').textContent(), 'Richiesta inviata correttamente.');
    assert.deepStrictEqual(problems, [], `console pulita a ${viewport.width} px`);
    await context.close();
  }

  const failures = [
    ['risposta 500', jsonRoute(500, JSON.stringify({ ok: false, error: 'errore simulato' }))],
    ['risposta 200 con ok false', jsonRoute(200, JSON.stringify({ ok: false }))],
    ['risposta non JSON', (route) => route.fulfill({ status: 502, contentType: 'text/html', body: 'errore' })],
    ['rete assente', (route) => route.abort('failed')]
  ];
  for (const [label, handler] of failures) {
    const { context, page } = await openPage(browser, { width: 1440, height: 900 }, handler);
    await fillForm(page);
    await submit(page);
    await page.locator('#form-error').waitFor({ state: 'visible' });
    assert.match(await page.locator('#form-error').textContent(), /federico\.garau@innovalexai\.it/, label);
    assert.strictEqual(await page.inputValue('#name'), 'Prova Nome', `${label}: dati nel form`);
    assert.strictEqual(await page.inputValue('#email'), 'prova@example.com', `${label}: dati nel form`);
    assert.ok(await page.locator('input[name="urgentProblem"]').first().isChecked(), `${label}: priorità nel form`);
    assert.strictEqual(await page.locator('#thank-you-modal').isVisible(), false, `${label}: nessun falso successo`);
    assert.strictEqual(await page.locator('#form-success').isVisible(), false, `${label}: nessun falso successo`);
    assert.strictEqual(await page.locator('#lead-form button[type="submit"]').isDisabled(), false, `${label}: si può riprovare`);
    await context.close();
  }

  let release;
  const held = new Promise((resolve) => { release = resolve; });
  const slow = await openPage(browser, { width: 1440, height: 900 }, async (route) => {
    await held;
    await route.fulfill({ status: 200, contentType: 'application/json', body: okBody });
  });
  await fillForm(slow.page);
  await slow.page.locator('#lead-form button[type="submit"]').dblclick();
  await slow.page.evaluate(() => {
    const leadForm = document.getElementById('lead-form');
    leadForm.requestSubmit();
    leadForm.requestSubmit();
  });
  await slow.page.waitForTimeout(250);
  assert.strictEqual(await slow.page.locator('#lead-form button[type="submit"]').isDisabled(), true, 'pulsante disattivato durante l\'invio');
  release();
  await slow.page.locator('#thank-you-modal').waitFor({ state: 'visible' });
  assert.strictEqual(slow.calls.length, 1, 'doppio clic: una sola chiamata');
  await slow.context.close();
};

// Il DNS non si interroga nelle prove: irraggiungibili solo gli indirizzi @tafmail.com (api/_email.js, emailRaggiungibile)
const posta = require('../../api/_email.js');
const callApi = async (fetchStub, env = {}, body = { name: 'Nome', studio: 'Studio', email: 'a@example.com', phone: '333' }, api = 'lead') => {
  const savedDns = posta.emailRaggiungibile;
  posta.emailRaggiungibile = async (e) => !String(e).endsWith('@tafmail.com');
  const names = ['CLICKUP_TOKEN', 'CLICKUP_LIST_ID', 'CLICKUP_STATUS', 'RESEND_API_KEY', 'RESEND_FROM_EMAIL', 'ROI_LEAD_NOTIFY_EMAIL',
    'BREVO_API_KEY', 'BREVO_LIST_AUDIT', 'BREVO_LIST_DIAGNOSI', 'BREVO_SENDER_EMAIL', 'BREVO_SENDER_NAME', 'BREVO_REPLY_TO', 'LEAD_MAGNET_PDF_URL'];
  const savedEnv = Object.fromEntries(names.map((key) => [key, process.env[key]]));
  const savedFetch = global.fetch;
  const savedError = console.error;
  const logged = [];
  names.forEach((key) => delete process.env[key]);
  Object.assign(process.env, { CLICKUP_TOKEN: 'finto', CLICKUP_LIST_ID: 'lista', RESEND_API_KEY: 'finta' }, env);
  Object.keys(env).filter((key) => env[key] === undefined).forEach((key) => delete process.env[key]);
  const requests = [];
  global.fetch = async (url, options) => {
    const request = { url: String(url), body: JSON.parse(options.body) };
    requests.push(request);
    return fetchStub(request);
  };
  console.error = (...args) => logged.push(args);
  const result = {};
  const res = {
    status(code) { result.status = code; return this; },
    json(payload) { result.body = payload; return this; }
  };
  try {
    await require(`../../api/${api}.js`)({ method: 'POST', body }, res);
  } finally {
    posta.emailRaggiungibile = savedDns;
    global.fetch = savedFetch;
    console.error = savedError;
    names.forEach((key) => {
      if (savedEnv[key] === undefined) delete process.env[key];
      else process.env[key] = savedEnv[key];
    });
  }
  return { ...result, requests, logged, mails: requests.filter((r) => r.url.includes('resend')) };
};

const reply = (status, body) => new Response(JSON.stringify(body), { status });
const isMail = (request) => request.url.includes('resend');

const apiChecks = async () => {
  let r = await callApi((q) => (isMail(q) ? reply(200, { id: 'm' }) : reply(200, { id: 'task-1' })));
  assert.strictEqual(r.status, 200);
  assert.deepStrictEqual([r.body.ok, r.body.taskId, r.body.notified], [true, 'task-1', true]);
  assert.strictEqual(r.mails.length, 1);
  assert.ok(r.mails[0].body.subject.startsWith('[Diagnosi] '));
  assert.deepStrictEqual(r.mails[0].body.to, ['federico.garau@innovalexai.it']);
  assert.match(r.mails[0].body.text, /Email: a@example\.com/);
  assert.doesNotMatch(r.requests[0].body.description, /Fatturato/);

  r = await callApi((q) => (isMail(q) ? reply(200, { id: 'm' }) : reply(500, { err: 'giu' })), { CLICKUP_STATUS: 'stato' });
  assert.strictEqual(r.status, 200);
  assert.deepStrictEqual(r.body, { ok: true, fallback: 'email' });
  assert.ok(r.mails[0].body.subject.startsWith('[Diagnosi Fallback] '));
  assert.match(r.mails[0].body.text, /Errore ClickUp: .*giu/);

  r = await callApi((q) => { if (isMail(q)) return reply(200, { id: 'm' }); throw new Error('rete giu'); });
  assert.deepStrictEqual(r.body, { ok: true, fallback: 'email' });

  r = await callApi((q) => reply(200, { id: 'm' }), { CLICKUP_TOKEN: undefined });
  assert.deepStrictEqual(r.body, { ok: true, fallback: 'email' });
  assert.strictEqual(r.requests.length, 1);

  r = await callApi(() => reply(500, { err: 'giu' }));
  assert.strictEqual(r.status, 500);
  assert.strictEqual(r.body.ok, false);
  assert.ok(r.logged.length > 0, 'errore nei log');

  r = await callApi((q) => { if (isMail(q)) throw new Error('mail giu'); return reply(500, { err: 'giu' }); });
  assert.strictEqual(r.status, 500);
  assert.strictEqual(r.body.ok, false);

  r = await callApi((q) => { if (isMail(q)) throw new Error('mail giu'); return reply(200, { id: 'task-2' }); });
  assert.strictEqual(r.status, 200);
  assert.deepStrictEqual([r.body.ok, r.body.taskId, r.body.notified], [true, 'task-2', false]);

  r = await callApi(() => { throw new Error('non deve chiamare'); }, {}, { name: 'Solo nome' });
  assert.strictEqual(r.status, 400);
  assert.strictEqual(r.requests.length, 0);

  // Dal 17/12/2026: dominio che non riceve mail, e Audit senza nome
  r = await callApi(() => { throw new Error('non deve chiamare'); }, {}, { firstName: 'Avv', lastName: 'Marino', email: 'avv.marino@tafmail.com', source: 'lead_magnet_footer' });
  assert.deepStrictEqual([r.status, r.body.error, r.requests.length], [400, 'email_non_raggiungibile', 0]);
  r = await callApi(() => { throw new Error('non deve chiamare'); }, {}, { email: 'a@example.com', source: 'lead_magnet_footer' });
  assert.deepStrictEqual([r.status, r.requests.length], [400, 0]);
  await brevoChecks();
  await calcoloChecks();
};

// Calcolo dettagliato (api/roi-lead.js, dal 17/12/2026): lista 5, mail con il PDF, nome e cognome obbligatori
const richiestaCalcolo = {
  firstName: 'sara', lastName: 'Gialli', studio: 'Studio Legale Gialli', email: 's@example.com', consensoEmail: true,
  ore_giorno: '1.5', tariffa_oraria: '150', numero_avvocati: '5',
  modulo_simulato: 'VISIBILITÀ ECONOMICA, ORDINE OPERATIVO, GOVERNANCE OPERATIVA',
  valore_annuale_calcolato: '86.625 €', ore_mese_recuperate: '48h', risparmio_mensile: '7.219 €', source: 'calcolatore_roi'
};
const calcoloChecks = async () => {
  const ok = (q) => (q.url.includes('clickup') ? reply(200, { id: 'task-r' }) : reply(201, { id: 1, messageId: 'm' }));
  let r = await callApi(ok, conBrevo, richiestaCalcolo, 'roi-lead');
  assert.deepStrictEqual([r.status, r.body.ok, r.body.taskId, r.body.notified, r.body.sent], [200, true, 'task-r', true, true]);
  assert.deepStrictEqual(r.requests.find((q) => isBrevo(q, '/contacts')).body,
    { email: 's@example.com', attributes: { NOME: 'Sara', COGNOME: 'Gialli', STUDIO: 'Studio Legale Gialli', CONSENSO_EMAIL: true }, listIds: [5], updateEnabled: true });
  const mail = r.requests.find((q) => isBrevo(q, '/smtp/email') && q.body.to[0].email === 's@example.com');
  assert.strictEqual(mail.body.subject, 'Sara, il calcolo per il tuo studio');
  assert.match(mail.body.htmlContent, /48,1 h/);
  assert.match(mail.body.htmlContent, /86\.625\s€/);
  assert.match(mail.body.htmlContent, /Documenti e scadenze/);
  assert.match(mail.body.htmlContent, /per <b>Studio Legale Gialli<\/b>/);
  assert.match(mail.body.textContent, /1,5 h al giorno × 220 giorni × 5 avvocati × 35% × 150\s€\/h = 86\.625\s€/);
  assert.strictEqual(mail.body.attachment.length, 1);
  assert.strictEqual(Buffer.from(mail.body.attachment[0].content, 'base64').subarray(0, 5).toString(), '%PDF-');
  assert.strictEqual(mail.body.attachment[0].name, 'INNOVALEX - Calcolo - Studio Legale Gialli.pdf');
  const avviso = r.requests.find((q) => isBrevo(q, '/smtp/email') && q.body.to[0].email === 'federico.garau@innovalexai.it');
  assert.ok(avviso.body.subject.startsWith('[ROI Lead] Studio Legale Gialli | sara Gialli | s@example.com'), avviso.body.subject);
  assert.deepStrictEqual(avviso.body.replyTo, { email: 's@example.com', name: 'sara Gialli' });
  const task = r.requests.find((q) => q.url.includes('clickup')).body;
  assert.match(task.description, /Nome: sara\nCognome: Gialli\nStudio: Studio Legale Gialli/);
  assert.match(task.description, /Consenso a ricevere analisi, casi studio e consigli via email: sì/);
  assert.match(task.description, /Invio automatico del calcolo con il PDF: sì, con Brevo/);

  // Senza nome o cognome, o con un dominio che non riceve mail: niente
  for (const body of [{ ...richiestaCalcolo, firstName: '' }, { ...richiestaCalcolo, lastName: ' ' }, { ...richiestaCalcolo, studio: '' }]) {
    r = await callApi(() => { throw new Error('non deve chiamare'); }, conBrevo, body, 'roi-lead');
    assert.deepStrictEqual([r.status, r.requests.length], [400, 0]);
  }
  r = await callApi(() => { throw new Error('non deve chiamare'); }, conBrevo, { ...richiestaCalcolo, email: 'avv.marino@tafmail.com' }, 'roi-lead');
  assert.deepStrictEqual([r.status, r.body.error, r.requests.length], [400, 'email_non_raggiungibile', 0]);

  // Moduli mancanti: niente calcolo né PDF, ma la richiesta arriva (contatto e avviso)
  r = await callApi(ok, conBrevo, { ...richiestaCalcolo, modulo_simulato: '-' }, 'roi-lead');
  assert.deepStrictEqual([r.body.ok, r.body.sent], [true, false]);
  assert.strictEqual(r.requests.filter((q) => isBrevo(q, '/smtp/email')).length, 1, 'solo l\'avviso');

  // Senza Brevo: avviso con Resend come prima, calcolo da mandare a mano
  r = await callApi((q) => (isMail(q) ? reply(200, { id: 'm' }) : reply(200, { id: 'task-s' })), {}, richiestaCalcolo, 'roi-lead');
  assert.deepStrictEqual([r.body.ok, r.body.notified, r.body.sent, r.mails.length], [true, true, false, 1]);
  assert.match(r.mails[0].body.text, /Invio automatico del calcolo con il PDF: no, da mandare a mano/);

  // ClickUp giù e avviso fallito, ma contatto su Brevo e calcolo inviato
  r = await callApi((q) => (q.url.includes('clickup') || (isBrevo(q, '/smtp/email') && q.body.to[0].email === 'federico.garau@innovalexai.it')
    ? reply(500, { err: 'giu' }) : reply(201, { id: 1 })), conBrevo, richiestaCalcolo, 'roi-lead');
  assert.deepStrictEqual(r.body, { ok: true, fallback: 'brevo', sent: true });
};

// Brevo (dal 17/12/2026, api/_email.js): liste 3 (Audit) e 4 (Diagnosi), mail 1 dell'Audit, avvisi a Federico
const isBrevo = (request, percorso) => request.url === `https://api.brevo.com/v3${percorso}`;
const conBrevo = { BREVO_API_KEY: 'finta-brevo', RESEND_API_KEY: undefined };
const richiestaAudit = { firstName: 'anna', lastName: 'VERDI', email: 'Anna@Example.com', consenso: true, source: 'lead_magnet_landing', page: '/audit' };

const brevoChecks = async () => {
  const ok = (q) => (q.url.includes('clickup') ? reply(200, { id: 'task-b' }) : reply(201, { id: 1, messageId: 'm' }));

  let r = await callApi(ok, conBrevo, richiestaAudit);
  assert.strictEqual(r.status, 200);
  assert.deepStrictEqual([r.body.ok, r.body.taskId, r.body.notified, r.body.sent], [true, 'task-b', true, true]);
  assert.strictEqual(r.mails.length, 0, 'con Brevo niente Resend');
  const contatto = r.requests.find((q) => isBrevo(q, '/contacts'));
  assert.deepStrictEqual(contatto.body, { email: 'anna@example.com', attributes: { NOME: 'Anna', COGNOME: 'Verdi' }, listIds: [3], updateEnabled: true });
  const invii = r.requests.filter((q) => isBrevo(q, '/smtp/email'));
  assert.strictEqual(invii.length, 2, 'mail 1 dell\'Audit e avviso');
  const mail1 = invii.find((q) => q.body.to[0].email === 'Anna@Example.com');
  assert.deepStrictEqual(mail1.body.sender, { name: 'INNOVALEX', email: 'federico@mail.innovalexai.it' });
  assert.deepStrictEqual(mail1.body.replyTo, { name: 'INNOVALEX', email: 'info@innovalexai.it' });
  assert.strictEqual(mail1.body.subject, 'Anna, ecco L’Audit delle 18:30');
  assert.match(mail1.body.htmlContent, /Buongiorno Anna,/);
  assert.match(mail1.body.htmlContent, /href="https:\/\/www\.innovalexai\.it\/audit\/innovalex-audit-18-30\.pdf"/);
  assert.match(mail1.body.htmlContent, /href="https:\/\/www\.innovalexai\.it\/video\?utm_source=brevo/);
  assert.match(mail1.body.textContent, /https:\/\/www\.innovalexai\.it\/audit\/innovalex-audit-18-30\.pdf/);
  assert.doesNotMatch(mail1.body.htmlContent + mail1.body.textContent, /\b(ti mando|ti scrivo|rispondimi|lo leggo io)\b/i, 'sempre al plurale');
  const avviso = invii.find((q) => q.body.to[0].email === 'federico.garau@innovalexai.it');
  assert.ok(avviso.body.subject.startsWith('[Audit 18:30] '));
  assert.deepStrictEqual(avviso.body.replyTo, { email: 'Anna@Example.com', name: 'anna VERDI' });
  assert.match(avviso.body.textContent, /Invio automatico del PDF: sì, con Brevo/);
  assert.match(r.requests.find((q) => q.url.includes('clickup')).body.description, /Invio automatico del PDF: sì, con Brevo/);

  assert.match(mail1.body.textContent, /hai chiesto L’Audit delle 18:30 su innovalexai\.it\.\nINNOVALEX/, 'senza la casella: niente promessa di altre mail');
  assert.match(r.requests.find((q) => q.url.includes('clickup')).body.description, /Consenso a ricevere analisi, casi studio e consigli via email: no/);

  // Con la casella facoltativa: CONSENSO_EMAIL su Brevo, il piè della mail lo dice
  r = await callApi(ok, conBrevo, { ...richiestaAudit, consensoEmail: true });
  assert.deepStrictEqual(r.requests.find((q) => isBrevo(q, '/contacts')).body.attributes, { NOME: 'Anna', COGNOME: 'Verdi', CONSENSO_EMAIL: true });
  assert.match(r.requests.find((q) => q.body.to?.[0].email === 'Anna@Example.com').body.textContent, /Hai scelto di ricevere anche analisi, casi studio e consigli via email/);
  assert.match(r.requests.find((q) => q.url.includes('clickup')).body.description, /Consenso a ricevere analisi, casi studio e consigli via email: sì/);
  // Solo un sì vero: "true" come testo non vale
  r = await callApi(ok, conBrevo, { ...richiestaAudit, consensoEmail: 'true' });
  assert.ok(!('CONSENSO_EMAIL' in r.requests.find((q) => isBrevo(q, '/contacts')).body.attributes));

  // Attributi non ancora creati su Brevo (400): il contatto si salva di nuovo con NOME e COGNOME
  let tentativi = 0;
  r = await callApi((q) => {
    if (isBrevo(q, '/contacts') && tentativi++ === 0) return reply(400, { code: 'invalid_parameter', message: 'Attribute not found' });
    return ok(q);
  }, conBrevo, { ...richiestaAudit, consensoEmail: true });
  const salvataggi = r.requests.filter((q) => isBrevo(q, '/contacts'));
  assert.deepStrictEqual(salvataggi.map((q) => q.body.attributes), [{ NOME: 'Anna', COGNOME: 'Verdi', CONSENSO_EMAIL: true }, { NOME: 'Anna', COGNOME: 'Verdi' }]);
  assert.deepStrictEqual([r.body.ok, r.body.sent], [true, true]);

  // Nome con le maiuscole giuste: resta com'è. Nome con caratteri HTML: niente HTML nella mail.
  r = await callApi(ok, conBrevo, { ...richiestaAudit, firstName: 'Maria Grazia', lastName: 'De Luca' });
  assert.deepStrictEqual(r.requests.find((q) => isBrevo(q, '/contacts')).body.attributes, { NOME: 'Maria Grazia', COGNOME: 'De Luca' });
  r = await callApi(ok, conBrevo, { ...richiestaAudit, firstName: '<b>x</b>' });
  assert.doesNotMatch(r.requests.find((q) => q.body.to?.[0].email === 'Anna@Example.com').body.htmlContent, /<b>x<\/b>/);

  // Diagnosi: lista 4, nessuna mail a chi ha compilato il form, avviso con Brevo
  r = await callApi(ok, conBrevo, { firstName: 'Luca', lastName: 'Neri', studio: 'Studio Neri', email: 'l@example.com', phone: '333', source: 'diagnosi' });
  assert.deepStrictEqual([r.body.ok, r.body.notified, 'sent' in r.body], [true, true, false]);
  assert.deepStrictEqual(r.requests.find((q) => isBrevo(q, '/contacts')).body.listIds, [4]);
  assert.deepStrictEqual(r.requests.find((q) => isBrevo(q, '/contacts')).body.attributes, { NOME: 'Luca', COGNOME: 'Neri', STUDIO: 'Studio Neri' });
  const inviiDiagnosi = r.requests.filter((q) => isBrevo(q, '/smtp/email'));
  assert.deepStrictEqual(inviiDiagnosi.map((q) => q.body.to[0].email), ['federico.garau@innovalexai.it']);
  assert.ok(inviiDiagnosi[0].body.subject.startsWith('[Diagnosi] Studio Neri | Luca Neri'));

  // Liste da variabili d'ambiente
  r = await callApi(ok, { ...conBrevo, BREVO_LIST_AUDIT: '9' }, richiestaAudit);
  assert.deepStrictEqual(r.requests.find((q) => isBrevo(q, '/contacts')).body.listIds, [9]);

  // Brevo rifiuta la mail 1: la richiesta va comunque, sent false, errore nei log
  r = await callApi((q) => (isBrevo(q, '/smtp/email') && q.body.to[0].email !== 'federico.garau@innovalexai.it' ? reply(400, { code: 'invalid_parameter' })
    : ok(q)), conBrevo, richiestaAudit);
  assert.deepStrictEqual([r.status, r.body.ok, r.body.sent], [200, true, false]);
  assert.ok(r.logged.some((riga) => riga[0] === 'Audit email error:'), 'errore della mail nei log');

  // Brevo irraggiungibile: la richiesta va comunque (ClickUp), sent false
  r = await callApi((q) => { if (q.url.includes('brevo')) throw new Error('brevo giu'); return reply(200, { id: 'task-c' }); }, conBrevo, richiestaAudit);
  assert.deepStrictEqual([r.status, r.body.ok, r.body.taskId, r.body.sent, r.body.notified], [200, true, 'task-c', false, false]);

  // ClickUp giù: avviso di riserva con Brevo, e la mail 1 parte lo stesso
  r = await callApi((q) => (q.url.includes('clickup') ? reply(500, { err: 'giu' }) : reply(201, { messageId: 'm' })), conBrevo, richiestaAudit);
  assert.deepStrictEqual(r.body, { ok: true, fallback: 'email', sent: true });
  assert.ok(r.requests.some((q) => isBrevo(q, '/smtp/email') && q.body.subject.startsWith('[Audit 18:30 Fallback] ')));

  // ClickUp giù e avviso fallito, ma il contatto è su Brevo: richiesta salva
  r = await callApi((q) => (q.url.includes('clickup') || (isBrevo(q, '/smtp/email') && q.body.to[0].email === 'federico.garau@innovalexai.it')
    ? reply(500, { err: 'giu' }) : reply(201, { id: 1 })), conBrevo, richiestaAudit);
  assert.deepStrictEqual(r.body, { ok: true, fallback: 'brevo', sent: true });

  // Senza BREVO_API_KEY nessuna chiamata a Brevo e l'Audit non risulta inviato (si manda a mano)
  r = await callApi((q) => (isMail(q) ? reply(200, { id: 'm' }) : reply(200, { id: 'task-d' })), {}, richiestaAudit);
  assert.strictEqual(r.requests.filter((q) => q.url.includes('brevo')).length, 0);
  assert.strictEqual(r.body.sent, false);
};

(async () => {
  await apiChecks();
  const browser = await chromium.launch();
  try {
    await browserChecks(browser);
  } finally {
    await browser.close();
  }
  console.log('Form checks passed: invio, errori, doppio clic, 1440 e 390 px, api/lead.');
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
