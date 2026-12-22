import React from 'react';
import type { BiomeId } from '../game/types';

function hashSeed(n: number): () => number {
  let s = (n * 2654435761) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return (s & 0xfffffff) / 0x10000000;
  };
}

/**
 * Distinct panoramic banner artwork for each of the 3 Acts (v6.6 §3):
 * Act I: Ochre/gold desert ergs, dunes, mesas, lone vessels
 * Act II: Terracotta/graphite/amber canyons, rifts, storm beacons
 * Act III: Cold mineral silver/deep indigo monoliths, Needle spire, Root glow
 */
export const ActPanoramaBanner: React.FC<{ act: 1 | 2 | 3; className?: string }> = ({ act, className = '' }) => {
  if (act === 1) {
    return (
      <svg viewBox="0 0 960 160" preserveAspectRatio="xMidYMid slice" className={`w-full h-full ${className}`} aria-hidden="true">
        <defs>
          <linearGradient id="act1Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e150c" />
            <stop offset="52%" stopColor="#4f3216" />
            <stop offset="100%" stopColor="#b07432" />
          </linearGradient>
          <linearGradient id="act1Sun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <rect width="960" height="160" fill="url(#act1Sky)" />
        {/* Ringed planet */}
        <circle cx="760" cy="48" r="28" fill="url(#act1Sun)" opacity="0.45" />
        <ellipse cx="760" cy="50" rx="64" ry="8" fill="none" stroke="#f2d398" strokeOpacity="0.32" strokeWidth="1.6" transform="rotate(-11 760 50)" />
        {/* Distant mesas */}
        <path d="M0 112 L90 112 L112 72 L228 72 L248 106 L390 106 L418 64 L520 64 L548 112 L690 112 L718 82 L820 82 L846 112 L960 112 L960 160 L0 160 Z" fill="#523319" opacity="0.88" />
        {/* Rolling sand ergs & dunes */}
        <path d="M0 128 Q160 96 340 122 T680 118 T960 108 L960 160 L0 160 Z" fill="#7c4c21" opacity="0.85" />
        <path d="M0 144 Q220 116 440 138 T960 128 L960 160 L0 160 Z" fill="#2e1d0f" />
        {/* Lone racing silhouettes */}
        <polygon points="274,116 296,114 282,119" fill="#fde68a" opacity="0.85" />
        <line x1="230" y1="117" x2="274" y2="117" stroke="#fbbf24" strokeOpacity="0.45" strokeWidth="1.2" />
        <polygon points="622,126 648,124 631,130" fill="#fde68a" opacity="0.65" />
        <line x1="572" y1="127" x2="622" y2="127" stroke="#f59e0b" strokeOpacity="0.35" strokeWidth="1" />
      </svg>
    );
  }

  if (act === 2) {
    return (
      <svg viewBox="0 0 960 160" preserveAspectRatio="xMidYMid slice" className={`w-full h-full ${className}`} aria-hidden="true">
        <defs>
          <linearGradient id="act2Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#120c14" />
            <stop offset="55%" stopColor="#3c1f1a" />
            <stop offset="100%" stopColor="#8d4429" />
          </linearGradient>
        </defs>
        <rect width="960" height="160" fill="url(#act2Sky)" />
        {/* Storm shafts & diagonal beams */}
        <polygon points="180,0 240,0 130,160 70,160" fill="#f59e0b" opacity="0.06" />
        <polygon points="560,0 640,0 510,160 440,160" fill="#fb923c" opacity="0.07" />
        {/* Jagged canyon rifts */}
        <path d="M0 160 L0 64 L96 42 L152 94 L236 60 L290 120 L380 86 L464 56 L518 118 L600 72 L680 96 L746 38 L830 78 L960 52 L960 160 Z" fill="#2a1615" opacity="0.92" />
        <path d="M0 160 L0 108 L180 122 L286 144 L440 106 L576 132 L712 96 L860 128 L960 112 L960 160 Z" fill="#160f14" />
        {/* Terracotta fissures & patrol drones */}
        <path d="M286 144 L340 118 L368 128" fill="none" stroke="#f97316" strokeOpacity="0.6" strokeWidth="1.3" />
        <path d="M620 92 L650 116 L690 104" fill="none" stroke="#fbbf24" strokeOpacity="0.45" strokeWidth="1.1" />
        <polygon points="418,52 430,48 442,52 430,57" fill="#fde68a" opacity="0.7" />
        <polygon points="698,66 708,63 718,66 708,70" fill="#fb923c" opacity="0.6" />
        <line x1="430" y1="57" x2="430" y2="112" stroke="#f59e0b" strokeOpacity="0.24" strokeWidth="1" strokeDasharray="3 3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 960 160" preserveAspectRatio="xMidYMid slice" className={`w-full h-full ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="act3Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070a12" />
          <stop offset="56%" stopColor="#101e2c" />
          <stop offset="100%" stopColor="#1f4144" />
        </linearGradient>
      </defs>
      <rect width="960" height="160" fill="url(#act3Sky)" />
      {/* Concentric resonance arcs around the South Pole Needle */}
      <circle cx="480" cy="148" r="78" fill="none" stroke="#7fd9a6" strokeOpacity="0.16" strokeWidth="1" />
      <circle cx="480" cy="148" r="138" fill="none" stroke="#38bdf8" strokeOpacity="0.12" strokeWidth="1" />
      <circle cx="480" cy="148" r="206" fill="none" stroke="#94a3b8" strokeOpacity="0.09" strokeWidth="1" />
      {/* The Needle Spire */}
      <polygon points="480,10 492,150 468,150" fill="#cbd5e1" opacity="0.86" />
      <polygon points="480,10 484,150 476,150" fill="#7fd9a6" opacity="0.62" />
      {/* Geometric Buki-Buki stepped monoliths */}
      <path d="M0 160 L0 94 L62 94 L62 72 L134 72 L134 114 L240 114 L240 84 L302 84 L302 126 L390 126 L390 160 Z" fill="#0d141f" />
      <path d="M960 160 L960 88 L884 88 L884 64 L816 64 L816 112 L704 112 L704 82 L640 82 L640 128 L560 128 L560 160 Z" fill="#0d141f" />
      <rect x="256" y="92" width="3" height="24" fill="#7fd9a6" opacity="0.55" />
      <rect x="668" y="90" width="3" height="26" fill="#38bdf8" opacity="0.55" />
      <line x1="0" y1="146" x2="960" y2="146" stroke="#7fd9a6" strokeOpacity="0.24" strokeWidth="1" />
    </svg>
  );
};

const BIOME_PALETTE: Record<BiomeId, { top: string; mid: string; ridge: string; fore: string; accent: string }> = {
  crystal: { top: '#132234', mid: '#2d4459', ridge: '#6d8296', fore: '#171f2c', accent: '#38bdf8' },
  canyon: { top: '#25150f', mid: '#63301f', ridge: '#a95833', fore: '#1c1210', accent: '#f59e0b' },
  spore: { top: '#0c211e', mid: '#1c443c', ridge: '#387464', fore: '#0a1414', accent: '#7fd9a6' },
  storm: { top: '#11162a', mid: '#242f4f', ridge: '#46587b', fore: '#0e121f', accent: '#818cf8' },
  needle: { top: '#151924', mid: '#2d3548', ridge: '#697489', fore: '#0c1017', accent: '#e6ba63' },
  epicenter: { top: '#181024', mid: '#3a2248', ridge: '#6a4676', fore: '#110c19', accent: '#c084fc' },
};

/**
 * Unique deterministic terrain thumbnail per stage number (v6.6 §3 & §4: no two cards identical).
 */
export const StageCardArt: React.FC<{ stageNumber: number; biome: BiomeId; locked?: boolean }> = ({
  stageNumber,
  biome,
  locked = false,
}) => {
  const pal = BIOME_PALETTE[biome];
  const rng = hashSeed(stageNumber * 97 + biome.length * 13);

  const gradId = `st-grad-${stageNumber}`;
  const farPoints: string[] = ['0,80'];
  const midPoints: string[] = ['0,80'];
  for (let i = 0; i <= 8; i++) {
    const x = i * 40;
    const farY = Math.round(18 + rng() * 32);
    const midY = Math.round(34 + rng() * 28);
    farPoints.push(`${x},${farY}`);
    midPoints.push(`${x},${midY}`);
  }
  farPoints.push('320,80');
  midPoints.push('320,80');

  const sunX = Math.round(52 + rng() * 216);
  const sunY = Math.round(16 + rng() * 20);
  const sunR = Math.round(9 + rng() * 14);
  const spireX = Math.round(45 + rng() * 230);
  const hasArch = stageNumber % 3 === 0;
  const hasRing = stageNumber % 2 === 0;

  return (
    <svg
      viewBox="0 0 320 80"
      preserveAspectRatio="xMidYMid slice"
      className={`w-full h-full ${locked ? 'saturate-[0.38] brightness-90 opacity-85' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.top} />
          <stop offset="100%" stopColor={pal.mid} />
        </linearGradient>
      </defs>
      <rect width="320" height="80" fill={`url(#${gradId})`} />
      <circle cx={sunX} cy={sunY} r={sunR} fill={pal.accent} opacity="0.28" />
      {hasRing && (
        <ellipse
          cx={sunX}
          cy={sunY}
          rx={sunR * 2.1}
          ry={3.2}
          fill="none"
          stroke={pal.accent}
          strokeOpacity="0.34"
          strokeWidth="1"
          transform={`rotate(${-14 + (stageNumber % 5) * 6} ${sunX} ${sunY})`}
        />
      )}
      <polygon points={farPoints.join(' ')} fill={pal.ridge} opacity="0.55" />
      {/* Signature stage silhouette landmark */}
      {hasArch ? (
        <path
          d={`M ${spireX - 24} 76 Q ${spireX} 18 ${spireX + 24} 76 L ${spireX + 14} 76 Q ${spireX} 34 ${spireX - 14} 76 Z`}
          fill={pal.fore}
          opacity="0.88"
        />
      ) : (
        <polygon
          points={`${spireX},16 ${spireX + 10},76 ${spireX - 10},76`}
          fill={pal.fore}
          opacity="0.82"
        />
      )}
      <polygon points={midPoints.join(' ')} fill={pal.fore} opacity="0.92" />
      {/* Route sweep line */}
      <path
        d={`M 16 ${58 + (stageNumber % 7)} Q ${90 + stageNumber * 8} ${42 + (stageNumber % 5) * 3} 304 ${52 - (stageNumber % 6) * 2}`}
        fill="none"
        stroke={pal.accent}
        strokeOpacity="0.65"
        strokeWidth="1.2"
        strokeDasharray={stageNumber % 4 === 0 ? '4 3' : undefined}
      />
    </svg>
  );
};
