// Addım — hesabı silmək (Google Play tələbi)
// POST /api/account {token, action:'delete'} -> {ok:true}
// Hesab, sessiyalar, profil, liqa, dostlar, bildirişlər, Premium və statistikadakı cihaz izləri silinir.
import { json } from '../_shared.js';
import { authSchema, sessionAccount } from '../_auth.js';

export async function onRequest({ request, env }) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  if (!env.DB) return json({ error: 'db_not_bound' }, 503);
  let b; try { b = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
  if (b.action !== 'delete') return json({ error: 'bad_action' }, 400);
  await authSchema(env.DB);
  const acc = await sessionAccount(env.DB, b.token);
  if (!acc) return json({ error: 'need_login' }, 401);
  const uid = acc.uid, sub = acc.sub;
  // hər cədvəl ayrıca: biri yoxdursa, digərləri yenə silinsin
  const Q = [
    ['DELETE FROM sessions WHERE sub = ?1', sub], ['DELETE FROM accounts WHERE sub = ?1', sub],
    ['DELETE FROM profiles WHERE id = ?1', uid], ['DELETE FROM people WHERE id = ?1', uid],
    ['DELETE FROM friends WHERE a = ?1 OR b = ?1', uid], ['DELETE FROM inbox WHERE to_id = ?1 OR from_id = ?1', uid],
    ['DELETE FROM blocks WHERE a = ?1 OR b = ?1', uid],
    ['DELETE FROM scores_v2 WHERE id = ?1', uid], ['DELETE FROM tiers WHERE id = ?1', uid], ['DELETE FROM medals WHERE id = ?1', uid],
    ['DELETE FROM push_subs WHERE uid = ?1', uid], ['DELETE FROM premium WHERE id = ?1', uid], ['DELETE FROM trials WHERE id = ?1', uid],
    ['DELETE FROM users WHERE uid = ?1', uid], ['DELETE FROM daily WHERE uid = ?1', uid], ['DELETE FROM events WHERE uid = ?1', uid],
    ['DELETE FROM stt_use WHERE uid = ?1', uid], ['UPDATE feedback SET uid = NULL WHERE uid = ?1', uid],
  ];
  for (const [q, v] of Q) { try { await env.DB.prepare(q).bind(v).run(); } catch {} }
  return json({ ok: true });
}
