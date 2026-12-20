/**
 * MargeCV mark: the notebook margin line (gold) runs edge to edge and becomes the first stem of the M.
 * Same drawing as app/icon.svg. The soft blue tile reads on both light and dark pages.
 */
export function LogoMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="11" fill="#BCD0F0" />
      <path d="M14 0v48" stroke="#D18B1F" strokeWidth="2.8" />
      <path d="M20 35V14l9 11 9-11v21" fill="none" stroke="#1F3358" strokeWidth="4.2" strokeLinejoin="miter" />
    </svg>
  );
}
