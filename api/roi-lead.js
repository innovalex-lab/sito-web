// Richiesta del calcolo dettagliato dal calcolatore della home (source "calcolatore_roi").
// Task su ClickUp (lista CLICKUP_ROI_LIST_ID, se no CLICKUP_LIST_ID; stato CLICKUP_ROI_STATUS, se no "LEAD FORM"),
// avviso a Federico, e se ClickUp non risponde l'avviso fa da riserva.
// Dal 17/12/2026 (Federico): nome e cognome obbligatori, l'indirizzo deve poter ricevere mail (api/_email.js), e con
// BREVO_API_KEY il contatto va nella lista 5 "Calcolo" di Brevo e riceve subito la mail con il calcolo modulo per
// modulo e il PDF personalizzato in allegato (api/_calcolo.js). Prima il calcolo non partiva mai e l'avviso a Federico
// nemmeno (Resend non era attivo): le richieste restavano solo su ClickUp.
// Variabili d'ambiente: CLICKUP_TOKEN, CLICKUP_ROI_LIST_ID o CLICKUP_LIST_ID, CLICKUP_ROI_STATUS, BREVO_API_KEY (e le
// facoltative in api/_email.js), ROI_LEAD_NOTIFY_EMAIL, RESEND_API_KEY e RESEND_FROM_EMAIL (avvisi, solo senza Brevo).
const posta = require('./_email.js');
const { calcolaDettaglio, pdfCalcolo, mailCalcolo } = require('./_calcolo.js');

const pulisci = (v, max = 100) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
const emailValida = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
// "INNOVALEX - Calcolo - Studio Legale Rossi.pdf": solo caratteri sicuri nei nomi dei file
const nomeFile = (studio) => `INNOVALEX - Calcolo - ${studio.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w .&'-]+/g, '').replace(/\s+/g, ' ').trim().slice(0, 60) || 'il tuo studio'}.pdf`;

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  } catch {
    return res.status(400).json({ ok: false, error: 'Invalid JSON' });
  }

  const token = process.env.CLICKUP_TOKEN;
  const listId = process.env.CLICKUP_ROI_LIST_ID || process.env.CLICKUP_LIST_ID;
  const status = process.env.CLICKUP_ROI_STATUS || 'LEAD FORM';
  const resendKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.ROI_LEAD_NOTIFY_EMAIL || 'federico.garau@innovalexai.it';
  const resendFrom = process.env.RESEND_FROM_EMAIL || 'INNOVALEX <onboarding@resend.dev>';

  const {
    ore_giorno,
    tariffa_oraria,
    numero_avvocati,
    modulo_simulato,
    valore_annuale_calcolato,
    ore_mese_recuperate,
    risparmio_mensile,
    source,
    timestamp
  } = body;
  const firstName = pulisci(body.firstName);
  const lastName = pulisci(body.lastName);
  const studio = pulisci(body.studio, 150);
  const email = pulisci(body.email, 254);
  // Casella facoltativa per le email (dal 17/12/2026): solo un sì esplicito
  const consensoEmail = body.consensoEmail === true;

  // Nome dello studio obbligatorio dal 17/12/2026 (personalizza PDF e mail)
  if (!firstName || !lastName || !studio || !emailValida(email)) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' });
  }
  if (!(await posta.emailRaggiungibile(email))) {
    return res.status(400).json({ ok: false, error: 'email_non_raggiungibile' });
  }

  const nome = `${firstName} ${lastName}`;
  const primoNome = posta.nomeProprio(firstName);
  const calcolo = calcolaDettaglio(body);
  const createdAt = timestamp || new Date().toISOString();

  // Brevo subito, insieme a ClickUp: contatto nella lista 5 e mail con il calcolo e il PDF. Un errore qui non fa
  // fallire la richiesta: resta il task e l'avviso, e il calcolo si può mandare a mano.
  const brevo = posta.brevoAttivo() ? (async () => {
    const invia = async () => {
      if (!calcolo) return { ok: false, skipped: true };
      const pdf = await pdfCalcolo(calcolo, { nome: `${primoNome} ${posta.nomeProprio(lastName)}`, studio });
      const mail = mailCalcolo(calcolo, { nome: primoNome, studio });
      return posta.mandaMail({
        a: email,
        nome,
        oggetto: mail.oggetto,
        html: mail.html,
        testo: mail.testo,
        etichette: ['calcolo'],
        allegati: [{ name: nomeFile(studio), content: Buffer.from(pdf).toString('base64') }]
      });
    };
    const [contatto, inviato] = await Promise.all([
      posta.salvaContatto({ email, nome: firstName, cognome: lastName, studio, consensoEmail, lista: 'calcolo' }),
      invia().catch((error) => ({ ok: false, error: String(error) }))
    ]);
    if (!contatto.ok) console.error('Brevo contact error:', contatto.data || contatto.error);
    if (!inviato.ok && !inviato.skipped) console.error('Calcolo email error:', inviato.data || inviato.error);
    return { contatto, inviato };
  })() : Promise.resolve(null);

  const automatico = posta.brevoAttivo() && calcolo;
  const righe = [
    `Nome: ${firstName}`,
    `Cognome: ${lastName}`,
    `Studio: ${studio}`,
    `Email: ${email}`,
    `Ore/giorno perse: ${ore_giorno || '-'}`,
    `Tariffa oraria: ${tariffa_oraria ? `€${tariffa_oraria}` : '-'}`,
    `Numero avvocati: ${numero_avvocati || '-'}`,
    `Modulo simulato: ${modulo_simulato || '-'}`,
    `Valore annuale calcolato: ${valore_annuale_calcolato || '-'}`,
    `Ore/mese recuperate: ${ore_mese_recuperate || '-'}`,
    `Risparmio mensile: ${risparmio_mensile || '-'}`,
    `Fonte: ${source === 'calcolatore_roi' ? 'Calcolatore ROI sito' : (source || '-')}`,
    `Consenso a ricevere analisi, casi studio e consigli via email: ${consensoEmail ? 'sì' : 'no'}`,
    `Invio automatico del calcolo con il PDF: ${automatico ? 'sì, con Brevo (se non arriva, l\'errore è nei log di Vercel)' : 'no, da mandare a mano'}`,
    `Data: ${createdAt}`
  ];
  const description = righe.join('\n');
  const taskName = `[ROI Lead] ${studio} | ${nome} | ${email}`;
  const basePayload = { name: taskName, description, tags: ['roi-lead', 'da-contattare'] };
  const payloadWithStatus = status ? { ...basePayload, status } : basePayload;

  const createTask = async (payload) => {
    const clickupRes = await fetch(`https://api.clickup.com/api/v2/list/${listId}/task`, {
      method: 'POST',
      headers: { Authorization: token, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(6000)
    });
    const data = await clickupRes.json().catch(() => ({}));
    return { clickupRes, data };
  };

  const sendNotification = async (subjectPrefix, errorDetails = null) => {
    const text = [
      `${subjectPrefix}: ${nome}`,
      '',
      description,
      errorDetails ? '' : null,
      errorDetails ? `Errore ClickUp: ${errorDetails}` : null
    ].filter((line) => line !== null).join('\n');
    const subject = `${subjectPrefix} ${studio} | ${nome} | ${email}`.slice(0, 200);

    // Con Brevo: rispondendo all'avviso si scrive direttamente a chi ha chiesto il calcolo
    if (posta.brevoAttivo()) {
      const r = await posta.mandaMail({
        a: notifyEmail,
        oggetto: subject,
        html: `<pre style="font:14px/1.5 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;white-space:pre-wrap">${text.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])}</pre>`,
        testo: text,
        etichette: ['avviso'],
        risposte: { email, name: nome }
      });
      if (r.ok || !resendKey) return r;
    }
    if (!resendKey) return { ok: false, skipped: true, error: 'Missing Brevo and Resend API keys' };

    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: resendFrom, to: [notifyEmail], subject, text }),
        signal: AbortSignal.timeout(3000)
      });
      const data = await resendRes.json().catch(() => ({}));
      return { ok: resendRes.ok, data };
    } catch (error) {
      return { ok: false, error: String(error) };
    }
  };

  let clickupError;
  try {
    if (!token || !listId) throw new Error('Missing ClickUp env vars');

    let { clickupRes, data } = await createTask(payloadWithStatus);
    if (!clickupRes.ok && status) {
      const retry = await createTask(basePayload);
      clickupRes = retry.clickupRes;
      data = retry.data;
    }

    if (clickupRes.ok) {
      const [notification, esito] = await Promise.all([sendNotification('[ROI Lead]'), brevo]);
      if (!notification.ok && !notification.skipped) {
        console.error('ROI lead notification error:', notification.data || notification.error);
      }
      return res.status(200).json({
        ok: true,
        taskId: data.id,
        taskUrl: data.url || null,
        notified: notification.ok,
        sent: Boolean(esito?.inviato.ok)
      });
    }

    console.error('ROI lead ClickUp error:', data);
    clickupError = JSON.stringify(data);
  } catch (error) {
    console.error('ROI lead server error:', error);
    clickupError = String(error);
  }

  const [fallback, esito] = await Promise.all([sendNotification('[ROI Lead Fallback]', clickupError), brevo]);
  const sent = Boolean(esito?.inviato.ok);
  if (fallback.ok) return res.status(200).json({ ok: true, fallback: 'email', sent });
  console.error('ROI lead fallback notification error:', fallback.data || fallback.error);
  // Né ClickUp né l'avviso, ma il contatto è su Brevo: la richiesta non è persa
  if (esito?.contatto.ok) return res.status(200).json({ ok: true, fallback: 'brevo', sent });
  return res.status(500).json({ ok: false, error: 'ClickUp and fallback notification failed' });
};
