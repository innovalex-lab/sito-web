import { collega } from './collega.mjs';
import { preparaRipresa } from './riprendi.mjs';
const BASE = 'https://demo.innovalexai.it';
const { browser, contesto } = await collega();
const d = contesto.pages().find((x) => x.url().startsWith(BASE)); await d.bringToFront();
await d.goto(BASE + '/#/panoramica/dashboard'); await d.waitForTimeout(1200); await d.goto(BASE + '/#/posta/archivio'); await d.waitForTimeout(2500);
const x = d.getByRole('button', { name: 'Chiudi menu', exact: true }).first(); if (await x.count()) { await x.click(); await d.waitForTimeout(700); }
const r = await preparaRipresa(d, contesto, 'D3-archivio', { larghezza: 1392, scala: 2 });
try {
  await r.vai(900, 600, 0); await r.inizia(); await r.pausa(1200);
  await r.clic(d.getByRole('button', { name: 'Tutti i clienti' }).first(), { dopo: 900 });
  const campo = d.locator('input:focus').first(); if (await campo.count()) { await d.keyboard.type('Rossi', { delay: 110 }); await r.pausa(700); }
  await r.clic(d.locator('[role=option], [role=listbox] li, li, button').filter({ hasText: /^Rossi Srl$/ }).first(), { dopo: 1200 });
  await r.muovi(760, 600, 900); await r.pausa(3000);
  console.log('righe:', await d.locator('main table tbody tr').count(), '| prima:', (await d.locator('main table tbody tr').first().innerText()).replace(/\s+/g, ' ').slice(0, 140));
} catch (e) { console.log('ERRORE', e.message.split('\n')[0]); }
await r.finisci(); await r.chiudi();
browser.close().catch(() => {}); setTimeout(() => process.exit(0), 1500);
