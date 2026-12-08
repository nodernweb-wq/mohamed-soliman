import Img from "./Img";
import Work from "./Work";

export default function WorkSection({ c }) {
  const { WORK } = c;
  const covers = Object.fromEntries(WORK.items.map((w) => [w.id, <Img key={w.id} src={w.cover} alt={w.title || w.label || ""} sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 92vw" quality={70} />]));
  return (
    <section id="work" aria-labelledby="work-h" className="cv border-b border-rule bg-bg0 py-16 sm:py-20 lg:py-[88px]">
      <div className="wrap">
        <Work covers={covers} data={WORK} />
      </div>
    </section>
  );
}
