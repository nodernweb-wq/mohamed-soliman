import localFont from "next/font/local";
import "./globals.css";
import { DEFAULTS } from "@/data/site";
import { getContent } from "@/lib/content";
import { buildMetadata, buildJsonLd } from "./seo";

const sans = localFont({ src: "../fonts/sans.woff2", weight: "100 900", variable: "--f-sans", display: "swap", adjustFontFallback: false });
const serif = localFont({ src: [{ path: "../fonts/serif.woff2", weight: "400 900", style: "normal" }, { path: "../fonts/serif-italic.woff2", weight: "400 900", style: "italic" }], variable: "--f-serif", display: "swap", adjustFontFallback: false });

export async function generateMetadata() { return buildMetadata(await getContent()); }
export const viewport = { themeColor: DEFAULTS.SITE.themeColor, width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }) {
  const c = await getContent();
  const { SITE } = c;
  return (
    <html lang={SITE.lang} dir={SITE.dir} className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(c)) }} />
        {children}
      </body>
    </html>
  );
}
