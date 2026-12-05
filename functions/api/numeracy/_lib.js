// Shared code for the numeracy scoreboard (Cloudflare Pages Functions + a D1 database bound as DB).
// Students give 2-letter initials and their form class only: no names, no logins.

export const TIMES = [30, 60];
export const LEVELS = ["easy", "medium", "hard"];
// Most questions a real student could answer per second; anything above is refused.
const PER_SEC = { easy: 1.5, medium: 1.0, hard: 0.8 };
export const cap = (t, lv) => Math.floor(t * PER_SEC[lv]);

// Rude or silly initials and class endings that are refused.
const BAD_INI = new Set(["FU", "FK", "FY", "FO", "SX", "XX", "PP", "KY", "KS", "DK", "BJ", "CK", "TT", "WTF"]);
const BAD_WORD = /(ASS|ARS|BUM|POO|PEE|WEE|SEX|FU|FK|FCK|FUK|FUC|TIT|COK|DIK|DIC|NOB|CUM|GAY|FAG|HOE|PIS|POOP|PUS|WTF|KYS|NAZ)/;

export function cleanIni(s) {
  s = String(s || "").toUpperCase().replace(/[^A-Z]/g, "");
  if (s.length !== 2) return { error: "Initials must be 2 letters, like AB." };
  if (BAD_INI.has(s)) return { error: "Please use your real initials." };
  return { v: s };
}
// Form class: year 7 to 13, then 1 to 3 letters or digits, e.g. 8X, 10B, 9M2, 12AR.
export function cleanCls(s) {
  s = String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  const m = s.match(/^(7|8|9|10|11|12|13)([A-Z][A-Z0-9]{0,2})$/);
  if (!m) return { error: "Class should look like 8X or 10B." };
  if (BAD_WORD.test(m[2])) return { error: "Please use your real class." };
  return { v: s };
}

let ready = false;
export async function db(env) {
  if (!env.DB) return null;
  if (!ready) {
    await env.DB.batch([
      env.DB.prepare("CREATE TABLE IF NOT EXISTS ng_tokens (id TEXT PRIMARY KEY, t INTEGER NOT NULL, lv TEXT NOT NULL, started INTEGER NOT NULL, ip TEXT, used INTEGER NOT NULL DEFAULT 0)"),
      env.DB.prepare("CREATE TABLE IF NOT EXISTS ng_scores (id INTEGER PRIMARY KEY AUTOINCREMENT, t INTEGER NOT NULL, lv TEXT NOT NULL, ini TEXT NOT NULL, cls TEXT NOT NULL, score INTEGER NOT NULL, ts INTEGER NOT NULL)"),
      env.DB.prepare("CREATE INDEX IF NOT EXISTS ng_scores_board ON ng_scores (t, lv, ts)"),
      env.DB.prepare("CREATE INDEX IF NOT EXISTS ng_tokens_ip ON ng_tokens (ip, started)")
    ]);
    ready = true;
  }
  return env.DB;
}

export const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

// Who is asking, as a short hash (the address itself is never stored).
export async function ipHash(request) {
  const ip = request.headers.get("cf-connecting-ip") || "local";
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("ng:" + ip));
  return [...new Uint8Array(buf)].slice(0, 8).map(b => b.toString(16).padStart(2, "0")).join("");
}

// Monday 00:00 in Dubai (UTC+4), as a UTC timestamp in ms: the weekly board starts here.
export function weekStart(now = Date.now()) {
  const d = new Date(now + 4 * 3600e3);
  const day = (d.getUTCDay() + 6) % 7; // Monday = 0
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - day) - 4 * 3600e3;
}

export function board(DB, t, lv, since) {
  // Each student (initials + class) appears once, with their best score.
  return DB.prepare(`SELECT ini, cls, MAX(score) AS score, MIN(ts) AS ts FROM ng_scores
      WHERE t = ?1 AND lv = ?2 AND ts >= ?3 GROUP BY ini, cls ORDER BY score DESC, ts ASC LIMIT 10`)
    .bind(t, lv, since).all().then(r => r.results.map(x => ({ ini: x.ini, cls: x.cls, score: x.score })));
}

export async function boards(DB, t, lv) {
  const [week, all] = await Promise.all([board(DB, t, lv, weekStart()), board(DB, t, lv, 0)]);
  return { week, all };
}

export const pick = (url, body) => {
  const t = +(body && body.t !== undefined ? body.t : url.searchParams.get("t"));
  const lv = String(body && body.lv !== undefined ? body.lv : url.searchParams.get("lv"));
  return TIMES.includes(t) && LEVELS.includes(lv) ? { t, lv } : null;
};
