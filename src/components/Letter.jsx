import { useState } from 'react'
import { motion } from 'framer-motion'
import { letter } from '../data/content'
import SectionHeading from './SectionHeading'
import { useVisit, fireConfetti } from '../lib'
export default function Letter({ onVisit, onOpened }) {
  const [open, setOpen] = useState(false)
  const ref = useVisit('letter-seen', onVisit)
  const toggle = () => { if (!open) { setOpen(true); onOpened(); fireConfetti(60) } }
  return (
    <section ref={ref} id="letter" className="bg-dusk py-24">
      <SectionHeading sub={!open ? letter.tap : undefined}>{letter.heading}</SectionHeading>
      <div className="mx-auto max-w-xl px-5">
        <motion.div className="relative" animate={{ height: open ? 'auto' : 220 }} transition={{ duration: .8 }}>
          {!open && (
            <motion.button onClick={toggle} whileTap={{ scale: .97 }} animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity }} aria-label="Open letter"
              className="relative mx-auto block h-[200px] w-full max-w-sm overflow-hidden rounded-lg bg-gradient-to-br from-champagne to-beige shadow-xl">
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom right, transparent 49.5%, rgba(201,164,92,.35) 50%) left/50% 100% no-repeat, linear-gradient(to bottom left, transparent 49.5%, rgba(201,164,92,.35) 50%) right/50% 100% no-repeat' }} />
              <div className="absolute inset-x-0 top-0 h-28 origin-top bg-[#e8d3a3]" style={{ clipPath: 'polygon(0 0,100% 0,50% 100%)' }} />
              <span className="absolute left-1/2 top-[88px] -translate-x-1/2 text-3xl drop-shadow">❤️</span>
            </motion.button>
          )}
          {open && (
            <motion.article initial={{ opacity: 0, y: 40, rotateX: -30 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1 }}
              className="paper rounded-md bg-[#fffdf6] p-7 shadow-2xl sm:p-10" style={{ backgroundImage: 'repeating-linear-gradient(transparent 0 35px, rgba(201,164,92,.18) 35px 36px)' }}>
              {letter.paragraphs.map((t, n) => (
                <motion.p key={n} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 + n * .7, duration: 1 }}
                  className={`font-hand text-[1.55rem] leading-9 ${n === 0 || n >= letter.paragraphs.length - 2 ? 'text-rose' : ''} mb-[36px] last:mb-0`}>{t}</motion.p>
              ))}
            </motion.article>
          )}
        </motion.div>
      </div>
    </section>
  )
}
