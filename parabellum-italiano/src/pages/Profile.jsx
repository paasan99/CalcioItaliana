import { useAuth } from '../hooks/useAuth'
import { Card, Button } from '../components/UI'

export default function Profile() {
  const { profile, signOut } = useAuth()

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h1 style={{ fontSize: '24px', color: 'var(--notte)' }}>Profil</h1>

      <Card style={{ textAlign: 'center', padding: '28px' }}>
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'var(--terracotta)',
            color: 'var(--bianco)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '28px',
            fontWeight: 700,
            margin: '0 auto 12px',
          }}
        >
          {profile?.display_name?.[0]?.toUpperCase() ?? '?'}
        </div>
        <h2 style={{ fontSize: '20px', color: 'var(--notte)' }}>{profile?.display_name}</h2>
        {profile?.jersey_number && (
          <p style={{ color: '#a8a39a', fontSize: '14px' }}>Draktnummer {profile.jersey_number}</p>
        )}
      </Card>

      <Card>
        <h3 style={{ fontSize: '14px', color: '#8a8a86', marginBottom: '10px' }}>
          Nåværende vanskelighetsnivå
        </h3>
        <p style={{ fontSize: '15px', color: 'var(--notte)' }}>
          {skillLevelLabel(profile?.skill_level)}
        </p>
        <p style={{ fontSize: '12px', color: '#a8a39a', marginTop: '6px' }}>
          Justeres automatisk basert på resultatene dine.
        </p>
      </Card>

      <Button variant="ghost" fullWidth onClick={signOut}>
        Logg ut
      </Button>
    </div>
  )
}

function skillLevelLabel(skill) {
  if (!skill || skill < 1.0) return 'Debuttant 🌱'
  if (skill < 1.8) return 'Reservelag-spiller ⚽'
  if (skill < 2.4) return 'Startoppstilling 🔥'
  return 'Kaptein 🏆'
}
