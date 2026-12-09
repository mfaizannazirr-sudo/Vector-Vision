import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { NAV } from '../data'

const INK = ['#00AEEF', '#EC008C', '#FFF200', '#9aa0ad', '#6D66FF']

// ==========================================
// PRESS RAIL: section tracker on the right edge
// ==========================================

export function PressRail() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    let raf = 0

    const update = () => {
      raf = 0
      let cur = 0
      NAV.forEach(([, href], i) => {
        const el = document.querySelector(href)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          cur = i
        }
      })
      setActive(cur)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const go = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
    >
      <ul className="relative flex flex-col items-end gap-4 py-1">
        {/* track + CMYK fill up to the current section */}
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-[5px] top-3 w-px bg-white/10"
        />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-3 right-[5px] top-3 w-px origin-top bg-gradient-to-b from-[#00AEEF] via-[#EC008C] to-[#FFF200]"
          animate={{ scaleY: NAV.length > 1 ? active / (NAV.length - 1) : 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />

        {NAV.map(([name, href], i) => {
          const on = i === active
          const color = INK[i % INK.length]
          return (
            <li key={href}>
              <button
                type="button"
                onClick={() => go(href)}
                aria-label={`Go to ${name}`}
                aria-current={on ? 'true' : undefined}
                className="group flex h-4 items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span
                  className={`rounded-full border border-white/15 bg-ink/85 px-3 py-1 text-[11px] font-medium text-white backdrop-blur transition-all duration-200 ${
                    on
                      ? 'translate-x-0 opacity-100'
                      : 'pointer-events-none translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100'
                  }`}
                >
                  {name}
                </span>
                <span
                  className="block h-[11px] w-[11px] rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: on || i < active ? color : '#0d1220',
                    border: `2px solid ${color}`,
                    transform: on ? 'scale(1.35)' : 'scale(1)',
                    boxShadow: on ? `0 0 16px 1px ${color}` : 'none',
                  }}
                />
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

// ==========================================
// SERVICES MARQUEE: text slides with scroll
// ==========================================

const WORDS = [
  'Graphic design',
  'Offset printing',
  'Custom packaging',
  'Labels & stickers',
  'Brand identity',
]

function Word({ text, i, outline }) {
  const color = INK[i % INK.length]
  return (
    <span className="flex items-center gap-8">
      <span
        className="font-display text-[clamp(2.6rem,8vw,7rem)] font-black uppercase leading-none tracking-[-0.04em]"
        style={
          outline
            ? { color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,.45)' }
            : { color: '#fff' }
        }
      >
        {text}
      </span>
      <span
        className="h-4 w-4 shrink-0 rounded-full"
        style={{ backgroundColor: color, boxShadow: `0 0 20px ${color}` }}
      />
    </span>
  )
}

export function ServicesMarquee() {
  const reduce = useReducedMotion()
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const rowA = useTransform(scrollYProgress, [0, 1], ['0%', '-28%'])
  const rowB = useTransform(scrollYProgress, [0, 1], ['-28%', '0%'])

  // lean with scroll speed
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const skew = useTransform(velocity, [-3000, 3000], [-7, 7])

  const a = [...WORDS, ...WORDS]
  const b = [...WORDS].reverse().concat([...WORDS].reverse())

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/10 bg-ink py-6 sm:py-10"
    >
      <motion.div
        style={{ x: reduce ? 0 : rowA, skewX: reduce ? 0 : skew }}
        className="flex w-max items-center gap-8 whitespace-nowrap"
      >
        {a.map((w, i) => (
          <Word key={`a${i}`} text={w} i={i} outline={i % 2 === 1} />
        ))}
      </motion.div>

      <motion.div
        style={{ x: reduce ? 0 : rowB, skewX: reduce ? 0 : skew }}
        className="mt-3 flex w-max items-center gap-8 whitespace-nowrap sm:mt-5"
      >
        {b.map((w, i) => (
          <Word key={`b${i}`} text={w} i={i + 2} outline={i % 2 === 0} />
        ))}
      </motion.div>
    </div>
  )
}

// ==========================================
// PACKAGING FOLD: flat sheet folds into a box
// ==========================================

const S = 132 // box edge in px

const keep3d = { transformStyle: 'preserve-3d' }
const hide = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }

// One face of the box: printed outside, dark inside, optional dashed dieline
function Face({ style, bg, line = 'rgba(255,255,255,.7)', dl, nested, children }) {
  return (
    <motion.div
      className="absolute"
      style={{ ...keep3d, width: S, height: S, ...style }}
    >
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ ...hide, background: bg }}
      >
        {children}
        <motion.span
          aria-hidden="true"
          style={{ opacity: dl, borderColor: line }}
          className="absolute inset-1 border border-dashed"
        />
      </div>
      <div
        className="absolute inset-0"
        style={{ ...hide, transform: 'rotateY(180deg)', background: '#101728' }}
      />
      {nested}
    </motion.div>
  )
}

function Caption({ p, from, to, n, title, text }) {
  const range = [from - 0.06, from, to, to + 0.06]
  const opacity = useTransform(p, range, [0, 1, 1, 0])
  const y = useTransform(p, range, [14, 0, 0, -14])

  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0">
      <h3 className="font-display text-2xl font-bold">
        <span className="mr-3 text-sm tabular-nums text-mute">{n}</span>
        {title}
      </h3>
      <p className="mt-2 max-w-sm text-sm text-mute">{text}</p>
    </motion.div>
  )
}

function AnimatedFold() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 })

  // fold angles (degrees)
  const eastA = useTransform(p, [0.14, 0.42], [0, 90])
  const westA = useTransform(eastA, (v) => -v)
  const northA = useTransform(p, [0.24, 0.52], [0, 90])
  const southA = useTransform(northA, (v) => -v)
  const lidA = useTransform(p, [0.52, 0.7], [0, 90])

  // camera and layout
  const tilt = useTransform(p, [0, 0.2], [0, -24])
  const spin = useTransform(p, [0, 0.28, 0.7, 1], [0, -30, -35, -395])
  const grow = useTransform(p, [0, 0.7], [0.95, 1.75])
  const lift = useTransform(p, [0.1, 0.72], [S / 2, 0])
  const sink = useTransform(p, [0.5, 0.72], [0, S / 2])

  // dashed cut and fold lines fade as the sheet folds
  const dl = useTransform(p, [0.1, 0.3], [1, 0])
  const shadow = useTransform(p, [0.55, 0.8], [0, 0.7])

  return (
    <section
      ref={ref}
      aria-label="From flat sheet to finished box"
      className="relative h-[280vh] bg-ink md:h-[320vh]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* soft glow behind the box */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-brand/15 blur-[120px]"
        />

        <div className="wrap grid h-full items-center gap-4 pt-20 lg:grid-cols-2 lg:gap-12 lg:pt-0">
          {/* TEXT */}
          <div className="order-2 lg:order-1">
            <h2 className="hidden text-3xl font-extrabold leading-[1.05] sm:block sm:text-5xl">
              FROM FLAT SHEET TO FINISHED BOX.
            </h2>

            <div className="relative mt-2 h-24 max-w-md sm:mt-8 sm:h-32">
              <Caption
                p={p}
                from={0}
                to={0.24}
                n="01"
                title="Flat artwork"
                text="Every box starts as a flat printed sheet. We plan each cut and fold line before a single sheet is printed."
              />
              <Caption
                p={p}
                from={0.3}
                to={0.58}
                n="02"
                title="Cut and folded"
                text="The sheet is die-cut and creased, then folded along those lines into shape."
              />
              <Caption
                p={p}
                from={0.64}
                to={1}
                n="03"
                title="Finished box"
                text="A custom box printed with your brand on every side, ready for your customers."
              />
            </div>

            <div
              aria-hidden="true"
              className="mt-4 h-[3px] max-w-md overflow-hidden rounded-full bg-white/10 sm:mt-6"
            >
              <motion.div
                style={{ scaleX: p }}
                className="h-full origin-left bg-gradient-to-r from-[#00AEEF] via-[#EC008C] to-[#FFF200]"
              />
            </div>
          </div>

          {/* 3D BOX */}
          <div
            aria-hidden="true"
            className="relative order-1 h-[300px] sm:h-[520px] lg:order-2 lg:h-[600px]"
          >
            <motion.div
              style={{ opacity: shadow }}
              className="absolute bottom-[8%] left-1/2 h-5 w-44 -translate-x-1/2 rounded-full bg-black/70 blur-xl"
            />

            <div className="absolute inset-0 scale-[.56] sm:scale-[.85] lg:scale-100">
              <div
                className="absolute left-1/2 top-1/2 h-0 w-0"
                style={{ perspective: 1200 }}
              >
                <motion.div
                  className="absolute left-0 top-0 h-0 w-0"
                  style={{ ...keep3d, y: lift, scale: grow, rotateX: tilt, rotateY: spin }}
                >
                  <motion.div
                    className="absolute left-0 top-0 h-0 w-0"
                    style={{ ...keep3d, z: sink }}
                  >
                    {/* BASE: front of the box */}
                    <Face
                      style={{ left: -S / 2, top: -S / 2 }}
                      bg="linear-gradient(135deg,#188CC0,#6D66FF)"
                      dl={dl}
                    >
                      <div className="flex h-full flex-col items-center justify-center text-white">
                        <span className="mt-2 text-[8px] font-bold tracking-[0.3em]">
                          VECTOR VISION
                        </span>
                      </div>
                    </Face>

                    {/* EAST: right side */}
                    <Face
                      style={{ left: S / 2, top: -S / 2, originX: 0, originY: 0.5, rotateY: eastA }}
                      bg="#00AEEF"
                      dl={dl}
                    >
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(45deg, rgba(255,255,255,.28) 0 8px, transparent 8px 16px)',
                        }}
                      />
                      <div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
                    </Face>

                    {/* WEST: left side */}
                    <Face
                      style={{ left: -S * 1.5, top: -S / 2, originX: 1, originY: 0.5, rotateY: westA }}
                      bg="#FFF200"
                      line="rgba(0,0,0,.45)"
                      dl={dl}
                    >
                      <div className="flex h-full flex-col items-center justify-center gap-1 text-[#231F20]">
                        {['DESIGN', 'PRINT', 'DELIVER'].map((t) => (
                          <span
                            key={t}
                            className="font-display text-[19px] font-black leading-none tracking-[-0.03em]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </Face>

                    {/* SOUTH: bottom */}
                    <Face
                      style={{ left: -S / 2, top: S / 2, originX: 0.5, originY: 0, rotateX: southA }}
                      bg="#231F20"
                      dl={dl}
                    >
                      <div className="flex h-full items-center justify-center gap-3">
                        {['#00AEEF', '#EC008C', '#FFF200', '#ffffff'].map((c) => (
                          <span
                            key={c}
                            className="h-5 w-5 rounded-full"
                            style={{ background: c }}
                          />
                        ))}
                      </div>
                    </Face>

                    {/* NORTH: top, with the lid folding off its far edge */}
                    <Face
                      style={{ left: -S / 2, top: -S * 1.5, originX: 0.5, originY: 1, rotateX: northA }}
                      bg="#EC008C"
                      dl={dl}
                      nested={
                        <Face
                          style={{ left: 0, top: -S, originX: 0.5, originY: 1, rotateX: lidA }}
                          bg="#ffffff"
                          line="rgba(0,0,0,.45)"
                          dl={dl}
                        >
                          <div className="flex h-full flex-col items-center justify-center gap-2 text-[#231F20]">
                            <svg
                              viewBox="0 0 24 24"
                              width="38"
                              height="38"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M12 19V5M6 11l6-6 6 6" />
                            </svg>
                            <span className="text-[8px] font-bold tracking-[0.25em]">
                              THIS SIDE UP
                            </span>
                          </div>
                        </Face>
                      }
                    >
                      <div
                        className="absolute inset-0 opacity-40"
                        style={{
                          backgroundImage: 'radial-gradient(#fff 1.4px, transparent 1.8px)',
                          backgroundSize: '10px 10px',
                        }}
                      />
                      <div className="absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-[#231F20]/80" />
                    </Face>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Simple version for visitors who prefer reduced motion
function StaticFold() {
  return (
    <section
      aria-label="From flat sheet to finished box"
      className="bg-ink py-24 text-center"
    >
      <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-[1.05] sm:text-5xl">
        FROM FLAT SHEET TO FINISHED BOX.
      </h2>
      <p className="mx-auto mt-6 max-w-md text-mute">
        Every custom box starts as a flat printed sheet, is die-cut and
        folded, and finishes with your brand on every side.
      </p>
    </section>
  )
}

export function PackagingFold() {
  const reduce = useReducedMotion()
  return reduce ? <StaticFold /> : <AnimatedFold />
}