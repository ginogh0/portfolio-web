/** La G de Gino: la parte de abajo es el cursor que titila al programar. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="10 10 44 44" className={className} fill="none" aria-hidden="true">
      <path d="M47 14H27A13 13 0 0 0 14 27v10a13 13 0 0 0 13 13h7" stroke="currentColor" strokeWidth="8" />
      <rect x="38" y="30" width="12" height="24" className="logo-cursor fill-celeste" />
    </svg>
  )
}
