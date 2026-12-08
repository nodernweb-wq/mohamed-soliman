import { requireAdmin, handle } from "@/lib/admin-guard";
import { confirm, HttpError } from "@/lib/r2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = handle(async (req) => {
  await requireAdmin(req);
  const b = await req.json().catch(() => ({}));
  if (typeof b.key !== "string") throw new HttpError(400, "مفتاح غير صالح");
  return confirm(b.key);
});
