import React from 'react';

export default function CockLogo({ size = 32, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="KukuLink Rooster Logo"
    >
      {/* Comb (Crown on top) */}
      <path
        d="M20 7C20 4.5 22.5 3.5 24 5C25.5 3 28 3.5 28.5 6C30 4.5 32.5 5.5 32 8C33.5 8 34.5 9.5 34 11C33.5 12.5 31.5 13 30 13L22 13C20.5 13 20 10 20 7Z"
        fill="#e11d48"
      />
      {/* Rooster Head and Curved Neck */}
      <path
        d="M19 14C19 11 22 9.5 26 9.5C31 9.5 35 12 35 17C35 22 38 25 40 28C42 31 41 35 38 37C34 40 28 41 22 38C17 35 15 28 17 22L19 14Z"
        fill="#159447"
      />
      {/* Sharp Beak */}
      <path
        d="M34 14.5L42 17L34 20.5V14.5Z"
        fill="#f59e0b"
      />
      {/* Wattle (under beak) */}
      <path
        d="M34 20.5C36 21.5 37 23.5 36 25C35 26.5 33 26 32 24.5L34 20.5Z"
        fill="#e11d48"
      />
      {/* Eye */}
      <circle cx="28.5" cy="14.5" r="2" fill="#ffffff" />
      <circle cx="29" cy="14.5" r="1" fill="#111111" />
      {/* Proud Breast and Tail Feathers */}
      <path
        d="M17 24C12 21 7 24 5 30C3.5 34.5 6 39 11 41C15 42.5 20 42 24 39C20 37 17.5 33 17 29L17 24Z"
        fill="#0e5b2c"
      />
      {/* Secondary Tail Plumes */}
      <path
        d="M11 26C8 23 4 25 3 29C2 33 4 36 7 38C8 33 9 29 11 26Z"
        fill="#159447"
      />
    </svg>
  );
}

