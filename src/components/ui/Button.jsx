import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

/** Renders a router link (`to`), an anchor (`href`) or a button, with one look and one set of states. */
export function Button({ to, href, variant = 'primary', size, arrow = false, icon: Icon, className = '', children, ...props }) {
  const cls = `btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${className}`
  const inner = (
    <>
      {Icon && <Icon size={19} className="shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {arrow && <ArrowRight size={18} className="arrow shrink-0" aria-hidden="true" />}
    </>
  )
  if (to) return <Link to={to} className={cls} {...props}>{inner}</Link>
  if (href) {
    const external = href.startsWith('http')
    return <a href={href} className={cls} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...props}>{inner}</a>
  }
  return <button type="button" className={cls} {...props}>{inner}</button>
}

export function TextLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`link ${className}`}>
      {children}
      <ArrowRight size={17} className="arrow" aria-hidden="true" />
    </Link>
  )
}
