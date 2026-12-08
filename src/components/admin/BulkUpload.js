"use client";
import { useRef, useState } from "react";
import { blank } from "@/lib/schema";
import { compressImage, captureFrame, uploadBlob, mb } from "@/lib/media-client";

const VIDEO_OK = ["video/mp4", "video/webm", "video/quicktime"];
const dims = async (blob) => { try { const b = await createImageBitmap(blob); return { w: b.width, h: b.height }; } catch { return null; } };

// Upload many images / videos at once; every file becomes a new item in the list.
// mode "work": images only -> work items · mode "films": videos only -> films items
export default function BulkUpload({ f, value, path, ctx, mode }) {
  const input = useRef(null);
  const [st, setSt] = useState({ busy: false, msg: "", err: [] });
  const left = (f.max || 1000) - value.length;

  async function run(fileList) {
    const files = [...fileList].slice(0, Math.max(0, left));
    if (!files.length) return;
    if (!ctx.r2) { setSt({ busy: false, msg: "", err: ["Cloudflare R2 غير مُعد في Environment Variables"] }); return; }
    const acc = [...value], errs = [];
    let ok = 0;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setSt({ busy: true, msg: `جاري رفع ${i + 1} / ${files.length}: ${file.name}`, err: errs });
      try {
        const it = blank(f.fields);
        if (mode === "work" && file.type.startsWith("video/")) throw new Error("الفيديوهات بتترفع من قسم الفيديوهات");
        if (file.type.startsWith("video/") || VIDEO_OK.includes(file.type)) {
          if (!VIDEO_OK.includes(file.type)) throw new Error("الفيديو لازم يكون mp4 أو webm أو mov");
          if (file.size > ctx.limits.videoMB * 1048576) throw new Error(`حجمه ${mb(file.size)}MB والحد ${ctx.limits.videoMB}MB`);
          it.video = await uploadBlob(ctx.token, "video", file);
          const fr = await captureFrame(file);
          it.cover = await uploadBlob(ctx.token, "image", fr);
          const d = await dims(fr);
          if (mode === "work") { it.type = "video"; if (d) it.ratio = `${d.w}:${d.h}`; }
          else it.format = d && d.h > d.w ? "vertical" : "wide";
        } else if (file.type.startsWith("image/")) {
          if (mode !== "work") throw new Error("هنا فيديوهات بس");
          const blob = await compressImage(file, 1000);
          if (blob.size > ctx.limits.imageMB * 1048576) throw new Error(`بعد الضغط ${mb(blob.size)}MB والحد ${ctx.limits.imageMB}MB`);
          it.cover = await uploadBlob(ctx.token, "image", blob);
          it.type = "image";
          const d = await dims(blob);
          if (d) it.ratio = `${d.w}:${d.h}`;
        } else throw new Error("نوع ملف غير مدعوم");
        acc.push(it); ok++;
        ctx.set(path, acc.slice());
      } catch (e) { errs.push(`${file.name}: ${e.message}`); }
    }
    setSt({ busy: false, msg: `تم رفع ${ok} من ${files.length} — راجع العناصر واضغط حفظ للنشر${fileList.length > files.length ? ` (اتقبل ${files.length} بس بسبب الحد الأقصى)` : ""}`, err: errs });
    if (input.current) input.current.value = "";
  }

  return (
    <div className="mt-3 rounded-xl border border-clay/30 bg-clay/10 p-3.5">
      <button type="button" disabled={st.busy || left <= 0} onClick={() => input.current?.click()} className="w-full rounded-lg bg-brown px-4 py-2.5 text-[13px] font-bold text-cream disabled:opacity-50">
        {mode === "work" ? "رفع عدة صور دفعة واحدة" : "رفع عدة فيديوهات دفعة واحدة"}
      </button>
      <input ref={input} type="file" multiple hidden accept={mode === "work" ? "image/*" : "video/mp4,video/webm,video/quicktime"} onChange={(e) => run(e.target.files || [])} />
      <p className="mt-2 text-[11px] text-ink/60">اختار كل الملفات مرة واحدة، وكل ملف بيتحول لعنصر جديد (الغلاف والأبعاد تلقائي). متاح {Math.max(0, left)} مكان. بعدها تقدر تعدّل العنوان والتصنيف لكل عنصر.</p>
      {st.busy && <p className="mt-2 text-[12px] font-bold text-clay">{st.msg}</p>}
      {!st.busy && st.msg && <p className="mt-2 text-[12px] text-emerald-700">{st.msg}</p>}
      {st.err.map((e, i) => <p key={i} className="mt-1 text-[12px] text-wine">{e}</p>)}
    </div>
  );
}
