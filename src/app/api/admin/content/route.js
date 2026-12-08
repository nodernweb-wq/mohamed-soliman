import { revalidatePath, revalidateTag } from "next/cache";
import { DEFAULTS } from "@/data/site";
import { sanitizeContent } from "@/lib/schema";
import { db } from "@/lib/firebase-admin";
import { CONTENT_DOC, getContentFresh, mediaBase, mediaKeys } from "@/lib/content";
import { requireAdmin, handle } from "@/lib/admin-guard";
import { LIMITS, r2Configured, remove, HttpError } from "@/lib/r2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = handle(async (req) => {
  await requireAdmin(req);
  const { content, source } = await getContentFresh();
  return { content, source, r2: r2Configured, limits: { videoMB: LIMITS.videoBytes / 1048576, imageMB: LIMITS.imageBytes / 1048576, quotaGB: LIMITS.quotaBytes / 1073741824 } };
});

export const PUT = handle(async (req) => {
  const email = await requireAdmin(req);
  const text = await req.text();
  if (text.length > 400_000) throw new HttpError(413, "الحجم كبير");
  let body; try { body = JSON.parse(text); } catch { throw new HttpError(400, "JSON غير صالح"); }

  const next = sanitizeContent(body?.content, DEFAULTS, mediaBase());
  const { content: prev } = await getContentFresh();
  await db().collection("site").doc(CONTENT_DOC).set({ content: next, updatedAt: new Date().toISOString(), updatedBy: email });

  // delete from R2 whatever is no longer used by the site (keeps storage small)
  let deleted = 0;
  if (r2Configured) { const still = mediaKeys(next); const gone = [...mediaKeys(prev)].filter((k) => !still.has(k)); if (gone.length) deleted = await remove(gone).catch(() => 0); }

  revalidateTag("content");
  revalidatePath("/");
  return { ok: true, deleted };
});
