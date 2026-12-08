// Hidden admin sign-in. The password lives only in a Netlify environment variable.
//   POST   { password }  -> sets a signed, HttpOnly session cookie (8 h)
//   GET                  -> { admin: true|false }
//   DELETE               -> clears the cookie
// Environment variables: ADMIN_PASSWORD (required), ADMIN_SECRET (optional, signs the cookie).
const crypto = require("crypto");
const { safeEqual } = require("./_wfp");

const COOKIE = "leon_admin", TTL = 8 * 3600, MAX_TRIES = 5, WINDOW_MS = 15 * 60 * 1000;
const tries = new Map(); // best-effort per-IP limiter (a function instance may be recycled)

const sha = (s) => crypto.createHash("sha256").update(String(s)).digest();
const secret = () => process.env.ADMIN_SECRET || sha("leon:" + (process.env.ADMIN_PASSWORD || "")).toString("hex");
const sign = (p) => crypto.createHmac("sha256", secret()).update(p).digest("base64url");

const makeToken = () => {
  const p = Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + TTL })).toString("base64url");
  return p + "." + sign(p);
};
const verify = (tok) => {
  if (!tok) return false;
  const [p, s] = tok.split(".");
  if (!p || !s || !safeEqual(sign(p), s)) return false;
  try { return JSON.parse(Buffer.from(p, "base64url").toString()).exp > Date.now() / 1000; } catch { return false; }
};
const cookieOf = (event) => {
  const m = (event.headers.cookie || event.headers.Cookie || "").match(new RegExp("(?:^|;\\s*)" + COOKIE + "=([^;]+)"));
  return m ? m[1] : "";
};
const reply = (statusCode, body, cookie) => ({
  statusCode,
  headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...(cookie ? { "Set-Cookie": cookie } : {}) },
  body: JSON.stringify(body),
});
const setCookie = (v, age) => `${COOKIE}=${v}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${age}`;

exports.handler = async (event) => {
  if (!process.env.ADMIN_PASSWORD) return reply(503, { error: "not_configured" });

  if (event.httpMethod === "GET") return reply(200, { admin: verify(cookieOf(event)) });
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
