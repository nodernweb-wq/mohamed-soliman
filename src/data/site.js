// ============================================================
// SINGLE SOURCE OF CONTENT — everything shown on the website lives here.
// The dashboard (/admin) edits a copy of this object (Firebase) and overrides these defaults.
// Images: put them in /public/images (or upload from the dashboard to Cloudflare R2).
// ============================================================

export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  name: "Mohamed Soliman",
  role: "Fashion Model · Content Creator · TV Presenter",
  title: "Mohamed Soliman | Fashion Model, Content Creator & TV Presenter in Cairo",
  description: "Mohamed Soliman is a Cairo-based fashion model, content creator and TV presenter turning looks from major international brands into cinematic stories. Editorial shoots, street style, brand campaigns, films and reels.",
  keywords: ["Mohamed Soliman", "fashion model Egypt", "male model Cairo", "content creator Egypt", "TV presenter", "brand campaigns", "editorial model", "fashion reels"],
  themeColor: "#0a0d0a",
  ogImage: "/og.jpg",
  lang: "en",
  dir: "ltr",
  locale: "en_US",
  copyright: "© 2026 MOHAMED SOLIMAN · CAIRO",
};

export const CONTACT = {
  whatsapp: "https://wa.me/201000000000", // TODO: WhatsApp link
  email: "hello@example.com", // TODO
};

// icon: facebook | instagram | tiktok | youtube | x | linkedin | snapchat | link
export const SOCIALS = [
  { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/" }, // TODO
  { icon: "tiktok", label: "TikTok", url: "https://www.tiktok.com/" }, // TODO
  { icon: "youtube", label: "YouTube", url: "https://www.youtube.com/" }, // TODO
  { icon: "facebook", label: "Facebook", url: "https://www.facebook.com/" }, // TODO
];

// order = page order · on = show/hide
export const SECTIONS = [
  { id: "hero", on: true },
  { id: "brands", on: true },
  { id: "about", on: true },
  { id: "work", on: true },
  { id: "films", on: true },
  { id: "contact", on: true },
];

export const NAV = [
  { label: "Brands", href: "#brands" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Videos", href: "#films" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  image: "/images/hero.webp",
  alt: "Mohamed Soliman seated in a dark pinstripe suit with a cane",
  line1: "STYLE IS A LANGUAGE.",
  line2: "HE SPEAKS IT FLUENTLY.",
  tags: "FASHION MODEL · CONTENT CREATOR · TV PRESENTER",
  primary: { label: "VIEW WORK", href: "#work" },
  secondary: { label: "CONTACT", href: "#contact" },
  scroll: "SCROLL",
};

export const BRANDS = {
  label: "FEATURED BRANDS AVAILABLE IN EGYPT",
  // logo is optional: without a logo the brand name is shown as text
  items: [
    { name: "DR BRAND", logo: "" },
    { name: "DE BACKERS", logo: "" },
    { name: "LUXOR", logo: "" },
    { name: "BRANDTOMRICHI", logo: "" },
    { name: "CAMILLE", logo: "" },
    { name: "MAISON NOIR", logo: "" },
  ],
};

export const ABOUT = {
  badge: "ABOUT",
  title: "PRESENCE THAT SELLS STYLE.",
  image: "/images/about.webp",
  alt: "Portrait of Mohamed Soliman by a café window",
  text: "Mohamed Soliman is a fashion model and content creator, turning looks from major international brands into cinematic stories. With 3+ years of experience, his shoots, reels and videos bring global fashion to the Egyptian audience with a confident, editorial eye.",
  stats: ["3+ YEARS EXPERIENCE", "FASHION MODEL", "EX-TV PRESENTER"],
};

// type: image | video · cover: the image (or the video's thumbnail) · video: mp4 (R2)
// ratio: card shape like "3:4" or "1080x1350" (empty = auto) · title/text/label are optional
export const WORK = {
  title: "SELECTED WORK",
  initial: 6,
  more: "SHOW MORE",
  less: "SHOW LESS",
  allLabel: "ALL",
  filters: [
    { id: "editorial", label: "EDITORIAL" },
    { id: "street", label: "STREET STYLE" },
    { id: "campaigns", label: "BRAND CAMPAIGNS" },
  ],
  items: [
    { id: "w1", type: "image", cat: "editorial", title: "", text: "", label: "", ratio: "3:4", cover: "/images/work/1.webp", video: "", href: "" },
    { id: "w2", type: "image", cat: "street", title: "", text: "", label: "", ratio: "3:4", cover: "/images/work/2.webp", video: "", href: "" },
    { id: "w3", type: "image", cat: "campaigns", title: "", text: "", label: "", ratio: "3:4", cover: "/images/work/3.webp", video: "", href: "" },
    { id: "w4", type: "image", cat: "editorial", title: "", text: "", label: "", ratio: "4:5", cover: "/images/work/4.webp", video: "", href: "" },
    { id: "w5", type: "image", cat: "street", title: "", text: "", label: "", ratio: "3:5", cover: "/images/work/5.webp", video: "", href: "" },
    { id: "w6", type: "image", cat: "campaigns", title: "", text: "", label: "", ratio: "4:3", cover: "/images/work/6.webp", video: "", href: "" },
  ],
};

// format: vertical (reels) | wide (films)
export const FILMS = {
  title: "FILMS & REELS",
  tag: "35MM · MOTION ARCHIVE",
  initial: 4, // videos shown before "Show more"
  more: "SHOW MORE",
  less: "SHOW LESS",
  // Videos placed in /public/Videos as 1.mp4 + 1.webp (cover) ... 24.mp4 + 24.webp
  // Change COUNT / folder / extensions here. format: "vertical" (reels) or "wide" (films).
  items: Array.from({ length: 24 }, (_, i) => ({
    id: `f${i + 1}`,
    format: "vertical",
    title: "",
    duration: "",
    cover: `/Videos/${i + 1}.webp`,
    video: `/Videos/${i + 1}.mp4`,
  })),
};

export const CTA = {
  line1: "LET'S CREATE",
  line2: "SOMETHING UNFORGETTABLE.",
  whatsapp: "MESSAGE ON WHATSAPP",
};

export const FOOTER = { back: "BACK TO TOP" };

export const DEFAULTS = { SITE, CONTACT, SOCIALS, SECTIONS, NAV, HERO, BRANDS, ABOUT, WORK, FILMS, CTA, FOOTER };
