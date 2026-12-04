// Crea un PDF semplice di una pagina per le mail di preparazione. Dati inventati.
// Uso: node crea-doc.mjs <file di uscita in dati-prova> "<titolo>" "<paragrafo>" ["<paragrafo>" ...]
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const qui = path.dirname(fileURLToPath(import.meta.url));
const [nome, titolo, ...par] = process.argv.slice(2);
const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>@page{size:A4;margin:0}body{margin:0;padding:26mm 24mm;font-family:'Times New Roman',serif;font-size:12pt;line-height:1.5;color:#22222a;background:#f6f4ee}h1{font-size:15pt;text-align:center;margin:0 0 10mm;letter-spacing:.03em}p{margin:0 0 4.5mm;text-align:justify}</style></head><body><h1>${titolo}</h1>${par.map((x) => `<p>${x}</p>`).join('')}</body></html>`;
const b = await chromium.launch(); const pg = await b.newPage(); await pg.setContent(html);
await pg.pdf({ path: path.join(qui, '..', 'dati-prova', nome), format: 'A4', printBackground: true }); await b.close(); console.log('Creato', nome);
