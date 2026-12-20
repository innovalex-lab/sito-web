// Mail del sito con Brevo (dal 17/12/2026, Federico): contatti nelle liste dei flussi e mail che partono subito.
// Il prefisso _ tiene questo file fuori dalle funzioni di Vercel: lo usano api/lead.js e i suoi test.
//
// Su Brevo (account di Federico):
//   - dominio mittente mail.innovalexai.it, autenticato (codice, DKIM brevo1 e brevo2 nel DNS su Hostinger);
//   - attributi dei contatti NOME e COGNOME; dal 17/12/2026 anche STUDIO (testo) e CONSENSO_EMAIL (booleano: sì solo
//     per chi spunta la casella facoltativa dei form; i flussi di mail successivi partono solo per loro). Se Brevo non
//     conosce ancora STUDIO o CONSENSO_EMAIL, il contatto si salva lo stesso con NOME e COGNOME (e un errore nei log);
//   - lista 3 "Audit 18:30": chi chiede l'Audit. L'ingresso in lista fa partire il flusso delle mail successive
//     (automazione su Brevo); chi entra nella lista 4 esce dal flusso;
//   - lista 4 "Diagnosi": chi compila il form della Diagnosi (home, /audit/grazie, /video).
//   - lista 5 "Calcolo": chi chiede il calcolo dettagliato al calcolatore (api/roi-lead.js), che riceve subito la mail
//     con il calcolo e il PDF personalizzato (api/_calcolo.js).
// La prima mail dell'Audit (il PDF) parte da qui, subito, e non da Brevo: così la conferma sul sito dice il vero
// ("ti abbiamo inviato l'Audit") solo se Brevo l'ha accettata.
// Variabili d'ambiente (Vercel): BREVO_API_KEY (obbligatoria; senza, niente Brevo e tutto come prima). Facoltative:
// BREVO_LIST_AUDIT (3), BREVO_LIST_DIAGNOSI (4), BREVO_LIST_CALCOLO (5), BREVO_SENDER_EMAIL (federico@mail.innovalexai.it),
// BREVO_SENDER_NAME (INNOVALEX), BREVO_REPLY_TO (info@innovalexai.it, alias della casella Google di Federico).
// Testi sempre al plurale (INNOVALEX, "ti abbiamo inviato"), mai in prima persona singolare.

const dns = require('node:dns').promises;

const BREVO = 'https://api.brevo.com/v3';
const SITO = 'https://www.innovalexai.it';

const impostazioni = () => ({
  chiave: process.env.BREVO_API_KEY,
  liste: {
    audit: Number(process.env.BREVO_LIST_AUDIT || 3),
    diagnosi: Number(process.env.BREVO_LIST_DIAGNOSI || 4),
    calcolo: Number(process.env.BREVO_LIST_CALCOLO || 5)
  },
  mittente: {
    name: process.env.BREVO_SENDER_NAME || 'INNOVALEX',
    email: process.env.BREVO_SENDER_EMAIL || 'federico@mail.innovalexai.it'
  },
  risposte: { name: 'INNOVALEX', email: process.env.BREVO_REPLY_TO || 'info@innovalexai.it' },
  pdf: process.env.LEAD_MAGNET_PDF_URL || `${SITO}/audit/innovalex-audit-18-30.pdf`
});

const brevoAttivo = () => Boolean(process.env.BREVO_API_KEY);

// "mario" o "MARIO" diventano "Mario"; i nomi scritti con le maiuscole giuste ("De Luca", "McKenzie") restano così
const nomeProprio = (v) => {
  const s = String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, 100);
  if (!s || (s !== s.toLowerCase() && s !== s.toUpperCase())) return s;
  return s.toLowerCase().replace(/(^|[\s'’-])(\p{L})/gu, (_, prima, lettera) => prima + lettera.toUpperCase());
};

const html = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const chiamaBrevo = async (percorso, dati, ms = 4000) => {
  const risposta = await fetch(`${BREVO}${percorso}`, {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(dati),
    signal: AbortSignal.timeout(ms)
  });
  const testo = await risposta.text().catch(() => '');
  let corpo = {};
  try { corpo = testo ? JSON.parse(testo) : {}; } catch { corpo = { testo }; }
  return { ok: risposta.ok, status: risposta.status, data: corpo };
};

// Crea o aggiorna il contatto e lo mette nella lista. I valori vuoti non cancellano quelli già salvati, e il consenso
// alle email si scrive solo quando c'è (una richiesta senza la casella non toglie un consenso dato prima: per toglierlo
// c'è il link di disiscrizione in ogni mail).
const salvaContatto = async ({ email, nome, cognome, studio, consensoEmail, lista }) => {
  const { liste } = impostazioni();
  const attributi = {};
  if (nome) attributi.NOME = nomeProprio(nome);
  if (cognome) attributi.COGNOME = nomeProprio(cognome);
  const altri = {};
  if (studio) altri.STUDIO = String(studio).trim().slice(0, 150);
  if (consensoEmail) altri.CONSENSO_EMAIL = true;
  const salva = (a) => chiamaBrevo('/contacts', {
    email: String(email).trim().toLowerCase(),
    attributes: a,
    listIds: [liste[lista]],
    updateEnabled: true
  });
  try {
    const r = await salva({ ...attributi, ...altri });
    if (r.ok || r.status !== 400 || !Object.keys(altri).length) return r;
    // Attributi non ancora creati su Brevo: il contatto non si perde
    console.error('Brevo: attributi STUDIO/CONSENSO_EMAIL rifiutati, contatto salvato senza:', r.data);
    return await salva(attributi);
  } catch (error) {
    return { ok: false, error: String(error) };
  }
};

// allegati: [{ name, content }] con content in base64 (il PDF del calcolo, api/_calcolo.js)
const mandaMail = async ({ a, nome, oggetto, html: corpoHtml, testo, etichette, risposte, allegati }) => {
  const { mittente, risposte: rispostePredefinite } = impostazioni();
  try {
    return await chiamaBrevo('/smtp/email', {
      sender: mittente,
      to: [nome ? { email: a, name: nome } : { email: a }],
      replyTo: risposte || rispostePredefinite,
      subject: oggetto.replace(/[\r\n]+/g, ' ').slice(0, 200),
      htmlContent: corpoHtml,
      textContent: testo,
      ...(etichette ? { tags: etichette } : {}),
      ...(allegati ? { attachment: allegati } : {})
    }, allegati ? 8000 : 4000);
  } catch (error) {
    return { ok: false, error: String(error) };
  }
};

// ---------- Mail 1 dell'Audit: il PDF, subito ----------
// NON PIÙ USATA dal 20/12/2026: la manda il flusso costruito su Brevo (api/lead.js). Resta come riferimento del testo.
// Le istruzioni sono quelle del PDF (public/audit/innovalex-audit-18-30.pdf): 7 scene, 0-1-2 punti, totale su 14,
// conto annuo a pagina 6, "5 punti o più" e il video a pagina 7.
// consensoEmail: chi ha spuntato la casella facoltativa riceve dopo le altre mail del flusso, e il piè lo dice
const mailAudit = ({ nome, consensoEmail = false }) => {
  const { pdf } = impostazioni();
  const video = `${SITO}/video?utm_source=brevo&utm_medium=email&utm_campaign=audit-1830&utm_content=mail-1`;
  const n = nomeProprio(nome);
  const oggetto = n ? `${n}, ecco L’Audit delle 18:30` : 'Ecco L’Audit delle 18:30';
  const anteprima = '7 scene, un punteggio su 14, un conto in euro. Bastano 10 minuti.';
  const saluto = n ? `Buongiorno ${n},` : 'Buongiorno,';
  const piede = consensoEmail
    ? 'Ricevi questa mail perché hai chiesto L’Audit delle 18:30 su innovalexai.it. Hai scelto di ricevere anche analisi, casi studio e consigli via email: ogni mail ha il link per non riceverne più.'
    : 'Ricevi questa mail perché hai chiesto L’Audit delle 18:30 su innovalexai.it.';

  const testo = [
    saluto,
    '',
    'ecco L’Audit delle 18:30 che hai chiesto su innovalexai.it.',
    '',
    `Scarica L’Audit (PDF, 7 pagine): ${pdf}`,
    '',
    'Come usarlo, in 10 minuti:',
    '1. leggi le 7 scene della giornata di studio;',
    '2. per ognuna segna quanto pesa da te: 0, 1 o 2;',
    '3. somma i punti e fai il conto di pagina 6: quanto ti costano in un anno.',
    '',
    'Se arrivi a 5 punti o più, non è un problema di buona volontà: è il modo in cui il lavoro entra in studio. In 2 minuti ti facciamo vedere la giornata di un avvocato che esce alle 18:30:',
    video,
    '',
    'Se ti va, rispondi a questa mail con il tuo punteggio. Le risposte le legge Federico Garau, il fondatore.',
    '',
    'Il team di INNOVALEX',
    'Tu fai solo l’avvocato.',
    '',
    '--',
    piede,
    'INNOVALEX · www.innovalexai.it'
  ].join('\n');

  const p = 'margin:0 0 16px;font-size:16px;line-height:1.55;color:#1a1a1a';
  const pulsante = (href, etichetta) =>
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 22px"><tr><td style="background:#000000;border-radius:6px"><a href="${html(href)}" style="display:inline-block;padding:13px 22px;font-size:16px;font-weight:600;color:#ffffff;text-decoration:none">${etichetta}</a></td></tr></table>`;

  const corpoHtml = `<!DOCTYPE html>
<html lang="it">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${html(oggetto)}</title></head>
<body style="margin:0;padding:0;background:#ffffff">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${html(anteprima)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding:28px 20px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;margin:0 auto;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif">
<tr><td>
<p style="${p}">${html(saluto)}</p>
<p style="${p}">ecco L’Audit delle 18:30 che hai chiesto su innovalexai.it.</p>
${pulsante(pdf, 'Scarica L’Audit (PDF, 7 pagine)')}
<p style="${p};margin-bottom:8px">Come usarlo, in 10 minuti:</p>
<ol style="margin:0 0 16px;padding-left:22px;font-size:16px;line-height:1.55;color:#1a1a1a">
<li>leggi le 7 scene della giornata di studio;</li>
<li>per ognuna segna quanto pesa da te: 0, 1 o 2;</li>
<li>somma i punti e fai il conto di pagina 6: quanto ti costano in un anno.</li>
</ol>
<p style="${p}">Se arrivi a 5 punti o più, non è un problema di buona volontà: è il modo in cui il lavoro entra in studio. In 2 minuti ti facciamo vedere la giornata di un avvocato che esce alle 18:30.</p>
${pulsante(video, 'Guarda il video di 2 minuti')}
<p style="${p}">Se ti va, rispondi a questa mail con il tuo punteggio. Le risposte le legge Federico Garau, il fondatore.</p>
<p style="${p};margin-bottom:28px">Il team di INNOVALEX<br><span style="color:#555555">Tu fai solo l’avvocato.</span></p>
<p style="margin:0;padding-top:16px;border-top:1px solid #e5e5e5;font-size:12px;line-height:1.5;color:#777777">${html(piede)}<br>INNOVALEX · <a href="${SITO}" style="color:#777777">www.innovalexai.it</a></p>
</td></tr>
</table>
</td></tr></table>
</body>
</html>`;

  return { oggetto, html: corpoHtml, testo };
};

// ---------- L'indirizzo può ricevere mail? ----------
// Dal 17/12/2026: una richiesta con avv.marino@tafmail.com (dominio in vendita, che nel DNS dichiara di non ricevere
// mail) è arrivata e non si poteva ricontattare. Prima di accettare un form si guarda il DNS del dominio:
//   - il dominio non esiste, o dichiara "nessuna mail" (MX nullo, RFC 7505), o non ha né MX né indirizzo: no;
//   - in ogni altro caso, anche se il DNS non risponde in tempo: sì (meglio una richiesta in più che una persa).
const RISPOSTA_DNS_MS = 2500;
const entroTempo = (promessa) => Promise.race([promessa, new Promise((_, no) => setTimeout(() => no(Object.assign(new Error('tempo'), { code: 'TEMPO' })), RISPOSTA_DNS_MS))]);
const emailRaggiungibile = async (indirizzo) => {
  const dominio = String(indirizzo).trim().split('@').pop().toLowerCase().replace(/\.$/, '');
  if (!dominio || !dominio.includes('.')) return false;
  try {
    const mx = await entroTempo(dns.resolveMx(dominio));
    return mx.some((r) => r.exchange && r.exchange !== '.');
  } catch (e) {
    if (e.code === 'ENOTFOUND') return false;
    if (e.code !== 'ENODATA') return true;
  }
  // Senza MX vale l'indirizzo del dominio (RFC 5321)
  try {
    const a = await entroTempo(dns.resolve(dominio));
    return a.length > 0;
  } catch (e) {
    return !(e.code === 'ENOTFOUND' || e.code === 'ENODATA');
  }
};

module.exports = { emailRaggiungibile, brevoAttivo, nomeProprio, salvaContatto, mandaMail, mailAudit };
