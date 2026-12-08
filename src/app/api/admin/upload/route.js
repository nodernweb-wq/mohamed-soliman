import { requireAdmin, handle } from "@/lib/admin-guard";
import { presign, r2Configured, HttpError } from "@/lib/r2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = handle(async (req) => {
  await requireAdmin(req);
  if (!r2Configured) throw new HttpError(503, "Cloudflare R2 غير مُعد (Environment Variables)");
  const b = await req.json().catch(() => ({}));
  if (b.kind !== "video" && b.kind !== "image") throw new HttpError(400, "نوع غير صالح");
  return presign({ kind: b.kind, contentType: String(b.contentType || ""), size: Number(b.size) });
});
