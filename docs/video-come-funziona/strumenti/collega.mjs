// Si collega al Chrome del profilo dedicato (aperto con --remote-debugging-port=9222) e restituisce browser e contesto.
// Il browser resta aperto: qui non si chiude mai, ci si scollega soltanto.
import { chromium } from 'playwright';
export async function collega() {
  const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
  const contesto = browser.contexts()[0];
  return { browser, contesto };
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const { browser, contesto } = await collega();
  for (const p of contesto.pages()) console.log(new URL(p.url()).origin + new URL(p.url()).pathname.slice(0, 40), '|', (await p.title()).slice(0, 60));
  await browser.close();
}

// Il riquadro del pannello INNOVALEX dentro Outlook (iframe di connect.innovalexai.it). Aspetta che compaia.
export async function pannello(pagina, attesaMs = 15000) {
  const fine = Date.now() + attesaMs;
  while (Date.now() < fine) {
    const f = pagina.frames().find((f) => f.url().includes('connect.innovalexai.it/addin'));
    if (f) return f;
    await pagina.waitForTimeout(300);
  }
  return null;
}

// Dopo un nuovo collegamento il riquadro già aperto non è visibile a Playwright: lo si riapre dal pulsante di Outlook.
// Riaprirlo azzera anche le scelte non confermate.
export async function apriPannello(pagina) {
  await pagina.bringToFront();
  let f = await pannello(pagina, 1500);
  if (!f) {
    await pagina.locator('[aria-label^="INNOVALEX - Apri il pannello"]').first().click();
    f = await pannello(pagina, 20000);
  }
  if (f) await f.getByText('Conferma', { exact: true }).waitFor({ timeout: 20000 }).catch(() => {});
  return f;
}
