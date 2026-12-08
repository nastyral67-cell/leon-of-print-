// Shared helpers for WayForPay (https://wiki.wayforpay.com).
const crypto = require("crypto");

// WayForPay signs with HMAC_MD5 over ";"-joined fields, using the merchant secret key.
const hmac = (str, secret) => crypto.createHmac("md5", secret).update(str, "utf8").digest("hex");

const safeEqual = (a, b) => {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

const json = (statusCode, body) => ({
  statusCode,
  headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  body: JSON.stringify(body),
});

const readBody = (event) =>
  event.isBase64Encoded ? Buffer.from(event.body || "", "base64").toString("utf8") : event.body || "";

module.exports = { hmac, safeEqual, json, readBody };
