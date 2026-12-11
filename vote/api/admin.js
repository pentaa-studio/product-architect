import crypto from 'node:crypto';
import { send, readBody, list, cached } from './_store.js';
import { isHost, readConfig, writeConfig, normCode } from './_auth.js';
import { latestVotes, aggregate } from './_logic.js';
import { SESSIONS } from './_q.js';

const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
const okUrl = u => /^https?:\/\//i.test(u) || u.startsWith('/');

async function stats() {
  return cached('admin:stats', 8000, async () => Promise.all(Object.entries(SESSIONS).map(async ([id, s]) => {
    const acts = await Promise.all(s.acts.map(async a => {
      const votes = await latestVotes(id, a.id);
      const ag = aggregate(a, votes);
      const out = { id: a.id, kind: a.kind, title: a.title, n: ag.n,
        last: votes.reduce((m, v) => Math.max(m, +v.at), 0) || null };
      if (a.kind === 'poll') out.questions = a.questions.map((q, i) => ({ q: q.q, o: q.o, counts: ag.counts[i] }));
      if (a.kind === 'word') out.words = ag.words.slice(0, 15);
      if (a.kind === 'quiz') {
        const done = ag.people.filter(p => p.done);
        out.total = ag.total; out.done = done.length;
        out.avg = done.length ? done.reduce((x, p) => x + p.score, 0) / done.length : null;
        out.top = ag.people.slice(0, 10).map(p => ({ name: p.name || '?', score: p.score }));
        out.perQ = ag.perQ.map((p, i) => ({ q: a.questions[i].q, rate: p.n ? p.counts[p.ok] / p.n : null }));
      }
      out.names = [...new Set(votes.map(v => v.n).filter(Boolean))];
      return out;
    }));
    const names = [...new Set(acts.flatMap(a => a.names))].sort((x, y) => x.localeCompare(y, 'fr'));
    const last = Math.max(0, ...acts.map(a => a.last || 0)) || null;
    const slide = (await list(`r/${id}/slide.json`))[0];
    return { id, title: s.title, deck: !!s.deck, acts: acts.map(({ names, ...a }) => a), names, last,
      lastSlide: slide ? +slide.uploadedAt : null };
  })));
}

export default async function handler(req, res) {
  try {
    if (!isHost(req)) return send(res, 401, { error: 'mot de passe' });
    if (req.method === 'GET') {
      const [cfg, sessions] = await Promise.all([readConfig(), stats()]);
      return send(res, 200, { config: cfg, sessions });
    }
    if (req.method !== 'POST') return send(res, 405, { error: 'méthode' });
    const b = await readBody(req);
    const cfg = structuredClone(await readConfig());
    if (typeof b.code === 'string') {
      const c = normCode(b.code).replace(/[^A-Z0-9-]/g, '').slice(0, 24);
      if (c.length < 4) return send(res, 400, { error: 'Le code doit faire au moins 4 caractères' });
      cfg.code = c;
    }
    if (b.publish && SESSIONS[b.publish.id]) cfg.published = { ...cfg.published, [b.publish.id]: !!b.publish.on };
    if (b.addResource) {
      const r = b.addResource, url = clean(r.url, 500);
      if (!clean(r.title, 120) || !okUrl(url)) return send(res, 400, { error: 'Titre et lien (https://…) requis' });
      cfg.resources = [...(cfg.resources || []), { id: crypto.randomUUID().slice(0, 8), title: clean(r.title, 120), desc: clean(r.desc, 400),
        url, session: SESSIONS[r.session] ? r.session : '', kind: clean(r.kind, 20) || 'lien', published: true, at: Date.now() }];
    }
    if (b.updateResource) cfg.resources = (cfg.resources || []).map(x => x.id === b.updateResource.id ? { ...x, published: !!b.updateResource.published } : x);
    if (b.deleteResource) cfg.resources = (cfg.resources || []).filter(x => x.id !== b.deleteResource);
    if (b.moveResource) {
      const rs = [...(cfg.resources || [])], i = rs.findIndex(x => x.id === b.moveResource.id), j = i + (b.moveResource.dir < 0 ? -1 : 1);
      if (i >= 0 && j >= 0 && j < rs.length) [rs[i], rs[j]] = [rs[j], rs[i]];
      cfg.resources = rs;
    }
    await writeConfig(cfg);
    send(res, 200, { config: cfg });
  } catch (e) { console.error(e); send(res, 500, { error: 'serveur' }); }
}
