
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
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
  const [hovered, setHovered] = useState(null)
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)

      let current = '#home'

      NAV.forEach(([name, href]) => {
        const section = document.querySelector(href)

        if (section) {
          const position = section.getBoundingClientRect()

          if (position.top <= window.innerHeight * 0.4) {
            current = href
          }
        }
      })

      setActiveSection(current)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
          scrolled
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
                          initial={{ opacity: 0, y: 3 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -3 }}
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

          {/* Desktop Quote Button */}
          <a
            href="#contact"
            className="btn-primary hidden lg:inline-flex"
          >
            Get a Quote
          </a>
        </nav>
      </header>

      {/* Mobile Floating Bottom Navbar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-4 left-3 right-3 z-[60] lg:hidden"
      >
        <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#101522]/90 px-1 py-2 shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
          <div className="grid grid-cols-5 items-center">
            {NAV.map(([name, href]) => {
              const Icon = getNavIcon(name)
              const isActive = activeSection === href

              return (
                <a
                  key={href}
                  href={href}
                  aria-label={name}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setActiveSection(href)}
                  className="relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl py-2"
                >
                  {/* Active Background */}
                  {isActive && (
                    <motion.span
                      layoutId="mobileNavActive"
                      className="absolute inset-x-1 inset-y-0 rounded-xl bg-gradient-to-br from-[#188CC0]/20 to-[#6D66FF]/20"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30
                      }}
                    />
                  )}

                  {/* Icon */}
                  <motion.span
                    animate={{
                      scale: isActive ? 1.12 : 1,
                      y: isActive ? -1 : 0
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 400,
                      damping: 18
                    }}
                    className={`relative z-10 flex items-center justify-center ${
                      isActive
                        ? 'text-[#8E8AFF]'
                        : 'text-gray-400'
                    }`}
                  >
                    <Icon
                      size={21}
                      strokeWidth={isActive ? 2.5 : 1.8}
                    />
                  </motion.span>

                  {/* Label */}
                  <span
                    className={`relative z-10 whitespace-nowrap text-[10px] font-medium ${
                      isActive
                        ? 'bg-gradient-to-r from-[#188CC0] to-[#6D66FF] bg-clip-text text-transparent'
                        : 'text-gray-400'
                    }`}
                  >
                    {name}
                  </span>

                  {/* Active Dot */}
                  {isActive && (
                    <motion.span
                      layoutId="mobileNavDot"
                      className="absolute -bottom-0.5 h-0.5 w-5 rounded-full bg-gradient-to-r from-[#188CC0] to-[#6D66FF]"
                    />
                  )}
                </a>
              )
            })}
          </div>
        </div>
      </nav>
    </>
  )
}
