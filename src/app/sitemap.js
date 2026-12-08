import { DEFAULTS } from "@/data/site";
const SITE = DEFAULTS.SITE;
export default function sitemap() { return [{ url: SITE.url, changeFrequency: "monthly", priority: 1 }]; }
