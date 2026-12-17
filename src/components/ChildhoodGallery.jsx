import { useState } from 'react'
import { childhood } from '../data/content'
import Polaroid from './Polaroid'
import SectionHeading from './SectionHeading'
import Lightbox from './Lightbox'
import { useVisit } from '../lib'
export default function ChildhoodGallery({ onVisit }) {
  const [i, setI] = useState(null)
  const ref = useVisit('childhood', onVisit)
  const tilts = [-3, 2, -2, 3, -1, 2]
  return (
    <section ref={ref} id="childhood" className="bg-dusk paper py-24">
      <SectionHeading sub="Tap any photo to open it">{childhood.heading}</SectionHeading>
      <div className="mx-auto grid max-w-5xl gap-12 px-8 sm:grid-cols-2 lg:grid-cols-3 lg:items-start">
        {childhood.photos.map((p, n) => <Polaroid key={p.src + n} {...p} tilt={tilts[n % 6]} onClick={() => setI(n)} />)}
      </div>
      <Lightbox photos={childhood.photos} index={i} setIndex={setI} />
    </section>
  )
}
