// Richieste dal sito: Diagnosi di 20 minuti e Audit delle 18:30 (dal 16/12/2026). Stesso schema per tutte:
// task su ClickUp, mail di avviso a Federico con Resend, e se ClickUp non risponde la mail di riserva.
// Il campo `source` dice da dove arriva la richiesta:
//   "diagnosi" (o assente, per le richieste di prima)  -> obbligatori nome ed email
//   "lead_magnet_footer" | "lead_magnet_exit_intent"   -> obbligatoria solo l'email
//   "lead_magnet_landing"                              -> idem, dal form della pagina /audit (dal 16/12/2026)
// Dal 17/12/2026 tutti i form mandano anche firstName e lastName (nome e cognome, due campi) e name con i due insieme.
// Restano facoltativi qui, per le pagine ancora aperte con i form di prima.
// Variabili d'ambiente (Vercel):
//   CLICKUP_TOKEN, CLICKUP_LIST_ID, CLICKUP_STATUS           Diagnosi (come prima)
//   CLICKUP_LEAD_MAGNET_LIST_ID, CLICKUP_LEAD_MAGNET_STATUS  Audit: lista e stato propri (facoltativi, se no come sopra)
//   RESEND_API_KEY, RESEND_FROM_EMAIL, ROI_LEAD_NOTIFY_EMAIL avvisi a Federico (come prima)
//   LEAD_MAGNET_PDF_URL                                      indirizzo del PDF dell'Audit: se c'è, parte anche la mail
//                                                            con il link a chi l'ha chiesto (serve un RESEND_FROM_EMAIL
//                                                            su un dominio verificato in Resend)
// Origini dell'Audit e come si leggono nel task e nella mail (le stesse di src/content/lead-magnet.ts, sorgenti)
const ORIGINI_AUDIT = {
  lead_magnet_footer: 'fascia in fondo alla home',
  lead_magnet_exit_intent: 'finestra all\'uscita',
  lead_magnet_landing: 'pagina /audit'
};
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

  if (!email || !emailValida(String(email).trim()) || (!audit && !name)) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' });
  }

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
    `Invio automatico del PDF: ${process.env.LEAD_MAGNET_PDF_URL ? 'sì' : 'no, da mandare a mano'}`,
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
    if (!resendKey) {
      return { ok: false, skipped: true, error: 'Missing Resend API key' };
    }

    const text = [
      `${subjectPrefix}: ${chi}`,
      '',
      description,
      errorDetails ? '' : null,
      errorDetails ? `Errore ClickUp: ${errorDetails}` : null
    ].filter((line) => line !== null).join('\n');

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
          subject: `${subjectPrefix} ${chi}`.replace(/[\r\n]+/g, ' ').slice(0, 200),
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

  // Audit: la mail con il link al PDF a chi l'ha chiesto, solo se il PDF è configurato. Un errore qui non fa fallire
  // la richiesta: resta il task e l'avviso a Federico, che può mandarlo a mano.
  const sendAudit = async () => {
    const pdf = process.env.LEAD_MAGNET_PDF_URL;
    if (!audit || !pdf || !resendKey) return { ok: false, skipped: true };
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: resendFrom,
          to: [String(email).trim()],
          reply_to: notifyEmail,
          subject: 'L’Audit delle 18:30 di INNOVALEX',
          text: [
            'Buongiorno,',
            '',
            'ecco L’Audit delle 18:30: come uno studio legale di Roma (9 avvocati, 5.850 email al mese) ha tolto il lavoro di segreteria partendo dalla mail.',
            '',
            pdf,
            '',
            'Se vuoi guardare i flussi del tuo studio, rispondi a questa mail: fissiamo una Diagnosi di 20 minuti.',
            '',
            'Federico Garau',
            'Fondatore, INNOVALEX'
          ].join('\n')
        }),
        signal: AbortSignal.timeout(3000)
      });
      return { ok: resendRes.ok, data: await resendRes.json().catch(() => ({})) };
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
      const [notification, inviato] = await Promise.all([sendNotification(prefisso), sendAudit()]);
      if (!notification.ok) {
        console.error(`${prefisso} notification error:`, notification.data || notification.error);
      }
      if (audit && !inviato.ok && !inviato.skipped) {
        console.error('Audit email error:', inviato.data || inviato.error);
      }

      return res.status(200).json({
        ok: true,
        taskId: data.id,
        taskUrl: data.url || null,
        notified: notification.ok,
        ...(audit ? { sent: inviato.ok } : {})
      });
    }

    console.error(`${prefisso} ClickUp error:`, data);
    clickupError = JSON.stringify(data);
  } catch (error) {
    console.error(`${prefisso} server error:`, error);
    clickupError = String(error);
  }

  const [fallback, inviatoRiserva] = await Promise.all([sendNotification(`${prefisso.slice(0, -1)} Fallback]`, clickupError), sendAudit()]);
  if (fallback.ok) {
    return res.status(200).json({ ok: true, fallback: 'email', ...(audit ? { sent: inviatoRiserva.ok } : {}) });
  }

  console.error(`${prefisso} fallback notification error:`, fallback.data || fallback.error);
  return res.status(500).json({
    ok: false,
    error: 'ClickUp and fallback notification failed'
  });
};
