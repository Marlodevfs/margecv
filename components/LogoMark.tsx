/**
 * MargeCV mark: a soft embossed "m" (two round arches, like open pages) with a gold dot, on a violet gradient tile.
 * Same drawing as app/icon.svg. SVG ids are prefixed so several marks can sit on one page.
 */
export function LogoMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="mg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B7A9F7" />
          <stop offset="1" stopColor="#5744A4" />
        </linearGradient>
        <filter id="ms" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="1.4" stdDeviation="1.2" floodColor="#0B1330" floodOpacity=".32" />
        </filter>
      </defs>
      <rect width="48" height="48" rx="13" fill="url(#mg)" />
      <rect x=".6" y=".6" width="46.8" height="46.8" rx="12.4" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.2" />
      <g filter="url(#ms)">
        <path d="M12.5 36V22M12.5 27a5.8 5.8 0 0 1 11.6 0V36M24.1 27a5.8 5.8 0 0 1 11.6 0V36" fill="none" stroke="#FFFFFF" strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="37.5" cy="14" r="3.6" fill="#FFC857" />
      </g>
    </svg>
  );
}
