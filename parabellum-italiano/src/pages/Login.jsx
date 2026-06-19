import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { Button, Card } from '../components/UI'

export default function Login() {
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    const { error } = await signIn(email.trim(), password)
    setSubmitting(false)
    if (error) {
      setError('E-post eller passord er feil. Spør treneren om hjelp.')
    }
  }

  return (
    <div
      style={{
        minHeight: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: 'var(--notte)',
        padding: '24px',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ fontSize: '48px', marginBottom: '8px' }}>⚽</div>
        <h1 style={{ color: 'var(--bianco)', fontSize: '32px', fontWeight: 700 }}>
          Forza Italiano
        </h1>
        <p style={{ color: '#a9b8d4', marginTop: '8px', fontSize: '15px' }}>
          Lær italiensk til fotballcampen
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit}>
          <label
            htmlFor="email"
            style={{ fontSize: '13px', fontWeight: 600, color: 'var(--notte)' }}
          >
            E-post
          </label>
          <input
            id="email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '14px',
              marginTop: '6px',
              marginBottom: '16px',
              borderRadius: 'var(--radius-sm)',
              border: '2px solid #e4dfd0',
              fontSize: '16px',
            }}
          />

          <label
            htmlFor="password"
            style={{ fontSize: '13px', fontWeight: 600, color: 'var(--notte)' }}
          >
            Passord
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '14px',
              marginTop: '6px',
              marginBottom: '20px',
              borderRadius: 'var(--radius-sm)',
              border: '2px solid #e4dfd0',
              fontSize: '16px',
            }}
          />

          {error && (
            <p style={{ color: 'var(--rosso)', fontSize: '14px', marginBottom: '16px' }} role="alert">
              {error}
            </p>
          )}

          <Button type="submit" fullWidth disabled={submitting}>
            {submitting ? 'Logger inn…' : 'Logg inn'}
          </Button>
        </form>
      </Card>

      <p style={{ color: '#7c8bab', textAlign: 'center', marginTop: '20px', fontSize: '13px' }}>
        Har du ikke konto? Spør treneren om å lage en til deg.
      </p>
    </div>
  )
}
