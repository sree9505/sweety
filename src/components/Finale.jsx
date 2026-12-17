import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { finale } from '../data/content'
import { fireConfetti } from '../lib'
export default function Finale({ onClose }) {
  useEffect(() => { document.body.style.overflow = 'hidden'; const t = setTimeout(() => fireConfetti(200), 9000); return () => { clearTimeout(t); document.body.style.overflow = '' } }, [])
  return (
    <motion.div className="fixed inset-0 z-[70] overflow-y-auto bg-gradient-to-b from-[#2d1b2e] via-[#4a3340] to-[#6b4560] text-ivory"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6 }}>
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.span key={i} className="absolute h-1 w-1 rounded-full bg-champagne" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }}
          animate={{ opacity: [.1, 1, .1] }} transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * .2 }} />
      ))}
      <div className="relative mx-auto flex min-h-full max-w-2xl flex-col items-center justify-center gap-10 px-8 py-20 text-center">
        {finale.lines.map((l, n) => (
          <motion.p key={n} initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 1.2 + n * 2.6, duration: 1.8 }}
            className={n === 2 ? 'gold-text font-display text-4xl font-semibold sm:text-6xl' : n === 0 ? 'font-display text-3xl italic sm:text-5xl' : 'font-hand text-3xl leading-10 text-champagne'}>{l}</motion.p>
        ))}
        <motion.button onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 12.5 }} className="text-sm text-ivory/60 underline">Back to our memories</motion.button>
      </div>
    </motion.div>
  )
}
