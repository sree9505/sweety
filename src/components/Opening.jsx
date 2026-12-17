import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { opening, site } from '../data/content'
import { audio, fireConfetti } from '../lib'

function GiftBox({ open }) {
  return (
    <div className="relative mx-auto h-40 w-40">
      <motion.div className="absolute bottom-0 left-1/2 h-28 w-36 -translate-x-1/2 rounded-md bg-gradient-to-b from-rose to-[#c4697f] shadow-xl">
        <div className="absolute left-1/2 top-0 h-full w-5 -translate-x-1/2 bg-champagne" />
      </motion.div>
      <motion.div className="absolute left-1/2 top-[22px] h-9 w-40 -translate-x-1/2 origin-left rounded-md bg-gradient-to-b from-[#e59aab] to-rose shadow"
        animate={open ? { y: -70, rotate: -24, opacity: 0 } : { y: [0, -4, 0] }}
        transition={open ? { duration: .8 } : { duration: 2.4, repeat: Infinity }}>
        <div className="absolute left-1/2 top-0 h-full w-5 -translate-x-1/2 bg-champagne" />
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-3xl">🎀</div>
      </motion.div>
      {open && <motion.div className="absolute inset-0 grid place-items-center text-5xl" initial={{ scale: 0 }} animate={{ scale: 1.4, opacity: 0 }} transition={{ duration: 1 }}>✨</motion.div>}
    </div>
  )
}

export default function Opening({ onOpen }) {
  const [step, setStep] = useState(0)
  const [opening_, setOpening] = useState(false)
  useEffect(() => { const t = setTimeout(() => setStep(1), 2600); return () => clearTimeout(t) }, [])
  const go = () => {
    setOpening(true)
    if (audio) { audio.src = site.music; audio.play().catch(() => {}) }
    fireConfetti(220)
    setTimeout(onOpen, 1400)
  }
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-sunset px-6 text-center"
      exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 1 }}>
      <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-champagne/60 blur-3xl" />
      <div className="relative max-w-xl">
        <AnimatePresence mode="wait">
          {step === 0 ? (
            <motion.p key="a" className="font-display text-2xl italic leading-relaxed sm:text-4xl"
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 1.2 }}>
              {opening.intro}
            </motion.p>
          ) : (
            <motion.div key="b" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
              <motion.h1 className="gold-text font-display text-4xl font-semibold leading-tight sm:text-6xl"
                initial={{ opacity: 0, letterSpacing: '.3em' }} animate={{ opacity: 1, letterSpacing: '.04em' }} transition={{ duration: 1.6 }}>
                {opening.headline}
              </motion.h1>
              <div className="my-10"><GiftBox open={opening_} /></div>
              <motion.button onClick={go} whileTap={{ scale: .96 }} whileHover={{ scale: 1.03 }} disabled={opening_}
                className="rounded-full border border-gold bg-ivory/80 px-7 py-3.5 font-body text-base text-ink shadow-lg backdrop-blur">
                {opening.button}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
