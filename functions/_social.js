// Addım — dostluq üçün ortaq köməkçilər (route deyil)
// Açıq id (pid): istifadəçinin gizli uid-sindən törədilir; uid heç vaxt başqalarına göstərilmir.
export const PEOPLE_SCHEMA = `CREATE TABLE IF NOT EXISTS people (id TEXT PRIMARY KEY, pid TEXT UNIQUE, name TEXT, color INTEGER DEFAULT 0,
  streak INTEGER DEFAULT 0, day TEXT, updated INTEGER)`;
export const FRIEND_SCHEMAS = [
  `CREATE TABLE IF NOT EXISTS friends (a TEXT NOT NULL, b TEXT NOT NULL, status TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY (a, b))`,
  `CREATE INDEX IF NOT EXISTS friends_b ON friends (b)`,
  `CREATE TABLE IF NOT EXISTS inbox (n INTEGER PRIMARY KEY AUTOINCREMENT, to_id TEXT NOT NULL, from_id TEXT NOT NULL, kind TEXT NOT NULL, msg INTEGER NOT NULL, ts INTEGER NOT NULL, day TEXT NOT NULL, seen INTEGER NOT NULL DEFAULT 0)`,
  `CREATE INDEX IF NOT EXISTS inbox_to ON inbox (to_id, seen)`
];
// Hazır mesajlar (təhqir və spam olmasın deyə sərbəst mətn yoxdur). Tətbiqdəki siyahı ilə eyni olmalıdır.
export const MSGS = {
  nudge: ['Bu gün dərsini unutma! ⚡', 'Seriyan təhlükədədir! 🔥 Bir dərs kifayətdir', 'Gəl, birlikdə öyrənək! 📚', 'Səni liqada gözləyirəm 😏', 'Bir dərs — 5 dəqiqə. Bacararsan! 💪'],
  cheer: ['Əla gedirsən! 👏', 'Səninlə fəxr edirəm! 🌟', 'Davam et, çempion! 🏆', 'Bu həftə möhtəşəmsən! 🔥', 'İngilis dilin uçur! 🚀']
};
const B32 = 'abcdefghjkmnpqrstuvwxyz23456789';
export async function pidOf(id) {
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('addim-pid|' + id)));
  return 'p' + [...h.slice(0, 10)].map(x => B32[x % B32.length]).join('');
}
export const validPid = s => typeof s === 'string' && /^(p[a-z0-9]{10}|b[a-z0-9]{1,12})$/.test(s);
