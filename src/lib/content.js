import "server-only";
import { unstable_cache } from "next/cache";
import { DEFAULTS } from "@/data/site";
import { sanitizeContent } from "@/lib/schema";
import { firebaseConfigured, db } from "@/lib/firebase-admin";

export const CONTENT_DOC = process.env.CONTENT_DOC || "content"; // use a different value for each website on the same Firebase project
export const mediaBase = () => (process.env.R2_PUBLIC_URL || "").replace(/\/$/, "");

// Reads Firestore once and caches it until the dashboard saves (revalidateTag("content")).
// => the public site costs ~0 Firestore reads.
const load = unstable_cache(
  async () => { const s = await db().collection("site").doc(CONTENT_DOC).get(); return s.exists ? s.data().content ?? null : null; },
  ["site-content", CONTENT_DOC],
  { tags: ["content"], revalidate: 86400 },
);

export async function getContent() {
  if (!firebaseConfigured) return DEFAULTS;
  try {
    const saved = await load();
    return saved ? sanitizeContent(saved, DEFAULTS, mediaBase()) : DEFAULTS;
  } catch (e) {
    console.error("content load failed, using defaults:", e?.message);
    return DEFAULTS;
  }
}

// Fresh read (dashboard only, not cached)
export async function getContentFresh() {
  if (!firebaseConfigured) return { content: DEFAULTS, source: "defaults" };
  const s = await db().collection("site").doc(CONTENT_DOC).get();
  return s.exists && s.data().content ? { content: sanitizeContent(s.data().content, DEFAULTS, mediaBase()), source: "firestore" } : { content: DEFAULTS, source: "defaults" };
}

// every R2 key referenced by a content object
export function mediaKeys(content) {
  const base = mediaBase(); const out = new Set();
  if (!base) return out;
  const walk = (v) => { if (typeof v === "string") { if (v.startsWith(base + "/")) out.add(v.slice(base.length + 1)); } else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === "object") Object.values(v).forEach(walk); };
  walk(content);
  return out;
}
