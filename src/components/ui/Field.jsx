import { AnimatePresence, motion } from 'framer-motion'
import { CircleAlert } from 'lucide-react'

export function FieldError({ id, message }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.22 }} className="overflow-hidden text-[0.9375rem] text-danger"
        >
          <span className="flex items-center gap-1.5 pt-2"><CircleAlert size={16} className="shrink-0" aria-hidden="true" />{message}</span>
        </motion.p>
      )}
    </AnimatePresence>
  )
}

/** Labelled input, select (`options`) or textarea (`as="textarea"`), wired for errors. */
export function Field({ as: Tag = 'input', id, label, required, optional, error, options, placeholder, className = '', ...props }) {
  const Control = options ? 'select' : Tag
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block font-medium text-board">
        {label}{optional && <span className="font-normal text-slate"> (optional)</span>}
      </label>
      <Control
        id={id} className="input" aria-required={required || undefined} aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...(!options && { placeholder })} {...props}
      >
        {options ? [
          <option key="" value="">{placeholder}</option>,
          ...options.map((o) => <option key={o.id ?? o} value={o.id ?? o}>{o.title ?? o}</option>),
        ] : undefined}
      </Control>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  )
}
