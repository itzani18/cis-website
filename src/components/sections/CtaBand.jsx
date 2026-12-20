import { Reveal } from '../ui/Reveal'
import { PanelTrace } from '../brand/Trace'

/** Closing call to action. Pass buttons as children. */
export function CtaBand({ title, text, children }) {
  return (
    <section className="shell pb-[clamp(72px,9vw,128px)]">
      <Reveal className="on-dark relative overflow-hidden rounded-panel bg-steel px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
        <PanelTrace className="opacity-40 lg:opacity-100" />
        <div className="relative max-w-[36rem]">
          <h2 className="h-section text-white">{title}</h2>
          <p className="lead mt-4 text-white/90">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">{children}</div>
        </div>
      </Reveal>
    </section>
  )
}
