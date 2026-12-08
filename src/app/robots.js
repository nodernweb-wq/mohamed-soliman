import { DEFAULTS } from "@/data/site";
const SITE = DEFAULTS.SITE;
export default function robots() { return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE.url}/sitemap.xml` }; }
