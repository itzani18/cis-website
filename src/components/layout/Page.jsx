import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { company } from '../../data/company'

/** Sets per-page metadata and handles in-page targets such as /contact#enquiry. */
export function Page({ title, description, children }) {
  const { hash, key } = useLocation()
  const mounted = useRef(false)

  useEffect(() => {
    const full = `${title} | ${company.name}`
    document.title = full
    const set = (selector, value) => document.head.querySelector(selector)?.setAttribute('content', value)
    set('meta[name="description"]', description)
    set('meta[property="og:title"]', full)
    set('meta[property="og:description"]', description)
  }, [title, description])

  useEffect(() => {
    const arriving = !mounted.current
    if (!hash) {
      // Choosing the link of the page you are already on returns you to its top.
      if (!arriving) window.scrollTo({ top: 0 })
      return
    }
    // Arriving from another page or a direct link lands straight on the target; in-page links glide.
    const timer = setTimeout(
      () => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: arriving ? 'instant' : 'auto' }),
      arriving ? 120 : 0,
    )
    return () => clearTimeout(timer)
  }, [hash, key])

  // Runs after the effect above, so that it can tell arriving from moving within the page.
  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])

  return children
}
