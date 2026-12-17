// Richieste dal sito: Diagnosi di 20 minuti e Audit delle 18:30 (dal 16/12/2026). Stesso schema per tutte:
// task su ClickUp, mail di avviso a Federico, e se ClickUp non risponde la mail di riserva.
// Dal 17/12/2026 anche Brevo (api/_email.js), se c'è BREVO_API_KEY: il contatto va nella lista del suo flusso (Audit o
// Diagnosi), all'Audit parte subito la mail con il PDF, e gli avvisi a Federico partono da Brevo invece che da Resend.
// Il campo `source` dice da dove arriva la richiesta:
//   "diagnosi" (o assente, per le richieste di prima)  -> obbligatori nome ed email
//   "lead_magnet_footer" | "lead_magnet_exit_intent"   -> obbligatori nome ed email (dal 17/12/2026; prima solo l'email)
//   "lead_magnet_landing"                              -> idem, dal form della pagina /audit (dal 16/12/2026)
// Dal 17/12/2026 tutti i form mandano anche firstName e lastName (nome e cognome, due campi) e name con i due insieme.
// Serve almeno il nome (i due campi, o il campo unico delle richieste di prima); l'email deve poter ricevere mail.
// Variabili d'ambiente (Vercel):
//   CLICKUP_TOKEN, CLICKUP_LIST_ID, CLICKUP_STATUS           Diagnosi (come prima)
//   CLICKUP_LEAD_MAGNET_LIST_ID, CLICKUP_LEAD_MAGNET_STATUS  Audit: lista e stato propri (facoltativi, se no come sopra)
//   BREVO_API_KEY (e le facoltative in api/_email.js)        liste dei flussi, mail dell'Audit, avvisi a Federico
//   ROI_LEAD_NOTIFY_EMAIL                                    a chi vanno gli avvisi (federico.garau@innovalexai.it)
//   RESEND_API_KEY, RESEND_FROM_EMAIL                        avvisi con Resend, solo se manca BREVO_API_KEY (come prima)
//   LEAD_MAGNET_PDF_URL                                      facoltativa: un altro indirizzo per il PDF dell'Audit
// Origini dell'Audit e come si leggono nel task e nella mail (le stesse di src/content/lead-magnet.ts, sorgenti)
const ORIGINI_AUDIT = {
  lead_magnet_footer: 'fascia in fondo alla home',
  lead_magnet_exit_intent: 'finestra all\'uscita',
  lead_magnet_landing: 'pagina /audit'
};
const posta = require('./_email.js');
const { brevoAttivo, salvaContatto, mandaMail, mailAudit } = posta;

const pulisci = (v, max = 300) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
const emailValida = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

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

  const source = pulisci(body.source, 60) || 'diagnosi';
  const audit = Object.hasOwn(ORIGINI_AUDIT, source);

  const token = process.env.CLICKUP_TOKEN;
  const listId = audit ? (process.env.CLICKUP_LEAD_MAGNET_LIST_ID || process.env.CLICKUP_LIST_ID) : process.env.CLICKUP_LIST_ID;
  const status = audit ? process.env.CLICKUP_LEAD_MAGNET_STATUS : process.env.CLICKUP_STATUS;
  const resendKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.ROI_LEAD_NOTIFY_EMAIL || 'federico.garau@innovalexai.it';
  const resendFrom = process.env.RESEND_FROM_EMAIL || 'INNOVALEX <onboarding@resend.dev>';

  const {
    firstName,
    lastName,
    studio,
    email,
    phone,
    role,
    teamSize,
    dailyEmailVolume,
    currentTools,
    urgentProblem,
    hoursPerDay,
    lawyers,
    hourlyRate,
    selectedFeatures,
    estimatedAnnualValue,
    estimatedMonthlyHours,
    sourceCta,
    emailSystem,
    page,
    timestamp
  } = body;
  // Nome e cognome insieme: dai due campi, o dal campo unico delle richieste di prima
  const name = pulisci([firstName, lastName].map((v) => pulisci(v, 100)).filter(Boolean).join(' ')) || pulisci(body.name);

  // Dal 17/12/2026 il nome serve anche per l'Audit (tutti i form chiedono nome e cognome)
  if (!email || !emailValida(String(email).trim()) || !name) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' });
  }
  // L'indirizzo deve poter ricevere mail (api/_email.js): se no, il form lo dice e si può correggere subito
  if (!(await posta.emailRaggiungibile(String(email).trim()))) {
    return res.status(400).json({ ok: false, error: 'email_non_raggiungibile' });
  }

  // Brevo parte subito, insieme a ClickUp: contatto nella lista del flusso e, per l'Audit, la mail con il PDF.
  // Un errore qui non fa fallire la richiesta: resta il task e l'avviso a Federico, che può mandare l'Audit a mano.
  // Casella facoltativa per le email (dal 17/12/2026): solo un sì esplicito
  const consensoEmail = body.consensoEmail === true;
  const lineaConsensoEmail = `Consenso a ricevere analisi, casi studio e consigli via email: ${consensoEmail ? 'sì' : 'no'}`;
  const primoNome = pulisci(firstName, 100) || pulisci(body.name, 100).split(' ')[0];
  const brevo = brevoAttivo() ? (async () => {
    const mail = audit ? mailAudit({ nome: primoNome, consensoEmail }) : null;
    const [contatto, inviato] = await Promise.all([
      salvaContatto({ email, nome: primoNome, cognome: pulisci(lastName, 100), studio: pulisci(studio, 150), consensoEmail, lista: audit ? 'audit' : 'diagnosi' }),
      mail
        ? mandaMail({ a: String(email).trim(), nome: name, oggetto: mail.oggetto, html: mail.html, testo: mail.testo, etichette: ['audit-1830', 'mail-1'] })
        : { ok: false, skipped: true }
    ]);
    if (!contatto.ok) console.error('Brevo contact error:', contatto.data || contatto.error);
    if (mail && !inviato.ok) console.error('Audit email error:', inviato.data || inviato.error);
    return { contatto, inviato };
  })() : Promise.resolve(null);

  // Per l'oggetto della mail e il nome del task: lo studio se c'è (richieste di prima), altrimenti l'email
  const chi = audit ? [name, pulisci(email)].filter(Boolean).join(' | ') : `${pulisci(studio) || pulisci(email)} | ${name}`;
  const taskName = audit ? `Audit 18:30 | ${chi}` : `Lead | ${chi}`;
  const description = (audit ? [
    `Richiesta: Audit delle 18:30`,
    `Nome: ${pulisci(firstName) || '-'}`,
    `Cognome: ${pulisci(lastName) || '-'}`,
    `Email: ${email}`,
    `Origine: ${ORIGINI_AUDIT[source]} (${source})`,
    `Pagina: ${page || '-'}`,
    `Consenso privacy: ${body.consenso ? 'sì' : '-'}`,
    lineaConsensoEmail,
    `Invio automatico del PDF: ${brevoAttivo() ? 'sì, con Brevo (se non arriva, l\'errore è nei log di Vercel)' : 'no, da mandare a mano'}`,
    `Timestamp: ${timestamp || new Date().toISOString()}`
  ] : [
    `Richiesta: Diagnosi di 20 minuti`,
    `Nome: ${pulisci(firstName) || name}`,
    `Cognome: ${pulisci(lastName) || '-'}`,
    `Studio: ${studio || '-'}`,
    `Email: ${email}`,
    `Cellulare: ${phone || '-'}`,
    `Professionisti in studio: ${teamSize || '-'}`,
    `Sistema email: ${emailSystem || '-'}`,
    lineaConsensoEmail,
    `Ruolo: ${role || '-'}`,
    `Email/PEC medie al giorno: ${dailyEmailVolume || '-'}`,
    `Strumenti in uso oggi: ${currentTools || '-'}`,
    `Problema più urgente: ${urgentProblem || '-'}`,
    `Ore email/giorno: ${hoursPerDay || '-'}`,
    `Avvocati coinvolti: ${lawyers || '-'}`,
    `Tariffa oraria: ${hourlyRate || '-'}`,
    `Feature selezionate: ${selectedFeatures || '-'}`,
    `Valore annuale stimato: ${estimatedAnnualValue || '-'}`,
    `Ore mensili stimate: ${estimatedMonthlyHours || '-'}`,
    `Source CTA: ${sourceCta || '-'}`,
    `Source: ${source}`,
    `Timestamp: ${timestamp || new Date().toISOString()}`
  ]).join('\n');

  const prefisso = audit ? '[Audit 18:30]' : '[Diagnosi]';
  // La Diagnosi resta com'era su ClickUp; l'Audit ha i suoi tag, come le richieste del calcolatore (api/roi-lead.js)
  const basePayload = audit ? { name: taskName, description, tags: ['lead-magnet', source] } : { name: taskName, description };
  const payloadWithStatus = status ? { ...basePayload, status } : basePayload;

  const createTask = async (payload) => {
    const clickupRes = await fetch(`https://api.clickup.com/api/v2/list/${listId}/task`, {
      method: 'POST',
      headers: {
        Authorization: token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload),
      // Deve scadere prima della funzione, altrimenti la mail di riserva non partirebbe.
      signal: AbortSignal.timeout(6000)
    });
    const data = await clickupRes.json().catch(() => ({}));
    return { clickupRes, data };
  };

  const sendNotification = async (subjectPrefix, errorDetails = null) => {
    if (!brevoAttivo() && !resendKey) {
      return { ok: false, skipped: true, error: 'Missing Brevo and Resend API keys' };
    }

    const text = [
      `${subjectPrefix}: ${chi}`,
      '',
      description,
      errorDetails ? '' : null,
      errorDetails ? `Errore ClickUp: ${errorDetails}` : null
    ].filter((line) => line !== null).join('\n');
    const subject = `${subjectPrefix} ${chi}`.replace(/[\r\n]+/g, ' ').slice(0, 200);

    // Con Brevo: rispondendo all'avviso si scrive direttamente a chi ha inviato il form
    if (brevoAttivo()) {
      const indirizzo = String(email).trim();
      const r = await mandaMail({
        a: notifyEmail,
        oggetto: subject,
        html: `<pre style="font:14px/1.5 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;white-space:pre-wrap">${text.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])}</pre>`,
        testo: text,
        etichette: ['avviso'],
        risposte: { email: indirizzo, ...(name ? { name } : {}) }
      });
      if (r.ok || !resendKey) return r;
    }

    // Gli errori restano qui: una mail fallita non deve far sembrare fallito un task già creato.
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [notifyEmail],
          subject,
          text
        }),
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
    if (!token || !listId) {
      throw new Error('Missing ClickUp env vars');
    }

    let { clickupRes, data } = await createTask(payloadWithStatus);

    // Fallback when status value is not valid for the target list.
    if (!clickupRes.ok && status) {
      const retry = await createTask(basePayload);
      clickupRes = retry.clickupRes;
      data = retry.data;
    }

    if (clickupRes.ok) {
      const [notification, esito] = await Promise.all([sendNotification(prefisso), brevo]);
      if (!notification.ok) {
        console.error(`${prefisso} notification error:`, notification.data || notification.error);
      }

      return res.status(200).json({
        ok: true,
        taskId: data.id,
        taskUrl: data.url || null,
        notified: notification.ok,
        ...(audit ? { sent: Boolean(esito?.inviato.ok) } : {})
      });
    }

    console.error(`${prefisso} ClickUp error:`, data);
    clickupError = JSON.stringify(data);
  } catch (error) {
    console.error(`${prefisso} server error:`, error);
    clickupError = String(error);
  }

  const [fallback, esito] = await Promise.all([sendNotification(`${prefisso.slice(0, -1)} Fallback]`, clickupError), brevo]);
  const sent = audit ? { sent: Boolean(esito?.inviato.ok) } : {};
  if (fallback.ok) {
    return res.status(200).json({ ok: true, fallback: 'email', ...sent });
  }

  console.error(`${prefisso} fallback notification error:`, fallback.data || fallback.error);
  // Né ClickUp né l'avviso, ma il contatto è su Brevo: la richiesta non è persa
  if (esito?.contatto.ok) {
    return res.status(200).json({ ok: true, fallback: 'brevo', ...sent });
  }
  return res.status(500).json({
    ok: false,
    error: 'ClickUp and fallback notification failed'
  });
};
