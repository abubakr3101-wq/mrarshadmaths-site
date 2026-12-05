// POST /api/numeracy/start {t, lv} -> {token}. Called when a game begins; the token is needed to post a score.
import { db, json, ipHash, pick } from "./_lib.js";

export async function onRequestPost({ request, env }) {
  const DB = await db(env);
  if (!DB) return json({ error: "Scoreboard not set up" }, 503);
  const body = await request.json().catch(() => null);
  const g = pick(new URL(request.url), body);
  if (!g) return json({ error: "Bad game" }, 400);
  const ip = await ipHash(request), now = Date.now();
  // At most one game every 5 seconds from the same place.
  const recent = await DB.prepare("SELECT COUNT(*) AS n FROM ng_tokens WHERE ip = ?1 AND started > ?2").bind(ip, now - 5000).first();
  if (recent.n > 0) return json({ error: "Too fast" }, 429);
  const id = crypto.randomUUID();
  await DB.batch([
    DB.prepare("INSERT INTO ng_tokens (id, t, lv, started, ip) VALUES (?1, ?2, ?3, ?4, ?5)").bind(id, g.t, g.lv, now, ip),
    DB.prepare("DELETE FROM ng_tokens WHERE started < ?1").bind(now - 864e5)
  ]);
  return json({ token: id });
}
