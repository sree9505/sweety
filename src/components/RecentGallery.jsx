import { useState } from 'react'
import { motion } from 'framer-motion'
import { recent } from '../data/content'
import SectionHeading from './SectionHeading'
import Lightbox from './Lightbox'
import { useVisit } from '../lib'
export default function RecentGallery({ onVisit }) {
  const [i, setI] = useState(null)
  const ref = useVisit('recent', onVisit)
  return (
    <section ref={ref} id="recent" className="bg-ivory py-24">
      <SectionHeading sub="Tap any photo to see it full screen">{recent.heading}</SectionHeading>
      {/* Masonry via CSS columns: every image keeps its natural aspect ratio (no cropping). */}
      <div className="mx-auto max-w-5xl columns-2 gap-3 px-4 sm:gap-5 lg:columns-3">
        {recent.photos.map((p, n) => (
          <motion.button key={p.src + n} onClick={() => setI(n)} className="group relative mb-3 block w-full overflow-hidden rounded-3xl text-left shadow-[0_12px_30px_-12px_rgba(74,51,64,.4)] sm:mb-5"
            initial={{ opacity: 0, scale: .94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: .8, delay: (n % 3) * .1 }}>
            <img src={p.src} alt={p.caption} loading="lazy" decoding="async" className="block h-auto w-full transition duration-700 group-hover:scale-[1.03]" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-3 pt-10 text-ivory opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
              <span className="block font-hand text-xl leading-tight">{p.caption}</span>
              <span className="text-xs text-ivory/70">{p.date}</span>
            </span>
          </motion.button>
        ))}
      </div>
      <Lightbox photos={recent.photos} index={i} setIndex={setI} />
    </section>
  )
}
