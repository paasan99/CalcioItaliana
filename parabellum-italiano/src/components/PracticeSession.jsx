import { useState, useEffect, useMemo, useCallback } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useItalianSpeech } from '../hooks/useItalianSpeech'
import { supabase } from '../lib/supabaseClient'
import {
  buildSessionQueue,
  generateChoices,
  updateMastery,
  updateSkillLevel,
} from '../lib/learningEngine'
import { Button, Card, MatchClock, Pill } from '../components/UI'

const XP_PER_CORRECT = 10
const XP_SPEED_BONUS = 5

export default function PracticeSession({ category, allPhrases, masteryMap, onFinish }) {
  const { user, profile, refreshProfile } = useAuth()
  const { speak, supported: speechSupported } = useItalianSpeech()

  const [queue] = useState(() =>
    buildSessionQueue({
      allPhrases,
      masteryMap,
      skillLevel: profile?.skill_level ?? 1.0,
      sessionLength: 12,
    })
  )
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [feedback, setFeedback] = useState(null) // 'correct' | 'wrong' | null
  const [correctCount, setCorrectCount] = useState(0)
  const [cardsYellow, setCardsYellow] = useState(0) // feil-streak innen sesjon
  const [questionStart, setQuestionStart] = useState(Date.now())
  const [sessionId, setSessionId] = useState(null)
  const [finished, setFinished] = useState(false)

  const current = queue[index]
  const choices = useMemo(
    () => (current ? generateChoices(current, allPhrases, 'it-no') : []),
    [current, allPhrases]
  )

  // Start sesjon i databasen
  useEffect(() => {
    if (!user || !category) return
    supabase
      .from('practice_sessions')
      .insert({
        user_id: user.id,
        category_id: category.id,
        questions_total: queue.length,
      })
      .select()
      .single()
      .then(({ data }) => {
        if (data) setSessionId(data.id)
      })
  }, [user, category, queue.length])

  useEffect(() => {
    setQuestionStart(Date.now())
  }, [index])

  const speakCurrent = useCallback(() => {
    if (current) speak(current.italian)
  }, [current, speak])

  // Les opp ordet automatisk når et nytt spørsmål vises
  useEffect(() => {
    if (current && speechSupported) {
      const t = setTimeout(() => speak(current.italian), 300)
      return () => clearTimeout(t)
    }
  }, [current, speak, speechSupported])

  const handleAnswer = async (choice) => {
    if (selected) return // allerede svart
    const responseTimeMs = Date.now() - questionStart
    const wasCorrect = choice === current.norwegian
    setSelected(choice)
    setFeedback(wasCorrect ? 'correct' : 'wrong')

    if (wasCorrect) {
      setCorrectCount((c) => c + 1)
      setCardsYellow(0)
    } else {
      setCardsYellow((c) => c + 1)
    }

    // Logg svaret
    if (user && sessionId) {
      await supabase.from('answer_log').insert({
        session_id: sessionId,
        user_id: user.id,
        phrase_id: current.id,
        was_correct: wasCorrect,
        response_time_ms: responseTimeMs,
      })

      const newMastery = updateMastery(masteryMap[current.id], wasCorrect, responseTimeMs)
      masteryMap[current.id] = { ...masteryMap[current.id], ...newMastery }
      await supabase
        .from('word_mastery')
        .upsert({ user_id: user.id, phrase_id: current.id, ...newMastery })
    }
  }

  const handleNext = async () => {
    setSelected(null)
    setFeedback(null)
    if (index + 1 < queue.length) {
      setIndex(index + 1)
    } else {
      await finishSession()
    }
  }

  const finishSession = async () => {
    const accuracy = correctCount / queue.length
    const xpEarned =
      correctCount * XP_PER_CORRECT + Math.round(accuracy * XP_SPEED_BONUS * queue.length)

    if (user && profile) {
      const newSkill = updateSkillLevel(profile.skill_level, accuracy)
      const today = new Date().toISOString().slice(0, 10)
      const wasYesterday =
        profile.last_practice_date &&
        new Date(profile.last_practice_date).toISOString().slice(0, 10) ===
          new Date(Date.now() - 86400000).toISOString().slice(0, 10)
      const wasToday = profile.last_practice_date === today
      const newStreak = wasToday
        ? profile.current_streak
        : wasYesterday
          ? profile.current_streak + 1
          : 1

      await supabase
        .from('profiles')
        .update({
          total_xp: (profile.total_xp ?? 0) + xpEarned,
          skill_level: newSkill,
          current_streak: newStreak,
          longest_streak: Math.max(newStreak, profile.longest_streak ?? 0),
          last_practice_date: today,
        })
        .eq('id', user.id)

      if (sessionId) {
        await supabase
          .from('practice_sessions')
          .update({
            ended_at: new Date().toISOString(),
            questions_correct: correctCount,
            xp_earned: xpEarned,
          })
          .eq('id', sessionId)
      }
      await refreshProfile()
    }

    setFinished(true)
  }

  if (!current && !finished) {
    return (
      <div style={{ padding: '40px 20px', textAlign: 'center' }}>
        <p>Ingen ord tilgjengelig i denne kategorien akkurat nå. 🎉</p>
        <Button onClick={() => onFinish(null)} style={{ marginTop: '16px' }}>
          Tilbake
        </Button>
      </div>
    )
  }

  if (finished) {
    const accuracy = Math.round((correctCount / queue.length) * 100)
    return (
      <SessionSummary
        correctCount={correctCount}
        total={queue.length}
        accuracy={accuracy}
        onContinue={() => onFinish({ correctCount, total: queue.length })}
      />
    )
  }

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <MatchClock
          minutesPlayed={Math.round((index / queue.length) * 90)}
          label={`${index + 1}/${queue.length}`}
        />
        <div style={{ display: 'flex', gap: '8px' }}>
          <Pill tone="success">⚽ {correctCount}</Pill>
          {cardsYellow > 0 && <Pill tone="warning">🟨 {cardsYellow}</Pill>}
        </div>
      </div>

      <Card style={{ textAlign: 'center', padding: '32px 20px' }}>
        <p style={{ fontSize: '13px', color: '#8a8a86', marginBottom: '8px' }}>
          {category?.name_it}
        </p>
        <h2 style={{ fontSize: '30px', color: 'var(--notte)', marginBottom: '4px' }}>
          {current.italian}
        </h2>
        {current.phonetic && (
          <p style={{ fontSize: '14px', color: '#a8a39a', fontStyle: 'italic' }}>
            [{current.phonetic}]
          </p>
        )}
        <button
          onClick={speakCurrent}
          aria-label="Hør uttale"
          style={{
            marginTop: '12px',
            fontSize: '24px',
            background: '#F0EBDB',
            borderRadius: '50%',
            width: '48px',
            height: '48px',
          }}
        >
          🔊
        </button>
      </Card>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {choices.map((choice) => {
          const isCorrectChoice = choice === current.norwegian
          const isSelected = choice === selected
          let bg = 'var(--bianco)'
          let border = '2px solid #e4dfd0'
          if (selected) {
            if (isCorrectChoice) {
              bg = '#DBEFE7'
              border = '2px solid var(--erba)'
            } else if (isSelected) {
              bg = '#F8D9DD'
              border = '2px solid var(--rosso)'
            }
          }
          return (
            <button
              key={choice}
              onClick={() => handleAnswer(choice)}
              disabled={!!selected}
              style={{
                padding: '18px',
                borderRadius: 'var(--radius-md)',
                background: bg,
                border,
                fontSize: '16px',
                fontWeight: 600,
                textAlign: 'left',
                color: 'var(--inchiostro)',
              }}
            >
              {choice}
            </button>
          )
        })}
      </div>

      {feedback && (
        <div
          role="status"
          style={{
            padding: '16px',
            borderRadius: 'var(--radius-md)',
            background: feedback === 'correct' ? '#DBEFE7' : '#F8D9DD',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontWeight: 700, color: feedback === 'correct' ? 'var(--erba)' : 'var(--rosso)' }}>
            {feedback === 'correct' ? 'Gol! ⚽' : `Riktig svar: ${current.norwegian}`}
          </span>
          <Button size="sm" onClick={handleNext}>
            {index + 1 < queue.length ? 'Neste' : 'Avslutt'}
          </Button>
        </div>
      )}
    </div>
  )
}

function SessionSummary({ correctCount, total, accuracy, onContinue }) {
  let message = 'Bra jobbet!'
  if (accuracy >= 90) message = 'Fantastico! Du er på vei mot kapteinsbindet! 🏆'
  else if (accuracy >= 70) message = 'Bravo! Solid prestasjon på banen. ⚽'
  else if (accuracy < 50) message = 'Allenamento gjør mester — prøv igjen!'

  return (
    <div style={{ padding: '40px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: '56px', marginBottom: '16px' }}>
        {accuracy >= 70 ? '🏆' : '⚽'}
      </div>
      <h2 style={{ fontSize: '24px', marginBottom: '8px', color: 'var(--notte)' }}>
        {message}
      </h2>
      <p className="mono-stat" style={{ fontSize: '40px', color: 'var(--terracotta)', margin: '16px 0' }}>
        {correctCount}/{total}
      </p>
      <p style={{ color: '#8a8a86', marginBottom: '24px' }}>{accuracy}% riktig denne runden</p>
      <Button onClick={onContinue} fullWidth>
        Fortsett
      </Button>
    </div>
  )
}
