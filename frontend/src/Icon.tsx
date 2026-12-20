const icons = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  upRight: <path d="M5 19 19 5M6 5h13v13" />,
  down: <path d="M12 3v17m-7-7 7 7 7-7" />,
  up: <path d="M12 21V4m-7 7 7-7 7 7" />,
  mail: <><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m3 6 9 7 9-7" /></>,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.7" /></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="m5 5 14 14M5 19 19 5" />,
  check: <path d="m4 12 5 5L20 6" />,
  copy: <><rect x="8" y="8" width="13" height="13" rx="2.5" /><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" /></>,
  education: <path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6q6 5 12 0v-6m4-2v7" />,
  github: <path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.55v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.16.08 1.76 1.18 1.76 1.18 1.02 1.77 2.7 1.26 3.36.97.1-.74.4-1.26.73-1.54-2.56-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.1-.12-.28-.52-1.46.11-3.04 0 0 .98-.31 3.17 1.18a11.1 11.1 0 0 1 5.78 0c2.19-1.49 3.16-1.18 3.16-1.18.64 1.58.24 2.76.12 3.05a4.45 4.45 0 0 1 1.19 3.09c0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.14c0 .3.2.65.79.55A11.5 11.5 0 0 0 12 .8Z" />,
  linkedin: <path fill="currentColor" stroke="none" fillRule="evenodd" d="M3.3 1.5h17.4c1 0 1.8.8 1.8 1.8v17.4c0 1-.8 1.8-1.8 1.8H3.3c-1 0-1.8-.8-1.8-1.8V3.3c0-1 .8-1.8 1.8-1.8ZM4.5 9.2V19.5h3.1V9.2ZM6 4.2a1.83 1.83 0 1 0 .1 3.66A1.83 1.83 0 1 0 6 4.2Zm3.9 5v10.3H13v-5.1c0-1.35.27-2.65 1.93-2.65s1.69 1.54 1.69 2.76v5h3.12v-5.65c0-2.77-.6-4.89-3.83-4.89-1.54 0-2.57.84-3 1.63h-.04V9.2Z" />,
}

export default function Icon({ name, size = 20 }: { name: keyof typeof icons, size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}
