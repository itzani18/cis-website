import { Minus, Plus } from 'lucide-react'
import { useForm } from '../../hooks/useForm'
import { validName, validPhone } from '../../lib/validators'
import { customerTypes } from '../../data/catalogue'
import { Field, FieldError } from '../ui/Field'
import { FormShell } from '../ui/FormShell'

const equipment = [
  { key: 'computers', label: 'Desktops and laptops' },
  { key: 'printers', label: 'Printers and scanners' },
  { key: 'servers', label: 'Servers and workstations' },
  { key: 'network', label: 'Networking devices' },
]
const plans = ['Preventive and breakdown', 'Preventive only', 'Breakdown only', 'Not sure yet']
const MAX = 9999

const initial = { computers: 0, printers: 0, servers: 0, network: 0, plan: plans[0], quoteName: '', quotePhone: '', quoteOrg: '', quoteType: '', quoteNotes: '' }

const validate = (v) => ({
  equipment: equipment.some((e) => v[e.key] > 0) ? '' : 'Add at least one item so the quotation can be prepared.',
  quoteName: validName(v.quoteName),
  quotePhone: validPhone(v.quotePhone),
})

const toFields = (v) => [
  ...equipment.map(({ key, label }) => ({ key, label, value: v[key] ? String(v[key]) : '' })),
  { key: 'plan', label: 'Maintenance needed', value: v.plan },
  { key: 'name', label: 'Name', value: v.quoteName.trim() },
  { key: 'phone', label: 'Phone', value: v.quotePhone.trim() },
  { key: 'organisation', label: 'Organisation', value: v.quoteOrg.trim() },
  { key: 'customerType', label: 'Customer type', value: v.quoteType },
  { key: 'notes', label: 'Notes', value: v.quoteNotes.trim() },
]

function Stepper({ label, value, onChange, field }) {
  const set = (n) => onChange(Math.min(MAX, Math.max(0, n || 0)))
  const btn = 'grid size-11 place-items-center rounded-[10px] text-board transition-[background-color,scale] hover:bg-mist active:scale-90 disabled:opacity-35 disabled:hover:bg-transparent'
  return (
    <div className={`flex items-center justify-between gap-3 rounded-xl border py-2 pr-2 pl-4 transition-colors duration-300 ${value > 0 ? 'border-pine bg-pine/5' : 'border-[#bfcac2]'}`}>
      <label htmlFor={`qty-${field}`} className="leading-snug font-medium text-board">{label}</label>
      <div className="flex shrink-0 items-center">
        <button type="button" className={btn} disabled={value === 0} onClick={() => set(value - 1)} aria-label={`Fewer: ${label}`}><Minus size={18} aria-hidden="true" /></button>
        <input
          id={`qty-${field}`} data-field={field === 'computers' ? 'equipment' : undefined} inputMode="numeric" value={value}
          onFocus={(e) => e.target.select()} onChange={(e) => set(parseInt(e.target.value.replace(/\D/g, ''), 10))}
          className="h-11 w-12 rounded-md bg-transparent text-center font-display text-lg font-bold text-board tabular-nums"
        />
        <button type="button" className={btn} onClick={() => set(value + 1)} aria-label={`More: ${label}`}><Plus size={18} aria-hidden="true" /></button>
      </div>
    </div>
  )
}

export function QuoteForm() {
  const form = useForm({ type: 'AMC quotation request', initial, validate, toFields })
  const { values, setValue, bind, errors } = form
  return (
    <FormShell form={form} submitLabel="Request quotation">
      <fieldset aria-describedby={errors.equipment ? 'equipment-error' : undefined}>
        <legend className="mb-3 font-display text-lg font-bold text-board">What needs to be covered?</legend>
        <div className="grid gap-3 md:grid-cols-2">
          {equipment.map(({ key, label }) => <Stepper key={key} field={key} label={label} value={values[key]} onChange={(n) => setValue(key, n)} />)}
        </div>
        <FieldError id="equipment-error" message={errors.equipment} />
      </fieldset>
      <fieldset className="mt-8">
        <legend className="mb-3 font-display text-lg font-bold text-board">Which maintenance do you need?</legend>
        <div className="flex flex-wrap gap-2.5">
          {plans.map((p) => (
            <label key={p} className="flex min-h-11 cursor-pointer items-center rounded-xl border border-[#bfcac2] px-4 font-medium text-board transition-colors duration-300 hover:border-pine has-checked:border-board has-checked:bg-board has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-pine">
              <input type="radio" name="plan" value={p} checked={values.plan === p} onChange={() => setValue('plan', p)} className="sr-only" />{p}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-8">
        <legend className="mb-3 font-display text-lg font-bold text-board">Who should we reply to?</legend>
        <div className="grid gap-5 md:grid-cols-2">
          <Field {...bind('quoteName')} label="Your name" required autoComplete="name" />
          <Field {...bind('quotePhone')} label="Phone number" required type="tel" inputMode="tel" autoComplete="tel" />
          <Field {...bind('quoteOrg')} label="Organisation" optional autoComplete="organization" />
          <Field {...bind('quoteType')} label="Customer type" optional options={customerTypes} placeholder="Choose one" />
          <Field {...bind('quoteNotes')} label="Anything else we should know" optional as="textarea" rows={3} className="md:col-span-2" />
        </div>
      </fieldset>
    </FormShell>
  )
}
