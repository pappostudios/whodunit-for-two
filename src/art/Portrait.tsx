import type { PortraitSpec } from '../engine/types';

/** Procedural, hand-tuned SVG bust portraits. viewBox 120x140. */
export function Portrait({ spec, size = 120, label, bg = true }: { spec: PortraitSpec; size?: number; label?: string; bg?: boolean }) {
  const { skin, hair, outfit, accent } = spec;
  const ink = 'rgba(20,12,8,.85)';
  const shade = 'rgba(0,0,0,.18)';
  const hs = spec.hairStyle;
  const ears = spec.ears ?? 'round';
  const expr = spec.expression ?? 'neutral';
  const hat = spec.hat ?? 'none';
  const mouth = {
    smile: 'M51 84 Q60 92 69 84',
    neutral: 'M53 86 Q60 88 67 86',
    smirk: 'M52 86 Q62 89 69 82',
    worried: 'M52 88 Q60 83 68 88',
    stern: 'M52 87 L68 86',
  }[expr];
  const brows = {
    smile: ['M42 58 Q48 54 54 57', 'M66 57 Q72 54 78 58'],
    neutral: ['M42 58 L54 57', 'M66 57 L78 58'],
    smirk: ['M42 57 Q48 55 54 58', 'M66 55 Q72 52 78 56'],
    worried: ['M42 56 Q48 58 54 55', 'M66 55 Q72 58 78 56'],
    stern: ['M42 55 L54 59', 'M66 59 L78 55'],
  }[expr];

  return (
    <svg
      viewBox="0 0 120 140"
      width={size}
      height={(size * 140) / 120}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      className="portrait"
    >
      {bg && (
        <>
          <rect width="120" height="140" rx="10" fill={accent} opacity=".28" />
          <circle cx="60" cy="62" r="50" fill={accent} opacity=".35" />
        </>
      )}
      {/* back hair */}
      {hs === 'long' && <path d="M30 60 Q28 112 40 122 L80 122 Q92 112 90 60 Q60 40 30 60z" fill={hair} />}
      {hs === 'wavy' && <path d="M30 58 Q24 90 32 112 Q38 104 40 116 Q50 108 60 118 Q70 108 80 116 Q82 104 88 112 Q96 90 90 58z" fill={hair} />}
      {hs === 'braid' && (
        <>
          <path d="M33 60 Q30 84 36 96 L84 96 Q90 84 87 60z" fill={hair} />
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={86} cy={98 + i * 9} rx={5} ry={6} fill={hair} stroke={shade} />
          ))}
        </>
      )}
      {hs === 'hood' && <path d="M22 80 Q20 26 60 22 Q100 26 98 80 L98 130 L22 130z" fill={outfit} />}
      {/* shoulders */}
      <path d="M14 140 Q16 108 44 102 L76 102 Q104 108 106 140z" fill={outfit} />
      <path d="M48 102 L60 118 L72 102" fill="none" stroke={accent} strokeWidth="3" />
      {/* neck */}
      <path d="M50 90 L50 104 Q60 110 70 104 L70 90z" fill={skin} />
      <path d="M50 98 Q60 104 70 98 L70 92 L50 92z" fill={shade} />
      {/* ears */}
      {ears === 'round' && (
        <>
          <ellipse cx="35" cy="68" rx="5" ry="8" fill={skin} />
          <ellipse cx="85" cy="68" rx="5" ry="8" fill={skin} />
        </>
      )}
      {ears === 'pointed' && (
        <>
          <path d="M37 62 L20 50 L34 76z" fill={skin} stroke={shade} />
          <path d="M83 62 L100 50 L86 76z" fill={skin} stroke={shade} />
        </>
      )}
      {ears === 'long' && (
        <>
          <path d="M38 60 Q16 54 12 34 Q30 44 38 72z" fill={skin} stroke={shade} />
          <path d="M82 60 Q104 54 108 34 Q90 44 82 72z" fill={skin} stroke={shade} />
        </>
      )}
      {/* head */}
      <path d="M36 62 Q36 36 60 34 Q84 36 84 62 Q84 92 60 96 Q36 92 36 62z" fill={skin} />
      <path d="M40 80 Q48 94 60 96 Q72 94 80 80 Q72 90 60 91 Q48 90 40 80z" fill={shade} opacity=".6" />
      {/* eyes */}
      <ellipse cx="49" cy="66" rx="3.4" ry={expr === 'smile' ? 2.4 : 3.6} fill={ink} />
      <ellipse cx="71" cy="66" rx="3.4" ry={expr === 'smile' ? 2.4 : 3.6} fill={ink} />
      <circle cx="50.2" cy="64.8" r="1" fill="#fff" />
      <circle cx="72.2" cy="64.8" r="1" fill="#fff" />
      <path d={brows[0]} stroke={hair === skin ? ink : hair} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d={brows[1]} stroke={hair === skin ? ink : hair} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* nose */}
      <path d="M60 68 Q57 76 60 78 Q62 78 63 77" stroke={shade} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* cheeks */}
      <circle cx="44" cy="77" r="4" fill="#ff7a7a" opacity=".18" />
      <circle cx="76" cy="77" r="4" fill="#ff7a7a" opacity=".18" />
      {/* beard / mustache */}
      {spec.beard && <path d="M38 72 Q40 100 60 104 Q80 100 82 72 Q78 88 70 86 Q60 92 50 86 Q42 88 38 72z" fill={hair} />}
      {spec.mustache && <path d="M48 81 Q54 76 60 80 Q66 76 72 81 Q66 84 60 82 Q54 84 48 81z" fill={hair} />}
      <path d={mouth} stroke={ink} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* front hair */}
      {hs === 'short' && <path d="M35 60 Q34 32 60 30 Q86 32 85 60 Q80 46 70 44 Q60 50 48 44 Q40 48 35 60z" fill={hair} />}
      {hs === 'long' && <path d="M34 66 Q30 30 60 30 Q90 30 86 66 Q82 46 66 42 Q54 50 40 46 Q36 54 34 66z" fill={hair} />}
      {hs === 'wavy' && <path d="M33 64 Q30 30 60 29 Q90 30 87 64 Q84 50 76 46 Q70 52 62 44 Q54 52 46 45 Q38 50 33 64z" fill={hair} />}
      {hs === 'bun' && (
        <>
          <circle cx="60" cy="24" r="11" fill={hair} />
          <path d="M35 58 Q36 32 60 32 Q84 32 85 58 Q76 42 60 42 Q44 42 35 58z" fill={hair} />
        </>
      )}
      {hs === 'curly' && (
        <g fill={hair}>
          {[[38, 52], [44, 40], [54, 34], [66, 34], [76, 40], [82, 52], [36, 64], [84, 64], [60, 30]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="9" />
          ))}
        </g>
      )}
      {hs === 'braid' && <path d="M35 60 Q34 30 60 30 Q86 30 85 60 Q78 44 60 42 Q42 44 35 60z" fill={hair} />}
      {hs === 'mohawk' && <path d="M54 46 Q52 20 60 14 Q68 20 66 46 Q60 42 54 46z" fill={hair} />}
      {hs === 'bob' && <path d="M32 80 Q28 30 60 30 Q92 30 88 80 L80 80 Q82 54 74 46 Q60 52 46 46 Q38 54 40 80z" fill={hair} />}
      {hs === 'hood' && <path d="M30 70 Q30 30 60 28 Q90 30 90 70 Q86 44 60 40 Q34 44 30 70z" fill={outfit} stroke={shade} />}
      {/* glasses / extras */}
      {spec.glasses && (
        <g stroke={ink} strokeWidth="2" fill="rgba(255,255,255,.18)">
          <circle cx="49" cy="66" r="7" />
          <circle cx="71" cy="66" r="7" />
          <path d="M56 66 L64 66" />
        </g>
      )}
      {spec.extra === 'monocle' && (
        <g stroke="#c9a227" strokeWidth="2" fill="rgba(255,255,255,.2)">
          <circle cx="71" cy="66" r="7.5" />
          <path d="M78 68 Q84 90 76 104" fill="none" />
        </g>
      )}
      {spec.extra === 'scar' && <path d="M74 56 L80 74 M75 62 L79 61 M77 68 L81 67" stroke="#a0524a" strokeWidth="1.8" />}
      {spec.extra === 'freckles' && (
        <g fill="#8a5a3a" opacity=".7">
          {[[44, 74], [47, 77], [41, 77], [76, 74], [73, 77], [79, 77]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1" />)}
        </g>
      )}
      {spec.extra === 'earring' && <circle cx="85" cy="78" r="3" fill="none" stroke="#e8c547" strokeWidth="2" />}
      {spec.extra === 'pearls' && (
        <g fill="#f4efe4" stroke="rgba(0,0,0,.2)">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={46 + i * 4} cy={106 + Math.sin((i / 7) * Math.PI) * 5} r="2.4" />)}
        </g>
      )}
      {spec.extra === 'eyepatch' && (
        <g>
          <path d="M36 54 L86 74" stroke={ink} strokeWidth="2" />
          <ellipse cx="71" cy="66" rx="7" ry="6" fill={ink} />
        </g>
      )}
      {spec.extra === 'visor' && <rect x="38" y="59" width="44" height="12" rx="6" fill={accent} opacity=".85" stroke={ink} strokeWidth="1.5" />}
      {spec.extra === 'antenna' && (
        <g stroke={ink} strokeWidth="2">
          <path d="M60 30 L60 12" />
          <circle cx="60" cy="10" r="3.5" fill={accent} />
        </g>
      )}
      {spec.extra === 'tattoo' && <path d="M40 72 l3 -4 3 4 -3 4z" fill={accent} opacity=".8" />}
      {/* hats */}
      {hat === 'wizard' && (
        <g>
          <path d="M60 0 Q66 20 88 46 L32 46 Q52 26 60 0z" fill={accent} />
          <ellipse cx="60" cy="46" rx="36" ry="6" fill={accent} />
          <path d="M50 30 l2 4 4 .5 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -.5z" fill="#ffe27a" />
        </g>
      )}
      {hat === 'top' && (
        <g fill="#1c1c22">
          <rect x="42" y="6" width="36" height="34" rx="3" />
          <ellipse cx="60" cy="40" rx="32" ry="6" />
          <rect x="42" y="30" width="36" height="5" fill={accent} />
        </g>
      )}
      {hat === 'cloche' && <path d="M32 54 Q30 26 60 24 Q90 26 88 54 Q60 46 32 54z" fill={accent} stroke={shade} />}
      {hat === 'fedora' && (
        <g>
          <ellipse cx="60" cy="42" rx="38" ry="7" fill="#2a2420" />
          <path d="M40 42 Q40 20 60 18 Q80 20 80 42z" fill="#2a2420" />
          <rect x="40" y="34" width="40" height="5" fill={accent} />
        </g>
      )}
      {hat === 'cap' && (
        <g fill={accent}>
          <path d="M36 50 Q36 28 60 28 Q84 28 84 50z" />
          <path d="M60 48 L98 52 Q94 56 60 54z" />
        </g>
      )}
      {hat === 'beret' && <ellipse cx="54" cy="36" rx="28" ry="10" fill={accent} transform="rotate(-10 54 36)" />}
      {hat === 'crown' && <path d="M40 40 L42 20 L50 30 L60 16 L70 30 L78 20 L80 40z" fill="#e8c547" stroke="#a07c12" />}
      {hat === 'circlet' && (
        <g>
          <path d="M37 50 Q60 42 83 50" stroke="#d9c07a" strokeWidth="3" fill="none" />
          <circle cx="60" cy="46" r="3.5" fill={accent} stroke="#d9c07a" />
        </g>
      )}
      {hat === 'hood' && <path d="M26 76 Q24 24 60 22 Q96 24 94 76 Q90 40 60 36 Q30 40 26 76z" fill={accent} />}
      {hat === 'headset' && (
        <g fill="none" stroke={ink} strokeWidth="3">
          <path d="M34 62 Q34 28 60 28 Q86 28 86 62" />
          <rect x="29" y="58" width="9" height="14" rx="3" fill={accent} />
          <path d="M34 72 Q38 88 52 88" strokeWidth="2" />
        </g>
      )}
      {hat === 'helmet' && (
        <g>
          <path d="M32 60 Q30 24 60 22 Q90 24 88 60 L84 60 Q82 34 60 32 Q38 34 36 60z" fill="#cfd6e0" stroke={ink} strokeWidth="1.5" />
          <rect x="54" y="20" width="12" height="6" rx="2" fill={accent} />
        </g>
      )}
    </svg>
  );
}
