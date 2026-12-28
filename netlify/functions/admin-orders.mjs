// Admin-only: list saved orders, or serve one order file (mockup / customer artwork).
//   GET                              -> { orders: [...] }  (newest first)
//   GET ?file=<key>[&download=1]     -> the image file
import admin from "./_admin.js";

const MIMES = ["image/png", "image/jpeg", "image/webp"];
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export async function handle(req, { store }) {
  if (!admin.isAdmin(req.headers.get("cookie"))) return json(401, { error: "unauthorized" });
  if (req.method !== "GET") return json(405, { error: "method_not_allowed" });

  const url = new URL(req.url);
  const file = url.searchParams.get("file");
  if (file) {
    if (!/^files\/LEON-[A-Z0-9]{4,12}-[A-F0-9]{4}\/[\w.-]+$/.test(file)) return json(400, { error: "bad_key" });
    const hit = await store.getWithMetadata(file, { type: "arrayBuffer" });
    if (!hit) return json(404, { error: "not_found" });
    const mime = MIMES.includes(hit.metadata && hit.metadata.mime) ? hit.metadata.mime : "application/octet-stream";
    const name = String((hit.metadata && hit.metadata.name) || "file").replace(/[^\w.\-]/g, "_");
    return new Response(hit.data, {
      status: 200,
      headers: {
        "Content-Type": mime, "X-Content-Type-Options": "nosniff", "Cache-Control": "private, max-age=3600",
        "Content-Disposition": `${url.searchParams.get("download") ? "attachment" : "inline"}; filename="${name}"`,
      },
    });
  }

  const { blobs } = await store.list({ prefix: "orders/" });
  const keys = blobs.map((b) => b.key).sort().reverse().slice(0, 100); // refs start with a base-36 timestamp
  const orders = (await Promise.all(keys.map((k) => store.get(k, { type: "json" })))).filter(Boolean);
  return json(200, { orders });
}

export default async (req) => {
  try {
    const { getStore } = await import("@netlify/blobs");
    return await handle(req, { store: getStore({ name: "orders", consistency: "strong" }) });
  } catch (e) {
    console.error("admin-orders failed:", e && e.message);
    return json(500, { error: "server_error" });
  }
};
