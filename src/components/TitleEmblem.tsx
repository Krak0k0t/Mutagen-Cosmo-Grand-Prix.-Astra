import React from 'react';

export const TitleEmblem: React.FC = () => {
  return (
    <div className="pointer-events-none select-none">
      <svg
        viewBox="0 0 360 74"
        className="w-40 sm:w-64 md:w-80 h-auto drop-shadow-[0_4px_14px_rgba(15,23,42,0.55)]"
        role="img"
        aria-label="FLUX GP"
      >
        <defs>
          <linearGradient id="flux-steel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="46%" stopColor="#cbd5e1" />
            <stop offset="52%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
          <linearGradient id="flux-trim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* Strict Geometric Metallic Crest */}
        <polygon
          points="14,37 32,14 50,37 32,60"
          fill="#0f172a"
          stroke="url(#flux-steel)"
          strokeWidth="2.5"
        />
        <polygon points="32,22 42,37 32,52 22,37" fill="#0284c7" opacity="0.9" />

        {/* Brushed Metallic Display Lockup */}
        <text
          x="68"
          y="49"
          fill="url(#flux-steel)"
          stroke="#0f172a"
          strokeWidth="3"
          paintOrder="stroke"
          fontFamily="Orbitron, Cinzel, sans-serif"
          fontWeight="800"
          fontSize="42"
          letterSpacing="5"
        >
          FLUX GP
        </text>

        <line x1="68" y1="60" x2="338" y2="60" stroke="#0f172a" strokeWidth="3" />
        <line x1="68" y1="60" x2="338" y2="60" stroke="url(#flux-trim)" strokeWidth="1.5" />
      </svg>
    </div>
  );
};
