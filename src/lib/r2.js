import "server-only";
import { S3Client, PutObjectCommand, HeadObjectCommand, DeleteObjectsCommand, ListObjectsV2Command } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const env = process.env;
export const r2Configured = !!(env.R2_ACCOUNT_ID && env.R2_ACCESS_KEY_ID && env.R2_SECRET_ACCESS_KEY && env.R2_BUCKET && env.R2_PUBLIC_URL);
export const PREFIX = (env.R2_PREFIX || "site").replace(/^\/|\/$/g, ""); // one prefix per website => separate quotas on the same bucket
const MB = 1024 * 1024;
export const LIMITS = {
  videoBytes: Number(env.MAX_VIDEO_MB || 100) * MB,
  imageBytes: Number(env.MAX_IMAGE_MB || 3) * MB,
  quotaBytes: Math.round(Number(env.R2_QUOTA_GB || 5) * 1024 * MB), // this website's share of the free 10GB
};
export const VIDEO_TYPES = { "video/mp4": "mp4", "video/webm": "webm", "video/quicktime": "mov" };
export const IMAGE_TYPES = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png", "image/avif": "avif" };
const PUBLIC = (env.R2_PUBLIC_URL || "").replace(/\/$/, "");
export const publicUrl = (key) => `${PUBLIC}/${key}`;

let _c;
const client = () => (_c ||= new S3Client({
  region: "auto", endpoint: `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`, forcePathStyle: true,
  credentials: { accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY },
  requestChecksumCalculation: "WHEN_REQUIRED", responseChecksumValidation: "WHEN_REQUIRED",
}));

// All objects of THIS website (by prefix) with total size.
export async function listAll() {
  const files = []; let token;
  do {
    const r = await client().send(new ListObjectsV2Command({ Bucket: env.R2_BUCKET, Prefix: PREFIX + "/", ContinuationToken: token }));
    for (const o of r.Contents || []) files.push({ key: o.Key, size: o.Size, modified: o.LastModified?.toISOString() });
    token = r.IsTruncated ? r.NextContinuationToken : undefined;
  } while (token);
  return { files, bytes: files.reduce((a, f) => a + f.size, 0) };
}

export async function presign({ kind, contentType, size }) {
  const isVideo = kind === "video";
  const ext = (isVideo ? VIDEO_TYPES : IMAGE_TYPES)[contentType];
  if (!ext) throw new HttpError(400, isVideo ? "نوع الفيديو غير مدعوم (mp4 / webm / mov)" : "نوع الصورة غير مدعوم");
  const max = isVideo ? LIMITS.videoBytes : LIMITS.imageBytes;
  if (!Number.isFinite(size) || size <= 0) throw new HttpError(400, "حجم الملف غير صالح");
  if (size > max) throw new HttpError(413, `الحد الأقصى ${Math.round(max / MB)}MB`);
  const { bytes } = await listAll();
  if (bytes + size > LIMITS.quotaBytes) throw new HttpError(413, `المساحة المخصصة للموقع (${(LIMITS.quotaBytes / 1024 / MB).toFixed(1)}GB) هتتخطى. امسح ملفات غير مستخدمة من تبويب التخزين.`);
  const d = new Date();
  const key = `${PREFIX}/${isVideo ? "videos" : "images"}/${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}-${crypto.randomUUID().slice(0, 12)}.${ext}`;
  const CacheControl = "public, max-age=31536000, immutable"; // browsers + Cloudflare cache => fewer R2 reads
  const uploadUrl = await getSignedUrl(client(), new PutObjectCommand({ Bucket: env.R2_BUCKET, Key: key, ContentType: contentType, CacheControl }), { expiresIn: 600 });
  return { uploadUrl, key, publicUrl: publicUrl(key), headers: { "Content-Type": contentType, "Cache-Control": CacheControl } };
}

// After upload: verify the real size, delete if it breaks a rule.
export async function confirm(key) {
  if (!key.startsWith(PREFIX + "/")) throw new HttpError(400, "مفتاح غير صالح");
  const h = await client().send(new HeadObjectCommand({ Bucket: env.R2_BUCKET, Key: key }));
  const isVideo = key.startsWith(PREFIX + "/videos/");
  const max = isVideo ? LIMITS.videoBytes : LIMITS.imageBytes;
  const { bytes } = await listAll();
  if (h.ContentLength > max || bytes > LIMITS.quotaBytes) { await remove([key]); throw new HttpError(413, "الملف تخطى الحد المسموح وتم حذفه"); }
  return { url: publicUrl(key), size: h.ContentLength };
}

export async function remove(keys) {
  const ks = keys.filter((k) => typeof k === "string" && k.startsWith(PREFIX + "/") && !k.includes(".."));
  for (let i = 0; i < ks.length; i += 1000) await client().send(new DeleteObjectsCommand({ Bucket: env.R2_BUCKET, Delete: { Objects: ks.slice(i, i + 1000).map((Key) => ({ Key })), Quiet: true } }));
  return ks.length;
}

export class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }
