// Addım — dostlar: sorğu, qəbul, dostların irəliləyişi, dürtmə və təbrik
// GET  /api/friends?uid=...&pid=...(ixtiyari: bir nəfərin kartı)
// POST /api/friends {uid, action:'request'|'accept'|'decline'|'remove'|'poke'|'seen', pid, kind, msg}
import { json, validId, ensureSchema, cleanCosmetics, premiumUntil, bakuDay } from '../_shared.js';
import { PEOPLE_SCHEMA, FRIEND_SCHEMAS, MSGS, pidOf, validPid } from '../_social.js';
import { vapidKeys, sendPush, PUSH_SCHEMA } from '../_push.js';
import { weekKey, TIERS } from './board.js';
import { safetySchema, hiddenFor, blockedBy, myBlocks, HIDDEN_NAME, REASONS } from '../_safety.js';
import { FB_SCHEMA } from './feedback.js';

const MAX_FRIENDS = 200;
async function schema(DB) { await ensureSchema(DB); await DB.prepare(PEOPLE_SCHEMA).run(); for (const s of FRIEND_SCHEMAS) await DB.prepare(s).run();
  await DB.prepare(`CREATE TABLE IF NOT EXISTS tiers (id TEXT PRIMARY KEY, tier INTEGER NOT NULL DEFAULT 0, last_week TEXT, last_move INTEGER, last_rank INTEGER, last_tier INTEGER)`).run();
  await DB.prepare(`CREATE TABLE IF NOT EXISTS scores_v2 (id TEXT NOT NULL, week TEXT NOT NULL, league TEXT NOT NULL DEFAULT 'a1', name TEXT NOT NULL, color INTEGER NOT NULL DEFAULT 0, xp INTEGER NOT NULL DEFAULT 0, updated INTEGER NOT NULL, PRIMARY KEY (id, week))`).run(); }
const byPid = (DB, pid) => DB.prepare('SELECT * FROM people WHERE pid = ?1').bind(pid).first();
const rel = (DB, x, y) => DB.prepare('SELECT * FROM friends WHERE (a = ?1 AND b = ?2) OR (a = ?2 AND b = ?1)').bind(x, y).first();

async function card(DB, id, now, week) {
  const p = await DB.prepare(`SELECT pe.*, pr.avatar, pr.ncolor, pr.nstyle, pr.frame, COALESCE(pm.until, 0) AS until, COALESCE(t.tier, 0) AS tier, s.xp
    FROM people pe LEFT JOIN profiles pr ON pr.id = pe.id LEFT JOIN premium pm ON pm.id = pe.id LEFT JOIN tiers t ON t.id = pe.id
    LEFT JOIN scores_v2 s ON s.id = pe.id AND s.week = ?2 WHERE pe.id = ?1`).bind(id, week).first();
  if (!p) return null;
  const prem = p.until > now, td = bakuDay(now);
  return { pid: p.pid, name: p.name, color: p.color || 0, prem, look: cleanCosmetics({ avatar: p.avatar, ncolor: p.ncolor, nstyle: p.nstyle, frame: p.frame }, prem),
    streak: p.day === td || p.day === bakuDay(now - 864e5) ? p.streak || 0 : 0, today: p.day === td, xp: p.xp || 0, tier: p.tier, tierName: TIERS[p.tier] || TIERS[0] };
}
async function notify(env, toId, msg) {
  try {
    await env.DB.prepare(PUSH_SCHEMA).run();
    const s = await env.DB.prepare('SELECT * FROM push_subs WHERE uid = ?1').bind(toId).first();
    if (!s) return;
    const st = await sendPush(s, msg, await vapidKeys(env.DB));
    if (st === 404 || st === 410) await env.DB.prepare('DELETE FROM push_subs WHERE uid = ?1').bind(toId).run();
  } catch (e) { /* bildiriş vacib deyil */ }
}

export async function onRequest(ctx) {
  const { request, env } = ctx;
  if (!env.DB) return json({ error: 'db_not_bound' }, 503);
  await schema(env.DB);
  const now = Date.now(), week = weekKey(now), day = bakuDay(now);
  const later = p => { if (ctx.waitUntil) ctx.waitUntil(p); else return p; };

  if (request.method === 'GET') {
    const q = new URL(request.url).searchParams, uid = q.get('uid') || '';
    if (!validId(uid)) return json({ error: 'bad_uid' }, 400);
    const myPid = await pidOf(uid), hid = await hiddenFor(env.DB, uid);
    if (q.get('pid')) { // bir nəfərin kartı (dost linki üçün)
      const pid = q.get('pid');
      if (!validPid(pid)) return json({ error: 'bad_pid' }, 400);
      const p = await byPid(env.DB, pid);
      if (!p) return json({ error: 'not_found' }, 404);
      if (hid.has(p.id) || await blockedBy(env.DB, p.id, uid)) return json({ error: 'not_found' }, 404);
      const r = await rel(env.DB, uid, p.id);
      return json({ card: await card(env.DB, p.id, now, week), self: p.id === uid, status: !r ? 'none' : r.status === 'ok' ? 'friends' : r.a === uid ? 'sent' : 'incoming' });
    }
    const { results: rows } = await env.DB.prepare('SELECT * FROM friends WHERE a = ?1 OR b = ?1 ORDER BY created DESC LIMIT 400').bind(uid).all();
    const friends = [], incoming = [], outgoing = [];
    for (const r of rows) {
      const other = r.a === uid ? r.b : r.a;
      if (other.startsWith('bot:')) { continue; }
      const c = await card(env.DB, other, now, week);
      if (!c) continue;
      if (hid.has(other)) { c.name = HIDDEN_NAME; c.look = {}; }
      if (r.status === 'ok') friends.push(c); else if (r.a === uid) outgoing.push({ pid: c.pid, name: c.name }); else incoming.push(c);
    }
    friends.sort((x, y) => y.xp - x.xp);
    const { results: ib } = await env.DB.prepare('SELECT i.n, i.kind, i.msg, i.ts, p.name, p.pid FROM inbox i LEFT JOIN people p ON p.id = i.from_id WHERE i.to_id = ?1 AND i.seen = 0 ORDER BY i.n DESC LIMIT 20').bind(uid).all();
    const { results: sent } = await env.DB.prepare('SELECT p.pid, i.kind FROM inbox i JOIN people p ON p.id = i.to_id WHERE i.from_id = ?1 AND i.day = ?2').bind(uid, day).all();
    return json({ pid: myPid, blocked: await myBlocks(env.DB, uid), friends, incoming, outgoing, inbox: ib.map(i => ({ n: i.n, kind: i.kind, msg: i.msg, ts: i.ts, name: i.name || 'Dostun', pid: i.pid })), sentToday: sent });
  }
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  let b; try { b = await request.json(); } catch (e) { return json({ error: 'bad_json' }, 400); }
  const uid = b.uid;
  if (!validId(uid)) return json({ error: 'bad_uid' }, 400);
  const me = await env.DB.prepare('SELECT * FROM people WHERE id = ?1').bind(uid).first();

  if (b.action === 'seen') {
    await env.DB.prepare('UPDATE inbox SET seen = 1 WHERE to_id = ?1 AND n <= ?2').bind(uid, Math.floor(Number(b.n) || 0)).run();
    return json({ ok: true });
  }
  // Blokla / blokdan çıxar / şikayət et: hədəf açıq id (pid) və ya duelin id-si ilə göstərilir
  if (['block', 'unblock', 'report'].includes(b.action)) {
    await safetySchema(env.DB);
    if (b.action === 'unblock') {
      const { results } = await env.DB.prepare('SELECT b FROM blocks WHERE a = ?1').bind(uid).all();
      for (const r of results) if (await pidOf(r.b) === b.pid) await env.DB.prepare('DELETE FROM blocks WHERE a = ?1 AND b = ?2').bind(uid, r.b).run();
      return json({ ok: true });
    }
    let to = null, name = '';
    if (typeof b.duel === 'string' && /^[A-Z0-9]{6}$/.test(b.duel)) {
      const d = await env.DB.prepare('SELECT a_uid, a_name, b_uid, b_name, pub, target FROM duels WHERE id = ?1').bind(b.duel).first();
      if (d) { const isA = d.a_uid === uid; to = isA ? d.b_uid : d.a_uid; name = isA ? d.b_name : d.a_name; }
    } else if (validPid(b.pid) && b.pid[0] === 'p') { const p = await byPid(env.DB, b.pid); if (p) { to = p.id; name = p.name; } }
    if (!to) return json({ error: 'not_found' }, 404);
    if (to === uid) return json({ error: 'self' }, 400);
    if (b.action === 'report') {
      await env.DB.prepare(FB_SCHEMA).run();
      const n = (await env.DB.prepare("SELECT COUNT(*) AS n FROM feedback WHERE day = ?1 AND uid = ?2 AND kind = 'user'").bind(day, uid).first()).n;
      if (n >= 10) return json({ error: 'limit' }, 429);
      const why = REASONS.includes(b.reason) ? b.reason : 'other';
      const T = { name: 'Adı təhqiramiz və ya uyğunsuzdur', imp: 'Özünü başqası kimi göstərir', spam: 'Narahat edir, spam', other: 'Başqa səbəb' };
      await env.DB.prepare("INSERT INTO feedback (created, day, uid, kind, ref, q, mine, right, text, lvl, ua) VALUES (?1,?2,?3,'user',?4,?5,'','',?6,'','')")
        .bind(now, day, uid, to, String(name || '').slice(0, 40), T[why]).run();
      return json({ ok: true });
    }
    await env.DB.prepare('INSERT OR IGNORE INTO blocks (a, b, name, created) VALUES (?1, ?2, ?3, ?4)').bind(uid, to, String(name || '').slice(0, 20), now).run();
    await env.DB.prepare('DELETE FROM friends WHERE (a = ?1 AND b = ?2) OR (a = ?2 AND b = ?1)').bind(uid, to).run();
    await env.DB.prepare('DELETE FROM inbox WHERE (from_id = ?1 AND to_id = ?2) OR (from_id = ?2 AND to_id = ?1)').bind(uid, to).run();
    return json({ ok: true });
  }
  if (!validPid(b.pid)) return json({ error: 'bad_pid' }, 400);
  if (!me) return json({ error: 'no_profile' }, 409); // əvvəlcə ad seçib liqaya qoşulmalıdır

  if (b.action === 'request') {
    if (b.pid.startsWith('b')) return json({ error: 'bot' }, 400); // botlarla dost olmaq olmur
    const p = await byPid(env.DB, b.pid);
    if (!p) return json({ error: 'not_found' }, 404);
    if (p.id === uid) return json({ error: 'self' }, 400);
    if (await blockedBy(env.DB, uid, p.id)) return json({ error: 'not_found' }, 404);
    if (await blockedBy(env.DB, p.id, uid)) return json({ status: 'sent' }); // bloklandığını bilmir, sorğu isə çatmır
    const n = (await env.DB.prepare('SELECT COUNT(*) AS n FROM friends WHERE a = ?1 OR b = ?1').bind(uid).first()).n;
    if (n >= MAX_FRIENDS) return json({ error: 'limit' }, 429);
    const r = await rel(env.DB, uid, p.id);
    if (r && r.status === 'ok') return json({ status: 'friends' });
    if (r && r.a === p.id) { // qarşı tərəf artıq sorğu göndəribsə — dərhal dost olursunuz
      await env.DB.prepare('UPDATE friends SET status = ?3 WHERE a = ?1 AND b = ?2').bind(p.id, uid, 'ok').run();
      await later(notify(env, p.id, { title: '🤝 Yeni dost', body: `${me.name} artıq sənin dostundur!`, url: '/#profile', tag: 'friend-' + me.pid }));
      return json({ status: 'friends' });
    }
    if (!r) {
      await env.DB.prepare('INSERT INTO friends (a, b, status, created) VALUES (?1, ?2, ?3, ?4)').bind(uid, p.id, 'pending', now).run();
      await later(notify(env, p.id, { title: '👋 Dostluq sorğusu', body: `${me.name} səninlə dost olmaq istəyir`, url: '/#profile', tag: 'freq-' + me.pid }));
    }
    return json({ status: 'sent' });
  }
  const p = b.pid.startsWith('b') ? null : await byPid(env.DB, b.pid);
  if (b.action === 'remove' || b.action === 'decline') {
    if (b.pid.startsWith('b')) await env.DB.prepare('DELETE FROM friends WHERE a = ?1 AND b = ?2').bind(uid, 'bot:' + b.pid).run();
    else if (p) await env.DB.prepare('DELETE FROM friends WHERE (a = ?1 AND b = ?2) OR (a = ?2 AND b = ?1)').bind(uid, p.id).run();
    return json({ status: 'none' });
  }
  if (!p) return json({ error: 'not_found' }, 404);
  if (b.action === 'accept') {
    const r = await env.DB.prepare('UPDATE friends SET status = ?3 WHERE a = ?1 AND b = ?2 AND status = ?4').bind(p.id, uid, 'ok', 'pending').run();
    if (!r.meta || r.meta.changes !== 0) await later(notify(env, p.id, { title: '🤝 Dostluq qəbul edildi', body: `${me.name} sorğunu qəbul etdi!`, url: '/#profile', tag: 'friend-' + me.pid }));
    return json({ status: 'friends' });
  }
  if (b.action === 'poke') {
    const kind = b.kind === 'cheer' ? 'cheer' : 'nudge', msg = Math.max(0, Math.min(MSGS[kind].length - 1, Math.floor(Number(b.msg) || 0)));
    const r = await rel(env.DB, uid, p.id);
    if (!r || r.status !== 'ok') return json({ error: 'not_friends' }, 403);
    if (await env.DB.prepare('SELECT 1 FROM inbox WHERE from_id = ?1 AND to_id = ?2 AND kind = ?3 AND day = ?4').bind(uid, p.id, kind, day).first()) return json({ error: 'already' }, 429);
    await env.DB.prepare('INSERT INTO inbox (to_id, from_id, kind, msg, ts, day) VALUES (?1, ?2, ?3, ?4, ?5, ?6)').bind(p.id, uid, kind, msg, now, day).run();
    await later(notify(env, p.id, { title: kind === 'nudge' ? `👉 ${me.name} səni dürtdü` : `👏 ${me.name} səni təbrik edir`, body: MSGS[kind][msg], url: kind === 'nudge' ? '/#home' : '/#profile', tag: 'poke-' + me.pid }));
    return json({ ok: true });
  }
  return json({ error: 'bad_action' }, 400);
}
