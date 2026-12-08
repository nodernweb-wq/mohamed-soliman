"use client";
import { useCallback, useEffect, useState } from "react";
import { api, mb } from "@/lib/media-client";

export default function StoragePanel({ token, r2 }) {
  const [d, setD] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(() => { setErr(""); api(token, "/api/admin/storage").then(setD).catch((e) => setErr(e.message)); }, [token]);
  useEffect(() => { if (r2) load(); }, [r2, load]);

  async function run(body, ask) {
    if (ask && !confirm(ask)) return;
    setBusy(true);
    try { await api(token, "/api/admin/storage", { method: "POST", body: JSON.stringify(body) }); load(); } catch (e) { setErr(e.message); }
    setBusy(false);
  }

  if (!r2) return <p className="rounded-2xl border border-line p-4 text-[13.5px] text-ink/60">Cloudflare R2 غير مُعد. ضيف متغيرات R2 في Vercel.</p>;
  if (err && !d) return <p className="text-wine">{err}</p>;
  if (!d) return <p className="text-ink/60">جاري التحميل...</p>;

  const pct = Math.min(100, (d.bytes / d.quotaBytes) * 100), unused = d.files.filter((f) => !f.used);
  return (
    <div className="grid gap-4">
      <div className="rounded-2xl border border-line/80 bg-white p-4">
        <div className="flex items-baseline justify-between"><p className="text-[13px] font-bold">المساحة المستخدمة</p><p className="font-num text-[13px]" dir="ltr">{mb(d.bytes)}MB / {(d.quotaBytes / 1073741824).toFixed(1)}GB</p></div>
        <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-line"><div className={`h-full transition-all ${pct > 85 ? "bg-wine" : "bg-brown"}`} style={{ width: `${Math.max(pct, 1)}%` }} /></div>
        <p className="mt-2 text-[11.5px] text-ink/60">أقصى حجم للفيديو {mb(d.maxVideoBytes)}MB. الصور بتتضغط تلقائيا. الملفات اللي بتتشال من الموقع بتتمسح من R2 عند الحفظ.</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[13px] font-bold">الملفات ({d.files.length}) · غير مستخدمة ({unused.length})</p>
        <div className="flex gap-2">
          <button type="button" onClick={load} className="rounded-lg border border-line px-3 py-2 text-[12.5px] font-bold text-ink/60 hover:text-clay">تحديث</button>
          <button type="button" disabled={busy || !unused.length} onClick={() => run({ action: "cleanup" }, `حذف ${unused.length} ملف غير مستخدم نهائيا؟`)} className="rounded-lg bg-wine/90 px-3 py-2 text-[12.5px] font-bold text-[#3a0a1c] disabled:opacity-40">حذف كل غير المستخدم</button>
        </div>
      </div>
      {err && <p className="text-[12.5px] text-wine">{err}</p>}
      <ul className="grid gap-2">
        {d.files.map((f) => (
          <li key={f.key} className="flex items-center gap-3 rounded-xl border border-line/80 bg-white p-2.5">
            {/\.(webp|jpg|png|avif)$/.test(f.key) ? <img src={f.url} alt="" loading="lazy" className="h-11 w-11 shrink-0 rounded-lg object-cover" /> : <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-line text-[11px] text-ink/60">video</span>}
            <div className="min-w-0 flex-1"><p className="truncate text-[12px]" dir="ltr">{f.key.split("/").slice(1).join("/")}</p><p className="mt-0.5 text-[11px] text-ink/60"><span dir="ltr">{mb(f.size)}MB</span> · {f.used ? <span className="text-emerald-700">مستخدم</span> : <span className="text-peach">غير مستخدم</span>}</p></div>
            {!f.used && <button type="button" disabled={busy} onClick={() => run({ action: "delete", keys: [f.key] })} className="rounded-lg border border-line px-3 py-1.5 text-[12px] font-bold text-ink/60 hover:border-wine/60 hover:text-wine">حذف</button>}
          </li>
        ))}
        {!d.files.length && <li className="text-[13px] text-ink/60">لا توجد ملفات على R2 بعد.</li>}
      </ul>
    </div>
  );
}
