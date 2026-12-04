// Registrazione di una scheda di Chrome a 1920×1080 via CDP, con cursore finto e effetto sul clic disegnati nella pagina.
// I fotogrammi arrivano solo quando la pagina cambia: li salvo con il loro tempo e ffmpeg li porta a 30 fps costanti.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const FFMPEG = '/opt/homebrew/bin/ffmpeg';
const L = 1920, A = 1080, SCALA = 1;
// Lo zoom si fa in ripresa, non in montaggio: una pagina larga 1280 punti resa a 1,5× dà 1920×1080 nitidi.
// (Catturare a 3840×2160 non funziona: Chrome cattura solo quello che entra nella finestra vera.)

const CURSORE = () => {
  if (document.getElementById('__cur')) return;
  const s = document.createElement('style');
  s.id = '__cur_stile';
  s.textContent = `#__cur{position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;width:28px;height:28px;transform:translate(960px,620px);transition:transform 0s cubic-bezier(.45,.05,.25,1);will-change:transform}
  #__cur svg{display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}
  .__onda{position:fixed;z-index:2147483646;pointer-events:none;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;border:3px solid #d2b072;background:rgba(210,176,114,.28);animation:__onda .65s ease-out forwards}
  @keyframes __onda{from{transform:scale(.6);opacity:1}to{transform:scale(4.2);opacity:0}}
  #__battito{position:fixed;right:0;bottom:0;width:2px;height:2px;z-index:2147483647;pointer-events:none;animation:__b .2s steps(2) infinite}
  @keyframes __b{from{background:#fefefe}to{background:#fdfdfd}}`;
  document.documentElement.appendChild(s);
  const c = document.createElement('div'); c.id = '__cur';
  // costruito con il DOM, non con innerHTML: Outlook lo rifiuta (Trusted Types)
  const NS = 'http://www.w3.org/2000/svg'; const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', '28'); svg.setAttribute('height', '28'); svg.setAttribute('viewBox', '0 0 28 28');
  const tr = document.createElementNS(NS, 'path'); tr.setAttribute('d', 'M5 3 L5 23 L10.2 18.4 L13.6 26 L17 24.5 L13.7 17 L21 17 Z');
  tr.setAttribute('fill', '#111827'); tr.setAttribute('stroke', '#ffffff'); tr.setAttribute('stroke-width', '1.6'); tr.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(tr); c.appendChild(svg);
  document.documentElement.appendChild(c);
  const b = document.createElement('div'); b.id = '__battito'; document.documentElement.appendChild(b); // tiene vivo il flusso dei fotogrammi
};

export async function preparaRipresa(pagina, contesto, nome, { cartella = '../riprese', larghezza = 1920, scala } = {}) {
  const LV = larghezza, AV = Math.round(larghezza * 9 / 16);
  const SC = scala ?? L / LV; const PW = Math.round(LV * SC / 2) * 2, PH = Math.round(AV * SC / 2) * 2; // dimensioni in punti veri del girato
  const dir = path.resolve(cartella, nome); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const cdp = await contesto.newCDPSession(pagina);
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: LV, height: AV, deviceScaleFactor: SC, mobile: false });
  await pagina.waitForTimeout(1200);
  await pagina.evaluate(CURSORE);
  const fot = []; let n = 0; let attiva = false; let pos = { x: Math.round(LV / 2), y: Math.round(AV * 0.6) };
  cdp.on('Page.screencastFrame', async (e) => {
    if (attiva) { const f = path.join(dir, `f${String(n++).padStart(6, '0')}.jpg`); fs.writeFileSync(f, Buffer.from(e.data, 'base64')); fot.push({ f, t: e.metadata.timestamp }); }
    cdp.send('Page.screencastFrameAck', { sessionId: e.sessionId }).catch(() => {});
  });
  const r = {
    dir, pagina, cdp,
    async cursore() { await pagina.evaluate(CURSORE); },
    async vai(x, y, ms = 0) { await pagina.evaluate(([x, y, ms]) => { const c = document.getElementById('__cur'); c.style.transitionDuration = ms + 'ms'; c.style.transform = `translate(${x - 5}px,${y - 3}px)`; }, [x, y, ms]); pos = { x, y }; },
    async inizia() { attiva = true; await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 96, maxWidth: PW, maxHeight: PH, everyNthFrame: 1 }); await pagina.waitForTimeout(400); },
    async pausa(ms) { await pagina.waitForTimeout(ms); },
    // movimento lento e pulito fino al punto, poi pausa breve
    async muovi(x, y, ms) { const d = Math.hypot(x - pos.x, y - pos.y); const durata = ms ?? Math.max(650, Math.min(1500, d * 1.5)); await r.vai(x, y, durata); await pagina.mouse.move(x, y, { steps: 12 }).catch(() => {}); await pagina.waitForTimeout(durata + 180); },
    async onda() { await pagina.evaluate(([x, y]) => { const o = document.createElement('div'); o.className = '__onda'; o.style.left = x + 'px'; o.style.top = y + 'px'; document.documentElement.appendChild(o); setTimeout(() => o.remove(), 800); }, [pos.x, pos.y]); },
    async centro(loc) { const b = await loc.boundingBox(); if (!b) throw new Error('elemento non visibile'); return { x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2), b }; },
    async clic(loc, { dx = 0, dy = 0, dopo = 900, ms } = {}) { const c = await r.centro(loc); await r.muovi(c.x + dx, c.y + dy, ms); await pagina.waitForTimeout(220); await r.onda(); await pagina.waitForTimeout(140); await pagina.mouse.click(c.x + dx, c.y + dy); await pagina.waitForTimeout(dopo); return c; },
    async sopra(loc, opz = {}) { const c = await r.centro(loc); await r.muovi(c.x + (opz.dx || 0), c.y + (opz.dy || 0), opz.ms); return c; },
    async finisci() {
      await pagina.waitForTimeout(500); attiva = false; await cdp.send('Page.stopScreencast').catch(() => {});
      if (fot.length < 2) throw new Error('pochi fotogrammi: ' + fot.length);
      const righe = []; for (let i = 0; i < fot.length; i++) { const d = i < fot.length - 1 ? Math.max(0.001, fot[i + 1].t - fot[i].t) : 0.2; righe.push(`file '${fot[i].f}'`, `duration ${d.toFixed(4)}`); }
      righe.push(`file '${fot[fot.length - 1].f}'`);
      const elenco = path.join(dir, 'elenco.txt'); fs.writeFileSync(elenco, righe.join('\n'));
      const uscita = path.resolve(cartella, nome + '.mp4');
      execFileSync(FFMPEG, ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', elenco, '-vf', `fps=30,scale=${PW}:${PH}:flags=lanczos,format=yuv420p`, '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', uscita]);
      const durata = fot[fot.length - 1].t - fot[0].t;
      fs.writeFileSync(path.join(dir, 'dati.json'), JSON.stringify({ fotogrammi: fot.length, durata }, null, 1));
      console.log(`RIPRESA ${nome}: ${fot.length} fotogrammi, ${durata.toFixed(1)} s → ${uscita}`);
      return uscita;
    },
    async chiudi() { await pagina.evaluate(() => { for (const id of ['__cur', '__cur_stile', '__battito']) document.getElementById(id)?.remove(); }).catch(() => {}); await cdp.send('Emulation.clearDeviceMetricsOverride').catch(() => {}); await cdp.detach().catch(() => {}); },
  };
  return r;
}
