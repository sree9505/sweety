import { motion } from 'framer-motion'
import { timeline } from '../data/content'
import SectionHeading from './SectionHeading'
import { useVisit } from '../lib'
export default function Timeline({ onVisit }) {
  const ref = useVisit('timeline', onVisit)
  return (
    <section ref={ref} id="timeline" className="bg-sunset paper py-24">
      <SectionHeading>{timeline.heading}</SectionHeading>
      <div className="relative mx-auto max-w-3xl px-6">
        <motion.div className="absolute left-[34px] top-0 w-px origin-top bg-gradient-to-b from-gold via-rose to-lavender md:left-1/2"
          initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 2.2 }} style={{ height: '100%' }} />
        {timeline.items.map((t, n) => {
          const right = n % 2 === 0
          return (
            <motion.div key={n} className={`relative mb-12 pl-14 md:w-1/2 md:pl-0 ${right ? 'md:ml-auto md:pl-12' : 'md:pr-12 md:text-right'}`}
              initial={{ opacity: 0, x: right ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: .8 }}>
              <span className={`absolute top-2 grid h-4 w-4 place-items-center rounded-full border-2 border-gold bg-ivory left-[26px] ${right ? 'md:-left-2' : 'md:-right-2 md:left-auto'}`}>
                <span className="h-1.5 w-1.5 rounded-full bg-rose" />
              </span>
              <p className="font-hand text-2xl text-rose">{t.when}</p>
              <h3 className="font-display text-2xl font-semibold leading-snug">{t.title}</h3>
              <p className="mt-1 text-ink/70">{t.note}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
