import { useEffect, useState, useRef } from 'react'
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

// Liquid glass: light follows the pointer across the button
const moveGlow = (e) => {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
  el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
}

const resetGlow = (e) => {
  e.currentTarget.style.removeProperty('--mx')
  e.currentTarget.style.removeProperty('--my')
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)
  const [activeSection, setActiveSection] = useState('#home')

  const clickedSection = useRef(null)
  const scrollTimeout = useRef(null)
  const activeRef = useRef('#home')

  useEffect(() => {
    const updateActiveSection = () => {
      setScrolled(window.scrollY > 24)

      // Do not override the clicked item during smooth scrolling
      if (clickedSection.current) return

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

      if (activeRef.current !== current) {
        activeRef.current = current
        setActiveSection(current)
      }
    }

    updateActiveSection()

    window.addEventListener('scroll', updateActiveSection, {
      passive: true
    })

    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)

      if (scrollTimeout.current) {
        window.clearTimeout(scrollTimeout.current)
      }
    }
  }, [])

  const handleNavClick = (href) => {
    // Immediately highlight clicked navigation item
    activeRef.current = href
    setActiveSection(href)

    // Lock scroll detection until scrolling finishes
    clickedSection.current = href

    if (scrollTimeout.current) {
      window.clearTimeout(scrollTimeout.current)
    }

    const target = document.querySelector(href)

    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }

    // Wait for smooth scrolling to finish
    const checkScrollEnd = () => {
      if (!clickedSection.current) return

      if (scrollTimeout.current) {
        window.clearTimeout(scrollTimeout.current)
      }

      scrollTimeout.current = window.setTimeout(() => {
        clickedSection.current = null

        let current = '#home'

        NAV.forEach(([name, sectionHref]) => {
          const section = document.querySelector(sectionHref)

          if (section) {
            const position = section.getBoundingClientRect()

            if (position.top <= window.innerHeight * 0.4) {
              current = sectionHref
            }
          }
        })

        activeRef.current = current
        setActiveSection(current)
      }, 180)
    }

    // Reset the completion check as scrolling progresses
    const onScroll = () => {
      if (clickedSection.current) {
        checkScrollEnd()
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    // Clean up the temporary listener when scrolling settles
    const cleanup = () => {
      window.removeEventListener('scroll', onScroll)
    }

    window.setTimeout(cleanup, 3000)
  }

  return (
    <>
      {/* Desktop Navbar */}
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
            {NAV.map(([name, href]) => {
              const Icon = getNavIcon(name)
              const isHovered = hovered === href

              return (
                <li key={href} className="w-24 shrink-0">
                  <a
                    href={href}
                    onMouseEnter={() => setHovered(href)}
                    onFocus={() => setHovered(href)}
                    onBlur={() => setHovered(null)}
                    aria-label={name}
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
                          {name}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Desktop Quote Button (liquid glass) */}
          <a
            href="#contact"
            onPointerMove={moveGlow}
            onPointerLeave={resetGlow}
            className="lg-btn hidden lg:inline-flex"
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
                  onClick={(event) => {
                    event.preventDefault()
                    handleNavClick(href)
                  }}
                  className="relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl py-2"
                >
                  {/* Active Background */}
                  {isActive && (
                    <motion.span
                      layoutId="mobileNavActive"
                      className="absolute inset-x-1 inset-y-0 rounded-xl bg-gradient-to-br from-[#188CC0]/20 to-[#6D66FF]/20"
                      transition={{
                        type: 'spring',
                        stiffness: 500,
                        damping: 35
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
                      stiffness: 500,
                      damping: 25
                    }}
                    className={`relative z-10 flex items-center justify-center ${
                      isActive ? 'text-[#8E8AFF]' : 'text-gray-400'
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

                  {/* Active Indicator */}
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