// Addım — dil duelləri (asinxron: hər kəs öz növbəsini istədiyi vaxt oynayır)
// POST /api/duel {action:'create', uid, lv, name, look}        -> {id, seed, lv}   (yalnız Premium çağıra bilər)
// POST /api/duel {action:'start',  uid, id}                     -> {seed, lv}       (rəqib yeri tutulur)
// POST /api/duel {action:'play',   uid, id, name, look, score, correct, ms} -> duel
// GET  /api/duel?id=...&uid=...                                  -> duel (rəqib oynamayana qədər çağıranın xalı gizlidir)
// GET  /api/duel?uid=...&mine=1                                  -> son duellərin siyahısı
// GET  /api/duel?uid=...&open=1                                  -> açıq duellər (hər kəs qoşula bilər)
// GET  /api/duel?uid=...&invites=1                               -> dostlarımın mənə göndərdiyi çağırışlar
// create: mode 'link' (link ilə), 'public' (açıq lobbi), 'friend' + pid (yalnız o dost qoşula bilər)
import { hiddenFor, maskView } from '../_safety.js';
import { json, validId, premiumUntil, ensureSchema, cleanCosmetics } from '../_shared.js';
import { vapidKeys, sendPush, PUSH_SCHEMA } from '../_push.js';
import { PEOPLE_SCHEMA, FRIEND_SCHEMAS, validPid } from '../_social.js';

const SCHEMA = `CREATE TABLE IF NOT EXISTS duels (
  id TEXT PRIMARY KEY, seed INTEGER NOT NULL, lv TEXT NOT NULL, created INTEGER NOT NULL, expires INTEGER NOT NULL,
  a_uid TEXT NOT NULL, a_name TEXT, a_look TEXT, a_score INTEGER, a_correct INTEGER, a_ms INTEGER, a_at INTEGER,
  b_uid TEXT, b_name TEXT, b_look TEXT, b_score INTEGER, b_correct INTEGER, b_ms INTEGER, b_at INTEGER, b_start INTEGER)`;
const LEVELS = ['a1', 'a2', 'b1', 'b2', 'c1', 'it-a1', 'it-a2', 'it-b1', 'it-b2', 'it-c1', 'es-a1', 'es-a2', 'es-b1', 'es-b2', 'es-c1'];
const TTL = 48 * 3600e3, N_Q = 10, MAX_SCORE = 6000, MAX_PER_DAY = 30;
// Oyunlar: mix — Şimşək Qarışığı, word — Söz Ovu, det — Səs Detektivi (pulsuz oyunlar; duel gündə 3 dəfə pulsuz, sonra Premium),
// talk — Söhbət Ustası (Premium oyun; dueli yalnız Premium yarada bilər). Qəbul etmək hər zaman hamı üçün pulsuzdur.
const GAMES = ['mix', 'word', 'det', 'talk'], PREM_GAMES = ['talk'], FREE_DUELS = 3;
const GAME_NAME = { mix: 'Şimşək Qarışığı', word: 'Söz Ovu', det: 'Səs Detektivi', talk: 'Söhbət Ustası' };
const bakuDayStart = now => { const d = new Date(now + 4 * 3600e3); d.setUTCHours(0, 0, 0, 0); return d.getTime() - 4 * 3600e3; };
const cleanDetail = s => String(s || '').replace(/[^0-9a-z,.:|-]/gi, '').slice(0, 400);
async function freeUsed(db, uid, now) { return (await db.prepare("SELECT COUNT(*) AS n FROM duels WHERE a_uid = ?1 AND created > ?2 AND IFNULL(free, 0) = 1").bind(uid, bakuDayStart(now)).first()).n; }
const ALPH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newDuelId = () => [...crypto.getRandomValues(new Uint8Array(6))].map(b => ALPH[b % ALPH.length]).join('');
const validDuel = s => typeof s === 'string' && /^[A-Z0-9]{6}$/.test(s);
const cleanName = s => String(s || '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);
const lookJson = (l, prem) => JSON.stringify(cleanCosmetics(l, prem));
const parseLook = s => { try { return JSON.parse(s || '{}'); } catch (e) { return {}; } };

function view(d, uid, now) {
  const isA = d.a_uid === uid, isB = !!d.b_uid && d.b_uid === uid;
  const bDone = d.b_score != null, aDone = d.a_score != null;
  const expired = !bDone && now > d.expires;
  const status = bDone && aDone ? 'done' : expired ? 'expired' : !aDone ? 'setup' : d.b_uid ? 'playing' : 'open';
  const side = (p, show) => ({ name: d[p + '_name'] || '', look: parseLook(d[p + '_look']), done: d[p + '_score'] != null,
    score: show ? d[p + '_score'] : null, correct: show ? d[p + '_correct'] : null, ms: show ? d[p + '_ms'] : null,
    detail: show ? (d[p + '_detail'] || '') : '' });
  let winner = null;
  if (status === 'done') winner = d.a_score > d.b_score ? 'a' : d.b_score > d.a_score ? 'b' : (d.a_ms < d.b_ms ? 'a' : d.b_ms < d.a_ms ? 'b' : 'tie');
  // Çağıranın xalı rəqib oynayana qədər gizli qalır (maraq üçün)
  const showA = isA || bDone, showB = bDone;
  const game = GAMES.includes(d.game) ? d.game : 'mix';
  return { id: d.id, lv: d.lv, game, gameName: GAME_NAME[game], role: d.role || null, seed: game === 'talk' ? d.seed : null, created: d.created, expires: d.expires, status, winner,
    you: isA ? 'a' : isB ? 'b' : null, pub: !!d.pub, private: !!d.target, forMe: !!d.target && d.target === uid,
    canPlay: (!isA && !bDone && !expired && aDone && (!d.b_uid || isB) && (!d.target || d.target === uid)),
    a: side('a', showA), b: d.b_uid || d.b_name ? side('b', showB) : null };
}

// Bloklanmış və ya admin tərəfindən gizlədilmiş rəqibin adı görünmür
function mask(d, uid, now, hid) { const v = view(d, uid, now); if (hid.has(d.a_uid)) v.a = maskView(v.a); if (v.b && hid.has(d.b_uid)) v.b = maskView(v.b); return v; }

async function pushTo(env, uid, msg) {
  try {
    await env.DB.prepare(PUSH_SCHEMA).run();
    const s = await env.DB.prepare('SELECT * FROM push_subs WHERE uid = ?1').bind(uid).first();
    if (!s) return;
    const st = await sendPush(s, msg, await vapidKeys(env.DB));
    if (st === 404 || st === 410) await env.DB.prepare('DELETE FROM push_subs WHERE uid = ?1').bind(uid).run();
  } catch (e) { /* bildiriş vacib deyil */ }
}
async function notifyA(env, d, now) {
  try {
    await env.DB.prepare(PUSH_SCHEMA).run();
    const s = await env.DB.prepare('SELECT * FROM push_subs WHERE uid = ?1').bind(d.a_uid).first();
    if (!s) return;
    const v = view(d, d.a_uid, now), won = v.winner === 'a', tie = v.winner === 'tie';
    const msg = { title: won ? '⚔️ Dueli qazandın! 🏆' : tie ? '⚔️ Duel heç-heçə bitdi' : '⚔️ Duel nəticəsi hazırdır',
      body: `${GAME_NAME[d.game] || GAME_NAME.mix}: ${d.b_name || 'Rəqibin'} növbəsini oynadı — ${d.a_score} : ${d.b_score}. ${won ? 'Təbriklər!' : tie ? 'Revanş?' : 'Revanş vaxtıdır!'}`,
      url: '/#duel/' + d.id, tag: 'duel-' + d.id };
    const st = await sendPush(s, msg, await vapidKeys(env.DB));
    if (st === 404 || st === 410) await env.DB.prepare('DELETE FROM push_subs WHERE uid = ?1').bind(d.a_uid).run();
  } catch (e) { /* bildiriş vacib deyil */ }
}

export async function onRequest(ctx) {
  const { request, env } = ctx;
  if (!env.DB) return json({ error: 'db_not_bound' }, 503);
  await env.DB.prepare(SCHEMA).run();
  for (const c of ['target TEXT', 'pub INTEGER DEFAULT 0', "game TEXT DEFAULT 'mix'", 'free INTEGER DEFAULT 0', 'role TEXT', 'a_detail TEXT', 'b_detail TEXT']) { try { await env.DB.prepare('ALTER TABLE duels ADD COLUMN ' + c).run(); } catch (e) { /* artıq var */ } }
  await ensureSchema(env.DB);
  const now = Date.now();

  if (request.method === 'GET') {
    const q = new URL(request.url).searchParams, uid = q.get('uid') || '';
    if (q.get('quota')) {
      if (!validId(uid)) return json({ error: 'bad_uid' }, 400);
      const prem = (await premiumUntil(env.DB, uid)) > now;
      return json({ prem, used: prem ? 0 : await freeUsed(env.DB, uid, now), limit: FREE_DUELS });
    }
    if (q.get('open') || q.get('invites')) {
      if (!validId(uid)) return json({ error: 'bad_uid' }, 400);
      const sql = q.get('open') ? 'SELECT * FROM duels WHERE pub = 1 AND b_uid IS NULL AND a_score IS NOT NULL AND expires > ?2 AND a_uid != ?1 ORDER BY a_at DESC LIMIT 20'
        : 'SELECT * FROM duels WHERE target = ?1 AND b_score IS NULL AND a_score IS NOT NULL AND expires > ?2 ORDER BY a_at DESC LIMIT 20';
      const { results } = await env.DB.prepare(sql).bind(uid, now).all();
      const hid = await hiddenFor(env.DB, uid);
      return json({ items: results.filter(d => !hid.has(d.a_uid)).map(d => view(d, uid, now)) });
    }
    if (q.get('mine')) {
      if (!validId(uid)) return json({ error: 'bad_uid' }, 400);
      const { results } = await env.DB.prepare('SELECT * FROM duels WHERE (a_uid = ?1 OR b_uid = ?1) AND created > ?2 ORDER BY created DESC LIMIT 20').bind(uid, now - 14 * 864e5).all();
      const hid = await hiddenFor(env.DB, uid);
      return json({ items: results.filter(d => d.a_score != null).map(d => mask(d, uid, now, hid)) });
    }
    const id = (q.get('id') || '').toUpperCase();
    if (!validDuel(id)) return json({ error: 'bad_id' }, 400);
    const d = await env.DB.prepare('SELECT * FROM duels WHERE id = ?1').bind(id).first();
    if (!d) return json({ error: 'not_found' }, 404);
    return json(mask(d, uid, now, await hiddenFor(env.DB, uid)));
  }
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  let b; try { b = await request.json(); } catch (e) { return json({ error: 'bad_json' }, 400); }
  if (!validId(b.uid)) return json({ error: 'bad_uid' }, 400);
  const prem = (await premiumUntil(env.DB, b.uid)) > now;

  if (b.action === 'create') {
    const game = GAMES.includes(b.game) ? b.game : 'mix';
    if (!prem && PREM_GAMES.includes(game)) return json({ error: 'premium' }, 403);
    let free = 0;
    if (!prem) { if (await freeUsed(env.DB, b.uid, now) >= FREE_DUELS) return json({ error: 'free_limit', limit: FREE_DUELS }, 403); free = 1; }
    const role = game === 'talk' ? (b.role === 'b' ? 'b' : 'a') : null;
    const lv = LEVELS.includes(b.lv) ? b.lv : 'a1';
    const n = (await env.DB.prepare('SELECT COUNT(*) AS n FROM duels WHERE a_uid = ?1 AND created > ?2').bind(b.uid, now - 864e5).first()).n;
    if (n >= MAX_PER_DAY) return json({ error: 'limit' }, 429);
    let id = newDuelId();
    for (let i = 0; i < 5 && await env.DB.prepare('SELECT 1 FROM duels WHERE id = ?1').bind(id).first(); i++) id = newDuelId();
    const seed = crypto.getRandomValues(new Uint32Array(1))[0] >>> 1;
    let target = null, tname = null;
    const pub = b.mode === 'public' ? 1 : 0;
    if (b.mode === 'friend') {
      if (!validPid(b.pid)) return json({ error: 'bad_pid' }, 400);
      await env.DB.prepare(PEOPLE_SCHEMA).run(); for (const sq of FRIEND_SCHEMAS) await env.DB.prepare(sq).run();
      const p = await env.DB.prepare('SELECT id, name FROM people WHERE pid = ?1').bind(b.pid).first();
      const fr = p && await env.DB.prepare("SELECT 1 FROM friends WHERE status = 'ok' AND ((a = ?1 AND b = ?2) OR (a = ?2 AND b = ?1))").bind(b.uid, p.id).first();
      if (!fr) return json({ error: 'not_friends' }, 403);
      target = p.id; tname = p.name;
    }
    await env.DB.prepare('INSERT INTO duels (id, seed, lv, created, expires, a_uid, a_name, a_look, target, pub, game, free, role) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13)')
      .bind(id, seed, lv, now, now + TTL, b.uid, cleanName(b.name) || 'Oyunçu', lookJson(b.look, prem), target, pub, game, free, role).run();
    const left = prem ? null : FREE_DUELS - (await freeUsed(env.DB, b.uid, now));
    return json({ id, seed, lv, game, role, n: N_Q, left, mode: target ? 'friend' : pub ? 'public' : 'link', to: tname });
  }

  const id = String(b.id || '').toUpperCase();
  if (!validDuel(id)) return json({ error: 'bad_id' }, 400);
  const d = await env.DB.prepare('SELECT * FROM duels WHERE id = ?1').bind(id).first();
  if (!d) return json({ error: 'not_found' }, 404);
  const isA = d.a_uid === b.uid;

  if (b.action === 'start') {
    const G = { seed: d.seed, lv: d.lv, n: N_Q, game: d.game || 'mix', role: d.role || null };
    if (isA) return d.a_score == null ? json(G) : json({ error: 'own' }, 409);
    if (d.a_score == null) return json({ error: 'not_ready' }, 409);
    if (d.b_score != null) return json({ error: 'done' }, 409);
    if (now > d.expires) return json({ error: 'expired' }, 410);
    if (d.target && d.target !== b.uid) return json({ error: 'private' }, 403);
    if (d.b_uid && d.b_uid !== b.uid) return json({ error: 'taken' }, 409);
    if (!d.b_uid) await env.DB.prepare('UPDATE duels SET b_uid = ?2, b_start = ?3, b_name = ?4 WHERE id = ?1 AND b_uid IS NULL').bind(id, b.uid, now, cleanName(b.name) || 'Rəqib').run();
    const again = await env.DB.prepare('SELECT b_uid FROM duels WHERE id = ?1').bind(id).first();
    if (again.b_uid !== b.uid) return json({ error: 'taken' }, 409);
    return json(G);
  }

  if (b.action === 'play') {
    const score = Math.max(0, Math.min(MAX_SCORE, Math.floor(Number(b.score) || 0)));
    const correct = Math.max(0, Math.min(20, Math.floor(Number(b.correct) || 0))), detail = cleanDetail(b.detail);
    const ms = Math.max(0, Math.min(3600e3, Math.floor(Number(b.ms) || 0)));
    const name = cleanName(b.name) || (isA ? 'Oyunçu' : 'Rəqib'), look = lookJson(b.look, prem);
    if (isA) {
      if (d.a_score != null) return json({ error: 'done' }, 409);
      await env.DB.prepare('UPDATE duels SET a_score = ?2, a_correct = ?3, a_ms = ?4, a_at = ?5, a_name = ?6, a_look = ?7, expires = ?8, a_detail = ?9 WHERE id = ?1')
        .bind(id, score, correct, ms, now, name, look, now + TTL, detail).run();
      if (d.game === 'talk' && (b.role === 'a' || b.role === 'b')) await env.DB.prepare('UPDATE duels SET role = ?2 WHERE id = ?1').bind(id, b.role).run();
    } else {
      if (d.b_uid !== b.uid) return json({ error: 'not_started' }, 409);
      if (d.b_score != null) return json({ error: 'done' }, 409);
      if (now > d.expires + 15 * 60e3) return json({ error: 'expired' }, 410);
      await env.DB.prepare('UPDATE duels SET b_score = ?2, b_correct = ?3, b_ms = ?4, b_at = ?5, b_name = ?6, b_look = ?7, b_detail = ?8 WHERE id = ?1')
        .bind(id, score, correct, ms, now, name, look, detail).run();
    }
    const nd = await env.DB.prepare('SELECT * FROM duels WHERE id = ?1').bind(id).first();
    if (!isA) { const p = notifyA(env, nd, now); if (ctx.waitUntil) ctx.waitUntil(p); else await p; }
    else if (nd.target) { const p = pushTo(env, nd.target, { title: '⚔️ Səni duelə çağırdılar!', body: `${nd.a_name} səni «${GAME_NAME[nd.game] || GAME_NAME.mix}» duelinə çağırır. Qəbul edirsən?`, url: '/#duel/' + nd.id, tag: 'duel-' + nd.id }); if (ctx.waitUntil) ctx.waitUntil(p); else await p; }
    return json(view(nd, b.uid, now));
  }
  return json({ error: 'bad_action' }, 400);
}
