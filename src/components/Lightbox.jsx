import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
export default function Lightbox({ photos, index, setIndex }) {
  const open = index !== null
  const go = d => setIndex((index + d + photos.length) % photos.length)
  useEffect(() => {
    if (!open) return
    const k = e => { if (e.key === 'Escape') setIndex(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', k); document.body.style.overflow = '' }
  })
  const p = photos[index]
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIndex(null)}>
          <button className="absolute right-4 top-4 text-ivory" onClick={() => setIndex(null)} aria-label="Close"><X size={30} /></button>
          <button className="absolute left-2 top-1/2 text-ivory sm:left-6" onClick={e => { e.stopPropagation(); go(-1) }} aria-label="Previous"><ChevronLeft size={38} /></button>
          <button className="absolute right-2 top-1/2 text-ivory sm:right-6" onClick={e => { e.stopPropagation(); go(1) }} aria-label="Next"><ChevronRight size={38} /></button>
          <motion.img key={p.src} src={p.src} alt={p.caption} onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }}
            className="max-h-[78vh] max-w-full rounded-2xl object-contain shadow-2xl" />
          <p className="mt-4 text-center font-hand text-3xl text-champagne">{p.caption}</p>
          {p.date && <p className="text-sm text-ivory/60">{p.date}</p>}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
