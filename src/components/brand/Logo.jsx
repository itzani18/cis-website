/**
 * CIS lettermark: each letter is a circuit trace with 45° bends,
 * and the dot of the "I" is a gold contact point.
 */
export function LogoMark({ light = false, className = 'h-10 w-auto', ...props }) {
  const main = light ? '#FFFFFF' : '#0e2a20'
  const second = light ? '#9ccfb7' : '#146c4b'
  return (
    <svg viewBox="0 0 88 48" fill="none" className={className} aria-hidden="true" {...props}>
      <g strokeWidth="8.5" strokeLinejoin="miter">
        <path d="M32 8.25H15.5L6.25 17.5v13l9.25 9.25H32" stroke={main} />
        <path d="M43.5 20.5V44" stroke={main} />
        <path d="M82 8.25H64.5L58.75 14v4l5.75 5.75h10.5L80.75 29.5v4.5L75 39.75H55" stroke={second} />
      </g>
      <circle cx="43.5" cy="9.25" r="5.25" fill="#e2a23b" />
    </svg>
  )
}

export function Logo({ light = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark light={light} className="h-9 w-auto shrink-0 sm:h-10" />
      <span className={`h-8 w-px ${light ? 'bg-white/25' : 'bg-board/15'}`} aria-hidden="true" />
      <span className={`font-display leading-none ${light ? 'text-white' : 'text-board'}`}>
        <span className="block text-[15px] font-extrabold tracking-[0.075em] sm:text-base">CHOUDHARY</span>
        <span className={`mt-[5px] block text-[9.5px] font-bold tracking-[0.098em] sm:text-[10.2px] ${light ? 'text-[#9ccfb7]' : 'text-pine'}`}>
          INFOCOM SOLUTION
        </span>
      </span>
    </span>
  )
}
