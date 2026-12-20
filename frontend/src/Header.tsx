import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { profile, sections } from './portfolio'

export default function Header() {
  const [isOpen, setOpen] = useState(false)
  const [current, setCurrent] = useState('about')
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const anchors = sections.map(section => document.getElementById(section.toLowerCase())!)
    function markSection() {
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const visible = anchors.filter(section => section.getBoundingClientRect().top <= window.innerHeight * 0.3)
      // Short sections near the footer can share the same final scroll position.
      const target = anchors.find(section => '#' + section.id === window.location.hash)
      const atTarget = target && target.getBoundingClientRect().top >= 0
      setCurrent(atBottom ? (atTarget ? target.id : 'contact') : visible.at(-1)?.id ?? 'about')
    }
    markSection()
    window.addEventListener('scroll', markSection, { passive: true })
    window.addEventListener('resize', markSection)
    window.addEventListener('hashchange', markSection)
    return () => {
      window.removeEventListener('scroll', markSection)
      window.removeEventListener('resize', markSection)
      window.removeEventListener('hashchange', markSection)
    }
  }, [])

  return (
    <header className="site-header" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }} onKeyDown={event => {
      if (isOpen && event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }}>
      <div className="container header-inner">
        <button type="button" className="icon-button menu" ref={toggle}
          aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen}
          aria-controls="navigation" onClick={() => setOpen(!isOpen)}>
          <Icon name={isOpen ? 'close' : 'menu'} size={25} />
        </button>
        <nav id="navigation" aria-label="Main" className={isOpen ? 'is-open' : ''}>
          {sections.map(section => {
            const id = section.toLowerCase()
            return (
              <a key={id} href={'#' + id} aria-current={current === id ? 'location' : undefined}
                onClick={() => setOpen(false)}>{section}</a>
            )
          })}
        </nav>
        <a href={profile.resume} className="button resume" target="_blank" rel="noreferrer"
          aria-label="View Resume (PDF, opens in a new tab)" onClick={() => setOpen(false)}>
          Resume
        </a>
      </div>
    </header>
  )
}
