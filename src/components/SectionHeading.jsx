import { motion } from 'framer-motion'
export default function SectionHeading({ children, sub }) {
  return (
    <motion.div className="mx-auto mb-12 max-w-2xl px-6 text-center" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .9 }}>
      <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">{children}</h2>
      <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
      {sub && <p className="mt-4 font-hand text-2xl text-ink/70">{sub}</p>}
    </motion.div>
  )
}
