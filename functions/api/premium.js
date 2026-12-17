// Addım — Premium statusu və aktivasiya kodu
// GET  /api/premium?id=...        -> { premium, until }
// POST /api/premium {id, code}    -> kodu aktivləşdirir: { ok, premium, until, days } və ya { error }
// POST /api/premium {id, action:'trial'} -> bir dəfəlik 5 günlük hədiyyə Premium
import { json, validId, ensureSchema, premiumUntil } from '../_shared.js';
const TRIAL_DAYS = 5;
const TRIAL_ON = false; // 17.12.2026: yeni istifadəçilərə hədiyyə Premium verilmir (mövcud hədiyyələr müddəti bitənə qədər qalır)

export async function onRequest({ request, env }) {
  if (!env.DB) return json({ error: 'db_not_bound' }, 503);
  await ensureSchema(env.DB);
  const now = Date.now();

  if (request.method === 'GET') {
    const id = new URL(request.url).searchParams.get('id') || '';
    const until = await premiumUntil(env.DB, id);
    return json({ premium: until > now, until });
  }
  if (request.method !== 'POST') return json({ error: 'method' }, 405);

  let b; try { b = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
  // Hədiyyə: hər istifadəçiyə bir dəfə 5 günlük Premium (kodsuz)
  if (b.action === 'trial') {
    if (!validId(b.id)) return json({ error: 'bad_id' }, 400);
    if (!TRIAL_ON) { const until = await premiumUntil(env.DB, b.id); return json({ already: true, off: true, premium: until > now, until }); }
    if (env.TRIAL_TEST_PREFIX && !b.id.startsWith(env.TRIAL_TEST_PREFIX)) return json({ already: true }); // yalnız testlər üçün
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS trials (id TEXT PRIMARY KEY, ts INTEGER NOT NULL, until INTEGER NOT NULL)').run();
    const t = await env.DB.prepare('SELECT * FROM trials WHERE id = ?1').bind(b.id).first();
    if (t) { const until = await premiumUntil(env.DB, b.id); return json({ already: true, trialUntil: t.until, premium: until > now, until }); }
    const cur = await premiumUntil(env.DB, b.id), until = Math.max(cur, now) + TRIAL_DAYS * 864e5;
    const ins = await env.DB.prepare('INSERT OR IGNORE INTO trials (id, ts, until) VALUES (?1, ?2, ?3)').bind(b.id, now, until).run();
    if (ins.meta && ins.meta.changes === 0) return json({ already: true });
    await env.DB.prepare('INSERT INTO premium (id, until) VALUES (?1, ?2) ON CONFLICT(id) DO UPDATE SET until = excluded.until').bind(b.id, until).run();
    return json({ ok: true, gift: true, days: TRIAL_DAYS, premium: true, until, trialUntil: until, wasPremium: cur > now });
  }
  const id = b.id, code = String(b.code || '').toUpperCase().replace(/\s+/g, '').trim();
  if (!validId(id) || !/^ADDIM-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) return json({ error: 'invalid_code' }, 400);

  const row = await env.DB.prepare('SELECT days, redeemed_by FROM codes WHERE code = ?1').bind(code).first();
  if (!row) return json({ error: 'invalid_code' }, 404);
  if (row.redeemed_by && row.redeemed_by !== id) return json({ error: 'used' }, 409);
  if (row.redeemed_by === id) { const until = await premiumUntil(env.DB, id); return json({ ok: true, premium: until > now, until, days: 0, already: true }); }

  // Kodu atomik olaraq bu istifadəçiyə bağla (eyni anda iki nəfər işlədə bilməsin)
  const upd = await env.DB.prepare('UPDATE codes SET redeemed_by = ?1, redeemed_at = ?2 WHERE code = ?3 AND redeemed_by IS NULL').bind(id, now, code).run();
  if (!upd.meta || upd.meta.changes !== 1) return json({ error: 'used' }, 409);

  const cur = await premiumUntil(env.DB, id);
  const until = Math.max(cur, now) + row.days * 864e5;
  await env.DB.prepare('INSERT INTO premium (id, until) VALUES (?1, ?2) ON CONFLICT(id) DO UPDATE SET until = excluded.until').bind(id, until).run();
  return json({ ok: true, premium: true, until, days: row.days });
}
