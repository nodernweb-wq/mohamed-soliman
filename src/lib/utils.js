// WhatsApp: a full link (https://wa.me/...) or just digits
export const wa = (CONTACT) => (/^https?:\/\//.test(CONTACT.whatsapp) ? CONTACT.whatsapp : `https://wa.me/${String(CONTACT.whatsapp).replace(/\D/g, "")}`);

// "3:4" / "1080x1350" -> CSS aspect-ratio ("3 / 4"); invalid/empty -> fallback
export const ratioOf = (v, fallback = "4 / 5") => { const m = /^\s*(\d+(?:\.\d+)?)\s*[:x×/]\s*(\d+(?:\.\d+)?)\s*$/.exec(v || ""); if (!m) return fallback; const r = m[1] / m[2]; return r > 0.3 && r < 3.5 ? `${m[1]} / ${m[2]}` : fallback; };
