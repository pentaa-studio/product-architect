// Accès : un mot de passe formateur (variable HOST_PASS) et un code commun
// pour les apprenants (réglé depuis /accueil, rangé dans config.json).
// Sans HOST_PASS (en local), tout est ouvert, comme avant.
import crypto from 'node:crypto';
import { getJSON, putJSON, cached, bust } from './_store.js';

const PASS = process.env.HOST_PASS || '';
const LOCAL = !!process.env.LOCAL_STORE;
const AGE = 60 * 60 * 24 * 120; // 4 mois

const sign = v => crypto.createHmac('sha256', PASS || 'local').update(v).digest('base64url');
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
export const normCode = c => String(c || '').trim().toUpperCase().replace(/\s+/g, '');

export const DEFAULT = { code: 'MUSICMOODS', published: { s1: true, s2: true, s3: false }, resources: [] };
export async function readConfig() {
  return cached('cfg', 3000, async () => ({ ...DEFAULT, ...((await getJSON('config.json')) || {}) }));
}
export async function writeConfig(c) { await putJSON('config.json', c); bust('cfg'); }

function cookies(req) {
  const o = {};
  for (const p of String(req.headers.cookie || '').split(';')) { const i = p.indexOf('='); if (i > 0) o[p.slice(0, i).trim()] = p.slice(i + 1).trim(); }
  return o;
}
export function isHost(req, k) {
  if (!PASS) return true;
  if (k && same(k, PASS)) return true;
  const c = cookies(req).mm_h;
  return !!c && same(c, sign('host'));
}
export async function isStudent(req) {
  if (isHost(req)) return true;
  const c = cookies(req).mm_s, cfg = await readConfig();
  return !!c && !!cfg.code && same(c, sign('stu:' + normCode(cfg.code)));
}
export function setCookie(res, name, value) {
  const base = `${name}=${value}; Path=/; HttpOnly; SameSite=Lax${LOCAL ? '' : '; Secure'}`;
  res.setHeader('set-cookie', value ? `${base}; Max-Age=${AGE}` : `${base}; Max-Age=0`);
}
export const hostToken = () => sign('host');
export const studentToken = code => sign('stu:' + normCode(code));
export const checkPass = p => !PASS || same(String(p || ''), PASS);
export const hasPass = () => !!PASS;
