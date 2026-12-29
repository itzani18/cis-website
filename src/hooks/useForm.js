import { useRef, useState } from 'react'
import { buildPayload, submitEnquiry } from '../lib/enquiry'

/**
 * Validation and submission state shared by every form.
 * `validate(values)` returns { field: message } in field order.
 * `toFields(values)` lists what gets delivered.
 */
export function useForm({ type, initial, validate, toFields }) {
  const formRef = useRef(null)
  const [values, setValues] = useState(initial)
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | demo | error
  const [payload, setPayload] = useState(null)
  const [enquiryId, setEnquiryId] = useState('')

  const allErrors = validate(values)
  const errors = Object.fromEntries(Object.entries(allErrors).filter(([k, m]) => m && touched[k]))

  const setValue = (name, value) => setValues((v) => ({ ...v, [name]: value }))

  const bind = (name) => ({
    id: name,
    name,
    value: values[name],
    error: errors[name],
    onChange: (e) => setValue(name, e.target.value),
    // Leaving an untouched empty field is not an error yet.
    onBlur: () => values[name] && setTouched((t) => ({ ...t, [name]: true })),
  })

  const onSubmit = async (e) => {
    e.preventDefault()
    const invalid = Object.keys(allErrors).filter((k) => allErrors[k])
    setTouched(Object.fromEntries(Object.keys(allErrors).map((k) => [k, true])))
    if (invalid.length) {
      formRef.current?.querySelector(`[data-field="${invalid[0]}"], [name="${invalid[0]}"]`)?.focus()
      return
    }
    const next = buildPayload(type, toFields(values), formRef.current?.elements.website?.value)
    setPayload(next)
    setStatus('sending')
    try {
      const result = await submitEnquiry(next)
      setEnquiryId(result.id ?? '')
      setStatus(result.status)
    } catch {
      setStatus('error')
    }
  }

  const edit = () => setStatus('idle')
  const reset = () => {
    setValues(initial)
    setTouched({})
    setStatus('idle')
  }

  return { formRef, values, errors, status, payload, enquiryId, setValue, bind, onSubmit, reset, edit }
}
