// Addım — həftəlik liqa API (Cloudflare Pages Function + D1)
// Duolingo kimi pilləli liqalar: Bürünc → Gümüş → Qızıl → Platin → Zümrüd → Yaqut → Brilyant → Əfsanə.
// Hər kəs öz pilləsinin liqasında sıralanır. Həftə sonunda: ilk 5 — bir pillə yuxarı, 6–10 — pillə qorunur,
// 10-dan aşağı — bir pillə aşağı (Bürüncdən aşağı düşmək yoxdur). Həftə ərzində heç XP toplamayanın pilləsi dəyişmir.
// GET  /api/board?id=...                          -> öz pilləsinin cədvəli (ilk 100)
// POST /api/board {id,name,color,xp,look,streak,day} -> balı yenilə və cədvəli qaytar
// D1 binding adı: DB

const SCHEMA = `CREATE TABLE IF NOT EXISTS scores_v2 (
  id TEXT NOT NULL, week TEXT NOT NULL, league TEXT NOT NULL DEFAULT 'a1', name TEXT NOT NULL,
  color INTEGER NOT NULL DEFAULT 0, xp INTEGER NOT NULL DEFAULT 0,
  updated INTEGER NOT NULL, PRIMARY KEY (id, week))`;
const TIER_SCHEMA = `CREATE TABLE IF NOT EXISTS tiers (id TEXT PRIMARY KEY, tier INTEGER NOT NULL DEFAULT 0,
  last_week TEXT, last_move INTEGER, last_rank INTEGER, last_tier INTEGER)`;
export const TIERS = ['Bürünc', 'Gümüş', 'Qızıl', 'Platin', 'Zümrüd', 'Yaqut', 'Brilyant', 'Əfsanə'];
const UP = 5, KEEP = 10, TOP_N = 100;
const MAX_WEEK_XP = 3000; // real istifadə üçün kifayət, saxta böyük rəqəmlərin qarşısını alır

import { json, ensureSchema, premiumUntil, cleanCosmetics } from '../_shared.js';
import { botsFor } from '../_bots.js';
import { PEOPLE_SCHEMA, pidOf } from '../_social.js';
import { hiddenFor, HIDDEN_NAME } from '../_safety.js';

// Həftə bazar ertəsi Bakı vaxtı ilə (UTC+4) başlayır
export function weekKey(ms = Date.now()) {
  const d = new Date(ms + 4 * 3600e3);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}
const LG = t => 't' + t;
// Köhnə sətirlər (a1, all…) Bürünc liqası sayılır
const LGQ = n => `(league = ?${n} OR (?${n} = 't0' AND league NOT LIKE 't%'))`;
const tierOf = async (DB, id) => { const r = id ? await DB.prepare('SELECT tier FROM tiers WHERE id = ?1').bind(id).first() : null; return r ? Math.max(0, Math.min(TIERS.length - 1, r.tier)) : 0; };
const botsTier = (week, t, real, now) => botsFor(week, LG(t), real, now, 1 + t * 0.22);

// Medallar və pillə dəyişikliyi: keçən həftənin hər liqasında bir dəfə hesablanır
const MEDAL_SCHEMA = ['CREATE TABLE IF NOT EXISTS medals (id TEXT NOT NULL, week TEXT NOT NULL, league TEXT NOT NULL, place INTEGER NOT NULL, xp INTEGER NOT NULL, PRIMARY KEY (id, week))',
  'CREATE TABLE IF NOT EXISTS medal_weeks (week TEXT PRIMARY KEY, done INTEGER NOT NULL)'];
async function finalizeWeek(DB, prev) {
  for (const s of MEDAL_SCHEMA) await DB.prepare(s).run();
  if (await DB.prepare('SELECT 1 FROM medal_weeks WHERE week = ?1').bind(prev).first()) return;
  // əvvəlcə qeyd et — paralel sorğular iki dəfə hesablamasın
  const ins = await DB.prepare('INSERT OR IGNORE INTO medal_weeks (week, done) VALUES (?1, ?2)').bind(prev, Date.now()).run();
  if (ins.meta && ins.meta.changes === 0) return;
  const end = Date.parse(prev + 'T00:00:00Z') + 8 * 864e5;
  for (let t = 0; t < TIERS.length; t++) {
    const { results } = await DB.prepare(`SELECT id, xp, updated FROM scores_v2 WHERE week = ?1 AND ${LGQ(2)} AND xp > 0 ORDER BY xp DESC, updated ASC`).bind(prev, LG(t)).all();
    if (!results.length) continue;
    const real = (await DB.prepare(`SELECT COUNT(*) AS n FROM scores_v2 WHERE week = ?1 AND ${LGQ(2)}`).bind(prev, LG(t)).first()).n;
    const all = results.concat(botsTier(prev, t, real, end)).sort((x, y) => y.xp - x.xp || x.updated - y.updated);
    for (let i = 0; i < all.length; i++) {
      const r = all[i];
      if (r.bot) continue;
      const place = i + 1, nt = place <= UP ? Math.min(TIERS.length - 1, t + 1) : place <= KEEP ? t : Math.max(0, t - 1);
      if (place <= 3) await DB.prepare('INSERT OR IGNORE INTO medals (id, week, league, place, xp) VALUES (?1, ?2, ?3, ?4, ?5)').bind(r.id, prev, LG(t), place, r.xp).run();
      await DB.prepare(`INSERT INTO tiers (id, tier, last_week, last_move, last_rank, last_tier) VALUES (?1, ?2, ?3, ?4, ?5, ?6)
        ON CONFLICT(id) DO UPDATE SET tier = excluded.tier, last_week = excluded.last_week, last_move = excluded.last_move, last_rank = excluded.last_rank, last_tier = excluded.last_tier`)
        .bind(r.id, nt, prev, Math.sign(nt - t), place, t).run();
    }
  }
}

const cleanName = s => String(s || '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);
const validId = s => typeof s === 'string' && /^[A-Za-z0-9-]{8,48}$/.test(s);

export async function onRequest({ request, env }) {
  if (!env.DB) return json({ error: 'db_not_bound' }, 503);
  if (!['GET', 'POST'].includes(request.method)) return json({ error: 'method' }, 405);
  await env.DB.prepare(SCHEMA).run();
  await env.DB.prepare(TIER_SCHEMA).run();
  await env.DB.prepare(PEOPLE_SCHEMA).run();
  await ensureSchema(env.DB);
  const now = Date.now();
  const week = weekKey(), prevWeek = weekKey(Date.now() - 7 * 864e5);
  await finalizeWeek(env.DB, prevWeek);
  const q = new URL(request.url).searchParams;
  let id = q.get('id') || '';

  if (request.method === 'POST') {
    let b;
    try { b = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
    const name = cleanName(b.name);
    const xp = Math.max(0, Math.min(MAX_WEEK_XP, Math.floor(Number(b.xp) || 0)));
    const color = Math.max(0, Math.min(9, Math.floor(Number(b.color) || 0)));
    if (!validId(b.id) || name.length < 2) return json({ error: 'invalid' }, 400);
    id = b.id;
    const t = await tierOf(env.DB, id);
    await env.DB.prepare(
      `INSERT INTO scores_v2 (id, week, league, name, color, xp, updated) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
       ON CONFLICT(id, week) DO UPDATE SET league = excluded.league, name = excluded.name, color = excluded.color,
       xp = MAX(scores_v2.xp, excluded.xp), updated = CASE WHEN excluded.xp > scores_v2.xp THEN excluded.updated ELSE scores_v2.updated END`
    ).bind(id, week, LG(t), name, color, xp, Date.now()).run();
    // Kosmetika: Premium olmayanların yalnız pulsuz seçimləri saxlanılır
    const prem = (await premiumUntil(env.DB, id)) > now;
    const c = cleanCosmetics(b.look, prem);
    await env.DB.prepare(`INSERT INTO profiles (id, avatar, ncolor, nstyle, frame) VALUES (?1, ?2, ?3, ?4, ?5)
      ON CONFLICT(id) DO UPDATE SET avatar = excluded.avatar, ncolor = excluded.ncolor, nstyle = excluded.nstyle, frame = excluded.frame`)
      .bind(id, c.avatar, c.ncolor, c.nstyle, c.frame).run();
    // Dostlar üçün: açıq id, seriya, son aktiv gün
    const streak = Math.max(0, Math.min(5000, Math.floor(Number(b.streak) || 0)));
    const day = /^\d{4}-\d{2}-\d{2}$/.test(b.day || '') ? b.day : null;
    await env.DB.prepare(`INSERT INTO people (id, pid, name, color, streak, day, updated) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
      ON CONFLICT(id) DO UPDATE SET name = excluded.name, color = excluded.color, streak = excluded.streak, day = COALESCE(excluded.day, people.day), updated = excluded.updated`)
      .bind(id, await pidOf(id), name, color, streak, day, now).run();
  }

  const tier = await tierOf(env.DB, validId(id) ? id : '');
  const league = LG(tier);
  const hid = await hiddenFor(env.DB, validId(id) ? id : '');
  const top = (await env.DB.prepare(
    `SELECT s.id, s.name, s.color, s.xp, s.updated, p.avatar, p.ncolor, p.nstyle, p.frame, COALESCE(pr.until, 0) AS until, pe.pid, pe.streak,
       (SELECT COUNT(*) FROM medals m WHERE m.id = s.id AND m.place = 1) AS g, (SELECT COUNT(*) FROM medals m WHERE m.id = s.id AND m.place = 2) AS sv, (SELECT COUNT(*) FROM medals m WHERE m.id = s.id AND m.place = 3) AS b
     FROM scores_v2 s LEFT JOIN profiles p ON p.id = s.id LEFT JOIN premium pr ON pr.id = s.id LEFT JOIN people pe ON pe.id = s.id
     WHERE s.week = ?1 AND ${LGQ(2).replace(/league/g, 's.league')} ORDER BY s.xp DESC, s.updated ASC LIMIT ${TOP_N}`
  ).bind(week, league).all()).results.map(r => {
    const prem = r.until > now;
    if (hid.has(r.id)) return { name: HIDDEN_NAME, color: 0, xp: r.xp, me: false, prem: false, medals: [0, 0, 0], pid: r.pid || null, streak: 0, hidden: true, _u: r.updated, look: cleanCosmetics({}, false) };
    return { name: r.name, color: r.color, xp: r.xp, me: validId(id) && r.id === id, prem, medals: [r.g || 0, r.sv || 0, r.b || 0], pid: r.pid || null, streak: r.streak || 0, _u: r.updated,
      look: cleanCosmetics({ avatar: r.avatar, ncolor: r.ncolor, nstyle: r.nstyle, frame: r.frame }, prem) };
  });

  const realTotal = (await env.DB.prepare(`SELECT COUNT(*) AS n FROM scores_v2 WHERE week = ?1 AND ${LGQ(2)}`).bind(week, league).first()).n;
  const bots = botsTier(week, tier, realTotal, now);
  const total = realTotal + bots.length;
  // həftənin əvvəlində də liqa boş görünməsin: 0 XP-li iştirakçılar da siyahıda qalır
  const botRows = bots.map(b => ({ bot: true, name: b.name, color: b.color, xp: b.xp, me: false, prem: false, medals: [0, 0, 0], pid: 'b' + b.pidKey, streak: b.streak, look: cleanCosmetics({ avatar: b.avatar }, false), _u: b.updated }));
  const topAll = top.concat(botRows).sort((x, y) => y.xp - x.xp || (x._u || 0) - (y._u || 0)).slice(0, TOP_N).map(({ _u, ...r }) => r);

  let me = null, above = null;
  if (validId(id)) {
    const row = await env.DB.prepare(`SELECT xp, updated FROM scores_v2 WHERE id = ?1 AND week = ?2 AND ${LGQ(3)}`).bind(id, week, league).first();
    if (row) {
      const better = (await env.DB.prepare(
        `SELECT COUNT(*) AS n FROM scores_v2 WHERE week = ?1 AND ${LGQ(4)} AND (xp > ?2 OR (xp = ?2 AND updated < ?3 AND ?2 > 0))`
      ).bind(week, row.xp, row.updated, league).first()).n;
      const bBetter = bots.filter(b => b.xp > row.xp || (b.xp === row.xp && b.updated < row.updated && row.xp > 0)).length;
      me = { rank: better + bBetter + 1, xp: row.xp };
      const a = await env.DB.prepare(`SELECT xp FROM scores_v2 WHERE week = ?1 AND ${LGQ(3)} AND xp > ?2 ORDER BY xp ASC LIMIT 1`).bind(week, row.xp, league).first();
      const ab = [a && a.xp].concat(bots.filter(b => b.xp > row.xp).map(b => b.xp)).filter(Boolean);
      if (ab.length) above = { xp: Math.min(...ab) };
    }
  }
  // Keçən həftənin nəticəsi: medal və pillə dəyişikliyi (mərasim üçün)
  let medal = null, medals = [0, 0, 0], move = null;
  if (validId(id)) {
    const m = await env.DB.prepare('SELECT league, place, xp FROM medals WHERE id = ?1 AND week = ?2').bind(id, prevWeek).first();
    if (m) medal = { week: prevWeek, league: m.league, place: m.place, xp: m.xp };
    const { results } = await env.DB.prepare('SELECT place, COUNT(*) AS n FROM medals WHERE id = ?1 GROUP BY place').bind(id).all();
    for (const r of results) medals[r.place - 1] = r.n;
    const tr = await env.DB.prepare('SELECT * FROM tiers WHERE id = ?1').bind(id).first();
    if (tr && tr.last_week === prevWeek) move = { week: prevWeek, dir: tr.last_move, rank: tr.last_rank, from: tr.last_tier, to: tr.tier };
  }
  return json({ week, league, tier, tierName: TIERS[tier], tiers: TIERS, zone: { up: UP, keep: KEEP }, total, bots: bots.length, top: topAll, me, above, medal, medals, move });
}
