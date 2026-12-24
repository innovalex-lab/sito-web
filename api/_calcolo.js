// Calcolo dettagliato del calcolatore (dal 17/12/2026, Federico): la mail con il calcolo modulo per modulo e il PDF
// personalizzato in allegato, fatti qui al momento della richiesta con i numeri di chi l'ha chiesto. Li usa
// api/roi-lead.js; la mail parte con Brevo (api/_email.js).
// Il calcolo è quello del sito (src/lib/calcolo.ts) e i moduli quelli di src/content/storia.ts (calcolatore.sistemi):
// se cambiano lì, cambiano qui. I numeri si rifanno qui dai valori dei cursori, non si prendono dai testi inviati.
const { PDFDocument, StandardFonts, rgb, PDFName, PDFString } = require('pdf-lib');
const LOGO = require('./_logo.js');

const SITO = 'https://www.innovalexai.it';
const DIAGNOSI = `${SITO}/video?utm_source=brevo&utm_medium=email&utm_campaign=calcolo#contatti`;
const GIORNI_ANNO = 220;
const MESI = 12;
const MASSIMO = 0.35;

// Chiave: l'etichetta che il sito manda in modulo_simulato (`invio` in storia.ts)
const MODULI = [
  { invio: 'VISIBILITÀ ECONOMICA', nome: 'Redditività', quota: 0.1, testo: 'Trasforma il lavoro fatto in valore visibile, pratica per pratica, cliente per cliente.' },
  { invio: 'ORDINE OPERATIVO', nome: 'Documenti e scadenze', quota: 0.15, testo: 'Elimina il lavoro manuale sulla casella email e rende visibile tutto ciò che oggi si disperde.' },
  { invio: 'GOVERNANCE OPERATIVA', nome: 'Collaboratori e pratiche', quota: 0.1, testo: 'Sostituisce rincorse e messaggi interni con visibilità reale sul lavoro del team e soci.' }
];

// Gli intervalli dei cursori (storia.ts, calcolatore.campi)
const entro = (v, min, max) => Math.min(max, Math.max(min, v));
const numeroDa = (v) => Number.parseFloat(String(v ?? '').replace(',', '.'));

const fEuro = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' });
const fOre = new Intl.NumberFormat('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: 'always' });
const fNum = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 1 });
// Intl mette uno spazio non separabile prima di €: nel PDF (WinAnsi) va bene, nelle mail anche
const euro = (v) => fEuro.format(v);
const ore1 = (v) => `${fOre.format(v)} h`;

/** I numeri del calcolo, o null se mancano i valori dei cursori o i moduli. */
const calcolaDettaglio = (body) => {
  const ore = numeroDa(body.ore_giorno);
  const tariffa = numeroDa(body.tariffa_oraria);
  const avvocati = numeroDa(body.numero_avvocati);
  if (![ore, tariffa, avvocati].every(Number.isFinite)) return null;
  const scelti = String(body.modulo_simulato || '').split(',').map((s) => s.trim());
  const moduli = MODULI.filter((m) => scelti.includes(m.invio));
  if (!moduli.length) return null;

  const o = entro(ore, 0.5, 6);
  const t = entro(tariffa, 100, 300);
  const a = Math.round(entro(avvocati, 1, 20));
  const quota = Math.min(Math.round(moduli.reduce((s, m) => s + m.quota, 0) * 100) / 100, MASSIMO);
  const righe = moduli.map((m) => {
    const oreAnno = o * GIORNI_ANNO * a * m.quota;
    return { ...m, oreMese: oreAnno / MESI, annuale: oreAnno * t };
  });
  const oreAnno = o * GIORNI_ANNO * a * quota;
  const etichettaAvvocati = a === 1 ? 'avvocato' : 'avvocati';
  return {
    ore: o, tariffa: t, avvocati: a, quota, righe,
    oreMese: oreAnno / MESI,
    annuale: oreAnno * t,
    minutiGiorno: Math.round(o * quota * 60),
    formula: `${fNum.format(o)} h al giorno × ${GIORNI_ANNO} giorni × ${a} ${etichettaAvvocati} × ${Math.round(quota * 100)}% × ${euro(t)}/h`
  };
};

const dataItaliana = (d = new Date()) => new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Rome' }).format(d);

// ---------- PDF (palette Porpora #610017, Antracite #121214, Oro Ambra #D4A037, Avorio #FAF7F2) ----------
const INCHIOSTRO = rgb(0x61 / 255, 0x00 / 255, 0x17 / 255);
const ANTRACITE = rgb(0x12 / 255, 0x12 / 255, 0x14 / 255);
const ORO = rgb(0xd4 / 255, 0xa0 / 255, 0x37 / 255);
const ORO_CHIARO = rgb(0xd4 / 255, 0xa0 / 255, 0x37 / 255);
const TESTO = rgb(0x12 / 255, 0x12 / 255, 0x14 / 255);
const GRIGIO = rgb(0x52 / 255, 0x52 / 255, 0x5b / 255);
const CARTA = rgb(0xfa / 255, 0xf7 / 255, 0xf2 / 255);
const FILO = rgb(0xe5 / 255, 0xdf / 255, 0xd5 / 255);

/** Il PDF personalizzato, come Uint8Array. `nome`: nome e cognome di chi l'ha chiesto; `studio`: il nome dello studio. */
const pdfCalcolo = async (c, { nome, studio, data = new Date() } = {}) => {
  const doc = await PDFDocument.create();
  doc.setTitle('Il calcolo di INNOVALEX per il tuo studio');
  doc.setAuthor('INNOVALEX');
  doc.setCreator('www.innovalexai.it');
  const page = doc.addPage([595.28, 841.89]);
  const reg = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const logo = await doc.embedPng(Buffer.from(LOGO, 'base64'));
  const { width: W, height: H } = page.getSize();
  const M = 56;
  const L = W - 2 * M;

  // I font standard scrivono solo in WinAnsi: un carattere fuori (un nome con lettere di altri alfabeti) diventerebbe
  // un errore. Si prova la lettera senza accenti, poi un punto interrogativo.
  const sicuro = (s, font = reg) => [...String(s)].map((ch) => {
    try { font.encodeText(ch); return ch; } catch {}
    const base = ({ Ł: 'L', ł: 'l', Đ: 'D', đ: 'd', Ø: 'O', ø: 'o', Ħ: 'H', ħ: 'h' })[ch] || ch.normalize('NFD').replace(/[̀-ͯ]/g, '');
    try { font.encodeText(base); return base; } catch { return /\p{L}/u.test(ch) ? '?' : ''; }
  }).join('');
  const scrivi = (s, x, y, { font = reg, size = 10.5, color = TESTO } = {}) => page.drawText(sicuro(s, font), { x, y, font, size, color });
  const larghezza = (s, font, size) => font.widthOfTextAtSize(sicuro(s, font), size);
  const aCapo = (s, font, size, max) => {
    const righe = [];
    let riga = '';
    for (const parola of sicuro(s, font).split(' ')) {
      const prova = riga ? `${riga} ${parola}` : parola;
      if (riga && font.widthOfTextAtSize(prova, size) > max) { righe.push(riga); riga = parola; } else riga = prova;
    }
    if (riga) righe.push(riga);
    return righe;
  };
  const paragrafo = (s, x, y, max, { font = reg, size = 10.5, color = TESTO, interlinea = 1.45 } = {}) => {
    for (const r of aCapo(s, font, size, max)) { page.drawText(r, { x, y, font, size, color }); y -= size * interlinea; }
    return y;
  };
  const aDestra = (s, xDestra, y, opz) => scrivi(s, xDestra - larghezza(s, opz.font || reg, opz.size || 10.5), y, opz);

  // Intestazione
  let y = H - M;
  const lw = 164;
  const lh = lw * (280 / 1700);
  page.drawImage(logo, { x: M - 2, y: y - lh + 4, width: lw, height: lh });
  aDestra(dataItaliana(data), W - M, y - 14, { size: 9.5, color: GRIGIO });
  y -= lh + 20;

  scrivi('Il calcolo per il tuo studio', M, y, { font: bold, size: 24, color: ANTRACITE });
  y -= 22;
  if (studio) { for (const r of aCapo(studio, bold, 14, L)) { page.drawText(r, { x: M, y, font: bold, size: 14, color: ORO }); y -= 18; } }
  if (nome) { scrivi(`Preparato per ${nome}`, M, y, { size: 11, color: GRIGIO }); y -= 16; }
  page.drawRectangle({ x: M, y: y - 4, width: 48, height: 2.5, color: ORO_CHIARO });
  y -= 26;

  // I tuoi numeri
  scrivi('I TUOI NUMERI', M, y, { font: bold, size: 8.5, color: ORO });
  y -= 10;
  const colonne = [
    ['Ore al giorno sulla posta, per avvocato', `${fNum.format(c.ore)} h`],
    ['Tariffa oraria media', euro(c.tariffa)],
    ['Avvocati nello studio', String(c.avvocati)]
  ];
  const cw = L / 3;
  page.drawRectangle({ x: M, y: y - 52, width: L, height: 52, color: CARTA });
  colonne.forEach(([etichetta, valore], i) => {
    const x = M + 14 + i * cw;
    scrivi(valore, x, y - 24, { font: bold, size: 15, color: INCHIOSTRO });
    scrivi(etichetta, x, y - 40, { size: 8.5, color: GRIGIO });
  });
  y -= 72;

  // Il risultato
  scrivi('IL RISULTATO', M, y, { font: bold, size: 8.5, color: ORO });
  y -= 12;
  page.drawRectangle({ x: M, y: y - 86, width: L, height: 86, color: INCHIOSTRO });
  const risultati = [
    [ore1(c.oreMese), 'ore restituite al tuo studio', 'ogni mese'],
    [euro(c.annuale), 'valore del tempo recuperabile', 'in un anno'],
    [`${c.minutiGiorno} minuti`, 'al giorno', c.avvocati === 1 ? 'restituiti allo studio' : 'per ogni avvocato']
  ];
  risultati.forEach(([valore, r1, r2], i) => {
    const x = M + 16 + i * cw;
    scrivi(valore, x, y - 34, { font: bold, size: 21, color: rgb(1, 1, 1) });
    scrivi(r1, x, y - 54, { size: 9, color: ORO_CHIARO });
    scrivi(r2, x, y - 67, { size: 9, color: ORO_CHIARO });
  });
  y -= 100;
  y = paragrafo('Non è un incasso garantito: è il valore, alla tua tariffa, del tempo che torna al lavoro legale.', M, y, L, { size: 9.5, color: GRIGIO });
  y -= 12;

  // Modulo per modulo
  scrivi('MODULO PER MODULO', M, y, { font: bold, size: 8.5, color: ORO });
  y -= 18;
  const xQuota = M + L * 0.6;
  const xOre = M + L * 0.79;
  const xVal = M + L;
  scrivi('Modulo', M, y, { font: bold, size: 9, color: GRIGIO });
  aDestra('Quota', xQuota, y, { font: bold, size: 9, color: GRIGIO });
  aDestra('Ore al mese', xOre, y, { font: bold, size: 9, color: GRIGIO });
  aDestra('Valore in un anno', xVal, y, { font: bold, size: 9, color: GRIGIO });
  y -= 8;
  page.drawLine({ start: { x: M, y }, end: { x: M + L, y }, thickness: 0.8, color: FILO });
  for (const r of c.righe) {
    y -= 18;
    scrivi(r.nome, M, y, { font: bold, size: 11, color: INCHIOSTRO });
    aDestra(`${Math.round(r.quota * 100)}%`, xQuota, y, { size: 10.5 });
    aDestra(ore1(r.oreMese), xOre, y, { size: 10.5 });
    aDestra(euro(r.annuale), xVal, y, { size: 10.5 });
    y -= 14;
    y = paragrafo(r.testo, M, y, L * 0.5, { size: 9, color: GRIGIO, interlinea: 1.35 }) + 9 * 1.35;
    y -= 10;
    page.drawLine({ start: { x: M, y }, end: { x: M + L, y }, thickness: 0.5, color: FILO });
  }
  y -= 18;
  scrivi('Totale', M, y, { font: bold, size: 11, color: INCHIOSTRO });
  aDestra(`${Math.round(c.quota * 100)}%`, xQuota, y, { font: bold, size: 10.5 });
  aDestra(ore1(c.oreMese), xOre, y, { font: bold, size: 10.5 });
  aDestra(euro(c.annuale), xVal, y, { font: bold, size: 10.5 });
  y -= 28;

  // Come lo calcoliamo
  scrivi('COME LO CALCOLIAMO', M, y, { font: bold, size: 8.5, color: ORO });
  y -= 18;
  y = paragrafo(`${c.formula} = ${euro(c.annuale)} in un anno.`, M, y, L, { font: bold, size: 10.5, color: INCHIOSTRO });
  y -= 4;
  y = paragrafo(`Contiamo ${GIORNI_ANNO} giorni lavorativi l’anno. Le quote sono prudenti: ogni modulo recupera solo una parte del tempo sulla posta, e tutti insieme al massimo il ${Math.round(MASSIMO * 100)}%. Le ore al mese sono un dodicesimo di quelle dell’anno.`, M, y, L, { size: 9.5, color: GRIGIO });

  // Invito alla Diagnosi: in fondo alla pagina, o subito sotto il testo se il testo arriva più in basso
  const hBox = 86;
  const yBox = Math.min(M + 24, y - 18 - hBox);
  page.drawRectangle({ x: M, y: yBox, width: L, height: hBox, color: CARTA, borderColor: ORO_CHIARO, borderWidth: 1 });
  scrivi('Verifichiamo questo numero sui flussi reali del tuo studio', M + 18, yBox + hBox - 26, { font: bold, size: 12.5, color: INCHIOSTRO });
  scrivi('Diagnosi gratuita di 20 minuti, direttamente con Federico Garau, fondatore.', M + 18, yBox + hBox - 44, { size: 10, color: TESTO });
  const link = 'Prenota la Diagnosi: www.innovalexai.it/video';
  scrivi(link, M + 18, yBox + 16, { font: bold, size: 10.5, color: ORO });
  const annotazione = doc.context.register(doc.context.obj({
    Type: 'Annot',
    Subtype: 'Link',
    Rect: [M, yBox, M + L, yBox + hBox],
    Border: [0, 0, 0],
    A: { Type: 'Action', S: 'URI', URI: PDFString.of(DIAGNOSI) }
  }));
  page.node.set(PDFName.of('Annots'), doc.context.obj([annotazione]));

  // Piè di pagina solo se c'è posto sotto l'invito
  if (yBox >= M + 10) scrivi('INNOVALEX · Tu fai solo l’avvocato. · www.innovalexai.it', M, M - 4, { size: 8.5, color: GRIGIO });
  return doc.save();
};

// ---------- Mail ----------
const html = (v) => String(v).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

const mailCalcolo = (c, { nome, studio }) => {
  const oggetto = nome ? `${nome}, il calcolo per il tuo studio` : 'Il calcolo per il tuo studio';
  const anteprima = `${ore1(c.oreMese)} al mese restituite allo studio, modulo per modulo. In allegato il PDF.`;
  const saluto = nome ? `Buongiorno ${nome},` : 'Buongiorno,';

  const testo = [
    saluto,
    '',
    `ecco il calcolo che hai chiesto sul sito di INNOVALEX${studio ? ` per ${studio}` : ''}. In allegato trovi il PDF, da tenere o da girare ai colleghi.`,
    '',
    `I tuoi numeri: ${fNum.format(c.ore)} h al giorno sulla posta${c.avvocati === 1 ? '' : ' per avvocato'}, ${euro(c.tariffa)} l’ora, ${c.avvocati} ${c.avvocati === 1 ? 'avvocato' : 'avvocati'}.`,
    '',
    `Ore restituite al tuo studio ogni mese: ${ore1(c.oreMese)}`,
    `Valore del tempo recuperabile in un anno: ${euro(c.annuale)}`,
    c.avvocati === 1 ? `Tempo recuperato: circa ${c.minutiGiorno} minuti al giorno` : `Per ogni avvocato: circa ${c.minutiGiorno} minuti al giorno`,
    '',
    'Modulo per modulo:',
    ...c.righe.map((r) => `- ${r.nome} (${Math.round(r.quota * 100)}%): ${ore1(r.oreMese)} al mese, ${euro(r.annuale)} in un anno`),
    '',
    `Come lo calcoliamo: ${c.formula} = ${euro(c.annuale)}. Non è un incasso garantito: è il valore, alla tua tariffa, del tempo che torna al lavoro legale.`,
    '',
    'Questo numero lo verifichiamo sui flussi reali del tuo studio nella Diagnosi gratuita di 20 minuti, direttamente con Federico Garau, il fondatore:',
    DIAGNOSI,
    '',
    'Il team di INNOVALEX',
    'Tu fai solo l’avvocato.',
    '',
    '--',
    'Ricevi questa mail perché hai chiesto il calcolo dettagliato sul sito innovalexai.it.',
    'INNOVALEX · www.innovalexai.it'
  ].join('\n');

  const p = 'margin:0 0 16px;font-size:16px;line-height:1.55;color:#1a1a1a';
  const cella = 'padding:9px 0;border-bottom:1px solid #e5e5e5;font-size:15px;line-height:1.4;color:#1a1a1a';
  const righe = c.righe.map((r) => `<tr><td style="${cella}"><b>${html(r.nome)}</b> <span style="color:#777777">${Math.round(r.quota * 100)}%</span></td><td style="${cella};text-align:right;white-space:nowrap">${html(ore1(r.oreMese))}/mese</td><td style="${cella};text-align:right;white-space:nowrap;padding-left:14px">${html(euro(r.annuale))}/anno</td></tr>`).join('');
  const numero = (valore, etichetta) => `<td style="padding:0 10px 0 0;vertical-align:top;width:33%"><div style="font-size:22px;font-weight:700;color:#610017;line-height:1.2">${html(valore)}</div><div style="font-size:13px;color:#52525b;line-height:1.35;padding-top:4px">${etichetta}</div></td>`;

  const corpoHtml = `<!DOCTYPE html>
<html lang="it">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${html(oggetto)}</title></head>
<body style="margin:0;padding:0;background:#ffffff">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${html(anteprima)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding:28px 20px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;margin:0 auto;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif">
<tr><td>
<p style="${p}">${html(saluto)}</p>
<p style="${p}">ecco il calcolo che hai chiesto sul sito di INNOVALEX${studio ? ` per <b>${html(studio)}</b>` : ''}. In allegato trovi il PDF, da tenere o da girare ai colleghi.</p>
<p style="${p};color:#555555;font-size:14px">I tuoi numeri: ${html(fNum.format(c.ore))} h al giorno sulla posta${c.avvocati === 1 ? '' : ' per avvocato'}, ${html(euro(c.tariffa))} l’ora, ${c.avvocati} ${c.avvocati === 1 ? 'avvocato' : 'avvocati'}.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px;background:#faf7f2;border:1px solid #e5dfd5;border-radius:6px"><tr><td style="padding:18px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
${numero(ore1(c.oreMese), 'ore restituite al tuo studio ogni mese')}
${numero(euro(c.annuale), 'valore del tempo recuperabile in un anno')}
${numero(`${c.minutiGiorno} min`, c.avvocati === 1 ? 'al giorno, restituiti allo studio' : 'al giorno, per ogni avvocato')}
</tr></table>
</td></tr></table>
<p style="${p};margin-bottom:6px;font-weight:600">Modulo per modulo</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 18px">${righe}</table>
<p style="${p};font-size:14px;color:#555555">Come lo calcoliamo: ${html(c.formula)} = ${html(euro(c.annuale))}. Non è un incasso garantito: è il valore, alla tua tariffa, del tempo che torna al lavoro legale.</p>
<p style="${p}">Questo numero lo verifichiamo sui flussi reali del tuo studio nella Diagnosi gratuita di 20 minuti, direttamente con Federico Garau, il fondatore.</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 22px"><tr><td style="background:#610017;border-radius:4px"><a href="${html(DIAGNOSI)}" style="display:inline-block;padding:13px 22px;font-size:16px;font-weight:600;color:#faf7f2;text-decoration:none">Prenota la Diagnosi di 20 minuti</a></td></tr></table>
<p style="${p};margin-bottom:28px">Il team di INNOVALEX<br><span style="color:#555555">Tu fai solo l’avvocato.</span></p>
<p style="margin:0;padding-top:16px;border-top:1px solid #e5e5e5;font-size:12px;line-height:1.5;color:#777777">Ricevi questa mail perché hai chiesto il calcolo dettagliato sul sito innovalexai.it.<br>INNOVALEX · <a href="${SITO}" style="color:#777777">www.innovalexai.it</a></p>
</td></tr>
</table>
</td></tr></table>
</body>
</html>`;

  return { oggetto, html: corpoHtml, testo };
};

module.exports = { MODULI, calcolaDettaglio, pdfCalcolo, mailCalcolo, dataItaliana };
