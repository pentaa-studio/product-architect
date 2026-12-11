import { send, readBody } from './_store.js';
import { isHost, isStudent, setCookie, hostToken, studentToken, checkPass, readConfig, normCode, hasPass } from './_auth.js';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') return send(res, 200, { host: isHost(req), student: await isStudent(req), locked: hasPass() });
    if (req.method !== 'POST') return send(res, 405, { error: 'méthode' });
    const b = await readBody(req);
    if (b.logout) { setCookie(res, b.logout === 'host' ? 'mm_h' : 'mm_s', ''); return send(res, 200, { ok: true }); }
    if (b.role === 'host') {
      if (!checkPass(b.pass)) { await new Promise(r => setTimeout(r, 600)); return send(res, 401, { error: 'Mot de passe incorrect' }); }
      setCookie(res, 'mm_h', hostToken()); return send(res, 200, { ok: true });
    }
    const cfg = await readConfig();
    if (!cfg.code || normCode(b.code) !== normCode(cfg.code)) { await new Promise(r => setTimeout(r, 600)); return send(res, 401, { error: 'Code incorrect' }); }
    setCookie(res, 'mm_s', studentToken(cfg.code)); send(res, 200, { ok: true });
  } catch (e) { console.error(e); send(res, 500, { error: 'serveur' }); }
}
