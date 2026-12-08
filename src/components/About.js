import Img from "./Img";

export default function About({ c }) {
  const { ABOUT } = c;
  return (
    <section id="about" aria-labelledby="about-h" className="cv relative isolate overflow-hidden border-b border-rule bg-bg0">
      <div className="absolute inset-0 -z-10 lg:right-auto lg:w-[52%]">
        <Img src={ABOUT.image} alt={ABOUT.alt} sizes="(min-width:1024px) 52vw, 100vw" quality={70} className="object-[35%_15%] lg:object-[50%_30%]" />
        <div className="absolute inset-0 bg-bg0/15 lg:bg-bg0/40" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,13,10,.1)_0%,rgba(10,13,10,.2)_28%,rgba(10,13,10,.92)_62%,#0a0d0a_100%)] lg:bg-[linear-gradient(90deg,rgba(10,13,10,.1)_0%,#0a0d0a_100%)]" />
      </div>
      <div className="wrap flex min-h-[680px] items-end lg:min-h-[640px] lg:items-center lg:justify-end">
        <div className="rv py-12 lg:w-[48%] lg:py-20 lg:pl-8">
          <span className="inline-block bg-crim px-3 py-1.5 text-[11px] font-medium uppercase tracking-[.16em] text-bone">{ABOUT.badge}</span>
          <h2 id="about-h" className="h2 mt-6 max-w-[520px]">{ABOUT.title}</h2>
          <p className="mt-6 max-w-[580px] text-[14.5px] font-light leading-[1.65] text-mute">{ABOUT.text}</p>
          <ul className="mt-8 flex flex-col border-y border-rule sm:flex-row sm:flex-nowrap">
            {ABOUT.stats.map((s, i) => (
              <li key={s} className={`py-4 whitespace-nowrap text-[10.5px] font-medium uppercase tracking-[.12em] text-bone sm:py-[18px] lg:text-[11.5px] ${i ? "border-t border-rule sm:border-l sm:border-t-0 sm:pl-5" : ""} ${i < ABOUT.stats.length - 1 ? "sm:pr-5" : ""}`}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}