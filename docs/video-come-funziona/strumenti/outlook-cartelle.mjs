// Elenca le cartelle della casella DEV in Outlook web (solo lettura).
import { collega } from './collega.mjs';
const { browser, contesto } = await collega();
const o = contesto.pages().find((x) => x.url().includes('outlook.cloud.microsoft'));
await o.bringToFront(); await o.waitForTimeout(1500);
console.log((await o.evaluate(() => [...document.querySelectorAll('[role=treeitem]')].map((e) => (e.getAttribute('aria-level') || '') + ' ' + (e.getAttribute('title') || e.innerText || '').replace(/\s+/g, ' ').slice(0, 70)).filter((x, i, v) => v.indexOf(x) === i).slice(0, 60))).join('\n'));
await browser.close();
