import React from 'react';

export function DoodleUnderline({ className = 'w-48 text-rose-300' }) {
  return (
    <svg viewBox="0 0 220 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 14C42 6 88 18 132 10C165 4 196 12 216 8"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        className="animate-dash"
      />
      <path
        d="M18 18C65 13 115 20 198 13"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.55"
        className="animate-dash"
      />
    </svg>
  );
}

export function DoodleHeart({ className = 'w-10 h-10 text-rose-300' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 54C32 54 10 40 10 23C10 15 16 10 23 10C27.5 10 30.8 12.6 32 16C33.2 12.6 36.5 10 41 10C48 10 54 15 54 23C54 40 32 54 32 54Z"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 18C17 19 15.5 22 16 25"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

export function DoodleSparkles({ className = 'w-12 h-12 text-amber-300' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 6L35.5 23.5L53 27L35.5 30.5L32 48L28.5 30.5L11 27L28.5 23.5L32 6Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M50 42L51.5 48.5L58 50L51.5 51.5L50 58L48.5 51.5L42 50L48.5 48.5L50 42Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="48" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function DoodleJasmine({ className = 'w-16 h-16 text-amber-100' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path
        d="M40 24C36 12 44 12 40 24ZM40 24C52 18 54 26 42 28ZM40 24C50 34 42 40 38 30ZM40 24C30 36 24 30 36 26ZM40 24C26 20 30 12 38 22Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="25" r="3.5" fill="#fbbf24" />
      <path
        d="M40 31C39 46 43 58 37 72"
        stroke="#86efac"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M40 48C48 45 53 47 55 52C49 54 44 53 40 48Z"
        stroke="#86efac"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

export function DoodleArrow({ className = 'w-14 h-14 text-amber-200' }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 16C26 14 48 22 46 52"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="5 5"
      />
      <path
        d="M37 44L46 54L55 43"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleCloudHug({ className = 'w-20 h-16 text-amber-100' }) {
  return (
    <svg viewBox="0 0 96 72" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 48H70C77.7 48 84 41.7 84 34C84 26.8 78.5 20.9 71.5 20.1C68.9 12.5 61.7 7 53 7C42.5 7 34 15.2 33.4 25.5C32.3 25.2 31.2 25 30 25C21.7 25 15 31.7 15 40C15 44.4 19 48 24 48Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="42" cy="31" r="2" fill="currentColor" />
      <circle cx="56" cy="31" r="2" fill="currentColor" />
      <path d="M44 37C46.5 40 51.5 40 54 37" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M34 57C34 57 31 61 34 63C37 61 34 57 34 57ZM49 59C49 59 46 63 49 65C52 63 49 59 49 59ZM64 57C64 57 61 61 64 63C67 61 64 57 64 57Z"
        stroke="#fda4af"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
