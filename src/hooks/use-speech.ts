import { useCallback, useEffect, useRef, useState } from 'react'

interface SpeechAlternativeLike {
  transcript: string
}
interface SpeechResultLike {
  readonly length: number
  isFinal: boolean
  [index: number]: SpeechAlternativeLike
}
interface SpeechResultListLike {
  readonly length: number
  [index: number]: SpeechResultLike
}
interface SpeechResultEventLike extends Event {
  resultIndex: number
  results: SpeechResultListLike
}
interface SpeechErrorEventLike extends Event {
  error: string
}
interface SpeechRecognitionLike extends EventTarget {
  lang: string
  continuous: boolean
  interimResults: boolean
  start(): void
  stop(): void
  abort(): void
  onresult: ((event: SpeechResultEventLike) => void) | null
  onerror: ((event: SpeechErrorEventLike) => void) | null
  onend: (() => void) | null
}
type SpeechRecognitionCtor = new () => SpeechRecognitionLike

function recognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor
    webkitSpeechRecognition?: SpeechRecognitionCtor
  }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

export function useSpeechRecognition() {
  const supported = Boolean(recognitionCtor())
  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState('')
  const recRef = useRef<SpeechRecognitionLike | null>(null)
  const finalRef = useRef('')

  const stop = useCallback(() => {
    try {
      recRef.current?.stop()
    } catch {
      // already stopped
    }
    setListening(false)
  }, [])

  const reset = useCallback(() => {
    finalRef.current = ''
    setTranscript('')
    setError('')
  }, [])

  const start = useCallback(() => {
    const Ctor = recognitionCtor()
    if (!Ctor) {
      setError('Speech recognition is not supported in this browser — type your answer instead.')
      return
    }
    try {
      const rec = new Ctor()
      rec.lang = 'en-IN'
      rec.continuous = true
      rec.interimResults = true
      finalRef.current = ''
      setTranscript('')
      setError('')

      rec.onresult = (event) => {
        let interim = ''
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i]
          const text = result[0]?.transcript ?? ''
          if (result.isFinal) {
            finalRef.current += (finalRef.current ? ' ' : '') + text.trim()
          } else {
            interim += text
          }
        }
        setTranscript([finalRef.current, interim].filter(Boolean).join(' ').trim())
      }

      rec.onerror = (event) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setError('Microphone permission was denied. Allow mic access or type your answer.')
        } else if (event.error === 'no-speech') {
          setError('I did not catch that — try speaking a little closer to the mic.')
        } else if (event.error !== 'aborted') {
          setError('Speech recognition stopped unexpectedly. Try again or type your answer.')
        }
        setListening(false)
      }

      rec.onend = () => setListening(false)
      recRef.current = rec
      rec.start()
      setListening(true)
    } catch {
      setError('Could not start the microphone. Type your answer instead.')
      setListening(false)
    }
  }, [])

  useEffect(() => {
    return () => {
      try {
        recRef.current?.abort()
      } catch {
        // ignore teardown errors
      }
    }
  }, [])

  return { supported, listening, transcript, error, start, stop, reset }
}

const FEMALE_VOICE = /(female|priya|neerja|heera|veena|zira|samantha|aria|jenny|kalpana|swara|aditi)/i
const MALE_VOICE = /(male|ravi|prabhat|rishi|david|guy|mark|daniel|alex|hemant)/i

export function useSpeechSynthesis() {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [speaking, setSpeaking] = useState(false)
  const voicesRef = useRef<SpeechSynthesisVoice[]>([])

  useEffect(() => {
    if (!supported) return
    const load = () => {
      voicesRef.current = window.speechSynthesis.getVoices()
    }
    load()
    window.speechSynthesis.addEventListener('voiceschanged', load)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load)
  }, [supported])

  const cancel = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [supported])

  const speak = useCallback(
    (text: string, gender: 'female' | 'male', onEnd?: () => void) => {
      if (!supported || !text.trim()) {
        onEnd?.()
        return
      }
      window.speechSynthesis.cancel()
      const utter = new SpeechSynthesisUtterance(text)
      const voices = voicesRef.current.length
        ? voicesRef.current
        : window.speechSynthesis.getVoices()
      const genderPattern = gender === 'female' ? FEMALE_VOICE : MALE_VOICE
      const indian = voices.filter((v) => /^en[-_]in$/i.test(v.lang))
      const voice =
        indian.find((v) => genderPattern.test(v.name)) ??
        voices.find((v) => genderPattern.test(v.name) && /^en/i.test(v.lang)) ??
        indian[0] ??
        voices.find((v) => /^en[-_]gb$/i.test(v.lang)) ??
        voices.find((v) => /^en/i.test(v.lang)) ??
        voices[0]
      if (voice) utter.voice = voice
      utter.lang = voice?.lang || 'en-IN'
      utter.rate = 0.97
      utter.pitch = gender === 'female' ? 1.04 : 0.92
      utter.onstart = () => setSpeaking(true)
      utter.onend = () => {
        setSpeaking(false)
        onEnd?.()
      }
      utter.onerror = () => {
        setSpeaking(false)
        onEnd?.()
      }
      window.speechSynthesis.speak(utter)
    },
    [supported],
  )

  useEffect(() => {
    return () => {
      if (supported) window.speechSynthesis.cancel()
    }
  }, [supported])

  return { supported, speaking, speak, cancel }
}
