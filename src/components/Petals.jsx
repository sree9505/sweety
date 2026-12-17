import { useMemo } from 'react'
import { motion } from 'framer-motion'
const glyphs = ['🌸', '♥', '✿', '✦', '🌼']
export default function Petals({ count = 16 }) {
  const items = useMemo(() => Array.from({ length: count }, (_, i) => ({
    id: i, g: glyphs[i % glyphs.length], left: Math.random() * 100, size: 10 + Math.random() * 14,
    dur: 14 + Math.random() * 14, delay: -Math.random() * 20, drift: (Math.random() - .5) * 120, o: .25 + Math.random() * .35,
  })), [count])
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {items.map(p => (
        <motion.span key={p.id} className="absolute text-rose" style={{ left: `${p.left}%`, fontSize: p.size, opacity: p.o, top: -30 }}
          animate={{ y: '110vh', x: p.drift, rotate: 360 }} transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'linear' }}>{p.g}</motion.span>
      ))}
    </div>
  )
}
