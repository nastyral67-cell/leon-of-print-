// Creates a signed WayForPay "Purchase" request for the prepayment.
// GET  -> { prepay }                       (shown in the checkout summary)
// POST -> { action, fields, orderReference, amount }  (the browser then POSTs `fields` to `action`)
//
// Environment variables (Netlify -> Site configuration -> Environment variables):
//   WFP_MERCHANT_ACCOUNT  merchant login from the WayForPay cabinet
//   WFP_SECRET            merchant secret key (never put it in the site code)
//   WFP_DOMAIN            optional, domain registered in WayForPay (defaults to the request host)
//   PREPAY_UAH            optional, prepayment amount in UAH (default 250)
const crypto = require("crypto");
const { hmac, json } = require("./_wfp");

exports.handler = async (event) => {
  const prepay = Number(process.env.PREPAY_UAH) > 0 ? Number(process.env.PREPAY_UAH) : 250;
  if (event.httpMethod === "GET") return json(200, { prepay });
  if (event.httpMethod !== "POST") return json(405, { error: "method_not_allowed" });

  const account = process.env.WFP_MERCHANT_ACCOUNT, secret = process.env.WFP_SECRET;
  if (!account || !secret) return json(503, { error: "not_configured" });

  let b;
  try { b = JSON.parse(event.body || "{}"); } catch { return json(400, { error: "bad_json" }); }
  const name = String(b.name || "").trim().slice(0, 80);
  const phone = String(b.phone || "").replace(/[^\d+]/g, "").slice(0, 20);
  const email = String(b.email || "").trim().slice(0, 120);
  const total = Math.round(Number(b.total) * 100) / 100;
  if (!name || phone.replace(/\D/g, "").length < 9 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !(total > 0)) {
    return json(400, { error: "invalid_input" });
  }

  const host = process.env.WFP_DOMAIN || event.headers["x-forwarded-host"] || event.headers.host;
  const origin = "https://" + host;
  const amount = Math.min(prepay, total);
  const orderReference = "LEON-" + Date.now().toString(36).toUpperCase() + "-" + crypto.randomBytes(2).toString("hex").toUpperCase();
  const orderDate = Math.floor(Date.now() / 1000);
  const productName = ["Передплата за замовлення " + orderReference];
  const productCount = [1];
  const productPrice = [amount];

  const signString = [account, host, orderReference, orderDate, amount, "UAH", ...productName, ...productCount, ...productPrice].join(";");
  const [first, ...rest] = name.split(/\s+/);

  return json(200, {
    action: "https://secure.wayforpay.com/pay",
    orderReference,
    orderToken: hmac("order:" + orderReference, secret), // lets save-order accept only orders that started here
    amount,
    fields: {
      merchantAccount: account,
      merchantAuthType: "SimpleSignature",
      merchantDomainName: host,
      merchantSignature: hmac(signString, secret),
      orderReference,
      orderDate,
      amount,
      currency: "UAH",
      "productName[]": productName,
      "productPrice[]": productPrice,
      "productCount[]": productCount,
      clientFirstName: first,
      clientLastName: rest.join(" ") || first,
      clientEmail: email,
      clientPhone: phone,
      language: "UA",
      returnUrl: origin + "/.netlify/functions/wfp-return",
      serviceUrl: origin + "/.netlify/functions/wfp-callback",
    },
  });
};
