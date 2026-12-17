import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Opening from './components/Opening'
import Petals from './components/Petals'
import MusicPlayer from './components/MusicPlayer'
import Story from './components/Story'
import ChildhoodGallery from './components/ChildhoodGallery'
import RecentGallery from './components/RecentGallery'
import Timeline from './components/Timeline'
import Letter from './components/Letter'
import Cake from './components/Cake'
import Finale from './components/Finale'
import { finale, site } from './data/content'

const REQUIRED = ['story', 'childhood', 'recent', 'timeline', 'letter-seen', 'letter-opened', 'cake-seen', 'secret']
export default function App() {
  const [entered, setEntered] = useState(false)
  const [seen, setSeen] = useState(new Set())
  const [showFinale, setShowFinale] = useState(false)
  const mark = useCallback(id => setSeen(s => (s.has(id) ? s : new Set(s).add(id))), [])
  const done = REQUIRED.every(r => seen.has(r))
  const progress = REQUIRED.filter(r => seen.has(r)).length / REQUIRED.length
  return (
    <>
      <AnimatePresence>{!entered && <Opening onOpen={() => setEntered(true)} />}</AnimatePresence>
      {entered && (
        <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4 }}>
          <Petals />
          <MusicPlayer />
          <div className="fixed left-0 top-0 z-[55] h-0.5 bg-gradient-to-r from-gold to-rose transition-all duration-700" style={{ width: `${progress * 100}%` }} />
          <header className="bg-sunset grid min-h-[70vh] place-items-center px-6 text-center">
            <div>
              <motion.p className="font-hand text-3xl text-rose" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .6, duration: 1.2 }}>for {site.name}</motion.p>
              <motion.h1 className="gold-text mt-3 font-display text-5xl font-semibold leading-tight sm:text-7xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1.4 }}>{site.title}</motion.h1>
              <motion.p className="mt-10 text-sm text-ink/50" animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>scroll slowly ↓</motion.p>
            </div>
          </header>
          <Story onVisit={mark} />
          <ChildhoodGallery onVisit={mark} />
          <RecentGallery onVisit={mark} />
          <Timeline onVisit={mark} />
          <Letter onVisit={mark} onOpened={() => mark('letter-opened')} />
          <Cake onVisit={mark} onSecret={() => mark('secret')} />
          <section className="bg-dusk px-6 py-24 text-center">
            {done ? (
              <motion.button initial={{ scale: .8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={() => setShowFinale(true)}
                className="rounded-full bg-gradient-to-r from-gold to-rose px-8 py-4 font-display text-2xl text-ivory shadow-xl">{finale.button}</motion.button>
            ) : (
              <p className="font-hand text-2xl text-ink/70">There's one last surprise waiting… visit every part of this gift, open the letter and reveal the secret message to unlock it. 🔒</p>
            )}
          </section>
        </motion.main>
      )}
      <AnimatePresence>{showFinale && <Finale onClose={() => setShowFinale(false)} />}</AnimatePresence>
    </>
  )
}
