import { useEffect, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { supabase } from '../lib/supabaseClient'
import { Card, Pill } from '../components/UI'

export default function Stats() {
  const { user, profile } = useAuth()
  const [leaderboard, setLeaderboard] = useState([])
  const [recentSessions, setRecentSessions] = useState([])
  const [totalMinutes, setTotalMinutes] = useState(0)

  useEffect(() => {
    async function load() {
      const { data: board } = await supabase
        .from('leaderboard')
        .select('*')
        .order('total_xp', { ascending: false })
        .limit(25)
      setLeaderboard(board ?? [])

      const { data: sessions } = await supabase
        .from('practice_sessions')
        .select('*')
        .eq('user_id', user.id)
        .order('started_at', { ascending: false })
        .limit(10)
      setRecentSessions(sessions ?? [])

      const totalSeconds = (sessions ?? []).reduce(
        (sum, s) => sum + (s.duration_seconds ?? 0),
        0
      )
      setTotalMinutes(Math.round(totalSeconds / 60))
    }
    if (user) load()
  }, [user])

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h1 style={{ fontSize: '24px', color: 'var(--notte)' }}>Statistikk</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <Card style={{ textAlign: 'center', padding: '18px' }}>
          <p className="mono-stat" style={{ fontSize: '26px', color: 'var(--terracotta)' }}>
            {profile?.total_xp ?? 0}
          </p>
          <p style={{ fontSize: '12px', color: '#8a8a86' }}>Total XP</p>
        </Card>
        <Card style={{ textAlign: 'center', padding: '18px' }}>
          <p className="mono-stat" style={{ fontSize: '26px', color: 'var(--erba)' }}>
            {profile?.longest_streak ?? 0}
          </p>
          <p style={{ fontSize: '12px', color: '#8a8a86' }}>Lengste striscia</p>
        </Card>
      </div>

      <Card>
        <h2 style={{ fontSize: '15px', marginBottom: '12px', color: 'var(--notte)' }}>
          Siste sesjoner
        </h2>
        {recentSessions.length === 0 && (
          <p style={{ fontSize: '13px', color: '#a8a39a' }}>Ingen sesjoner ennå. Kom i gang!</p>
        )}
        {recentSessions.map((s) => (
          <div
            key={s.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '8px 0',
              borderBottom: '1px solid #f0ece0',
              fontSize: '13px',
            }}
          >
            <span style={{ color: '#8a8a86' }}>
              {new Date(s.started_at).toLocaleDateString('no-NO', {
                day: 'numeric',
                month: 'short',
              })}
            </span>
            <span style={{ fontWeight: 600 }}>
              {s.questions_correct ?? 0}/{s.questions_total ?? 0}
            </span>
            <span style={{ color: 'var(--terracotta)' }}>+{s.xp_earned ?? 0} XP</span>
          </div>
        ))}
      </Card>

      <Card>
        <h2 style={{ fontSize: '15px', marginBottom: '12px', color: 'var(--notte)' }}>
          🏆 Lagtavle
        </h2>
        {leaderboard.map((p, i) => (
          <div
            key={p.display_name + i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 0',
              borderBottom: i < leaderboard.length - 1 ? '1px solid #f0ece0' : 'none',
            }}
          >
            <span
              className="mono-stat"
              style={{
                width: '24px',
                color: i < 3 ? 'var(--terracotta)' : '#c4c0b3',
                fontSize: '14px',
              }}
            >
              {i + 1}
            </span>
            <span style={{ flex: 1, fontWeight: 600, fontSize: '14px' }}>
              {p.display_name}
              {p.jersey_number && (
                <span style={{ color: '#a8a39a', fontWeight: 400 }}> #{p.jersey_number}</span>
              )}
            </span>
            <Pill tone="success">{p.total_xp} XP</Pill>
          </div>
        ))}
      </Card>
    </div>
  )
}
