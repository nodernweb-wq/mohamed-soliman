import { getContent } from "@/lib/content";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import About from "@/components/About";
import WorkSection from "@/components/WorkSection";
import Films from "@/components/Films";
import Contact from "@/components/Contact";
import Fabs from "@/components/Fabs";
import Footer from "@/components/Footer";

const MAP = { hero: Hero, brands: Brands, about: About, work: WorkSection, films: Films, contact: Contact };

export default async function Page() {
  const c = await getContent();
  return (
    <>
      <Nav c={c} />
      <main>{c.SECTIONS.filter((s) => s.on && MAP[s.id]).map((s) => { const C = MAP[s.id]; return <C key={s.id} c={c} />; })}</main>
      <Footer c={c} />
      <Fabs c={c} />
    </>
  );
}
