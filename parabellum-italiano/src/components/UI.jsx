export function Button({ children, variant = 'primary', size = 'md', fullWidth, ...props }) {
  const base = {
    fontWeight: 700,
    borderRadius: 'var(--radius-md)',
    transition: 'transform 0.1s ease, opacity 0.15s ease',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: fullWidth ? '100%' : 'auto',
  }

  const sizes = {
    sm: { padding: '10px 18px', fontSize: '14px' },
    md: { padding: '16px 24px', fontSize: '16px' },
    lg: { padding: '20px 28px', fontSize: '18px' },
  }

  const variants = {
    primary: {
      background: 'var(--terracotta)',
      color: 'var(--bianco)',
      boxShadow: '0 4px 0 var(--terracotta-dark)',
    },
    secondary: {
      background: 'var(--notte)',
      color: 'var(--bianco)',
      boxShadow: '0 4px 0 #050f1e',
    },
    success: {
      background: 'var(--erba)',
      color: 'var(--bianco)',
      boxShadow: '0 4px 0 #145a45',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--notte)',
      border: '2px solid #d8d3c4',
    },
  }

  return (
    <button
      style={{ ...base, ...sizes[size], ...variants[variant] }}
      onMouseDown={(e) => (e.currentTarget.style.transform = 'translateY(2px)')}
      onMouseUp={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
      onTouchStart={(e) => (e.currentTarget.style.transform = 'translateY(2px)')}
      onTouchEnd={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
      {...props}
    >
      {children}
    </button>
  )
}

export function Card({ children, style, ...props }) {
  return (
    <div
      style={{
        background: 'var(--bianco)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-card)',
        padding: '20px',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}

/** Sirkulær "stadionklokke" progresjonsindikator — appens signaturelement */
export function MatchClock({ minutesPlayed, minutesTotal = 90, size = 64, label }) {
  const pct = Math.min(minutesPlayed / minutesTotal, 1)
  const r = size / 2 - 5
  const circumference = 2 * Math.PI * r
  const offset = circumference * (1 - pct)

  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#e4dfd0"
          strokeWidth="5"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--terracotta)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 0.4s ease' }}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span className="mono-stat" style={{ fontSize: size * 0.22, color: 'var(--notte)' }}>
          {label ?? `${minutesPlayed}'`}
        </span>
      </div>
    </div>
  )
}

export function Pill({ children, tone = 'neutral' }) {
  const tones = {
    neutral: { background: '#ECE7D8', color: 'var(--notte)' },
    success: { background: '#DBEFE7', color: 'var(--erba)' },
    warning: { background: '#FCEACB', color: '#9a6b04' },
    danger: { background: '#F8D9DD', color: 'var(--rosso)' },
  }
  return (
    <span
      className="mono-stat"
      style={{
        ...tones[tone],
        fontSize: '13px',
        padding: '4px 10px',
        borderRadius: '999px',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
      }}
    >
      {children}
    </span>
  )
}
