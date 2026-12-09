const P = {
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.8 8.2-2 5.6-5.6 2 2-5.6z" /></>,
  pen: <><path d="M4 6h11M4 10h8M4 14h5" /><path d="m14 19 .8-3.2 5-5a1.6 1.6 0 0 1 2.3 2.3l-5 5z" /></>,
  doc: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></>,
  mega: <><path d="m3 11 17-5v12L3 14z" /><path d="M7 14.5a3 3 0 0 0 5.6 1.3" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="16" rx="2.5" /><path d="M8 3v4M16 3v4M3.5 10h17M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" /></>,
  whatsapp: <><path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3 21l4.7-1.3A8.8 8.8 0 1 0 12 3.2z" /><path d="M9 8.3c.3 2.6 2.700 5 5.400 5.400l1.300-1.300-2.100-1-1 .8c-.9-.4-1.700-1.200-2.100-2.100l.8-1-1-2.100z" fill="currentColor" stroke="none" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7.5 8.500 6 8.500-6" /></>,
  instagram: <><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.6" /><circle cx="16.8" cy="7.2" r=".9" fill="currentColor" stroke="none" /></>,
  tiktok: <path d="M16 4c.3 2.2 1.7 3.8 4 4v3.2c-1.5 0-2.9-.5-4-1.3V15a6 6 0 1 1-6-6v3.3a2.8 2.8 0 1 0 2.8 2.7V4z" fill="currentColor" stroke="none" />,
  linkedin: <path d="M4 9h4v11H4zM6 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h4v1.6c.6-1 1.8-1.9 3.5-1.9 3 0 3.5 2 3.5 4.6V20h-4v-5.8c0-1.3 0-2.6-1.6-2.6S14 13 14 14.2V20h-4z" fill="currentColor" stroke="none" />,
  drive: <path d="M8.5 3h7l6.200 10.700h-7zM8.500 3 2.300 13.700l3.500 6L12 9zM5.800 19.700h12.400l3.500-6H9.300z" fill="currentColor" stroke="none" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  image: <><rect x="3" y="5" width="18" height="14" rx="2.500" /><circle cx="9" cy="10.500" r="1.600" /><path d="m4 17 5-4.500 4 3.500 3-2.500 4 3.500" /></>,
  play: <path d="M8 5.500v13l11-6.500z" fill="currentColor" stroke="none" />,
};
export default function Icon({ n, className = "h-5 w-5" }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>{P[n] || P.image}</svg>;
}
