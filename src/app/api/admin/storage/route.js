import { requireAdmin, handle } from "@/lib/admin-guard";
import { LIMITS, listAll, publicUrl, remove, r2Configured, HttpError } from "@/lib/r2";
import { getContentFresh, mediaKeys } from "@/lib/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function snapshot() {
  const [{ files, bytes }, { content }] = await Promise.all([listAll(), getContentFresh()]);
  const used = mediaKeys(content);
  return { bytes, quotaBytes: LIMITS.quotaBytes, maxVideoBytes: LIMITS.videoBytes, files: files.map((f) => ({ ...f, url: publicUrl(f.key), used: used.has(f.key) })).sort((a, b) => b.size - a.size), used };
}

export const GET = handle(async (req) => {
  await requireAdmin(req);
  if (!r2Configured) throw new HttpError(503, "Cloudflare R2 غير مُعد");
  const { used, ...s } = await snapshot();
  return s;
});

// POST {action:"cleanup"} deletes every unused file · {action:"delete", keys:[...]} deletes chosen unused files
export const POST = handle(async (req) => {
  await requireAdmin(req);
  if (!r2Configured) throw new HttpError(503, "Cloudflare R2 غير مُعد");
  const b = await req.json().catch(() => ({}));
  const s = await snapshot();
  let keys = [];
  if (b.action === "cleanup") keys = s.files.filter((f) => !f.used).map((f) => f.key);
  else if (b.action === "delete" && Array.isArray(b.keys)) keys = b.keys.filter((k) => !s.used.has(k)); // never delete a file the site is using
  else throw new HttpError(400, "عملية غير صالحة");
  const deleted = await remove(keys);
  return { deleted };
});
