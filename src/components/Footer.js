export default function Footer({ c }) {
  const { SITE, FOOTER } = c;
  return (
    <footer className="border-t border-rule bg-bg0">
      <div className="wrap flex h-[84px] items-center justify-between gap-4 text-[10.5px] uppercase tracking-[.12em] text-mute sm:text-[11.5px]">
        <span>{SITE.copyright}</span>
        <a href="#top" className="transition-colors hover:text-bone">{FOOTER.back}</a>
      </div>
    </footer>
  );
}
