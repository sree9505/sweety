import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cake } from '../data/content'
import SectionHeading from './SectionHeading'
import { useVisit, fireConfetti } from '../lib'
export default function Cake({ onVisit, onSecret }) {
  const [lit, setLit] = useState([true, true, true, true, true])
  const [secret, setSecret] = useState(false)
  const ref = useVisit('cake-seen', onVisit)
  const out = lit.every(l => !l)
  const blow = n => { const next = lit.map((l, i) => (i === n ? false : l)); setLit(next); if (next.every(l => !l)) fireConfetti(140) }
  const relight = () => setLit([true, true, true, true, true])
  return (
    <section ref={ref} id="cake" className="bg-sunset paper py-24 text-center">
      <SectionHeading sub={out ? 'Your wish is on its way ✨' : cake.hint}>{cake.heading}</SectionHeading>
      <div className="relative mx-auto h-56 w-64">
        <div className="absolute bottom-0 left-0 h-12 w-64 rounded-xl bg-gradient-to-b from-champagne to-[#d8bb7c] shadow-lg" />
        <div className="absolute bottom-12 left-6 h-14 w-52 rounded-t-xl bg-gradient-to-b from-blush to-rose shadow">
          <div className="absolute -top-2 inset-x-0 flex justify-around">{Array.from({ length: 6 }).map((_, i) => <span key={i} className="h-4 w-4 rounded-full bg-ivory" />)}</div>
        </div>
        <div className="absolute bottom-[104px] left-12 h-12 w-40 rounded-t-xl bg-gradient-to-b from-ivory to-lavender shadow">
          <div className="absolute -top-2 inset-x-0 flex justify-around">{Array.from({ length: 5 }).map((_, i) => <span key={i} className="h-3.5 w-3.5 rounded-full bg-blush" />)}</div>
        </div>
        <div className="absolute bottom-[152px] left-[62px] flex w-[140px] justify-between">
          {lit.map((on, n) => (
            <button key={n} onClick={() => blow(n)} aria-label={`Candle ${n + 1}`} className="relative h-10 w-5 pt-1">
              <span className="absolute bottom-0 left-1/2 h-7 w-2 -translate-x-1/2 rounded-sm bg-gradient-to-b from-gold to-champagne" />
              <AnimatePresence>{on && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: [1, 1.15, 1], rotate: [-4, 4, -4] }} exit={{ scale: 0, opacity: 0 }} transition={{ duration: 1.2, repeat: Infinity }}
                  className="absolute left-1/2 top-0 block h-4 w-2.5 -translate-x-1/2 rounded-full bg-gradient-to-t from-orange-400 to-yellow-200 shadow-[0_0_14px_6px_rgba(255,200,90,.6)]" />
              )}</AnimatePresence>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-10 flex flex-col items-center gap-4 px-6">
        {out && <button onClick={relight} className="text-sm text-ink/60 underline">Light the candles again</button>}
        <button onClick={() => { setSecret(true); onSecret(); fireConfetti(80) }} className="rounded-full border border-gold bg-ivory/80 px-6 py-3 shadow-md">{cake.secretButton}</button>
        <AnimatePresence>{secret && (
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-md font-hand text-2xl leading-9 text-ink">{cake.secret}</motion.p>
        )}</AnimatePresence>
      </div>
    </section>
  )
}
