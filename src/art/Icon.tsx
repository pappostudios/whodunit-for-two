import type { IconName } from '../engine/types';

/** Hand-drawn evidence icon set. 48x48 grid, stroke = currentColor, fill = var(--icon-fill). */
const P: Record<IconName, JSX.Element> = {
  letter: (<><rect x="6" y="12" width="36" height="24" rx="2" /><path d="M6 14l18 13 18-13" /><circle cx="24" cy="29" r="3" className="f" /></>),
  scroll: (<><path d="M12 8h22a4 4 0 0 1 4 4v24" /><path d="M12 8a4 4 0 0 0-4 4v2h8v-2a4 4 0 0 0-4-4z" /><path d="M16 12v26a4 4 0 0 0 4 4h20a4 4 0 0 0-4-4" /><path d="M21 17h11M21 22h11M21 27h8" /></>),
  key: (<><circle cx="15" cy="24" r="7" /><circle cx="15" cy="24" r="2.5" /><path d="M22 24h20M36 24v6M41 24v5" /></>),
  vial: (<><path d="M19 6h10M21 6v12L11 38a3 3 0 0 0 3 4h20a3 3 0 0 0 3-4L27 18V6" /><path d="M15 31h18" /><path d="M14 35l3-4h14l3 4-1 4H15z" className="f" /></>),
  coin: (<><circle cx="24" cy="24" r="15" /><circle cx="24" cy="24" r="11" /><path d="M24 17v14M20 20h6a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h6" /></>),
  book: (<><path d="M8 10h14a4 4 0 0 1 4 4v26a3 3 0 0 0-3-3H8z" /><path d="M40 10H28a4 4 0 0 0-4 4v26a3 3 0 0 1 3-3h13z" /><path d="M12 17h8M12 22h8M30 17h7M30 22h7" /></>),
  ring: (<><circle cx="24" cy="29" r="11" /><path d="M18 14l6-7 6 7-6 5z" className="f" /></>),
  dagger: (<><path d="M24 4l4 8v16h-8V12z" /><path d="M14 28h20M24 32v6" /><circle cx="24" cy="41" r="3" /></>),
  map: (<><path d="M6 12l12-4 12 4 12-4v28l-12 4-12-4-12 4z" /><path d="M18 8v28M30 12v28" /><path d="M10 22l5 3 4-5 6 6 5-4 6 3" strokeDasharray="2 2" /><path d="M33 17l3 3m0-3l-3 3" /></>),
  candle: (<><path d="M18 20h12v22H18z" /><path d="M24 6c3 4 3 7 0 10-3-3-3-6 0-10z" className="f" /><path d="M24 16v4M14 42h20" /></>),
  feather: (<><path d="M38 8C22 10 12 22 12 36l4-2c2-10 10-18 22-26z" /><path d="M12 36l-4 6M16 28h8M20 22h8" /></>),
  glove: (<><path d="M14 42V20a3 3 0 0 1 6 0v-8a3 3 0 0 1 6 0v8-10a3 3 0 0 1 6 0v12-6a3 3 0 0 1 6 0v14c0 8-4 12-10 12z" /><path d="M14 42h16" /></>),
  footprint: (<><path d="M17 30c-4 0-6-6-5-12s4-9 7-8 4 6 3 12-1 8-5 8z" /><path d="M16 34c3 0 5 2 4 5s-4 4-6 2-1-7 2-7z" /><path d="M33 22c-3 0-5-5-4-9s4-6 6-5 3 5 2 9-1 5-4 5zM32 26c3 0 4 2 3 4s-3 3-5 2-1-6 2-6z" /></>),
  cup: (<><path d="M10 14h24v12a12 12 0 0 1-24 0z" /><path d="M34 17h3a5 5 0 0 1 0 10h-4M8 42h28M22 38v4" /><path d="M17 6c-2 3 2 4 0 7M24 6c-2 3 2 4 0 7" /></>),
  bottle: (<><path d="M20 4h8v8c6 3 8 7 8 12v18H12V24c0-5 2-9 8-12z" /><path d="M12 26h24v10H12z" className="f" /></>),
  note: (<><path d="M10 6h20l8 8v28H10z" /><path d="M30 6v8h8M15 20h18M15 26h18M15 32h12" /></>),
  photo: (<><rect x="6" y="10" width="36" height="28" rx="2" /><circle cx="17" cy="20" r="4" /><path d="M6 34l10-9 8 7 6-5 12 9" /></>),
  ticket: (<><path d="M6 14h36v6a4 4 0 0 0 0 8v6H6v-6a4 4 0 0 0 0-8z" /><path d="M30 14v20" strokeDasharray="2 3" /><path d="M12 21h12M12 27h9" /></>),
  chip: (<><rect x="13" y="13" width="22" height="22" rx="2" /><rect x="19" y="19" width="10" height="10" className="f" /><path d="M18 13V7M24 13V7M30 13V7M18 41v-6M24 41v-6M30 41v-6M13 18H7M13 24H7M13 30H7M41 18h-6M41 24h-6M41 30h-6" /></>),
  datapad: (<><rect x="10" y="5" width="28" height="38" rx="4" /><rect x="14" y="10" width="20" height="24" /><path d="M17 16h14M17 21h14M17 26h9" /><circle cx="24" cy="38.5" r="1.8" /></>),
  badge: (<><path d="M24 5l15 6v11c0 10-7 17-15 21-8-4-15-11-15-21V11z" /><path d="M24 15l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6L15 22l6-1z" className="f" /></>),
  flower: (<><circle cx="24" cy="18" r="4" className="f" /><path d="M24 14c-3-8 9-8 4 0M28 18c8-3 8 9 0 4M24 22c3 8-9 8-4 0M20 18c-8 3-8-9 0-4" /><path d="M24 22v20M24 34c-6-1-8-5-8-5M24 30c5 0 7-4 7-4" /></>),
  cloth: (<><path d="M8 10c6 3 10-3 16 0s10-3 16 0v24c-6-3-10 3-16 0s-10 3-16 0z" /><path d="M14 18l4 4M28 20l5 3M18 28l6-2" /></>),
  clock: (<><circle cx="24" cy="24" r="16" /><path d="M24 14v10l7 5" /><path d="M24 8v2M24 38v2M8 24h2M38 24h2" /></>),
  box: (<><path d="M8 16l16-8 16 8v18l-16 8-16-8z" /><path d="M8 16l16 8 16-8M24 24v18" /><rect x="21" y="27" width="6" height="7" rx="1" className="f" /></>),
  gem: (<><path d="M14 10h20l8 10-18 20L6 20z" /><path d="M6 20h36M18 10l-4 10 10 20 10-20-4-10" /></>),
  rope: (<><path d="M24 6c-10 0-14 8-8 12s14 2 14 9-10 8-14 3" /><path d="M16 30c-4 5 0 12 8 12" /><path d="M20 8l3 3M26 9l2 3M18 16l3 2" /></>),
  ledger: (<><rect x="9" y="6" width="30" height="36" rx="2" /><path d="M15 6v36M19 13h15M19 19h15M19 25h15M19 31h15M28 13v24" /></>),
  lens: (<><circle cx="20" cy="20" r="11" /><path d="M28 28l12 12" strokeWidth="4" /><path d="M14 16a7 7 0 0 1 5-4" /></>),
  mushroom: (<><path d="M8 24c0-10 7-16 16-16s16 6 16 16z" /><path d="M19 24v12a5 5 0 0 0 10 0V24" /><circle cx="17" cy="16" r="2.5" className="f" /><circle cx="29" cy="14" r="2" className="f" /><circle cx="32" cy="20" r="1.5" className="f" /></>),
  boot: (<><path d="M14 6h12v20l12 6a4 4 0 0 1 2 4v4H10V30c0-4 4-4 4-8z" /><path d="M10 36h30M14 14h12" /></>),
  music: (<><path d="M18 34V10l20-4v24" /><circle cx="13" cy="35" r="5" /><circle cx="33" cy="31" r="5" /><path d="M18 17l20-4" /></>),
  wrench: (<><path d="M30 6a9 9 0 0 0-8 12L8 32a4 4 0 0 0 6 6l14-14a9 9 0 0 0 12-8l-5 3-5-1-1-5z" /></>),
  tray: (<><path d="M6 30h36l-4 8H10z" /><path d="M12 30c0-8 5-14 12-14s12 6 12 14M24 12v4M21 12h6" /></>),
  seal: (<><circle cx="24" cy="22" r="12" /><path d="M24 14l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z" className="f" /><path d="M18 33l-3 10 5-3 4 4M30 33l3 10-5-3-4 4" /></>),
  leaf: (<><path d="M10 38C10 18 22 8 40 8c0 18-10 30-30 30z" /><path d="M10 38L30 18M18 30h8M22 24v-6" /></>),
  shard: (<><path d="M14 6l20 6-4 30-18-10z" /><path d="M20 14l8 3M18 22l6 2" /></>),
  button: (<><circle cx="24" cy="24" r="14" /><circle cx="24" cy="24" r="10" /><circle cx="20.5" cy="20.5" r="1.8" className="f" /><circle cx="27.5" cy="20.5" r="1.8" className="f" /><circle cx="20.5" cy="27.5" r="1.8" className="f" /><circle cx="27.5" cy="27.5" r="1.8" className="f" /></>),
  thread: (<><path d="M14 10h20M14 38h20M17 10v28M31 10v28" /><path d="M17 16l14 4-14 4 14 4-14 4" /><path d="M34 26c6 0 8 6 6 12" /></>),
  pen: (<><path d="M34 6l8 8-24 24-10 2 2-10z" /><path d="M30 10l8 8M10 30l8 8" /></>),
  plate: (<><ellipse cx="24" cy="28" rx="18" ry="9" /><ellipse cx="24" cy="27" rx="10" ry="4.5" /><circle cx="19" cy="18" r="1.4" className="f" /><circle cx="26" cy="15" r="1.2" className="f" /><circle cx="30" cy="19" r="1.6" className="f" /></>),
  card: (<><rect x="10" y="6" width="28" height="36" rx="3" /><path d="M24 15l5 9-5 9-5-9z" className="f" /><path d="M14 11h4M30 37h4" /></>),
};

export function Icon({ name, size = 48, title }: { name: IconName; size?: number; title?: string }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {P[name] ?? P.note}
    </svg>
  );
}

export const ICON_NAMES = Object.keys(P) as IconName[];
