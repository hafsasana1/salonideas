import React from 'react';

const Logo = ({ className = "w-10 h-10" }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="scissorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#d1fae5" />
        </linearGradient>
        <linearGradient id="accentGold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#065f46" floodOpacity="0.3"/>
        </filter>
      </defs>

      {/* Background circle */}
      <circle cx="32" cy="32" r="30" fill="url(#bgGrad)" filter="url(#shadow)" />

      {/* Scissors blade 1 (top-left to bottom-right) */}
      <g transform="rotate(-20, 32, 32)">
        {/* Blade A */}
        <path
          d="M20 18 L44 40"
          stroke="url(#scissorGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Blade B */}
        <path
          d="M20 40 L44 18"
          stroke="url(#scissorGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Pivot screw */}
        <circle cx="32" cy="29" r="3" fill="url(#accentGold)" />
        <circle cx="32" cy="29" r="1.2" fill="#fff" />

        {/* Handle ring A */}
        <circle cx="19" cy="17" r="5.5" stroke="url(#scissorGrad)" strokeWidth="2.5" fill="none" />
        {/* Handle ring B */}
        <circle cx="19" cy="41" r="5.5" stroke="url(#scissorGrad)" strokeWidth="2.5" fill="none" />

        {/* Blade tips */}
        <circle cx="45" cy="41" r="2" fill="url(#accentGold)" />
        <circle cx="45" cy="17" r="2" fill="url(#accentGold)" />
      </g>

      {/* Sparkle top-right */}
      <path
        d="M50 10 L51.2 13.5 L55 14.5 L51.2 15.5 L50 19 L48.8 15.5 L45 14.5 L48.8 13.5 Z"
        fill="url(#accentGold)"
      />
    </svg>
  );
};

export default Logo;
