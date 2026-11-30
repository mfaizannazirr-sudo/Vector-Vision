
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu,
  X,
  House,
  Users,
  Printer,
  BriefcaseBusiness,
  ContactRound,
  Sparkles
} from 'lucide-react'

import logo from '../assets/logo.png'
import { NAV } from '../data'

const getNavIcon = (name) => {
  const label = name.toLowerCase()

  if (label.includes('home')) return House
  if (label.includes('about')) return Users
  if (label.includes('service')) return Printer
  if (label.includes('work') || label.includes('portfolio')) return BriefcaseBusiness
  if (label.includes('contact')) return ContactRound

  return Sparkles
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled || open
          ? 'bg-ink/85 backdrop-blur-xl border-b border-line'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="wrap flex h-20 items-center justify-between"
        aria-label="Main"
      >
        {/* Logo */}
        <a href="#home" aria-label="Vector Vision home">
          <img
            src={logo}
            alt="Vector Vision logo"
            className="h-14 w-auto"
          />
        </a>

        {/* Desktop Navigation */}
        <ul
          onMouseLeave={() => setHovered(null)}
          className="hidden items-center gap-3 text-sm text-mute lg:flex"
        >
          {NAV.map(([n, h]) => {
            const Icon = getNavIcon(n)
            const isHovered = hovered === h

            return (
              <li key={h} className="w-24 shrink-0">
                <a
                  href={h}
                  onMouseEnter={() => setHovered(h)}
                  onFocus={() => setHovered(h)}
                  onBlur={() => setHovered(null)}
                  aria-label={n}
                  className="relative flex h-11 w-full items-center justify-center rounded-full"
                >
                  <AnimatePresence initial={false}>
                    {isHovered ? (
                      <motion.span
                        key="icon"
                        initial={{
                          opacity: 0,
                          scale: 0.2,
                          rotate: -90,
                          y: 8
                        }}
                        animate={{
                          opacity: 1,
                          scale: 1,
                          rotate: 0,
                          y: 0
                        }}
                        exit={{
                          opacity: 0,
                          scale: 0.5,
                          rotate: 45
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 650,
                          damping: 15,
                          mass: 0.6
                        }}
                        className="absolute flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#188CC0] to-[#6D66FF] text-white shadow-[0_0_20px_rgba(109,102,255,0.55)]"
                      >
                        <Icon size={19} strokeWidth={2.5} />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="text"
                        initial={{
                          opacity: 0,
                          y: 3
                        }}
                        animate={{
                          opacity: 1,
                          y: 0
                        }}
                        exit={{
                          opacity: 0,
                          y: -3
                        }}
                        transition={{
                          duration: 0.10,
                          ease: 'easeOut'
                        }}
                        className="absolute inset-0 flex items-center justify-center whitespace-nowrap font-medium text-white"
                      >
                        {n}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </a>
              </li>
            )
          })}
        </ul>

        {/* Get a Quote Button */}
        <a
          href="#contact"
          className="btn-primary hidden lg:inline-flex"
        >
          Get a Quote
        </a>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div className="border-t border-line bg-ink/95 lg:hidden">
          <ul className="wrap flex flex-col gap-1 py-4">
            {NAV.map(([n, h]) => (
              <li key={h}>
                <a
                  href={h}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-lg hover:bg-card"
                >
                  {n}
                </a>
              </li>
            ))}

            <li className="pt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Get a Quote
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
