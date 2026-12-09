import { wa } from "@/lib/utils";
import Icon from "./Icon";

// Floating WhatsApp + back-to-top, site colours. Hidden over the hero.
export default function Fabs({ c }) {
  return (
    <div className="fabs">
      {/* <a href="#top" aria-label="Back to top" className="fab border border-rule bg-bg0 text-bone"><Icon n="up" className="h-5 w-5" /></a> */}
      <a href={wa(c.CONTACT)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="fab bg-crim text-bone hover:bg-crim2"><Icon n="whatsapp" className="h-6 w-6" /></a>
    </div>
  );
}
