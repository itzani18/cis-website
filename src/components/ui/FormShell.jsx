import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleCheck, Info, LoaderCircle, Phone } from 'lucide-react'
import { company } from '../../data/company'
import { enquiryAsMessage, isDeliveryConfigured } from '../../lib/enquiry'
import { ease } from '../../lib/motion'
import { whatsappUrl } from '../../lib/links'
import { Button } from './Button'
import { WhatsAppIcon } from './WhatsAppIcon'

const copy = {
  demo: {
    title: 'Your details are ready, but not sent yet',
    text: 'Online form delivery is not connected on this demo website, so CIS has not received this enquiry. Send the same details on WhatsApp, or call the store.',
  },
  error: {
    title: 'Your enquiry could not be sent',
    text: 'The enquiry system could not be reached. Send the same details on WhatsApp, or call the store.',
  },
  sent: { title: 'Enquiry sent', text: 'Thank you. CIS has received your details.' },
}

function Result({ form }) {
  const { status, payload, edit, reset } = form
  const ref = useRef(null)
  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
    ref.current?.scrollIntoView({ block: 'center' })
  }, [])
  const sent = status === 'sent'
  const Icon = sent ? CircleCheck : Info
  return (
    <div ref={ref} tabIndex={-1} role="status" className="outline-none">
      <Icon size={40} strokeWidth={1.5} className="text-steel" aria-hidden="true" />
      <h3 className="mt-5 text-2xl font-bold">{copy[status].title}</h3>
      <p className="mt-3 max-w-[56ch]">{copy[status].text}</p>
      <dl className="mt-7 divide-y divide-mist border-y border-mist">
        {payload.fields.map((f) => (
          <div key={f.key} className="grid gap-x-6 py-3 sm:grid-cols-[180px_minmax(0,1fr)]">
            <dt className="text-slate">{f.label}</dt>
            <dd className="font-medium break-words whitespace-pre-line text-navy">{f.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex flex-wrap gap-3">
        {sent ? (
          <Button variant="outline" onClick={reset}>Make another enquiry</Button>
        ) : (
          <>
            <Button href={whatsappUrl(enquiryAsMessage(payload))} icon={WhatsAppIcon}>Send on WhatsApp</Button>
            <Button variant="outline" href={company.phoneHref} icon={Phone}>Call CIS</Button>
            <button type="button" onClick={edit} className="link px-2">Edit details</button>
          </>
        )}
      </div>
    </div>
  )
}

const Spinner = (props) => <LoaderCircle {...props} className="animate-spin" />

/** Swaps between a form and its honest outcome. */
export function FormShell({ form, submitLabel, children }) {
  const done = ['demo', 'sent', 'error'].includes(form.status)
  const sending = form.status === 'sending'
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={done ? 'result' : 'form'}
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.35, ease }}
      >
        {done ? <Result form={form} /> : (
          <form ref={form.formRef} onSubmit={form.onSubmit} noValidate>
            {children}
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button type="submit" arrow={!sending} icon={sending ? Spinner : undefined} disabled={sending} className="shrink-0">
                {sending ? 'Sending' : submitLabel}
              </Button>
              {!isDeliveryConfigured && (
                <p className="max-w-[42ch] text-[0.9375rem] leading-normal text-slate">Demo form: you will review your details, then send them on WhatsApp.</p>
              )}
            </div>
          </form>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
