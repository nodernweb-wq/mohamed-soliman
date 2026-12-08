"use client";
import { useState } from "react";
import Icon from "./Icon";

export default function Nav({ c }) {
  const { SITE, NAV } = c;
  const [open, setOpen] = useState(false);
  return (
    <header className="site-head sticky top-0 z-50">
      <div className="wrap flex h-[72px] items-center justify-between">
        <a href="#top" onClick={() => setOpen(false)} className="font-serif text-[15px] font-medium uppercase tracking-[.12em] text-bone sm:text-[17px]">{SITE.name}</a>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => <a key={n.href} href={n.href} className="text-[12px] font-normal uppercase tracking-[.2em] text-mute transition-colors hover:text-bone">{n.label}</a>)}
        </nav>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="m-nav" aria-label={open ? "Close menu" : "Open menu"} className="circle lg:hidden"><Icon n={open ? "close" : "menu"} className="h-[18px] w-[18px]" /></button>
      </div>
      <div id="m-nav" className={`grid transition-[grid-template-rows] duration-500 lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <nav aria-label="Mobile" className="overflow-hidden bg-bg0/95">
          <ul className="wrap pb-4">
            {NAV.map((n) => <li key={n.href}><a href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="block border-t border-rule py-4 text-[13px] uppercase tracking-[.22em] text-bone">{n.label}</a></li>)}
          </ul>
        </nav>
      </div>
    </header>
  );
}
