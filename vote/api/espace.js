import { send } from './_store.js';
import { isStudent, readConfig } from './_auth.js';
import { SESSIONS } from './_q.js';

export default async function handler(req, res) {
  try {
    if (!(await isStudent(req))) return send(res, 401, { error: 'code' });
    const cfg = await readConfig();
    const sessions = Object.entries(SESSIONS).filter(([id, s]) => s.deck && cfg.published[id])
      .map(([id, s]) => ({ id, title: s.title, deck: `/deck/${id}.html`, pdf: `/deck/pdf/${id}.pdf` }));
    const resources = (cfg.resources || []).filter(r => r.published !== false)
      .map(({ id, title, desc, url, session, kind }) => ({ id, title, desc, url, session, kind }));
    // Les sondages à remplir dans l'espace, sans attendre le formateur.
    const polls = Object.entries(SESSIONS).flatMap(([id, s]) => (s.acts || [])
      .filter(a => a.always && (a.kind === 'poll' || a.kind === 'word'))
      .map(a => a.kind === 'word'
        ? { r: id, id: a.id, kind: 'word', title: a.title }
        : { r: id, id: a.id, kind: 'poll', title: a.title, questions: a.questions.map(q => ({ q: q.q, o: q.o })) }));
    send(res, 200, { sessions, resources, polls });
  } catch (e) { console.error(e); send(res, 500, { error: 'serveur' }); }
}
