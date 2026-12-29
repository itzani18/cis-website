import { images } from '../../data/images'
import { Photo } from '../ui/Photo'
import { Reveal } from '../ui/Reveal'

const shots = ['benchRepair', 'cardFitting', 'serverRepair', 'deskPrinter', 'laptopRepair', 'rackHands', 'openTower', 'rackCheck']

/** A slowly moving row of work photographs. Stock images, and labelled as such. */
export function PhotoStrip() {
  return (
    <section aria-labelledby="bench" className="section bg-white">
      <Reveal className="shell mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 id="bench" className="h-section">Screws, boards, toner and cables</h2>
        <p className="lead max-w-[40ch]">The everyday work of keeping computers, printers and servers running.</p>
      </Reveal>
      <div className="strip">
        <div className="strip-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined} className={`flex shrink-0 gap-4 pr-4 ${copy ? 'strip-copy' : ''}`}>
              {shots.map((name) => (
                <li key={name} className="h-56 w-72 shrink-0 overflow-hidden rounded-card sm:h-72 sm:w-[400px]">
                  <Photo image={images[name]} sizes="400px" className="transition-transform duration-700 ease-out-soft hover:scale-110" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <p className="shell mt-4 text-sm text-slate">Representative photographs, not taken at the CIS store.</p>
    </section>
  )
}
