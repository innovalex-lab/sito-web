// Ripresa C2 (4/12, ritmo lento, con la mail delle 11:55 appena archiviata): la cartella di lavoro in INNOVALEX/STUDIO su OneDrive.
import fs from 'node:fs';
import { collega } from './collega.mjs';
import { preparaRipresa } from './riprendi.mjs';
const base = fs.readFileSync('./od.mjs', 'utf8').match(/const base = ['"`]([^'"`]+)['"`]/)[1];
const { browser, contesto } = await collega();
const o = contesto.pages().find((x) => x.url().includes('sharepoint.com')); await o.bringToFront();
await o.goto(base + 'INNOVALEX/STUDIO/Avv. Sara Lombrici'.split('/').map(encodeURIComponent).join('/'), { waitUntil: 'domcontentloaded' }); await o.waitForTimeout(6000);
const r = await preparaRipresa(o, contesto, 'C2-studio', { larghezza: 1392, scala: 2 });
const tempi = {}; const t0 = Date.now(); const segna = (n) => { tempi[n] = +((Date.now() - t0) / 1000).toFixed(2); console.log('  ', n, tempi[n]); };
const nome = (t) => o.locator('[role=row] [role=rowheader] span[role=button], [role=row] [role=rowheader] button, [role=row] [role=rowheader] a').filter({ hasText: new RegExp('^' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first();
// la colonna Nome si allarga trascinando il bordo dell'intestazione (impostazione di vista)
const allarga = async () => {
  const h = o.locator('[role=columnheader]').filter({ hasText: /^Nome/ }).first(); const b = await h.boundingBox(); if (!b || b.width > 520) return;
  const x = b.x + b.width - 1, y = b.y + b.height / 2;
  await o.mouse.move(x, y); await o.mouse.down(); await o.mouse.move(x + 150, y, { steps: 8 }); await o.mouse.move(x + 330, y, { steps: 8 }); await o.mouse.up(); await o.waitForTimeout(700);
  console.log('   colonna Nome:', Math.round(b.width), '→', Math.round((await h.boundingBox()).width));
};
const via = async () => { await r.muovi(1180, 640, 700); };
try {
  await allarga();
  await r.vai(1180, 640, 0); await o.mouse.move(1180, 640); await r.inizia(); segna('inizio'); await r.pausa(2400);
  segna('clic-cliente'); await r.clic(nome('Rossi Srl'), { dopo: 150 }); await via(); await r.pausa(2800);
  segna('clic-pratica'); await r.clic(nome('Rossi Srl c. Edilvetta'), { dopo: 150 }); await via(); await r.pausa(3800);
  segna('clic-mail'); await r.clic(nome('Mail'), { dopo: 150 }); await via(); await allarga(); await r.pausa(1800); await r.sopra(o.getByText(/minut[oi] fa/).first(), { ms: 900 }).catch(() => {}); await r.pausa(4200); segna('mail-viste');
  await via(); await o.goBack(); await r.pausa(2600); await r.cursore(); await r.vai(1180, 640, 0);
  segna('clic-allegati'); await r.clic(nome('Allegati'), { dopo: 150 }); await via(); await r.pausa(5000); segna('allegati-visti');
} catch (e) { console.log('ERRORE', e.message.split('\n')[0]); }
fs.writeFileSync('../riprese/C2-studio-tempi.json', JSON.stringify(tempi, null, 1));
await r.finisci(); await r.chiudi();
browser.close().catch(() => {}); setTimeout(() => process.exit(0), 1500);
