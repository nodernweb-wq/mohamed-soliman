import Img from "./Img";
import FilmGrid from "./FilmGrid";

export default function Films({ c }) {
  const { FILMS } = c;
  if (!FILMS.items.length) return null;
  const covers = Object.fromEntries(FILMS.items.map((f) => [f.id, <Img key={f.id} src={f.cover} alt={f.title || "Video cover"} sizes={f.format === "wide" ? "(min-width:1024px) 560px, 100vw" : "(min-width:1024px) 280px, 50vw"} quality={68} />]));
  return (
    <section id="films" aria-labelledby="films-h" className="cv bg-bg0 py-16 sm:py-20 lg:py-[88px]">
      <div className="wrap">
        <div className="rv flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="films-h" className="h2">{FILMS.title}</h2>
          {FILMS.tag && <p className="label !text-[10.5px] !tracking-[.14em] sm:pb-2">{FILMS.tag}</p>}
        </div>
        <FilmGrid items={FILMS.items} covers={covers} data={FILMS} />
      </div>
    </section>
  );
}
