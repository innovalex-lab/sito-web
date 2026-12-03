// Crea dati-prova/scan_0042.pdf: la diffida ad adempiere di Edilvetta Costruzioni Spa a Rossi Srl (storia allineata alla demo: forniture contestate), una pagina con l'aspetto di una scansione.
// Dati inventati (gli stessi nomi del sito). Il testo resta selezionabile, così il prodotto lo può leggere.
// Uso: node crea-allegato.mjs [AAAA-MM-GG]   (data della lettera; senza argomento: ieri)
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const qui = path.dirname(fileURLToPath(import.meta.url));
const uscita = path.join(qui, '..', 'dati-prova', 'scan_0042.pdf');

const data = process.argv[2] ? new Date(process.argv[2] + 'T12:00:00') : new Date(Date.now() - 24 * 3600 * 1000);
const dataLettera = data.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });

const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>
  @page { size: A4; margin: 0; }
  html, body { margin: 0; }
  body { width: 210mm; height: 297mm; background: #e9e7e1; overflow: hidden; position: relative; }
  .foglio { position: absolute; inset: 0; background: linear-gradient(178deg, #f4f2ec 0%, #efede6 60%, #e6e3db 100%); transform: rotate(-0.5deg) scale(1.01); padding: 24mm 26mm 20mm 28mm; box-sizing: border-box;
    font-family: 'Times New Roman', Times, serif; font-size: 12.2pt; line-height: 1.5; color: #23232b; }
  .ombra { position: absolute; left: 0; top: 0; bottom: 0; width: 9mm; background: linear-gradient(90deg, rgba(0,0,0,.16), rgba(0,0,0,0)); }
  .testata { font-family: Arial, Helvetica, sans-serif; border-bottom: 1.5pt solid #3a3a44; padding-bottom: 4mm; margin-bottom: 11mm; }
  .testata b { font-size: 19pt; letter-spacing: .04em; }
  .testata span { display: block; font-size: 9pt; color: #44444e; margin-top: 1mm; }
  .dest { margin-left: 92mm; margin-bottom: 9mm; }
  .via { font-size: 10.5pt; font-style: italic; margin-bottom: 7mm; }
  .oggetto { font-weight: bold; margin-bottom: 7mm; }
  p { margin: 0 0 4.5mm; text-align: justify; }
  .firma { margin-left: 100mm; margin-top: 12mm; }
  .firma svg { display: block; width: 46mm; height: 16mm; margin-top: 1mm; }
  .timbro { position: absolute; right: 14mm; bottom: 26mm; width: 34mm; height: 34mm; border: 1.6pt solid rgba(40,60,130,.55); border-radius: 50%; transform: rotate(-14deg);
    font-family: Arial, sans-serif; font-size: 8pt; color: rgba(40,60,130,.6); display: flex; align-items: center; justify-content: center; text-align: center; line-height: 1.25; }
</style></head><body><div class="foglio">
  <div class="testata"><b>EDILVETTA COSTRUZIONI SPA</b><span>Costruzioni e ristrutturazioni. Via dei Cantieri 18, Roma</span></div>
  <div>Roma, ${dataLettera}</div>
  <div class="dest">Spett.le<br><b>Rossi Srl</b><br>Via delle Officine 7<br>Roma</div>
  <div class="via">Raccomandata a/r, anticipata via email</div>
  <div class="oggetto">Oggetto: contratto quadro di fornitura del 12 gennaio 2026. Diffida ad adempiere ai sensi dell'art. 1454 del codice civile.</div>
  <p>Con la presente contestiamo le consegne del 14 aprile e del 9 maggio 2026, che risultano incomplete e in parte non conformi a quanto ordinato, come già segnalato con la nostra comunicazione del 6 ottobre 2026.</p>
  <p>Per questa ragione abbiamo sospeso il pagamento delle fatture relative a quelle consegne.</p>
  <p>Vi diffidiamo pertanto a completare le consegne e a sostituire il materiale non conforme <b>entro 15 giorni dal ricevimento della presente</b>.</p>
  <p>Decorso inutilmente questo termine, il contratto si intenderà risolto di diritto, con riserva di chiedere il risarcimento dei danni.</p>
  <p>Distinti saluti.</p>
  <div class="firma">Edilvetta Costruzioni Spa<br>L'amministratore delegato
    <svg viewBox="0 0 230 80"><path d="M6 52 C 22 8, 38 6, 40 44 S 58 70, 70 34 S 92 12, 98 46 S 120 62, 132 30 S 160 22, 168 48 S 200 40, 224 26" fill="none" stroke="#1d2a6b" stroke-width="2.2" stroke-linecap="round"/></svg>
  </div>
  <div class="timbro">EDILVETTA<br>COSTRUZIONI SPA<br>ROMA</div>
  <div class="ombra"></div>
</div></body></html>`;

const browser = await chromium.launch();
const pagina = await browser.newPage();
await pagina.setContent(html);
await pagina.pdf({ path: uscita, format: 'A4', printBackground: true });
await browser.close();
console.log('Creato', uscita, 'con data', dataLettera);
