export function Icon({ name, size = 18 }) {
  const svg = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }
  if (name === 'search') {
    return (
      <svg {...svg}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    )
  }
  if (name === 'close') {
    return (
      <svg {...svg}>
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    )
  }
  if (name === 'sun') {
    return (
      <svg {...svg}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    )
  }
  if (name === 'moon') {
    return (
      <svg {...svg}>
        <path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z" />
      </svg>
    )
  }
  if (name === 'layers') {
    return (
      <svg {...svg}>
        <path d="m12 3 9 5-9 5-9-5 9-5z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 17 9 5 9-5" />
      </svg>
    )
  }
  if (name === 'quiz') {
    return (
      <svg {...svg}>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9a2.5 2.5 0 1 1 3.2 2.4c-.8.3-1.2.9-1.2 1.6V14" />
        <path d="M12 17h.01" />
      </svg>
    )
  }
  if (name === 'book') {
    return (
      <svg {...svg}>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 8H20" />
      </svg>
    )
  }
  return (
    <svg {...svg}>
      <path d="M4 18c2-4 4-8 8-8s4 6 8 2" />
      <path d="M15 8h5V3" />
    </svg>
  )
}
