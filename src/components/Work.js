"use client";
import { useState } from "react";
import Icon from "./Icon";
import Preview from "./Preview";
import { ratioOf } from "@/lib/utils";

// `covers` = {id: server-rendered <Img/>} so next/image stays on the server.
export default function Work({ covers, data: WORK }) {
  const [f, setF] = useState("all");
  const [sel, setSel] = useState(null);
  const step = WORK.initial || 6;
  const [n, setN] = useState(step);
  const all = WORK.items.filter((w) => f === "all" || w.cat === f);
  const list = all.slice(0, n);
  const chips = [{ id: "all", label: WORK.allLabel || "ALL" }, ...WORK.filters.filter((t) => t.id !== "all")];

  return (
    <>
      <div className="rv flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <h2 id="work-h" className="h2">{WORK.title}</h2>
      <div role="tablist" aria-label="Filter work" className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {chips.map((t) => (
          <button key={t.id} role="tab" aria-selected={f === t.id} onClick={() => { setF(t.id); setN(step); }} className={`h-[42px] shrink-0 rounded-full border px-[18px] text-[11px] font-medium uppercase tracking-[.16em] transition duration-300 ${f === t.id ? "border-crim bg-crim text-bone" : "border-rule bg-panel text-mute hover:border-bone/40 hover:text-bone"}`}>{t.label}</button>
        ))}
      </div>
      </div>

      <ul key={f} className="mt-8 columns-2 gap-3 sm:gap-4 lg:columns-3 lg:gap-6">
        {list.map((w) => (
          <li key={w.id} className="pop mb-3 break-inside-avoid sm:mb-4 lg:mb-6">
            <button type="button" onClick={() => setSel(w)} aria-label={`Preview: ${w.title || w.label || "work"}`} className="group block w-full overflow-hidden bg-tile text-left transition duration-500 hover:ring-1 hover:ring-bone/25">
              <span className="relative block overflow-hidden" style={{ aspectRatio: ratioOf(w.ratio) }}>
                <span className="absolute inset-0 transition duration-700 group-hover:scale-[1.04]">{covers[w.id]}</span>
                {w.type === "video" && w.video && <span className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full border border-bone/70 bg-bg0/50 backdrop-blur-sm"><Icon n="play" className="h-5 w-5 text-bone" /></span></span>}
              </span>
              {(w.label || w.title || w.text) && (
                <span className="block px-4 pb-4 pt-3.5">
                  {w.label && <span className="block text-[10.5px] font-medium uppercase tracking-[.18em] text-crim2">{w.label}</span>}
                  {w.title && <span className={`${w.label ? "mt-1.5 " : ""}block font-serif text-[17px] font-medium uppercase leading-[1.25] tracking-[.05em] text-bone`}>{w.title}</span>}
                  {w.text && <span className="mt-1.5 block text-[13.5px] font-light leading-[1.5] text-mute">{w.text}</span>}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
      {all.length > step && (
        <div className="mt-8 text-center">
          <button type="button" onClick={() => setN(n >= all.length ? step : n + step)} className="btn btn-line">{n >= all.length ? WORK.less || "SHOW LESS" : WORK.more || "SHOW MORE"}</button>
        </div>
      )}
      <Preview item={sel} media={sel ? covers[sel.id] : null} ratio={sel ? ratioOf(sel.ratio, "4 / 5") : "4 / 5"} onClose={() => setSel(null)} />
    </>
  );
}
