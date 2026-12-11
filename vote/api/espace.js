import { send } from './_store.js';
import { isStudent, readConfig } from './_auth.js';
import { SESSIONS } from './_q.js';

export default async function handler(req, res) {
  try {
    if (!(await isStudent(req))) return send(res, 401, { error: 'code' });
    const cfg = await readConfig();
    const sessions = Object.entries(SESSIONS).filter(([id, s]) => s.deck && cfg.published[id])
      .map(([id, s]) => ({ id, title: s.title, deck: `/deck/${id}.html` }));
    const resources = (cfg.resources || []).filter(r => r.published !== false)
      .map(({ id, title, desc, url, session, kind }) => ({ id, title, desc, url, session, kind }));
    send(res, 200, { sessions, resources });
  } catch (e) { console.error(e); send(res, 500, { error: 'serveur' }); }
}
