import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/site'
import useActiveSection from '../hooks/useActiveSection'
import { scrollToId } from '../scrollToId'

export default function Navbar() {
  const ids = useMemo(() => navLinks.map((link) => link.id), [])
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const goTo = (id) => {
    setOpen(false)
    document.body.style.overflow = ''
    if (window.location.hash !== `#${id}`) {
      window.location.hash = id
    }
    requestAnimationFrame(() => {
      scrollToId(id)
    })
  }

  return (
    <header className="fixed inset-x-0 top-3 z-50">
      <nav
        className={`section-shell flex h-14 items-center justify-between rounded-full border px-4 backdrop-blur-xl transition duration-300 ${
          scrolled || open
            ? 'border-accent/25 bg-[#080810]/82 shadow-[0_12px_40px_rgba(0,0,0,0.35)]'
            : 'border-white/10 bg-[#0c0c18]/55 shadow-[0_10px_30px_rgba(0,0,0,0.18)]'
        }`}
        aria-label="Primary"
      >
        <a
          href="#home"
          className="font-display text-xl font-bold tracking-[-0.03em] text-white"
          onClick={(event) => {
            event.preventDefault()
            goTo('home')
          }}
        >
          KS<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-accent/18 text-white shadow-[0_0_18px_rgba(155,92,255,0.22)]'
                      : 'text-muted hover:bg-white/5 hover:text-accent-soft'
                  }`}
                  onClick={(event) => {
                    event.preventDefault()
                    goTo(link.id)
                  }}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="section-shell mt-2 rounded-3xl border border-white/10 bg-[#080810]/95 p-3 shadow-[0_18px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`block rounded-2xl px-4 py-3 text-base ${
                      active === link.id ? 'bg-accent/15 text-white' : 'text-muted'
                    }`}
                    onClick={(event) => {
                      event.preventDefault()
                      goTo(link.id)
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
