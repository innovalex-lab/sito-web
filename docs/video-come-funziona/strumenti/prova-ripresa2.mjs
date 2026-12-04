import { collega } from './collega.mjs';
import { preparaRipresa } from './riprendi.mjs';
const { browser, contesto } = await collega();
const o = contesto.pages().find((x) => x.url().includes('outlook.cloud.microsoft')); await o.bringToFront();
const r = await preparaRipresa(o, contesto, 'prova-2x', { larghezza: 1392, scala: 2 });
await r.vai(300, 300, 0); await r.inizia();
await r.muovi(1000, 500, 1200); await r.muovi(400, 600, 1200); await r.muovi(900, 200, 1200);
await r.finisci(); await r.chiudi();
browser.close().catch(() => {}); setTimeout(() => process.exit(0), 1200);
