import React from 'react';
export const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 60"
      className={className}
      aria-label="Connect Grid Logo"
    >
      <defs>
        <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#1B8DCA', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#2766B3', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      {/* Network/Node Icon */}
      <g transform="translate(10, 10)">
        {/* Connection Lines */}
        <line x1="10" y1="10" x2="30" y2="10" stroke="currentColor" strokeWidth="2" strokeDasharray="2,2" />
        <line x1="10" y1="10" x2="10" y2="30" stroke="currentColor" strokeWidth="2" />
        <line x1="10" y1="30" x2="30" y2="30" stroke="currentColor" strokeWidth="2" />
        <line x1="30" y1="10" x2="30" y2="30" stroke="currentColor" strokeWidth="2" strokeDasharray="2,2" />
        <line x1="10" y1="10" x2="30" y2="30" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
        {/* Nodes */}
        <circle cx="10" cy="10" r="4" fill="url(#logo-gradient)" />
        <circle cx="30" cy="10" r="3" fill="currentColor" opacity="0.6" />
        <circle cx="10" cy="30" r="3" fill="currentColor" opacity="0.6" />
        <circle cx="30" cy="30" r="5" fill="url(#logo-gradient)" />
        {/* Stylized 'C' curve hint */}
        <path d="M35,20 A15,15 0 1,0 35,40" fill="none" stroke="url(#logo-gradient)" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Modern Typography */}
      <text
        x="65"
        y="38"
        fontFamily="Inter, sans-serif"
        fontSize="24"
        fontWeight="800"
        fill="currentColor"
        letterSpacing="-0.5"
      >
        CONNECT
        <tspan fill="url(#logo-gradient)" fontWeight="900">GRID</tspan>
      </text>
    </svg>
  );
};