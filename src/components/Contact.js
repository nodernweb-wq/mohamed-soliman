import { wa } from "@/lib/utils";
import Icon from "./Icon";
import SocialIcon from "./SocialIcon";

export default function Contact({ c }) {
  const { CTA, CONTACT, SOCIALS } = c;
  return (
    <section id="contact" aria-labelledby="cta-h" className="cv bg-bg0 pb-20 pt-4 text-center sm:pb-24">
      <div className="wrap">
        <div className="mx-auto h-px max-w-[1010px] bg-rule" />
        <span aria-hidden="true" className="mx-auto mt-24 block h-px w-12 bg-bone/30 sm:mt-28" />
        <h2 id="cta-h" className="rv mt-10 font-serif text-[28px] font-medium uppercase leading-[1.2] tracking-[.06em] sm:text-[36px] lg:text-[42px]">
          <span className="block">{CTA.line1}</span>
          <span className="block font-normal italic">{CTA.line2}</span>
        </h2>
        <a href={wa(CONTACT)} rel="noopener" className="btn btn-crim mt-9 !h-16 !rounded-full !px-12 !text-[12px]"><Icon n="whatsapp" className="h-[18px] w-[18px]" />{CTA.whatsapp}</a>
        <ul className="mt-9 flex flex-wrap justify-center gap-6">
          {CONTACT.email && <li><a href={`mailto:${CONTACT.email}`} aria-label="Email" className="circle"><Icon n="mail" className="h-[17px] w-[17px]" /></a></li>}
          {SOCIALS.filter((x) => x.url).map((x) => (
            <li key={x.label + x.url}><a href={x.url} target="_blank" rel="noopener noreferrer" aria-label={x.label} className="circle"><SocialIcon n={x.icon} className="h-[17px] w-[17px]" /></a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
