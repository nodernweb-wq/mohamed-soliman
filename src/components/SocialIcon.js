const P = {
  facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z" fill="currentColor" stroke="none" />,
  instagram: <><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.6" /><circle cx="16.8" cy="7.2" r=".9" fill="currentColor" stroke="none" /></>,
  tiktok: <path d="M16 4c.3 2.2 1.7 3.8 4 4v3.2c-1.5 0-2.9-.5-4-1.3V15a6 6 0 1 1-6-6v3.3a2.8 2.8 0 1 0 2.8 2.7V4z" fill="currentColor" stroke="none" />,
  youtube: <><rect x="3" y="6" width="18" height="12" rx="4" /><path d="M10.5 9.5v5l4.2-2.5z" fill="currentColor" stroke="none" /></>,
  x: <path d="M5 4l14 16M19 4L5 20" />,
  linkedin: <path d="M4 9h4v11H4zM6 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h4v1.6c.6-1 1.8-1.9 3.5-1.9 3 0 3.5 2 3.5 4.6V20h-4v-5.8c0-1.3 0-2.6-1.6-2.6S14 13 14 14.2V20h-4z" fill="currentColor" stroke="none" />,
  snapchat: <path d="M12 3.5c2.6 0 4.2 1.9 4.2 4.4v2.3c.4.4 1.2.5 1.9.8-.2.9-1 1-1.8 1.2.4 1.1 1.4 2 2.6 2.4-.3.7-1.2.9-2 1-.2.4-.4.9-.9.9-.6 0-1.2-.3-2.1-.3s-1.4.9-2.9.9-2-.9-2.9-.9-1.5.3-2.1.3c-.5 0-.7-.5-.9-.9-.8-.1-1.7-.3-2-1 1.2-.4 2.2-1.3 2.6-2.4-.8-.2-1.6-.3-1.8-1.2.7-.3 1.5-.4 1.9-.8V7.9c0-2.5 1.600-4.4 4.200-4.400z" />,
  link: <path d="M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1 1M14 10a4 4 0 0 0-5.6 0l-3 3A4 4 0 0 0 11 18.600l1-1" />,
};
export default function SocialIcon({ n, className = "h-5 w-5" }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>{P[n] || P.link}</svg>;
}
