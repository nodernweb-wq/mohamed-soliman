"use client";
import { useEffect, useRef } from "react";
import Icon from "./Icon";

// Lightbox (native <dialog>): plays a video or shows the (server-rendered) image.
export default function Preview({ item, media, ratio, wide = false, onClose }) {
  const ref = useRef(null);
  useEffect(() => { if (item && ref.current && !ref.current.open) ref.current.showModal(); }, [item]);
  if (!item) return null;
  const isVideo = !!item.video && (item.type ? item.type === "video" : true);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-label={item.title || "Preview"} className="dlg m-auto w-[min(94vw,var(--w))]" style={{ "--w": wide ? "980px" : "520px" }}>
      <div className="relative overflow-hidden bg-bg0 ring-1 ring-rule">
        <div className="relative max-h-[78vh] w-full" style={{ aspectRatio: ratio }}>
          {isVideo ? <video src={item.video} controls autoPlay playsInline preload="metadata" className="absolute inset-0 h-full w-full bg-black object-contain" /> : media}
        </div>
        <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="circle absolute right-3 top-3 bg-bg0/80 backdrop-blur"><Icon n="close" className="h-4 w-4" /></button>
        {(item.title || item.text || item.href) && (
          <div className="border-t border-rule p-5">
            {item.title && <p className="font-serif text-[20px] font-medium uppercase tracking-[.06em]">{item.title}</p>}
            {item.text && <p className="mt-2 text-[14px] font-light leading-[1.6] text-mute">{item.text}</p>}
            {item.href && <a href={item.href} target="_blank" rel="noopener noreferrer" className="btn btn-crim mt-4">Open <Icon n="arrow" className="h-4 w-4" /></a>}
          </div>
        )}
      </div>
    </dialog>
  );
}
