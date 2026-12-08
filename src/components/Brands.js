import Image from "next/image";
import { exists } from "@/lib/assets";

export default function Brands({ c }) {
  const { BRANDS } = c;
  if (!BRANDS.items.length) return null;
  // enough copies so each half is wider than any screen => names/logos flow one by one, never in groups
  const rep = Math.max(1, Math.ceil(2600 / (BRANDS.items.length * 230)));
  const row = (k) => BRANDS.items.map((b, i) => (
    <li key={`${k}-${i}`} aria-hidden={k ? true : undefined} className="flex shrink-0 items-center px-8 sm:px-[33px]">
      {exists(b.logo)
        ? <span className="relative block h-9 w-32 opacity-70"><Image src={b.logo} alt={k ? "" : b.name} fill sizes="128px" className="object-contain" /></span>
        : <span className="whitespace-nowrap font-serif text-[22px] font-medium uppercase tracking-[.1em] text-mute/80 sm:text-[27px]">{b.name}</span>}
    </li>
  ));
  return (
    <section id="brands" aria-label={BRANDS.label} className="cv border-y border-rule bg-[#0b100b] py-10 sm:py-[52px]">
      <div className="wrap"><p className="label rv !tracking-[.18em]">{BRANDS.label}</p></div>
      <div className="mt-9 overflow-hidden">
        <ul className="marquee" style={{ animationDuration: `${Math.max(30, Math.round(rep * BRANDS.items.length * 6))}s` }}>
          {Array.from({ length: rep * 2 }, (_, k) => row(k))}
        </ul>
      </div>
    </section>
  );
}
