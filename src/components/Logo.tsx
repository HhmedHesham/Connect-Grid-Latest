import React from 'react';
export const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      viewBox="0 0 145 40"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ConnectGrid Logo"
    >
      {/* Icon part */}
      <g fill="currentColor">
        <rect x="0" y="2" width="16" height="16" rx="4" opacity="0.75" />
        <rect x="20" y="2" width="16" height="16" rx="4" />
        <rect x="0" y="22" width="16" height="16" rx="4" />
        <rect x="20" y="22" width="16" height="16" rx="4" opacity="0.75" />
      </g>
      {/* Text part */}
      <text
        x="44"
        y="17"
        fontFamily="Inter, sans-serif"
        fontSize="18"
        fontWeight="bold"
        fill="currentColor"
      >
        Connect
      </text>
      <text
        x="44"
        y="37"
        fontFamily="Inter, sans-serif"
        fontSize="18"
        fontWeight="bold"
        fill="currentColor"
      >
        Grid
      </text>
    </svg>
  );
};