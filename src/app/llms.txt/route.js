import { getContent } from "@/lib/content";
export const revalidate = 3600;
export async function GET() {
  const { SITE, CONTACT, SOCIALS, ABOUT, WORK } = await getContent();
  const t = `# ${SITE.name}\n> ${SITE.role}\n\n${SITE.description}\n\n## About\n${ABOUT.text}\n\n## Work categories\n${WORK.filters.map((f) => `- ${f.label}`).join("\n")}\n\n## Contact\n- Site: ${SITE.url}\n- Email: ${CONTACT.email}\n${SOCIALS.map((s) => `- ${s.label}: ${s.url}`).join("\n")}\n`;
  return new Response(t, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
