// Shared admin-session helpers (used by admin-auth.js and admin-orders.mjs).
const crypto = require("crypto");
const { safeEqual } = require("./_wfp");

const COOKIE = "leon_admin", TTL = 8 * 3600;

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
const cookieOf = (cookieHeader) => {
  const m = String(cookieHeader || "").match(new RegExp("(?:^|;\\s*)" + COOKIE + "=([^;]+)"));
  return m ? m[1] : "";
};
// true when the request carries a valid, unexpired admin session cookie
const isAdmin = (cookieHeader) => !!process.env.ADMIN_PASSWORD && verify(cookieOf(cookieHeader));
const setCookie = (v, age) => `${COOKIE}=${v}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${age}`;

module.exports = { COOKIE, TTL, sha, makeToken, verify, cookieOf, isAdmin, setCookie };
