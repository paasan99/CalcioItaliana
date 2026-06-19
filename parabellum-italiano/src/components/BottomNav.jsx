import { useAuth } from '../hooks/useAuth'

const tabs = [
  { id: 'home', label: 'Allenamento', icon: '⚽' },
  { id: 'stats', label: 'Statistikk', icon: '📊' },
  { id: 'profile', label: 'Profil', icon: '👤' },
]

export default function BottomNav({ active, onChange }) {
  return (
    <nav
      style={{
        position: 'sticky',
        bottom: 0,
        background: 'var(--bianco)',
        borderTop: '1px solid #ece7d8',
        display: 'flex',
        paddingBottom: 'env(safe-area-inset-bottom, 8px)',
      }}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          style={{
            flex: 1,
            padding: '12px 0 8px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            color: active === tab.id ? 'var(--terracotta)' : '#a8a39a',
          }}
        >
          <span style={{ fontSize: '20px' }}>{tab.icon}</span>
          <span style={{ fontSize: '11px', fontWeight: 600 }}>{tab.label}</span>
        </button>
      ))}
    </nav>
  )
}
