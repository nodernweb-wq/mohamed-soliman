import "server-only";
import { NextResponse } from "next/server";
import { adminAuth, firebaseConfigured } from "@/lib/firebase-admin";
import { HttpError } from "@/lib/r2";

// Only a signed-in Firebase user whose email is in ADMIN_EMAILS can call the admin API.
export async function requireAdmin(req) {
  if (!firebaseConfigured) throw new HttpError(503, "Firebase غير مُعد (Environment Variables)");
  const m = /^Bearer (.+)$/.exec(req.headers.get("authorization") || "");
  if (!m) throw new HttpError(401, "غير مسجل دخول");
  let dec;
  try { dec = await adminAuth().verifyIdToken(m[1]); } catch { throw new HttpError(401, "الجلسة منتهية، سجل دخول تاني"); }
  const allow = (process.env.ADMIN_EMAILS || "").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
  if (!dec.email || !allow.includes(dec.email.toLowerCase())) throw new HttpError(403, "هذا الحساب غير مصرح له");
  return dec.email;
}

export const handle = (fn) => async (req) => {
  try { return NextResponse.json(await fn(req), { headers: { "Cache-Control": "no-store" } }); }
  catch (e) {
    if (!(e instanceof HttpError)) console.error("admin api error:", e);
    return NextResponse.json({ error: e instanceof HttpError ? e.message : "خطأ في السيرفر" }, { status: e instanceof HttpError ? e.status : 500 });
  }
};
