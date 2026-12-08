import Img from "./Img";

export default function Hero({ c }) {
  const { HERO } = c;
  return (
    <section
      id="top"
      className="relative isolate h-[calc(100vh-72px)] h-[calc(100svh-72px)] min-h-[540px] max-h-[920px] overflow-hidden bg-bg0"
    >
      <div className="absolute inset-0 -z-10 lg:left-auto lg:right-0 lg:w-[78%]">
        <div className="hero-img absolute inset-0">
          <Img
            src={HERO.image}
            alt={HERO.alt}
            priority
            sizes="(min-width:1024px) 78vw, 100vw"
            quality={70}
            className="object-[50%_14%]"
          />
        </div>
        <div className="absolute inset-0 bg-bg0/35" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,13,10,.55)_0%,rgba(10,13,10,0)_30%,rgba(10,13,10,.35)_60%,#0a0d0a_100%)] lg:bg-[linear-gradient(90deg,#0a0d0a_0%,rgba(10,13,10,.55)_38%,rgba(10,13,10,0)_100%)]" />
      </div>
      <div
        aria-hidden="true"
        className="absolute left-[16%] top-[15%] -z-10 hidden h-[76%] w-[66%] rounded-[50%] bg-bone/[.03] lg:block"
      />
      <div className="wrap flex h-full flex-col justify-end pb-12 sm:pb-28 lg:pb-[84px]">
        <span
          aria-hidden="true"
          className="up block h-px w-16 bg-crim"
          style={{ "--i": 0 }}
        />
        <h1
          className="up mt-6 font-serif text-[30px] font-medium uppercase leading-[1.18] tracking-[.05em] sm:text-[40px] lg:text-[46px]"
          style={{ "--i": 1 }}
        >
          <span className="block text-bone/75">{HERO.line1}</span>
          <span className="block bg-[linear-gradient(90deg,rgba(236,230,218,.35),#ece6da_18%)] bg-clip-text font-normal italic text-transparent">
            {HERO.line2}
          </span>
        </h1>
        <p
          className="up mt-6 text-[11px] font-normal uppercase tracking-[.2em] text-mute sm:text-[12.5px]"
          style={{ "--i": 2 }}
        >
          {HERO.tags}
        </p>
        <div className="up mt-7 flex flex-wrap gap-3" style={{ "--i": 3 }}>
          <a href={HERO.primary.href} className="btn btn-crim">
            {HERO.primary.label}
          </a>
          <a href={HERO.secondary.href} className="btn btn-line">
            {HERO.secondary.label}
          </a>
        </div>
      </div>
      {HERO.scroll && (
        <div
          aria-hidden="true"
          className="up absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
          style={{ "--i": 5 }}
        >
          <span className="text-[9.5px] font-medium uppercase tracking-[.2em] text-bone">
            {HERO.scroll}
          </span>
          <span className="drip block h-6 w-px bg-bone/70" />
        </div>
      )}
    </section>
  );
}
