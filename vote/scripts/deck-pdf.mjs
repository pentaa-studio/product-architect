// Fabrique le PDF de chaque deck (public/deck/pdf/s1.pdf…), slide par slide, toutes les étapes affichées.
// Usage : servir vote/public en local, puis
//   node scripts/deck-pdf.mjs http://localhost:3010 s1 s2 s3
// Rien à installer : le script pilote le Chrome de la machine par le protocole DevTools (Node 22+).
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const [base = 'http://localhost:3010', ...ids] = process.argv.slice(2);
const decks = ids.length ? ids : ['s1', 's2', 's3'];
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'deck', 'pdf');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const W = 1600, H = 900;
const sleep = ms => new Promise(r => setTimeout(r, ms));

const profile = mkdtempSync(join(tmpdir(), 'deck-pdf-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
  '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${W},${H}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const wsUrl = await new Promise((ok, ko) => {
  let buf = '';
  chrome.stderr.on('data', d => { buf += d; const m = buf.match(/DevTools listening on (ws:\S+)/); if (m) ok(m[1]); });
  chrome.on('exit', c => ko(new Error('Chrome s\'est arrêté (' + c + ')')));
});

const ws = new WebSocket(wsUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let seq = 0; const wait = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && wait.has(m.id)) { const { ok, ko } = wait.get(m.id); wait.delete(m.id); m.error ? ko(new Error(m.error.message)) : ok(m.result); } });
const send = (method, params = {}, sessionId) => new Promise((ok, ko) => { const id = ++seq; wait.set(id, { ok, ko }); ws.send(JSON.stringify({ id, method, params, sessionId })); });

const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
const page = (m, p) => send(m, p, sessionId);
const evaluate = async expr => (await page('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.value;
await page('Page.enable');
await page('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
await page('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });

mkdirSync(OUT, { recursive: true });
for (const id of decks) {
  await page('Page.navigate', { url: `${base}/deck/${id}.html?live=thumb` });
  for (let t = 0; t < 100 && !(await evaluate('!!(window.DeckAPI && document.fonts && document.fonts.status === "loaded")')); t++) await sleep(100);
  await sleep(800);
  const title = await evaluate('document.title');
  const count = await evaluate('DeckAPI.count');
  const shots = [];
  for (let i = 0; i < count; i++) {
    await evaluate(`DeckAPI.go(${i}, DeckAPI.info(${i}).steps)`);
    await sleep(1400); // laisse finir les apparitions et les compteurs
    const { data } = await page('Page.captureScreenshot', { format: 'jpeg', quality: 82, clip: { x: 0, y: 0, width: W, height: H, scale: 1 } });
    shots.push(data);
  }
  // Une page par slide, au format 16/9.
  const html = `<!doctype html><meta charset="utf-8"><title>${title}</title><style>@page{size:${W}px ${H}px;margin:0}html,body{margin:0}img{display:block;width:${W}px;height:${H}px;page-break-after:always}</style>`
    + shots.map(s => `<img src="data:image/jpeg;base64,${s}">`).join('');
  await page('Page.navigate', { url: 'about:blank' });
  await sleep(200);
  const { frameTree } = await page('Page.getFrameTree');
  await page('Page.setDocumentContent', { frameId: frameTree.frame.id, html });
  await sleep(500);
  const { data } = await page('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
  writeFileSync(join(OUT, `${id}.pdf`), Buffer.from(data, 'base64'));
  console.log(`${id}.pdf : ${count} slides`);
}
ws.close(); chrome.kill(); await sleep(300); rmSync(profile, { recursive: true, force: true });
