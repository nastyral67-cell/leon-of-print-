// Hidden admin sign-in. The password lives only in a Netlify environment variable.
//   POST   { password }  -> sets a signed, HttpOnly session cookie (8 h)
//   GET                  -> { admin: true|false }
//   DELETE               -> clears the cookie
// Environment variables: ADMIN_PASSWORD (required), ADMIN_SECRET (optional, signs the cookie).
const { safeEqual } = require("./_wfp");
const { TTL, sha, makeToken, isAdmin, setCookie } = require("./_admin");

const MAX_TRIES = 5, WINDOW_MS = 15 * 60 * 1000;
const tries = new Map(); // best-effort per-IP limiter (a function instance may be recycled)

const reply = (statusCode, body, cookie) => ({
  statusCode,
  headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...(cookie ? { "Set-Cookie": cookie } : {}) },
  body: JSON.stringify(body),
});

exports.handler = async (event) => {
  if (!process.env.ADMIN_PASSWORD) return reply(503, { error: "not_configured" });

  if (event.httpMethod === "GET") return reply(200, { admin: isAdmin(event.headers.cookie || event.headers.Cookie) });
  if (event.httpMethod === "DELETE") return reply(200, { admin: false }, setCookie("", 0));
  if (event.httpMethod !== "POST") return reply(405, { error: "method_not_allowed" });

  const ip = event.headers["x-nf-client-connection-ip"] || (event.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  const now = Date.now(), rec = tries.get(ip) || { n: 0, t: now };
  if (now - rec.t > WINDOW_MS) { rec.n = 0; rec.t = now; }
  if (rec.n >= MAX_TRIES) return reply(429, { error: "too_many_attempts" });

  let password = "";
  try { password = String(JSON.parse(event.body || "{}").password || ""); } catch { return reply(400, { error: "bad_json" }); }

  if (!safeEqual(sha(password).toString("hex"), sha(process.env.ADMIN_PASSWORD).toString("hex"))) {
    rec.n += 1; tries.set(ip, rec);
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return reply(401, { error: "invalid_password" });
  }
  tries.delete(ip);
  return reply(200, { admin: true }, setCookie(makeToken(), TTL));
};
