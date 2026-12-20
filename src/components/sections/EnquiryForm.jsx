import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useForm } from '../../hooks/useForm'
import { validEmail, validName, validPhone } from '../../lib/validators'
import { customerTypes, enquiryTopics, topicTitle } from '../../data/catalogue'
import { Field } from '../ui/Field'
import { FormShell } from '../ui/FormShell'

const validate = (v) => ({
  name: validName(v.name),
  phone: validPhone(v.phone),
  email: validEmail(v.email),
  message: v.message.trim().length < 10 ? 'Add a short description of what you need.' : '',
})

const toFields = (v) => [
  { key: 'topic', label: 'Enquiry about', value: topicTitle(v.topic) },
  { key: 'name', label: 'Name', value: v.name.trim() },
  { key: 'phone', label: 'Phone', value: v.phone.trim() },
  { key: 'email', label: 'Email', value: v.email.trim() },
  { key: 'organisation', label: 'Organisation', value: v.organisation.trim() },
  { key: 'customerType', label: 'Customer type', value: v.customerType },
  { key: 'message', label: 'Requirement', value: v.message.trim() },
]

export function EnquiryForm() {
  const [params] = useSearchParams()
  const wanted = params.get('topic')
  const topic = enquiryTopics.some((t) => t.id === wanted) ? wanted : ''
  const form = useForm({
    type: 'Website enquiry',
    initial: { topic, name: '', phone: '', email: '', organisation: '', customerType: '', message: '' },
    validate, toFields,
  })
  const { bind, setValue } = form
  useEffect(() => { if (topic) setValue('topic', topic) }, [topic]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <FormShell form={form} submitLabel="Submit enquiry">
      <div className="grid gap-5 md:grid-cols-2">
        <Field {...bind('topic')} label="What is this about?" options={enquiryTopics} placeholder="General enquiry" className="md:col-span-2" />
        <Field {...bind('name')} label="Your name" required autoComplete="name" />
        <Field {...bind('phone')} label="Phone number" required type="tel" inputMode="tel" autoComplete="tel" />
        <Field {...bind('email')} label="Email" optional type="email" autoComplete="email" />
        <Field {...bind('organisation')} label="Organisation" optional autoComplete="organization" />
        <Field {...bind('customerType')} label="Customer type" optional options={customerTypes} placeholder="Choose one" className="md:col-span-2" />
        <Field {...bind('message')} label="What do you need?" required as="textarea" rows={5} placeholder="For example: 5 desktops for a new office, or a printer that has stopped working" className="md:col-span-2" />
      </div>
    </FormShell>
  )
}
