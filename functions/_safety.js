// Addım — bloklama və şikayət (route deyil). Google Play-in istifadəçi məzmunu tələbi.
// blocks: a — bloklayan uid («*» — admin hamı üçün gizlədib), b — bloklanan uid.
import { pidOf } from './_social.js';
export const HIDDEN_NAME = 'Gizli istifadəçi';
export const REASONS = ['name', 'imp', 'spam', 'other'];
const SQL = 'CREATE TABLE IF NOT EXISTS blocks (a TEXT NOT NULL, b TEXT NOT NULL, name TEXT, created INTEGER NOT NULL, PRIMARY KEY (a, b))';
export const safetySchema = DB => DB.prepare(SQL).run();
// uid-nin görməməli olduğu istifadəçilər (özü blokladıqları + admin gizlətdikləri)
export async function hiddenFor(DB, uid) {
  await safetySchema(DB);
  const { results } = await DB.prepare("SELECT b FROM blocks WHERE a = ?1 OR a = '*'").bind(uid || '').all();
  const s = new Set(results.map(r => r.b)); s.delete(uid); return s;
}
export async function blockedBy(DB, blocker, who) { await safetySchema(DB); return !!(await DB.prepare('SELECT 1 AS x FROM blocks WHERE a = ?1 AND b = ?2').bind(blocker, who).first()); }
export async function myBlocks(DB, uid) {
  await safetySchema(DB);
  const { results } = await DB.prepare('SELECT b, name FROM blocks WHERE a = ?1 ORDER BY created DESC LIMIT 200').bind(uid).all();
  return Promise.all(results.map(async r => ({ pid: await pidOf(r.b), name: r.name || 'İstifadəçi' })));
}
export const maskView = v => ({ ...v, name: HIDDEN_NAME, color: 0, look: {}, hidden: true });
