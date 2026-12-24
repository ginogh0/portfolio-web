interface ImpactSceneProps {
  viewBox: string
  className?: string
  /** Solo la portada se anima. */
  animated?: boolean
}

/** Edificios a cada lado: [x, ancho, alto]. */
const BUILDINGS = [
  [0, 46, 96],
  [46, 34, 132],
  [80, 40, 74],
  [286, 44, 88],
  [330, 36, 140],
  [366, 58, 104],
  [424, 40, 168],
  [464, 96, 118],
] as const

const STARS = [
  [38, 60],
  [96, 150],
  [128, 34],
  [70, 270],
  [262, 48],
  [300, 236],
  [420, 190],
  [470, 300],
  [520, 150],
  [352, 330],
] as const

const GROUND = 560

/** Plano del Obelisco (67,5 m, con sus proporciones reales) y un asteroide a punto de llegar. */
export function ImpactScene({ viewBox, className, animated = false }: ImpactSceneProps) {
  return (
    <svg viewBox={viewBox} className={className} fill="none" aria-hidden="true" preserveAspectRatio="xMidYMin slice">
      <g fill="#fff" opacity="0.45">
        {STARS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1" />
        ))}
      </g>

      <g className="stroke-celeste" strokeDasharray="2 7" strokeLinecap="round">
        {[44, 84, 132, 188].map((radius, index) => (
          <circle key={radius} cx="200" cy="164" r={radius} opacity={0.6 - index * 0.13} />
        ))}
      </g>

      <g className="fill-ink" stroke="#fff" strokeOpacity="0.16">
        {BUILDINGS.map(([x, width, height]) => (
          <g key={x}>
            <rect x={x} y={GROUND - height} width={width} height={height} />
            <path
              d={`M${x + 8} ${GROUND - height + 14}h${width - 16}M${x + 8} ${GROUND - height + 28}h${width - 16}M${x + 8} ${GROUND - height + 42}h${width - 16}`}
              strokeOpacity="0.09"
            />
          </g>
        ))}
      </g>

      <g stroke="#fff" strokeOpacity="0.2">
        <path d={`M0 ${GROUND}H560`} />
        <path d="M158 560 20 640M242 560l138 80" />
        <path d="M200 584v14M200 612v20" strokeOpacity="0.35" />
        <ellipse cx="200" cy="562" rx="58" ry="7" className="fill-ink" />
      </g>

      <g strokeLinejoin="round" className="stroke-text">
        <path d="M180 560 189.6 187 200 160 210.4 187 220 560Z" className="fill-panel" />
        <path d="M206 560 203 187 200 160 210.4 187 220 560Z" fill="#fff" fillOpacity="0.09" strokeOpacity="0.55" />
        <path d="M189.6 187 203 187 210.4 187" strokeOpacity="0.55" />
        <path d="M194 193v7M198.5 193v7M189 560v-13h7v13" strokeOpacity="0.7" />
      </g>

      <g className="stroke-celeste" opacity="0.8">
        <path d="M150 160v400M144 160h12M144 560h12" />
      </g>
      <text
        transform="translate(140 372) rotate(-90)"
        textAnchor="middle"
        className="fill-celeste font-mono"
        fontSize="13"
      >
        67,5 m
      </text>

      <path d="M330 100 208 157" className="stroke-ember" strokeDasharray="5 6" opacity="0.7" />
      <g className={animated ? 'asteroid' : undefined}>
        <g className="stroke-ember" strokeLinecap="round">
          <path d="M388 74 548 1" opacity="0.8" />
          <path d="M380 60 474 17" opacity="0.45" />
          <path d="M392 90 500 41" opacity="0.45" />
        </g>
        <path
          d="M343 73 356 62 374 64 386 76 388 92 377 106 359 109 344 101 337 87Z"
          className="fill-ink stroke-ember"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <g className="stroke-ember" opacity="0.65">
          <ellipse cx="356" cy="80" rx="6" ry="4.5" />
          <ellipse cx="372" cy="93" rx="4.5" ry="3.5" />
          <path d="M369 74 376 77M349 95 355 99" />
        </g>
      </g>
    </svg>
  )
}
