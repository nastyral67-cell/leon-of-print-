// Saves an order (customer data, cart, print zones, mockup pictures and the customer's artwork)
// into Netlify Blobs so the admin panel can show it. Called by the browser before payment.
// POST JSON -> { ok: true }
import wfp from "./_wfp.js";

const { hmac, safeEqual } = wfp;

const TYPES = ["tee", "hoodie", "ziphoodie", "sweatshirt", "mug", "tote"];
const ZONES = ["front", "back", "sleeveL", "sleeveR", "mug"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const MIMES = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" };
const MAX_BODY = 6_000_000, MAX_FILE = 4_000_000;

const str = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, n);
const num = (v, lo, hi) => { const x = Number(v); return Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : lo; };
const hex = (v, d) => (/^#[0-9a-f]{6}$/i.test(String(v)) ? String(v).toLowerCase() : d);
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export async function handle(req, { store, secret }) {
  if (req.method !== "POST") return json(405, { error: "method_not_allowed" });
  if (!secret) return json(503, { error: "not_configured" });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return json(413, { error: "too_large" });
  let b;
  try { b = JSON.parse(raw); } catch { return json(400, { error: "bad_json" }); }

  const ref = str(b.orderReference, 40);
  if (!/^LEON-[A-Z0-9]{4,12}-[A-F0-9]{4}$/.test(ref) || !safeEqual(hmac("order:" + ref, secret), String(b.orderToken || ""))) {
    return json(403, { error: "bad_token" });
  }
  const c = b.customer || {};
  const customer = {
    name: str(c.name, 80), phone: str(c.phone, 30), email: str(c.email, 120), delivery: str(c.delivery, 80),
    city: str(c.city, 80), address: str(c.address, 160), comment: str(c.comment, 400), mapLink: str(c.mapLink, 300),
  };
  if (!customer.name || !customer.phone) return json(400, { error: "invalid_input" });
  if (!Array.isArray(b.items) || !b.items.length || b.items.length > 20) return json(400, { error: "invalid_input" });

  const key = `orders/${ref}.json`;
  if (await store.get(key)) return json(409, { error: "exists" });

  const writes = [];
  const items = b.items.map((it, i) => {
    const out = { name: str(it.name, 120), price: num(it.price, 0, 1_000_000), qty: Math.round(num(it.qty || 1, 1, 99)), size: SIZES.includes(it.size) ? it.size : "" };
    const cu = it.custom;
    if (cu && typeof cu === "object") {
      if (!TYPES.includes(cu.type)) throw Object.assign(new Error("invalid_input"), { status: 400 });
      const zones = (Array.isArray(cu.zones) ? cu.zones : []).slice(0, 4).filter((z) => ZONES.includes(z.zone)).map((z) => ({
        zone: z.zone, label: str(z.label, 40), wCm: num(z.wCm, 0, 100), hCm: num(z.hCm, 0, 100),
        scale: num(z.scale, 0, 100), u: num(z.u, 0, 1), v: num(z.v, 0, 1),
      }));
      const files = [];
      (Array.isArray(cu.files) ? cu.files : []).slice(0, 8).forEach((f, j) => {
        const ext = MIMES[f.mime];
        if (!ext || typeof f.data !== "string") return;
        const buf = Buffer.from(f.data, "base64");
        if (!buf.length || buf.length > MAX_FILE) throw Object.assign(new Error("file_too_large"), { status: 413 });
        const kind = f.kind === "artwork" ? "artwork" : "mockup";
        const zone = ZONES.includes(f.zone) ? f.zone : "";
        const fkey = `files/${ref}/${i}-${kind}${zone ? "-" + zone : ""}-${j}.${ext}`;
        const name = str(f.name, 80).replace(/[^\w.\-\u0400-\u04FF ]/g, "_") || `${kind}.${ext}`;
        writes.push({ key: fkey, buf, meta: { mime: f.mime, name } });
        files.push({ kind, zone, label: str(f.label, 40), key: fkey, mime: f.mime, name });
      });
      out.custom = {
        type: cu.type, typeLabel: str(cu.typeLabel, 40), garmentColor: hex(cu.garmentColor, "#17191d"),
        printColor: hex(cu.printColor, "#d9ad50"), text: cu.text == null ? null : str(cu.text, 200), zones, files,
      };
    }
    return out;
  });

  for (const w of writes) {
    await store.set(w.key, w.buf.buffer.slice(w.buf.byteOffset, w.buf.byteOffset + w.buf.byteLength), { metadata: w.meta });
  }
  await store.setJSON(key, {
    ref, createdAt: new Date().toISOString(), customer, items,
    total: num(b.total, 0, 10_000_000), prepay: num(b.prepay, 0, 10_000_000), language: str(b.language, 5),
  });
  return json(200, { ok: true });
}

export default async (req) => {
  try {
    const { getStore } = await import("@netlify/blobs");
    return await handle(req, { store: getStore({ name: "orders", consistency: "strong" }), secret: process.env.WFP_SECRET });
  } catch (e) {
    if (e && e.status) return json(e.status, { error: e.message });
    console.error("save-order failed:", e && e.message);
    return json(500, { error: "server_error" });
  }
};
