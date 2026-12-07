import type { ThemeId } from '../engine/types';

/** Cover art for case cards on the home screen. viewBox 300x170. */
export function CaseArt({ theme, label }: { theme: ThemeId; label: string }) {
  return (
    <svg viewBox="0 0 300 170" className="case-art" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} preserveAspectRatio="xMidYMid slice">
      {theme === 'fantasy' && (
        <>
          <defs>
            <linearGradient id="fa-sky" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#2d1b3d" />
              <stop offset="1" stopColor="#c8743a" />
            </linearGradient>
          </defs>
          <rect width="300" height="170" fill="url(#fa-sky)" />
          <circle cx="226" cy="52" r="26" fill="#f6d78a" opacity=".9" />
          <path d="M0 130 L40 96 L70 118 L110 80 L150 116 L190 92 L230 120 L270 98 L300 112 V170 H0z" fill="#3b2a3e" />
          <path d="M120 130 V70 h14 V58 l8 -14 8 14 V70 h14 v60z" fill="#1e1424" />
          <path d="M170 130 V86 h10 l6 -12 6 12 h10 v44z" fill="#1e1424" />
          <rect x="138" y="80" width="6" height="10" fill="#ffcf6b" />
          <rect x="182" y="96" width="5" height="8" fill="#ffcf6b" />
          <path d="M0 150 Q150 126 300 150 V170 H0z" fill="#140d18" />
          <path d="M60 46 q10 -8 20 0 q10 -8 20 0" stroke="#1e1424" strokeWidth="3" fill="none" />
          <g transform="translate(40 120)">
            <path d="M0 30 L6 0 L12 30z" fill="#e7d2a0" />
            <circle cx="6" cy="0" r="3" fill="#ffcf6b" />
          </g>
        </>
      )}
      {theme === 'noir' && (
        <>
          <rect width="300" height="170" fill="#151417" />
          <circle cx="70" cy="50" r="28" fill="#e9e1cf" opacity=".9" />
          <path d="M0 0 L300 0 L300 20 Q150 60 0 20z" fill="#0b0a0c" opacity=".5" />
          <path d="M150 170 V64 l40 -26 40 26 V170z" fill="#2a2730" />
          <path d="M150 64 h80" stroke="#b8963e" strokeWidth="3" />
          {[160, 180, 200, 218].map((x, i) => <rect key={x} x={x} y="80" width="10" height="16" fill={i === 2 ? '#f0c766' : '#3b3742'} />)}
          {[160, 180, 200, 218].map((x, i) => <rect key={x} x={x} y="110" width="10" height="16" fill={i === 0 ? '#f0c766' : '#3b3742'} />)}
          <path d="M0 150 H300" stroke="#b8963e" strokeWidth="2" />
          <path d="M20 170 V136 h110 v34" fill="#0b0a0c" />
          {[30, 52, 74, 96].map((x) => <rect key={x} x={x} y="142" width="16" height="10" fill="#f0c766" opacity=".7" />)}
          <path d="M240 30 l4 8 8 1 -6 5 2 8 -8 -4 -8 4 2 -8 -6 -5 8 -1z" fill="#b8963e" />
          <path d="M100 120 q10 -40 40 -46" stroke="#e9e1cf" strokeOpacity=".25" strokeWidth="14" fill="none" />
        </>
      )}
      {theme === 'scifi' && (
        <>
          <defs>
            <radialGradient id="sf-planet" cx=".35" cy=".35" r=".8">
              <stop offset="0" stopColor="#9ef0ff" />
              <stop offset="1" stopColor="#3b4bb8" />
            </radialGradient>
          </defs>
          <rect width="300" height="170" fill="#0c0f24" />
          {Array.from({ length: 40 }, (_, i) => (
            <circle key={i} cx={(i * 71) % 300} cy={(i * 37) % 170} r={i % 4 ? 0.8 : 1.6} fill="#fff" opacity=".8" />
          ))}
          <circle cx="230" cy="130" r="70" fill="url(#sf-planet)" />
          <ellipse cx="110" cy="70" rx="70" ry="22" fill="none" stroke="#ff8fd0" strokeWidth="6" />
          <ellipse cx="110" cy="70" rx="70" ry="22" fill="none" stroke="#ffd6ef" strokeWidth="1.5" />
          <rect x="100" y="40" width="20" height="60" rx="6" fill="#c9d3ff" />
          <rect x="70" y="64" width="80" height="12" rx="6" fill="#8fa0ff" />
          {[106, 112].map((x) => <rect key={x} x={x} y="50" width="3" height="4" fill="#ffd36b" />)}
          <circle cx="110" cy="70" r="5" fill="#ff8fd0" />
        </>
      )}
      {(theme === 'sample') && (
        <>
          <rect width="300" height="170" fill="#e8dcc6" />
          <circle cx="150" cy="85" r="40" fill="#8a5a3a" />
        </>
      )}
    </svg>
  );
}
