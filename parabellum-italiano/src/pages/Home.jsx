import { useEffect, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { supabase } from '../lib/supabaseClient'
import { Card, Pill, MatchClock } from '../components/UI'
import PracticeSession from '../components/PracticeSession'

export default function Home() {
  const { user, profile } = useAuth()
  const [categories, setCategories] = useState([])
  const [phrasesByCategory, setPhrasesByCategory] = useState({})
  const [masteryMap, setMasteryMap] = useState({})
  const [activeCategory, setActiveCategory] = useState(null)
  const [loading, setLoading] = useState(true)
  const [lastResult, setLastResult] = useState(null)

  useEffect(() => {
    async function loadData() {
      const [{ data: cats }, { data: phrases }, { data: mastery }] = await Promise.all([
        supabase.from('categories').select('*').order('sort_order'),
        supabase.from('phrases').select('*'),
        supabase.from('word_mastery').select('*').eq('user_id', user.id),
      ])

      setCategories(cats ?? [])

      const grouped = {}
      for (const p of phrases ?? []) {
        grouped[p.category_id] = grouped[p.category_id] ?? []
        grouped[p.category_id].push(p)
      }
      setPhrasesByCategory(grouped)

      const mMap = {}
      for (const m of mastery ?? []) mMap[m.phrase_id] = m
      setMasteryMap(mMap)

      setLoading(false)
    }
    if (user) loadData()
  }, [user])

  if (loading) {
    return (
      <div style={{ padding: '60px 20px', textAlign: 'center', color: '#8a8a86' }}>
        Laster banen... ⚽
      </div>
    )
  }

  if (activeCategory) {
    return (
      <PracticeSession
        category={activeCategory}
        allPhrases={phrasesByCategory[activeCategory.id] ?? []}
        masteryMap={masteryMap}
        onFinish={(result) => {
          setLastResult(result)
          setActiveCategory(null)
        }}
      />
    )
  }

  const minutesPlayed = Math.min(Math.round((profile?.total_xp ?? 0) / 8), 90)

  return (
    <div style={{ paddingBottom: '24px' }}>
      <header
        style={{
          background: 'var(--notte)',
          padding: '24px 20px 28px',
          borderBottomLeftRadius: '28px',
          borderBottomRightRadius: '28px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ color: '#a9b8d4', fontSize: '13px' }}>Bentornato,</p>
            <h1 style={{ color: 'var(--bianco)', fontSize: '24px' }}>
              {profile?.display_name ?? 'Giocatore'}
            </h1>
          </div>
          <MatchClock minutesPlayed={minutesPlayed} label={`${minutesPlayed}'`} />
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
          <Pill tone="success">⚽ {profile?.total_xp ?? 0} XP</Pill>
          <Pill tone="warning">🔥 {profile?.current_streak ?? 0} dager</Pill>
        </div>

        {lastResult && (
          <p style={{ color: '#a9b8d4', fontSize: '13px', marginTop: '14px' }}>
            Forrige runde: {lastResult.correctCount}/{lastResult.total} riktig
          </p>
        )}
      </header>

      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h2 style={{ fontSize: '15px', color: '#8a8a86', fontWeight: 600 }}>
          Velg en kategori
        </h2>

        {categories.map((cat) => {
          const phraseCount = phrasesByCategory[cat.id]?.length ?? 0
          const masteredCount = (phrasesByCategory[cat.id] ?? []).filter(
            (p) => masteryMap[p.id]?.times_correct >= 3
          ).length

          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat)}
              style={{ textAlign: 'left' }}
            >
              <Card
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '16px 18px',
                }}
              >
                <span style={{ fontSize: '28px' }}>{cat.icon}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, color: 'var(--notte)', fontSize: '16px' }}>
                    {cat.name_no}
                  </p>
                  <p style={{ fontSize: '13px', color: '#a8a39a' }}>{cat.name_it}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p className="mono-stat" style={{ fontSize: '14px', color: 'var(--erba)' }}>
                    {masteredCount}/{phraseCount}
                  </p>
                  <p style={{ fontSize: '11px', color: '#c4c0b3' }}>mestret</p>
                </div>
              </Card>
            </button>
          )
        })}
      </div>
    </div>
  )
}
