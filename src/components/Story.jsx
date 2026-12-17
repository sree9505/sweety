import { story } from '../data/content'
import Polaroid from './Polaroid'
import SectionHeading from './SectionHeading'
export default function Story({ onVisit }) {
  const ref = useVisitRef('story', onVisit)
  return (
    <section ref={ref} id="story" className="bg-sunset paper relative py-24">
      <div className="absolute right-6 top-16 h-24 w-24 rounded-full bg-champagne/80 blur-2xl" />
      <SectionHeading>{story.heading}</SectionHeading>
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 md:grid-cols-2">
        <p className="font-display text-xl leading-9 sm:text-2xl sm:leading-10">{story.text}</p>
        <div className="relative mx-auto grid w-full max-w-sm gap-10">
          {story.photos.map((p, i) => <Polaroid key={i} {...p} className={i ? 'ml-10' : 'mr-10'} />)}
        </div>
      </div>
    </section>
  )
}
import { useVisit as useVisitRef } from '../lib'
