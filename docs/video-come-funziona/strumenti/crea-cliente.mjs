// Crea dal pannello il cliente per il mittente della mail aperta. L'indirizzo non passa da qui: lo prende dal suggerimento del modulo.
// Uso: node crea-cliente.mjs "<oggetto della mail>" "<nome del cliente>"
import { collega, apriPannello } from './collega.mjs';
const [oggetto, nomeCliente] = process.argv.slice(2);
const { browser, contesto } = await collega();
const o = contesto.pages().find((x) => x.url().includes('outlook.cloud.microsoft')); await o.bringToFront();
await o.locator('[role=option]', { hasText: oggetto }).first().click(); await o.waitForTimeout(3000);
const f = await apriPannello(o); await o.waitForTimeout(2500);
await f.getByRole('button', { name: 'Crea cliente nuovo' }).first().click(); await o.waitForTimeout(1200);
const nome = f.locator('input[type=text]').first(); const email = f.locator('input[type=email]').first();
const sugg = await email.getAttribute('placeholder');
if (!sugg || !sugg.includes('@')) { console.log('Suggerimento dell\'indirizzo non trovato: mi fermo.'); await browser.close(); process.exit(1); }
await nome.fill(nomeCliente); await email.fill(sugg); await o.waitForTimeout(500);
await o.screenshot({ path: '../fase2/schermate/67-prova-crea-cliente-compilato.png' });
await f.getByRole('button', { name: 'Crea cliente', exact: true }).click(); await o.waitForTimeout(4000);
console.log((await f.locator('body').innerText()).replace(/\n{2,}/g, '\n').replace(/[A-Za-z0-9._%+-]+@gmail\.com/g, '[indirizzo gmail]').slice(0, 1300));
await o.screenshot({ path: '../fase2/schermate/68-prova-cliente-creato.png' });
await browser.close();
