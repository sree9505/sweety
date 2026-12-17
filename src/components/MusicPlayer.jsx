import { useEffect, useState } from 'react'
import { Music, Pause } from 'lucide-react'
import { audio } from '../lib'
export default function MusicPlayer() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!audio) return
    const p = () => setOn(true), q = () => setOn(false)
    audio.addEventListener('play', p); audio.addEventListener('pause', q)
    return () => { audio.removeEventListener('play', p); audio.removeEventListener('pause', q) }
  }, [])
  const toggle = () => { if (!audio) return; audio.paused ? audio.play().catch(() => {}) : audio.pause() }
  return (
    <button onClick={toggle} aria-label={on ? 'Pause music' : 'Play music'}
      className="fixed bottom-5 right-5 z-[60] h-12 w-12 rounded-full bg-ivory/90 backdrop-blur border border-gold/50 shadow-lg grid place-items-center text-gold active:scale-95 transition">
      {on ? <Pause size={20} /> : <Music size={20} />}
      {on && <span className="absolute inset-0 rounded-full border border-gold/60 animate-ping" />}
    </button>
  )
}
