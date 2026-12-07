/** Hand-made SVG location vignettes. viewBox 320x160. Colours come from theme CSS variables. */
const S1 = 'var(--scene-1)'; // deep
const S2 = 'var(--scene-2)'; // mid
const S3 = 'var(--scene-3)'; // light
const SA = 'var(--scene-accent)';
const SG = 'var(--scene-glow)';

const win = (x: number, y: number, w = 40, h = 56) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={w / 2} ry={w / 2} fill={SG} opacity=".75" />
    <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h * 0.55} H${x + w}`} stroke={S1} strokeWidth="3" />
  </g>
);
const stars = (n: number, seed = 1) =>
  Array.from({ length: n }, (_, i) => {
    const x = (i * 97 * seed) % 320;
    const y = (i * 53 * seed) % 70;
    return <circle key={i} cx={x} cy={y + 6} r={i % 3 === 0 ? 1.6 : 0.9} fill={SG} opacity=".8" />;
  });

const SCENES: Record<string, JSX.Element> = {
  /* ---------------- fantasy ---------------- */
  tavern: (
    <>
      <rect width="320" height="160" fill={S1} />
      <rect y="110" width="320" height="50" fill={S2} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${i * 44} 110 V160`} stroke={S1} opacity=".4" />)}
      <path d="M0 22 H320 M0 40 H320" stroke={S2} strokeWidth="8" />
      {win(30, 48)}
      <rect x="120" y="88" width="120" height="14" fill={S3} />
      <rect x="130" y="102" width="8" height="40" fill={S3} /><rect x="222" y="102" width="8" height="40" fill={S3} />
      <path d="M150 78 h10 v10 h-10z M180 74 h12 v14 h-12z" fill={SA} />
      <circle cx="270" cy="60" r="22" fill={SG} opacity=".35" />
      <path d="M262 92 l8 -20 8 20z" fill={SA} />
      <path d="M266 72 q4 -12 8 0" fill={SG} />
    </>
  ),
  forest: (
    <>
      <rect width="320" height="160" fill={S1} />
      <circle cx="250" cy="40" r="20" fill={SG} opacity=".8" />
      {stars(18, 3)}
      {[10, 60, 120, 200, 270, 300].map((x, i) => (
        <path key={i} d={`M${x} ${150} L${x + 28} ${40 + (i % 3) * 14} L${x + 56} 150z`} fill={S2} opacity={0.7 + (i % 2) * 0.3} />
      ))}
      <path d="M0 140 Q80 120 160 138 T320 132 V160 H0z" fill={S3} opacity=".6" />
      <path d="M140 160 Q150 130 170 120 Q190 130 200 160z" fill={S1} opacity=".7" />
      {[40, 90, 230].map((x, i) => <circle key={i} cx={x} cy={120 + i * 4} r="2.4" fill={SA} />)}
    </>
  ),
  tower: (
    <>
      <rect width="320" height="160" fill={S1} />
      {stars(26, 7)}
      <circle cx="60" cy="36" r="16" fill={SG} opacity=".7" />
      <rect x="130" y="40" width="60" height="120" fill={S2} />
      <path d="M122 44 L160 0 L198 44z" fill={S3} />
      {win(148, 62, 24, 34)}
      {win(148, 110, 24, 34)}
      <path d="M0 150 Q160 130 320 150 V160 H0z" fill={S2} />
      <path d="M200 70 q20 -10 40 0 q-20 10 -40 0z" fill={SA} opacity=".6" />
    </>
  ),
  garden: (
    <>
      <rect width="320" height="160" fill={S1} />
      <circle cx="270" cy="34" r="18" fill={SG} opacity=".8" />
      <path d="M0 110 H320 V160 H0z" fill={S2} />
      <path d="M30 110 V60 Q60 30 90 60 V110" fill="none" stroke={S3} strokeWidth="6" />
      {[120, 160, 200, 240].map((x, i) => (
        <g key={i}>
          <path d={`M${x} 110 V${80 - i * 4}`} stroke={S3} strokeWidth="3" />
          <circle cx={x} cy={78 - i * 4} r="9" fill={SA} />
          <circle cx={x} cy={78 - i * 4} r="3" fill={SG} />
        </g>
      ))}
      <ellipse cx="160" cy="138" rx="60" ry="10" fill={S3} opacity=".5" />
      <path d="M150 132 v-14 h20 v14" fill={S3} />
    </>
  ),
  cellar: (
    <>
      <rect width="320" height="160" fill={S1} />
      <path d="M0 0 H320 V30 Q160 70 0 30z" fill={S2} />
      {[40, 110, 180, 250].map((x, i) => (
        <g key={i}>
          <ellipse cx={x + 20} cy="120" rx="26" ry="30" fill={S2} />
          <ellipse cx={x + 20} cy="120" rx="10" ry="12" fill={S1} />
          <path d={`M${x - 4} 110 H${x + 44} M${x - 4} 130 H${x + 44}`} stroke={S3} strokeWidth="3" />
        </g>
      ))}
      <circle cx="160" cy="54" r="12" fill={SG} opacity=".6" />
      <path d="M156 54 q4 -16 8 0z" fill={SA} />
    </>
  ),
  chapel: (
    <>
      <rect width="320" height="160" fill={S1} />
      <path d="M100 160 V60 Q160 0 220 60 V160z" fill={S2} />
      <circle cx="160" cy="60" r="26" fill={SG} opacity=".8" />
      <path d="M160 34 V86 M134 60 H186 M142 42 L178 78 M178 42 L142 78" stroke={SA} strokeWidth="3" />
      <rect x="120" y="120" width="80" height="10" fill={S3} />
      {[40, 70, 250, 280].map((x, i) => <path key={i} d={`M${x} 150 v-30 q4 -10 8 0 v30z`} fill={S3} opacity=".7" />)}
    </>
  ),
  street: (
    <>
      <rect width="320" height="160" fill={S1} />
      {stars(14, 5)}
      <path d="M0 160 V70 L30 50 L60 70 V160z M70 160 V60 h50 V160z M200 160 V54 L240 34 L280 54 V160z M290 160 V80 h30 v80z" fill={S2} />
      {[[16, 92], [84, 80], [214, 80], [254, 80], [300, 100]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="14" height="18" fill={SG} opacity=".8" />
      ))}
      <path d="M120 160 L150 110 H170 L200 160z" fill={S3} opacity=".5" />
      <path d="M160 70 V110 M152 70 h16" stroke={S3} strokeWidth="3" />
      <circle cx="160" cy="66" r="6" fill={SG} />
    </>
  ),
  stable: (
    <>
      <rect width="320" height="160" fill={S1} />
      <path d="M20 160 V60 L160 14 L300 60 V160z" fill={S2} />
      <path d="M60 160 V90 h80 v70 M180 160 V90 h80 v70" fill={S1} stroke={S3} strokeWidth="4" />
      <path d="M60 90 L140 160 M140 90 L60 160 M180 90 L260 160 M260 90 L180 160" stroke={S3} strokeWidth="3" opacity=".7" />
      <path d="M0 150 q30 -12 60 0 q30 -10 60 0 q60 -8 100 0 q50 -10 100 0 V160 H0z" fill={SA} opacity=".7" />
    </>
  ),
  study: (
    <>
      <rect width="320" height="160" fill={S1} />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x="16" y={20 + r * 40} width="110" height="6" fill={S3} />
          {Array.from({ length: 11 }, (_, i) => (
            <rect key={i} x={20 + i * 9.5} y={26 + r * 40 - 28} width="7" height="28" fill={i % 3 === 0 ? SA : S2} transform={`translate(0 ${0})`} />
          ))}
        </g>
      ))}
      <rect x="160" y="96" width="140" height="12" fill={S3} />
      <rect x="170" y="108" width="10" height="52" fill={S3} /><rect x="280" y="108" width="10" height="52" fill={S3} />
      <path d="M200 96 v-16 h30 v16" fill={S2} />
      <circle cx="262" cy="80" r="16" fill={SG} opacity=".35" />
      <path d="M258 96 v-14 h8 v14" fill={SA} />
      {win(220, 18, 44, 50)}
    </>
  ),
  bridge: (
    <>
      <rect width="320" height="160" fill={S1} />
      {stars(20, 11)}
      <path d="M0 120 Q160 60 320 120" fill="none" stroke={S3} strokeWidth="10" />
      {[40, 80, 120, 160, 200, 240, 280].map((x) => <path key={x} d={`M${x} ${120 - Math.sin((x / 320) * Math.PI) * 44} V140`} stroke={S3} strokeWidth="3" />)}
      <path d="M0 140 Q80 130 160 142 T320 138 V160 H0z" fill={S2} />
      <path d="M0 150 q40 -6 80 0 t80 0 t80 0 t80 0" stroke={SG} opacity=".5" fill="none" />
    </>
  ),
  /* ---------------- noir ---------------- */
  parlor: (
    <>
      <rect width="320" height="160" fill={S1} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${i * 40 + 20} 0 V110`} stroke={S2} strokeWidth="2" opacity=".6" />)}
      <rect y="110" width="320" height="50" fill={S2} />
      <path d="M150 0 V22" stroke={SA} strokeWidth="2" />
      <path d="M130 22 h40 l-8 14 h-24z" fill={SA} />
      <circle cx="150" cy="44" r="26" fill={SG} opacity=".25" />
      <path d="M40 110 V82 q0 -14 14 -14 h72 q14 0 14 14 V110z" fill={S3} />
      <rect x="190" y="70" width="42" height="40" fill={S3} />
      <path d="M200 70 l11 -18 11 18" fill={SA} />
      {win(256, 26, 40, 60)}
    </>
  ),
  library: (
    <>
      <rect width="320" height="160" fill={S1} />
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x="0" y={28 + r * 34} width="320" height="5" fill={S3} />
          {Array.from({ length: 30 }, (_, i) => (
            <rect key={i} x={4 + i * 10.6} y={6 + r * 34} width={8} height={22 - (i % 4)} fill={i % 5 === 0 ? SA : S2} />
          ))}
        </g>
      ))}
      <path d="M120 160 V140 q40 -16 80 0 V160" fill={S3} />
    </>
  ),
  traincar: (
    <>
      <rect width="320" height="160" fill={S1} />
      <rect x="0" y="14" width="320" height="70" fill={S2} />
      {[16, 96, 176, 256].map((x) => (
        <g key={x}>
          <rect x={x} y="24" width="56" height="46" rx="8" fill={SG} opacity=".55" />
          <path d={`M${x} 56 q28 -12 56 0`} stroke={S1} fill="none" opacity=".5" />
        </g>
      ))}
      <rect y="84" width="320" height="76" fill={S3} opacity=".35" />
      <path d="M0 120 H320" stroke={SA} strokeWidth="3" />
      {[40, 120, 200, 280].map((x) => <rect key={x} x={x - 20} y="96" width="40" height="40" rx="6" fill={S2} />)}
    </>
  ),
  conservatory: (
    <>
      <rect width="320" height="160" fill={S1} />
      <path d="M20 160 V60 Q160 -10 300 60 V160z" fill={SG} opacity=".2" />
      {[60, 100, 140, 180, 220, 260].map((x) => <path key={x} d={`M${x} 160 V${30 + Math.abs(160 - x) / 4}`} stroke={S3} strokeWidth="2" />)}
      <path d="M20 60 Q160 -10 300 60" fill="none" stroke={S3} strokeWidth="3" />
      {[40, 90, 230, 280].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 150 q-14 -30 -4 -60 M${x} 150 q14 -30 6 -54 M${x} 150 q0 -40 2 -70`} stroke={SA} strokeWidth="5" fill="none" strokeLinecap="round" opacity={0.7 + (i % 2) * 0.3} />
        </g>
      ))}
      <rect x="130" y="118" width="60" height="32" fill={S2} />
    </>
  ),
  kitchen: (
    <>
      <rect width="320" height="160" fill={S1} />
      {Array.from({ length: 8 }, (_, r) => Array.from({ length: 16 }, (_, c) => (
        <rect key={`${r}-${c}`} x={c * 20} y={r * 12} width="19" height="11" fill={S2} opacity={(r + c) % 2 ? 0.5 : 0.8} />
      )))}
      <rect y="96" width="320" height="64" fill={S3} />
      <rect x="30" y="60" width="90" height="36" fill={S2} />
      <circle cx="56" cy="78" r="9" fill={S1} /><circle cx="94" cy="78" r="9" fill={S1} />
      <path d="M200 30 h70 v40 h-70z" fill={SG} opacity=".5" />
      <path d="M170 96 v-20 a12 12 0 0 1 24 0 v20" fill={SA} />
    </>
  ),
  platform: (
    <>
      <rect width="320" height="160" fill={S1} />
      <path d="M0 0 H320 V24 L160 50 L0 24z" fill={S2} />
      <rect y="110" width="320" height="50" fill={S3} />
      <path d="M0 110 H320" stroke={SA} strokeWidth="4" />
      <circle cx="240" cy="54" r="18" fill={SG} opacity=".8" />
      <path d="M240 42 v12 l8 6" stroke={S1} strokeWidth="2.5" fill="none" />
      <path d="M240 72 V110" stroke={S3} strokeWidth="4" />
      <path d="M20 110 V70 h70 v40 M30 80 h50" fill="none" stroke={S2} strokeWidth="4" />
    </>
  ),
  ballroom: (
    <>
      <rect width="320" height="160" fill={S1} />
      <path d="M160 0 V18" stroke={SA} strokeWidth="2" />
      <path d="M120 18 h80 l-14 20 h-52z" fill={SA} />
      {[130, 150, 170, 190].map((x) => <circle key={x} cx={x} cy="44" r="3" fill={SG} />)}
      {Array.from({ length: 8 }, (_, r) => Array.from({ length: 16 }, (_, c) => (
        <rect key={`${r}-${c}`} x={c * 20} y={100 + r * 8} width="20" height="8" fill={(r + c) % 2 ? S2 : S3} opacity=".7" />
      )))}
      {[30, 270].map((x) => <rect key={x} x={x} y="20" width="20" height="80" fill={S2} />)}
    </>
  ),
  /* ---------------- sci-fi ---------------- */
  corridor: (
    <>
      <rect width="320" height="160" fill={S1} />
      <path d="M0 0 L110 50 H210 L320 0z M0 160 L110 110 H210 L320 160z" fill={S2} />
      <rect x="110" y="50" width="100" height="60" fill={S3} opacity=".4" />
      <rect x="140" y="56" width="40" height="54" rx="4" fill={SG} opacity=".5" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${20 + i * 24} ${10 + i * 11} V${150 - i * 11} M${300 - i * 24} ${10 + i * 11} V${150 - i * 11}`} stroke={SA} strokeWidth="2" opacity=".7" />
      ))}
      <path d="M110 110 H210" stroke={SA} strokeWidth="2" />
    </>
  ),
  lab: (
    <>
      <rect width="320" height="160" fill={S1} />
      <rect y="104" width="320" height="56" fill={S2} />
      {[40, 100, 160].map((x, i) => (
        <g key={x}>
          <rect x={x} y="46" width="34" height="58" rx="16" fill={SG} opacity=".35" stroke={SA} />
          <circle cx={x + 17} cy={84 - i * 6} r="6" fill={SA} opacity=".8" />
        </g>
      ))}
      <rect x="220" y="30" width="80" height="50" rx="4" fill={S3} />
      <path d="M228 66 l12 -14 10 8 12 -18 12 10 14 -6" stroke={SG} fill="none" strokeWidth="2" />
      <path d="M0 104 H320" stroke={SA} />
    </>
  ),
  hydroponics: (
    <>
      <rect width="320" height="160" fill={S1} />
      {[24, 70, 116].map((y) => (
        <g key={y}>
          <rect x="10" y={y + 26} width="300" height="6" fill={S3} />
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${24 + i * 21} ${y + 26} q-6 -12 0 -22 q6 10 0 22`} fill={SA} opacity={0.6 + (i % 3) * 0.13} />
          ))}
        </g>
      ))}
      <rect width="320" height="160" fill={SG} opacity=".08" />
    </>
  ),
  deck: (
    <>
      <rect width="320" height="160" fill={S1} />
      <path d="M20 10 H300 L280 80 H40z" fill={S2} />
      {stars(30, 13).map((s, i) => <g key={i} transform="translate(40 8) scale(.75 .9)">{s}</g>)}
      <circle cx="220" cy="44" r="16" fill={SA} opacity=".7" />
      <path d="M0 160 L40 100 H280 L320 160z" fill={S3} opacity=".5" />
      {[80, 160, 240].map((x) => <rect key={x} x={x - 26} y="106" width="52" height="14" rx="3" fill={SG} opacity=".6" />)}
    </>
  ),
  quarters: (
    <>
      <rect width="320" height="160" fill={S1} />
      <circle cx="80" cy="60" r="34" fill={S2} stroke={S3} strokeWidth="5" />
      {stars(12, 17).map((s, i) => <g key={i} transform="translate(50 32) scale(.2 .7)">{s}</g>)}
      <rect x="150" y="96" width="150" height="30" rx="8" fill={S3} />
      <rect x="160" y="88" width="40" height="12" rx="6" fill={SA} />
      <rect y="126" width="320" height="34" fill={S2} />
      <rect x="230" y="30" width="56" height="40" rx="4" fill={SG} opacity=".4" />
    </>
  ),
  airlock: (
    <>
      <rect width="320" height="160" fill={S1} />
      <circle cx="160" cy="80" r="62" fill={S2} stroke={S3} strokeWidth="8" />
      <circle cx="160" cy="80" r="40" fill={SG} opacity=".3" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path key={a} d="M160 80 L160 22" stroke={SA} strokeWidth="3" transform={`rotate(${a} 160 80)`} />
      ))}
      <path d="M20 20 l20 0 -20 20z M300 140 l-20 0 20 -20z" fill={SA} />
      <path d="M0 150 h320" stroke={SA} strokeWidth="6" strokeDasharray="14 10" />
    </>
  ),
  galley: (
    <>
      <rect width="320" height="160" fill={S1} />
      <rect y="92" width="320" height="68" fill={S2} />
      <rect x="20" y="30" width="120" height="44" rx="6" fill={S3} />
      {[36, 64, 92, 120].map((x) => <circle key={x} cx={x} cy="52" r="8" fill={SG} opacity=".5" />)}
      <rect x="180" y="60" width="110" height="32" rx="6" fill={S3} />
      <path d="M200 60 v-14 a8 8 0 0 1 16 0 v14 M250 60 v-20 h14 v20" fill={SA} />
      <path d="M0 92 H320" stroke={SA} />
    </>
  ),
  observatory: (
    <>
      <rect width="320" height="160" fill={S1} />
      <path d="M0 160 V80 Q160 -20 320 80 V160z" fill={S2} opacity=".5" />
      {stars(40, 19)}
      <circle cx="230" cy="50" r="24" fill={SA} opacity=".8" />
      <ellipse cx="230" cy="50" rx="38" ry="7" fill="none" stroke={SG} strokeWidth="2" />
      <path d="M100 150 L140 90 L150 96 L112 154z" fill={S3} />
      <rect y="150" width="320" height="10" fill={S3} />
    </>
  ),
};

export const SCENE_NAMES = Object.keys(SCENES);

export function Scene({ kind, label }: { kind: string; label?: string }) {
  return (
    <svg className="scene" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
      {SCENES[kind] ?? SCENES.study}
    </svg>
  );
}
