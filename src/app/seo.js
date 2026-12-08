import fs from "node:fs";
import path from "node:path";

const has = (p) => typeof p === "string" && (/^https:/.test(p) || (p.startsWith("/") && fs.existsSync(path.join(process.cwd(), "public", p))));

export function buildMetadata({ SITE }) {
  const og = has(SITE.ogImage) ? [{ url: SITE.ogImage, alt: SITE.name }] : undefined;
  return {
    metadataBase: new URL(SITE.url),
    title: SITE.title,
    description: SITE.description,
    keywords: SITE.keywords,
    authors: [{ name: SITE.name }],
    alternates: { canonical: "/" },
    openGraph: { type: "website", url: SITE.url, siteName: SITE.name, title: SITE.title, description: SITE.description, locale: SITE.locale, images: og },
    twitter: { card: og ? "summary_large_image" : "summary", title: SITE.title, description: SITE.description, images: og?.map((o) => o.url) },
    robots: { index: true, follow: true },
  };
}

export function buildJsonLd({ SITE, SOCIALS }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", "@id": `${SITE.url}/#person`, name: SITE.name, jobTitle: SITE.role, url: SITE.url, description: SITE.description, sameAs: SOCIALS.map((s) => s.url).filter(Boolean) },
      { "@type": "WebSite", "@id": `${SITE.url}/#site`, url: SITE.url, name: SITE.name, inLanguage: SITE.lang, publisher: { "@id": `${SITE.url}/#person` } },
    ],
  };
}
