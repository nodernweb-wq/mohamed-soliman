// Shared (client + server): describes every editable field (colors & fonts excluded on purpose).
const T = (k, l, o = {}) => ({ k, l, t: "text", ...o });
const A = (k, l, o = {}) => ({ k, l, t: "area", ...o });
const U = (k, l, o = {}) => ({ k, l, t: "url", ...o });
const M = (k, l, kind = "image", o = {}) => ({ k, l, t: "media", kind, ...o });
const S = (k, l, options, o = {}) => ({ k, l, t: "select", options, ...o });
const G = (k, l, fields) => ({ k, l, t: "group", fields });
const R = (k, l, fields, o = {}) => ({ k, l, t: "array", fields, ...o });
const ID = () => ({ k: "id", t: "id" });

export const SECTION_LABELS = {
  hero: "الهيرو",
  brands: "البراندات",
  about: "عني",
  work: "الأعمال",
  films: "الفيديوهات (Films & Reels)",
  contact: "التواصل",
};
export const SECTION_IDS = Object.keys(SECTION_LABELS);

export const SCHEMA = [
  {
    k: "SITE",
    l: "بيانات الموقع",
    t: "group",
    fields: [
      T("name", "الاسم"),
      T("role", "الوظيفة"),
      T("title", "عنوان الصفحة (SEO)", { max: 120 }),
      A("description", "وصف الموقع (SEO)", { max: 300 }),
      { k: "keywords", l: "كلمات مفتاحية (افصل بفاصلة)", t: "tags" },
      M("ogImage", "صورة المشاركة (OG)", "image", { maxW: 1200 }),
      T("copyright", "نص الفوتر"),
    ],
  },
  {
    k: "CONTACT",
    l: "واتساب وإيميل",
    t: "group",
    fields: [
      U("whatsapp", "لينك واتساب (مثال https://wa.me/20100...)"),
      T("email", "الإيميل", { max: 120 }),
    ],
  },
  {
    k: "SOCIALS",
    l: "السوشيال ميديا",
    t: "array",
    max: 10,
    titleKey: "label",
    fields: [
      S("icon", "المنصة / الأيقونة", [
        ["facebook", "فيسبوك"],
        ["instagram", "إنستجرام"],
        ["tiktok", "تيك توك"],
        ["youtube", "يوتيوب"],
        ["x", "X (تويتر)"],
        ["linkedin", "لينكدإن"],
        ["snapchat", "سناب شات"],
        ["link", "لينك عام"],
      ]),
      T("label", "اسم الزر", { max: 24 }),
      U("url", "اللينك"),
    ],
  },
  { k: "SECTIONS", l: "ترتيب الأقسام", t: "sections" },
  {
    k: "NAV",
    l: "قائمة التنقل",
    t: "array",
    max: 8,
    titleKey: "label",
    fields: [
      T("label", "الاسم", { max: 20 }),
      T("href", "الرابط (مثال #work)", { max: 60 }),
    ],
  },
  {
    k: "HERO",
    l: "الهيرو",
    t: "group",
    fields: [
      M("image", "صورة الهيرو", "image", { maxW: 1600 }),
      T("alt", "وصف الصورة (SEO)"),
      T("line1", "السطر الأول", { max: 60 }),
      T("line2", "السطر الثاني (مائل)", { max: 60 }),
      T("tags", "السطر الصغير", { max: 80 }),
      G("primary", "الزر الأساسي", [
        T("label", "النص", { max: 24 }),
        T("href", "الرابط", { max: 60 }),
      ]),
      G("secondary", "الزر الثاني", [
        T("label", "النص", { max: 24 }),
        T("href", "الرابط", { max: 60 }),
      ]),
      T("scroll", "كلمة SCROLL", { max: 16 }),
    ],
  },
  {
    k: "BRANDS",
    l: "البراندات",
    t: "group",
    fields: [
      T("label", "العنوان الصغير"),
      R(
        "items",
        "البراندات (لوجو اختياري، بدونه بيظهر الاسم)",
        [
          T("name", "الاسم", { max: 30 }),
          M("logo", "اللوجو (اختياري)", "image", { maxW: 400 }),
        ],
        { max: 40, titleKey: "name" },
      ),
    ],
  },
  {
    k: "ABOUT",
    l: "عني",
    t: "group",
    fields: [
      T("badge", "الشارة"),
      A("title", "العنوان", { max: 120 }),
      M("image", "الصورة", "image", { maxW: 1400 }),
      T("alt", "وصف الصورة (SEO)"),
      A("text", "النص", { max: 800 }),
      { k: "stats", l: "الأرقام / الجمل الثلاثة", t: "tags" },
    ],
  },
  {
    k: "WORK",
    l: "الأعمال",
    t: "group",
    fields: [
      T("title", "العنوان"),
      {
        k: "initial",
        l: "عدد الأعمال قبل Show more",
        t: "number",
        min: 2,
        max: 24,
      },
      T("more", "نص Show more", { max: 20 }),
      T("less", "نص Show less", { max: 20 }),
      T("allLabel", "اسم الفلتر الأول (ALL)", { max: 20 }),
      R(
        "filters",
        "التصنيفات (أضف / احذف / رتّب)",
        [ID(), T("label", "اسم التصنيف", { max: 24 })],
        { max: 10, titleKey: "label" },
      ),
      R(
        "items",
        "الأعمال",
        [
          ID(),
          M("cover", "الصورة", "image", { maxW: 1000, ratio: "ratio" }),
          { k: "cat", l: "التصنيف", t: "cat" },
          T("label", "الكلمة الصغيرة (اختياري)", { max: 24 }),
          T("title", "العنوان (اختياري، لو فاضي مش بيظهر)"),
          A("text", "الوصف (اختياري)", { max: 300 }),
          T("ratio", "الأبعاد (مثال 3:4 أو 1080x1350، فاضي = تلقائي)", {
            max: 16,
          }),
          U("href", "لينك خارجي (اختياري)"),
        ],
        { max: 1000, titleKey: "title", bulk: "work" },
      ),
    ],
  },
  {
    k: "FILMS",
    l: "الفيديوهات (Films & Reels)",
    t: "group",
    fields: [
      T("title", "العنوان"),
      T("tag", "الكلمة الصغيرة يمين"),
      {
        k: "initial",
        l: "عدد الفيديوهات قبل Show more",
        t: "number",
        min: 2,
        max: 24,
      },
      T("more", "نص Show more", { max: 20 }),
      T("less", "نص Show less", { max: 20 }),
      R(
        "items",
        "الفيديوهات",
        [
          ID(),
          S("format", "الشكل", [
            ["vertical", "طولي (ريلز)"],
            ["wide", "عريض (فيلم)"],
          ]),
          T("title", "العنوان", { max: 60 }),
          T("duration", "المدة (مثال 0:34)", { max: 10 }),
          M("cover", "الغلاف (بيتلقط تلقائياً من الفيديو)", "image", {
            maxW: 900,
          }),
          M("video", "الفيديو (حتى 100MB)", "video", { cover: "cover" }),
        ],
        { max: 500, titleKey: "title", bulk: "films" },
      ),
    ],
  },
  {
    k: "CTA",
    l: "قسم التواصل",
    t: "group",
    fields: [
      T("line1", "السطر الأول", { max: 60 }),
      T("line2", "السطر الثاني (مائل)", { max: 60 }),
      T("whatsapp", "نص زر واتساب", { max: 40 }),
    ],
  },
  {
    k: "FOOTER",
    l: "الفوتر",
    t: "group",
    fields: [T("back", "نص BACK TO TOP", { max: 24 })],
  },
];
const ctrl = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const str = (v, max, d = "") =>
  typeof v === "string" ? v.replace(ctrl, "").slice(0, max) : d;
const rid = () => "i" + Math.random().toString(36).slice(2, 9);
const safeLink = (v) =>
  v === "" ||
  (/^(\/|#|https:\/\/|http:\/\/)/.test(v) &&
    !v.startsWith("//") &&
    !/\s/.test(v));

export function clean(f, v, d, ctx = {}) {
  switch (f.t) {
    case "text": {
      const s = str(v, f.max || 200, d).trim();
      return f.digits ? s.replace(/\D/g, "") : s;
    }
    case "area":
      return str(v, f.max || 1000, d).trim();
    case "id":
      return typeof v === "string" && /^[a-z0-9_-]{1,24}$/.test(v)
        ? v
        : d || rid();
    case "url": {
      let s = str(v, 500, d).trim();
      if (/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/|$)/i.test(s))
        s = "https://" + s;
      return safeLink(s) ? s : d || "";
    }
    case "media": {
      const s = str(v, 600, d).trim();
      const ok =
        s === "" ||
        (s.startsWith("/") && !s.startsWith("//") && !/\s\s/.test(s)) ||
        (ctx.mediaBase && s.startsWith(ctx.mediaBase + "/"));
      return ok ? s : d || "";
    }
    case "select":
      return f.options.some(([o]) => o === v) ? v : (d ?? f.options[0][0]);
    case "number": {
      const n = Math.round(Number(v));
      return Number.isFinite(n)
        ? Math.min(f.max ?? 1e6, Math.max(f.min ?? 0, n))
        : (d ?? f.min ?? 0);
    }
    case "cat":
      return typeof v === "string" && /^[a-z0-9_-]{1,24}$/.test(v)
        ? v
        : d || "";
    case "bool":
      return !!v;
    case "tags":
      return Array.isArray(v)
        ? v
            .map((x) => str(x, 60).trim())
            .filter(Boolean)
            .slice(0, 20)
        : d || [];
    case "group": {
      const o = { ...(d || {}) };
      for (const s of f.fields) o[s.k] = clean(s, v?.[s.k], d?.[s.k], ctx);
      return o;
    }
    case "array": {
      if (!Array.isArray(v)) return d || [];
      const build = (it, base) => {
        const o = { ...(base || {}) };
        for (const s of f.fields)
          o[s.k] = clean(s, it?.[s.k], base?.[s.k], ctx);
        return o;
      };
      if (f.fixed && d) return d.map((base, i) => build(v[i], base));
      return v.slice(0, f.max || 1000).map((it) => build(it, undefined));
    }
    case "sections": {
      const seen = new Set();
      const out = [];
      for (const s of Array.isArray(v) ? v : [])
        if (SECTION_IDS.includes(s?.id) && !seen.has(s.id)) {
          seen.add(s.id);
          out.push({ id: s.id, on: !!s.on });
        }
      for (const id of SECTION_IDS)
        if (!seen.has(id)) out.push({ id, on: true });
      return out;
    }
    default:
      return d;
  }
}

export function sanitizeContent(input, defaults, mediaBase = "") {
  const out = { ...defaults };
  if (input && typeof input === "object")
    for (const f of SCHEMA)
      if (f.k in input)
        out[f.k] = clean(f, input[f.k], defaults[f.k], { mediaBase });
  out.SITE = { ...out.SITE, url: defaults.SITE.url };
  return out;
}

export function blank(fields) {
  const o = {};
  for (const f of fields) {
    o[f.k] =
      f.t === "select"
        ? f.options[0][0]
        : f.t === "group"
          ? blank(f.fields)
          : f.t === "array" || f.t === "tags"
            ? []
            : f.t === "number"
              ? (f.min ?? 0)
              : f.t === "id"
                ? rid()
                : "";
  }
  return o;
}
