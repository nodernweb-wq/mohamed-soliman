import fs from "node:fs";
import path from "node:path";

// Server-side check: a missing photo shows a clean placeholder instead of a broken image.
// Local files (/images/..) are checked on disk, Cloudflare R2 files only if they are on our configured public URL.
const cache = new Map();
const base = (process.env.R2_PUBLIC_URL || "").replace(/\/$/, "");
export function exists(src) {
  if (!src || typeof src !== "string") return false;
  if (/^https:\/\//.test(src)) return !!base && src.startsWith(base + "/");
  if (!src.startsWith("/") || src.includes("..")) return false;
  if (!cache.has(src)) cache.set(src, fs.existsSync(path.join(process.cwd(), "public", src)));
  return cache.get(src);
}
