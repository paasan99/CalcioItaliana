import { useCallback, useEffect, useState } from 'react'

/**
 * Bruker nettleserens innebygde Web Speech API til å lese italiensk
 * tekst høyt. Krever ingen ekstern tjeneste, men stemmekvalitet
 * varierer mellom enheter (best på iPhone/Android, svakere på eldre
 * nettlesere).
 */
export function useItalianSpeech() {
  const [supported, setSupported] = useState(false)
  const [voice, setVoice] = useState(null)

  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setSupported(false)
      return
    }
    setSupported(true)

    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices()
      const italian =
        voices.find((v) => v.lang === 'it-IT') ||
        voices.find((v) => v.lang?.startsWith('it')) ||
        null
      setVoice(italian)
    }

    pickVoice()
    window.speechSynthesis.onvoiceschanged = pickVoice
  }, [])

  const speak = useCallback(
    (text, { rate = 0.9 } = {}) => {
      if (!supported) return
      window.speechSynthesis.cancel() // stopp evt. pågående tale
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'it-IT'
      utterance.rate = rate
      if (voice) utterance.voice = voice
      window.speechSynthesis.speak(utterance)
    },
    [supported, voice]
  )

  return { speak, supported, hasItalianVoice: !!voice }
}
