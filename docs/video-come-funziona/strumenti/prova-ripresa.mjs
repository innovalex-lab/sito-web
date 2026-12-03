// Prova tecnica della registrazione sulla demo (nessun clic che modifica dati).
import { collega } from './collega.mjs';
import { preparaRipresa } from './riprendi.mjs';
const { browser, contesto } = await collega();
const d = contesto.pages().find((x) => x.url().startsWith('https://demo.innovalexai.it'));
await d.bringToFront();
await d.goto('https://demo.innovalexai.it/#/panoramica/dashboard'); await d.waitForTimeout(2500);
const r = await preparaRipresa(d, contesto, 'prova-tecnica');
await r.inizia();
await r.pausa(800);
await r.muovi(600, 300); await r.muovi(1200, 520); await r.onda(); await r.pausa(900);
const u = await r.finisci(); await r.chiudi();
await browser.close();
