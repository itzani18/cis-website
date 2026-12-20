import { company } from '../data/company'

export const whatsappUrl = (message = `Hello ${company.name}, I would like to make an enquiry.`) =>
  `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`

/** Opens the contact form with the topic already selected. */
export const enquiryPath = (topicId) => `/contact?topic=${topicId}#enquiry`
