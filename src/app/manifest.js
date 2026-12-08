import { DEFAULTS } from "@/data/site";
const SITE = DEFAULTS.SITE;
export default function manifest() { return { name: SITE.name, short_name: SITE.name, description: SITE.description, start_url: "/", display: "standalone", background_color: "#0a0d0a", theme_color: SITE.themeColor, icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }] }; }
