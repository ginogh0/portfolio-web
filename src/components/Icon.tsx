const PATHS = {
  external: 'M6 18 18 6M8 6h10v10',
  down: 'M12 4v16m-6-6 6 6 6-6',
  close: 'M5 5l14 14M19 5 5 19',
  sun: 'M12 16.3a4.3 4.3 0 1 0 0-8.6 4.3 4.3 0 0 0 0 8.6ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.7 1.7m12.6 12.6L20 20M4 20l1.7-1.7M18.3 5.7 20 4',
  moon: 'M21 14A9.6 9.6 0 0 1 10 3a9.4 9.4 0 1 0 11 11Z',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  check: 'm5 12.5 4.5 4.5L19 7',
} as const

export type IconName = keyof typeof PATHS

export function Icon({ name, className = 'size-[1.1em]' }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
