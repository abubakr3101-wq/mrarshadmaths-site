// GET  /api/numeracy/scores?t=30&lv=easy -> {week: [...], all: [...]} (top 10, best per student)
// POST /api/numeracy/scores {token, score, ini, cls} -> {ok, week, all} or {error}
import { db, json, pick, boards, cap, cleanIni, cleanCls } from "./_lib.js";

export async function onRequestGet({ request, env }) {
  const DB = await db(env);
  if (!DB) return json({ error: "Scoreboard not set up" }, 503);
  const g = pick(new URL(request.url));
  if (!g) return json({ error: "Bad game" }, 400);
  return json(await boards(DB, g.t, g.lv));
}

export async function onRequestPost({ request, env }) {
  const DB = await db(env);
  if (!DB) return json({ error: "Scoreboard not set up" }, 503);
  const b = await request.json().catch(() => null);
  if (!b || typeof b.token !== "string") return json({ error: "Bad request" }, 400);
  const ini = cleanIni(b.ini), cls = cleanCls(b.cls);
  if (ini.error) return json({ error: ini.error, field: "ini" }, 400);
  if (cls.error) return json({ error: cls.error, field: "cls" }, 400);
  const tok = await DB.prepare("SELECT t, lv, started, used FROM ng_tokens WHERE id = ?1").bind(b.token).first();
  if (!tok || tok.used) return json({ error: "This game has already been saved." }, 400);
  const now = Date.now(), score = Number(b.score);
  // The game must really have run for its full time, and been saved within 10 minutes.
  if (now - tok.started < tok.t * 1000 - 1500 || now - tok.started > 600e3) return json({ error: "This game can't be saved now." }, 400);
  if (!Number.isInteger(score) || score < 1 || score > cap(tok.t, tok.lv)) return json({ error: "That score can't be saved." }, 400);
  const res = await DB.prepare("UPDATE ng_tokens SET used = 1 WHERE id = ?1 AND used = 0").bind(b.token).run();
  if (!res.meta.changes) return json({ error: "This game has already been saved." }, 400);
  await DB.prepare("INSERT INTO ng_scores (t, lv, ini, cls, score, ts) VALUES (?1, ?2, ?3, ?4, ?5, ?6)")
    .bind(tok.t, tok.lv, ini.v, cls.v, score, now).run();
  return json(Object.assign({ ok: true, ini: ini.v, cls: cls.v }, await boards(DB, tok.t, tok.lv)));
}
