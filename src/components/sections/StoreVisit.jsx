import { Navigation, Phone } from 'lucide-react'
import { company, directionsUrl, mapEmbedUrl } from '../../data/company'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'

/** Store address, directions and map. */
export function StoreVisit() {
  return (
    <section aria-labelledby="visit" className="bg-white py-[clamp(72px,9vw,128px)]">
      <Reveal className="shell">
        <div className="grid overflow-hidden rounded-panel border border-mist lg:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)]">
          <div className="on-dark bg-board p-8 text-white/85 sm:p-12">
            <h2 id="visit" className="text-3xl font-bold text-white">Visit the store</h2>
            <address className="lead mt-6 not-italic">{company.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <p className="mt-6">Please call before you travel to check that the store is open.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={directionsUrl} variant="light" icon={Navigation}>Get directions</Button>
              <Button href={company.phoneHref} variant="ghost" icon={Phone}>Call</Button>
            </div>
          </div>
          <div className="relative min-h-[380px] bg-mist lg:min-h-[500px]">
            <iframe title="Map showing the Choudhary Infocom Solution store address in New Rajendra Nagar, Raipur" src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
