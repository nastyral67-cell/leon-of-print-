// WayForPay server-to-server notification (serviceUrl). Verifies the signature and confirms receipt.
// The payment result is visible in the WayForPay cabinet and in this function's log (Netlify -> Logs -> Functions).
const { hmac, safeEqual, json, readBody } = require("./_wfp");

exports.handler = async (event) => {
  const secret = process.env.WFP_SECRET;
  if (!secret) return json(503, { error: "not_configured" });

  let d;
  const raw = readBody(event);
  try { d = JSON.parse(raw); }
  catch {
    try { d = JSON.parse(Object.keys(Object.fromEntries(new URLSearchParams(raw)))[0]); }
    catch { return json(400, { error: "bad_body" }); }
  }

  const expected = hmac([d.merchantAccount, d.orderReference, d.amount, d.currency, d.authCode, d.cardPan, d.transactionStatus, d.reasonCode].join(";"), secret);
  if (!safeEqual(expected, d.merchantSignature || "")) return json(400, { error: "bad_signature" });

  console.log("WayForPay:", d.orderReference, d.transactionStatus, d.amount, d.currency);

  const status = "accept", time = Math.floor(Date.now() / 1000);
  return json(200, { orderReference: d.orderReference, status, time, signature: hmac([d.orderReference, status, time].join(";"), secret) });
};
