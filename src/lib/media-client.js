// Browser helpers for the dashboard: call the admin API, shrink images, grab a video frame, upload straight to R2.
export async function api(getToken, path, opts = {}) {
  const token = await getToken();
  const res = await fetch(path, { ...opts, headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...(opts.headers || {}) }, cache: "no-store" });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `خطأ ${res.status}`);
  return data;
}

const toBlob = (canvas, q) => new Promise((r) => canvas.toBlob(r, "image/webp", q));

// Re-encode as WebP and limit the width => small files => less R2 storage and fewer bytes served.
export async function compressImage(file, maxW = 1200, q = 0.8) {
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, maxW / bmp.width), w = Math.round(bmp.width * s), h = Math.round(bmp.height * s);
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  c.getContext("2d").drawImage(bmp, 0, 0, w, h);
  const blob = await toBlob(c, q);
  if (!blob || blob.type !== "image/webp") throw new Error("المتصفح لا يدعم تحويل الصورة إلى WebP");
  return blob;
}

// One frame at 20% of the video as the cover image (no upload of the video needed).
export function captureFrame(file, maxW = 640) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), v = document.createElement("video");
    v.muted = true; v.playsInline = true; v.preload = "auto"; v.src = url;
    const done = (fn, x) => { URL.revokeObjectURL(url); fn(x); };
    v.onerror = () => done(reject, new Error("تعذر قراءة الفيديو لالتقاط الغلاف"));
    v.onloadedmetadata = () => { v.currentTime = Math.min(Math.max(v.duration * 0.2, 0.5), Math.max(v.duration - 0.1, 0)); };
    v.onseeked = async () => {
      try {
        const s = Math.min(1, maxW / v.videoWidth), c = document.createElement("canvas");
        c.width = Math.round(v.videoWidth * s); c.height = Math.round(v.videoHeight * s);
        c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
        const b = await toBlob(c, 0.8);
        b ? done(resolve, b) : done(reject, new Error("فشل التقاط الغلاف"));
      } catch (e) { done(reject, e); }
    };
  });
}

function put(url, blob, headers, onProgress) {
  return new Promise((resolve, reject) => {
    const x = new XMLHttpRequest();
    x.open("PUT", url);
    for (const [k, v] of Object.entries(headers)) x.setRequestHeader(k, v);
    x.upload.onprogress = (e) => e.lengthComputable && onProgress?.(Math.round((e.loaded / e.total) * 100));
    x.onload = () => (x.status >= 200 && x.status < 300 ? resolve() : reject(new Error(`فشل الرفع (${x.status}) - تأكد من CORS للـ bucket`)));
    x.onerror = () => reject(new Error("فشل الرفع - تأكد من CORS للـ bucket ومن الاتصال"));
    x.send(blob);
  });
}

export async function uploadBlob(getToken, kind, blob, onProgress) {
  const p = await api(getToken, "/api/admin/upload", { method: "POST", body: JSON.stringify({ kind, contentType: blob.type, size: blob.size }) });
  await put(p.uploadUrl, blob, p.headers, onProgress);
  const c = await api(getToken, "/api/admin/upload/confirm", { method: "POST", body: JSON.stringify({ key: p.key }) });
  return c.url;
}

export const mb = (b) => (b / 1048576).toFixed(b > 1e8 ? 0 : 1);
