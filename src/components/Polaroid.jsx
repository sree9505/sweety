import { motion } from 'framer-motion'
// Photo keeps its ORIGINAL proportions (w-full h-auto) — nothing is cropped or stretched.
export default function Polaroid({ src, caption, date, tilt = 0, onClick, vintage = true, className = '' }) {
  return (
    <motion.figure onClick={onClick} initial={{ opacity: 0, y: 40, rotate: tilt * 2 }} whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: .9, ease: [.2, .7, .2, 1] }}
      whileHover={{ rotate: 0, scale: 1.03, zIndex: 5 }}
      className={`relative cursor-pointer bg-[#fffdf8] p-3 pb-5 shadow-[0_14px_30px_-10px_rgba(74,51,64,.45)] ${className}`}>
      <span className="tape absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-3deg]" />
      <img src={src} alt={caption} loading="lazy" decoding="async" className={`block h-auto w-full ${vintage ? 'vintage' : ''}`} />
      <figcaption className="mt-3 text-center font-hand text-2xl leading-tight text-ink">
        {caption}{date && <span className="block font-body text-xs tracking-wide text-ink/50">{date}</span>}
      </figcaption>
    </motion.figure>
  )
}
