import { memo } from "react";

// ─── ICON SET ─────────────────────────────────────────────────────────────────
// Clean, professional line icons in brand gold (#ffc800) for dark backgrounds.
// Each icon is a 24x24 viewBox stroke icon (or filled where noted).

const GOLD = "#ffc800";
const DARK = "#0a0a0a";

// ── ICON DEFINITIONS ────────────────────────────────────────────────────────────
const chartUp = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 17 9 11 13 15 21 7" />
    <polyline points="15 7 21 7 21 13" />
  </svg>
);

const dollar = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9" fill={c} />
    <path d="M12 7.5v9" stroke={DARK} strokeWidth="2" strokeLinecap="round" />
    <path d="M9.6 9.6c-1.4-1.2-1.4-3 0-4.2 1.4-1.2 1.4-3 0-4.2" stroke={DARK} strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M14.4 9.6c1.4-1.2 1.4-3 0-4.2-1.4-1.2-1.4-3 0-4.2" stroke={DARK} strokeWidth="2" strokeLinecap="round" fill="none" />
  </svg>
);

const creditCard = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="6" width="20" height="14" rx="3" />
    <line x1="2" y1="10" x2="22" y2="10" />
    <circle cx="7" cy="13" r="1.6" fill={c} stroke="none" />
    <circle cx="17" cy="13" r="1.6" fill={c} stroke="none" />
  </svg>
);

const chat = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.5 8.5 0 0 1-12 0" />
    <path d="M21 4v6h-6" />
    <path d="M21 4h-6l-3 3" />
    <circle cx="8" cy="13" r="1.6" fill={c} stroke="none" />
    <circle cx="12" cy="13" r="1.6" fill={c} stroke="none" />
    <circle cx="16" cy="13" r="1.6" fill={c} stroke="none" />
  </svg>
);

const bank = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18" />
    <path d="M5 21V7l8-4v14" />
    <path d="M11 7v14" />
    <path d="M11 7h2v4h-2" />
    <path d="M16 7v14" />
    <path d="M16 7h2v4h-2" />
  </svg>
);

const users = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 21a6 6 0 0 1 12 0" />
    <path d="M16.5 8a3.5 3.5 0 0 1 0 6.6" />
    <path d="M16 21a5 5 0 0 1-10 0" />
  </svg>
);

const user = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
);

const chart = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="11" width="5" height="10" rx="1" />
    <rect x="10" y="7" width="5" height="14" rx="1" />
    <rect x="16" y="4" width="5" height="17" rx="1" />
  </svg>
);

const clipboard = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="4" width="14" height="16" rx="2" />
    <path d="M9 4V3h6v1" />
    <path d="M9 11h6" />
    <path d="M9 15h6" />
  </svg>
);

const inbox = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-6l-2 3H4l-2-3H2" />
    <path d="M5.45 5.1A7 7 0 0 1 12 5c1.9 0 3.7.5 5.2 1.4L12 4" />
    <path d="M12 21V8" />
  </svg>
);

const outbox = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-6l-2 3H4l-2-3H2" />
    <path d="M8 12a4 4 0 1 1-8 0" />
    <path d="M12 12h4" />
  </svg>
);

const refresh = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12a9 9 0 1 1-2.64-6.36" />
    <path d="M21 3v6h-6" />
  </svg>
);

const search = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16" y2="16" />
  </svg>
);

const lock = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

const bolt = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill={c} stroke="none">
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />
  </svg>
);

const globe = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <path d="M12 3a15 15 0 0 1 0 18" />
    <path d="M12 3a15 15 0 0 0 0 18" />
  </svg>
);

const wave = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 11c2-3 4-4 8-4s6 1 8 4" />
    <path d="M5 21c2-2 4-3 7-3s5 1 7 3" />
    <path d="M3 16c2-2 4-3 6-3s5 1 5 3" />
    <path d="M4 11c2-1 4-2 6-2s5 1 6 2" />
  </svg>
);

const building = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18" />
    <path d="M5 21V7l8-4v14" />
    <path d="M11 7v14" />
    <path d="M11 7h2v4h-2" />
    <path d="M16 7v14" />
    <path d="M16 7h2v4h-2" />
  </svg>
);

const trash = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18" />
    <path d="M8 6V4h8v2" />
    <path d="M6 6V4h6" />
    <path d="M19 6l-1 14H9L8 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
  </svg>
);

const floppy = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="5" width="12" height="14" rx="2" />
    <path d="M9 5V3h6v2" />
    <circle cx="12" cy="18" r="2" fill={c} stroke="none" />
  </svg>
);

const pencil = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </svg>
);

const cross = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="6" y1="6" x2="18" y2="18" />
    <line x1="18" y1="6" x2="6" y2="18" />
  </svg>
);

const check = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 12 10 18 20 6" />
  </svg>
);

const alert = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3.5L4 20.5h16z" />
    <line x1="12" y1="10" x2="12" y2="15" />
    <line x1="12" y1="19" x2="12.01" y2="19" />
  </svg>
);

const folder = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 3h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
    <path d="M8 11h8" />
    <path d="M8 15h8" />
    <path d="M8 19h5" />
  </svg>
);

const gear = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v3" />
    <path d="M12 19v3" />
    <path d="M2 12h3" />
    <path d="M19 12h3" />
    <path d="M4.93 4.93l2.83 2.83" />
    <path d="M16.24 16.24l2.83 2.83" />
    <path d="M19.07 4.93l-2.83 2.83" />
    <path d="M7.76 16.24l-2.83 2.83" />
  </svg>
);

const trophy = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3H3v2.5A4.5 4.5 0 0 0 7.5 10h9a4.5 4.5 0 0 0 4.5-4.5V3" />
    <path d="M6 3H3v2.5" />
    <path d="M18 3h3v2.5" />
    <path d="M8.5 15h7" />
    <path d="M12 18v3" />
  </svg>
);

const bell = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9a6 6 0 1 1 12 0c0 5-2 7-2 7h-4" />
    <path d="M6 9V7a6 6 0 0 1 12 0v2" />
    <line x1="12" y1="17" x2="12" y2="21" />
    <circle cx="12" cy="6.5" r="1" fill={c} stroke="none" />
  </svg>
);

const numbers = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="9" y1="21" x2="9" y2="9" />
  </svg>
);

const mapPin = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 21s-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

const key = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="7.5" cy="15.5" r="3.5" />
    <path d="M12 11h3l-2 4" />
    <path d="M12 11a3 3 0 0 1 0 6" />
    <path d="M12 17c-2 2-4 2-6 0" />
  </svg>
);

const rocket = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.2-2 4-2 4s2.7-1.8 4-4c.6-.9.6-2.1 0-3s-2-1.4-4-3.5c-2-2.2-2.5-2.4-4-5.5z" />
    <path d="M12 15l-3-3a22 22 0 0 1 6.5-9.5A22 22 0 0 1 30 12 3 3 0 0 1 21 15z" />
    <path d="M9 12l-3-3M15 12l3-3M9 18l-3-3M15 18l3-3" />
  </svg>
);

const envelope = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 7L21 7" />
  </svg>
);

const star = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill={c} stroke="none">
    <polygon points="12 3 15 9 22 10 17 15 18 22 12 18 6 22 7 15 2 10 9 9 8 3" />
  </svg>
);

const eye = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7c4 0 6 2 6 5 0 4-3 7-6 10-1 1-3 2-3 4h-6c0-2-1-3-3-4-3-3-6-6-6-10z" />
    <circle cx="10.5" cy="12" r="1.8" />
  </svg>
);

const clock = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 7 12 12 15 14" />
  </svg>
);

const sparkle = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill={c} stroke="none">
    <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
  </svg>
);

const briefcase = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const heart = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill={c} stroke="none">
    <path d="M12 21C5 16.5 2 12 2 7.5 2 4.5 4.5 2 7.5 2c1.5 0 3 1 4 2.5C13.5 3 15 2 16.5 2 19.5 2 22 4.5 22 7.5c0 4.5-3 9-10 13.5z" />
  </svg>
);

const moreVertical = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill={c} stroke="none">
    <circle cx="12" cy="5" r="1.5" />
    <circle cx="12" cy="12" r="1.5" />
    <circle cx="12" cy="19" r="1.5" />
  </svg>
);

const wallet = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="6" width="20" height="14" rx="2" />
    <path d="M16 14h4a2 2 0 0 1 2 2v4" />
    <circle cx="16" cy="8" r="1" fill={c} stroke="none" />
  </svg>
);

const portfolio = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 15l-5-4 3.5-3.5L12 6l3.5 3.5-3.5 3.5z" />
    <path d="M12 15V5" />
    <circle cx="12" cy="17" r="1.5" fill={c} stroke="none" />
  </svg>
);

const history = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
    <path d="M8 13h8" />
  </svg>
);

const grid = (w, h, c) => (
  <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);

// ─── ICON REGISTRY ─────────────────────────────────────────────────────────────
const registry = {
  chartUp, dollar, creditCard, chat, bank, users, user, chart, clipboard, inbox,
  outbox, refresh, search, lock, bolt, globe, wave, building, trash, floppy,
  pencil, cross, check, alert, folder, gear, trophy, bell, numbers, mapPin, key,
  rocket, envelope, star, eye, clock, sparkle, briefcase, heart, moreVertical,
  wallet, portfolio, history, grid,
};

// ─── ICON COMPONENT ────────────────────────────────────────────────────────────
export const Icon = memo(({ name, size = 20, color = GOLD, ...props }) => {
  const IconComp = registry[name] || registry.chartUp;
  return <IconComp width={size} height={size} color={color} {...props} />;
});

Icon.displayName = "Icon";
