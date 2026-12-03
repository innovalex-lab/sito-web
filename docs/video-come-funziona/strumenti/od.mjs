// Elenca una cartella del OneDrive DEV: node od.mjs "<percorso sotto Documents>" [nome schermata]
import { collega } from './collega.mjs';
const [percorso, nome] = process.argv.slice(2);
const { browser, contesto } = await collega();
let o = contesto.pages().find((x) => x.url().includes('sharepoint.com'));
if (!o) o = await contesto.newPage();
await o.bringToFront();
const base = 'https://innovalexai-my.sharepoint.com/personal/innovalex_innovalexai_it/Documents/';
await o.goto(base + percorso.split('/').map(encodeURIComponent).join('/'), { waitUntil: 'domcontentloaded' });
await o.waitForTimeout(7000);
console.log('TITOLO', await o.title());
console.log((await o.evaluate(() => [...document.querySelectorAll('[role=row]')].map((r) => r.innerText.replace(/\s*\n\s*/g, ' | ').slice(0, 170)).slice(0, 40))).join('\n'));
if (nome) await o.screenshot({ path: `../fase2/schermate/${nome}.png` });
await browser.close();
