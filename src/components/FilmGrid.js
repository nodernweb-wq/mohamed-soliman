"use client";
import { useState } from "react";
import Icon from "./Icon";
import Preview from "./Preview";

const Strip = () => <span aria-hidden="true" className="block h-3 border-b border-rule" />;

export default function FilmGrid({ items, covers, data }) {
  const [sel, setSel] = useState(null);
  const step = data.initial || 4;
  const [n, setN] = useState(step);
  return (
    <>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12 lg:gap-6">
        {items.slice(0, n).map((f, i) => {
          const wide = f.format === "wide";
          return (
            <li key={f.id} className={`pop flex ${wide ? "col-span-2 lg:col-span-6" : "col-span-1 lg:col-span-3"}`} style={{ "--i": i % 4 }}>
              <button type="button" onClick={() => setSel(f)} aria-label={`Play: ${f.title || "video"}`} className="group flex h-full w-full flex-col border border-rule bg-panel text-left transition duration-500 hover:border-bone/30">
                <Strip />
                <span className={`relative block overflow-hidden border-b border-rule bg-[#131a13] ${wide ? "aspect-video" : "aspect-[9/16]"}`}>
                  <span className="absolute inset-0 opacity-90 transition duration-700 group-hover:scale-[1.03]">{covers[f.id]}</span>
                  <span className="absolute inset-0 grid place-items-center"><span className="grid h-12 w-12 place-items-center rounded-full border border-bone/70 bg-bg0/40 backdrop-blur-[2px] transition duration-300 group-hover:scale-110 group-hover:bg-bg0/60 sm:h-[50px] sm:w-[50px]"><Icon n="play" className="h-[18px] w-[18px] translate-x-[1px] text-bone" /></span></span>
                </span>
                {(f.title || f.duration) && (
                  <span className="flex flex-1 items-center justify-between gap-3 px-3 py-3.5 sm:px-4">
                    <span className="text-[10.5px] font-medium uppercase tracking-[.14em] text-bone sm:text-[11.5px]">{f.title}</span>
                    {f.duration && <span className="shrink-0 text-[10.5px] tracking-[.1em] text-mute sm:text-[11.5px]">{f.duration}</span>}
                  </span>
                )}
                <Strip />
              </button>
            </li>
          );
        })}
      </ul>
      {items.length > step && (
        <div className="mt-8 text-center">
          <button type="button" onClick={() => setN(n >= items.length ? step : n + step)} className="btn btn-line">{n >= items.length ? data.less || "SHOW LESS" : data.more || "SHOW MORE"}</button>
        </div>
      )}
      <Preview item={sel} media={sel ? covers[sel.id] : null} ratio={sel?.format === "wide" ? "16 / 9" : "9 / 16"} wide={sel?.format === "wide"} onClose={() => setSel(null)} />
    </>
  );
}
