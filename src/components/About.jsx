import { useEffect, useRef, useState } from 'react'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion'
import {
  Sparkles,
  Gem,
  Eye,
  Layers,
  Lightbulb,
  PenTool,
  FileCheck,
  Printer,
  Truck,
} from 'lucide-react'
import { Reveal } from './ui'
import servicesImg from '../assets/services.png'

// true  = use the built-in outline / color product drawing
// false = use your own services.png (outline becomes a blue blueprint filter)
const USE_SVG_ART = true

const PTS = [
  [Sparkles, 'Creative Excellence', '#00AEEF'],
  [Gem, 'Premium Print Quality', '#EC008C'],
  [Eye, 'Attention to Detail', '#FFF200'],
  [Layers, 'Complete Printing Solutions', '#9aa0ad'],
]

// Edit these lines to match how your studio really works
const STEPS = [
  [Lightbulb, 'Idea', 'Tell us what you imagine.', '#00AEEF'],
  [PenTool, 'Design', 'We shape it into print-ready artwork.', '#EC008C'],
  [FileCheck, 'Proof', 'You review it before anything runs.', '#FFF200'],
  [Printer, 'Print', 'Offset or digital, on the right stock.', '#9aa0ad'],
  [Truck, 'Deliver', 'Packed and sent to your door.', '#6D66FF'],
]

// ==========================================
// PRODUCT ARTWORK (same drawing, two looks)
// ==========================================

function ProductArt({ printed }) {
  // outline = thin cyan lines, printed = filled colors
  const P = (fill) =>
    printed
      ? { fill, stroke: 'rgba(255,255,255,.22)', strokeWidth: 1 }
      : {
          fill: 'none',
          stroke: '#7cc6e8',
          strokeWidth: 1.6,
          strokeLinejoin: 'round',
          strokeLinecap: 'round',
        }

  return (
    <svg
      viewBox="0 0 400 400"
      className="h-full w-full"
      aria-hidden="true"
      style={
        printed
          ? undefined
          : { filter: 'drop-shadow(0 0 4px rgba(124,198,232,.45))' }
      }
    >
      {printed && (
        <defs>
          <linearGradient id="vvTop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#38d0ff" />
            <stop offset="1" stopColor="#188CC0" />
          </linearGradient>
          <linearGradient id="vvLeft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7d77ff" />
            <stop offset="1" stopColor="#4b3fd0" />
          </linearGradient>
          <linearGradient id="vvRight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#188CC0" />
            <stop offset="1" stopColor="#0e5a80" />
          </linearGradient>
          <linearGradient id="vvBag" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff4fae" />
            <stop offset="1" stopColor="#b3006a" />
          </linearGradient>
          <linearGradient id="vvCard" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#188CC0" />
            <stop offset="1" stopColor="#6D66FF" />
          </linearGradient>
          <linearGradient id="vvDark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1b2740" />
            <stop offset="1" stopColor="#0d1424" />
          </linearGradient>
        </defs>
      )}

      {/* Business card, dark */}
      <g transform="rotate(-7 120 90)">
        <rect x="55" y="45" width="130" height="76" rx="8" {...P('url(#vvDark)')} />
        <rect x="70" y="62" width="30" height="5" rx="2" {...P('#00AEEF')} />
        <rect x="70" y="75" width="52" height="4" rx="2" {...P('rgba(255,255,255,.55)')} />
        <rect x="70" y="85" width="40" height="4" rx="2" {...P('rgba(255,255,255,.35)')} />
        <circle cx="160" cy="64" r="9" {...P('#EC008C')} />
      </g>

      {/* Business card, gradient */}
      <g transform="rotate(8 275 100)">
        <rect x="210" y="62" width="130" height="76" rx="8" {...P('url(#vvCard)')} />
        <rect x="226" y="80" width="34" height="5" rx="2" {...P('rgba(255,255,255,.9)')} />
        <rect x="226" y="93" width="58" height="4" rx="2" {...P('rgba(255,255,255,.55)')} />
        <rect x="226" y="103" width="44" height="4" rx="2" {...P('rgba(255,255,255,.4)')} />
      </g>

      {/* Packaging box */}
      <polygon points="60,200 130,230 130,320 60,290" {...P('url(#vvLeft)')} />
      <polygon points="130,230 200,200 200,290 130,320" {...P('url(#vvRight)')} />
      <polygon points="60,200 130,170 200,200 130,230" {...P('url(#vvTop)')} />
      <polygon points="142,250 188,230 188,255 142,275" {...P('rgba(255,255,255,.88)')} />
      <polygon points="72,225 118,245 118,252 72,232" {...P('rgba(255,255,255,.7)')} />
      <polygon points="72,238 104,252 104,258 72,244" {...P('rgba(255,255,255,.45)')} />
      {!printed && (
        <path
          d="M130 170V230"
          stroke="#7cc6e8"
          strokeWidth="1.2"
          strokeDasharray="4 5"
          fill="none"
        />
      )}

      {/* Shopping bag */}
      <path
        d="M272 215 C272 175 322 175 322 215"
        fill="none"
        stroke={printed ? '#f9a8d4' : '#7cc6e8'}
        strokeWidth={printed ? 4 : 1.6}
        strokeLinecap="round"
      />
      <rect x="245" y="215" width="105" height="115" rx="6" {...P('url(#vvBag)')} />
      <rect x="268" y="256" width="46" height="6" rx="3" {...P('rgba(255,255,255,.85)')} />
      <rect x="268" y="270" width="28" height="5" rx="2.5" {...P('rgba(255,255,255,.5)')} />

      {/* Round sticker */}
      <circle cx="210" cy="362" r="26" {...P('#FFF200')} />
      <circle
        cx="210"
        cy="362"
        r="17"
        fill="none"
        stroke={printed ? 'rgba(35,31,32,.45)' : '#7cc6e8'}
        strokeWidth="1.4"
        strokeDasharray="3 4"
      />
      <circle cx="210" cy="362" r="4" {...P('#231F20')} />
    </svg>
  )
}

// ==========================================
// OUTLINE -> PRINTED SLIDER (drag left to right)
// ==========================================

function OutlineToPrint() {
  const reduce = useReducedMotion()
  const boxRef = useRef(null)
  const inView = useInView(boxRef, { once: true, amount: 0.5 })

  const pos = useMotionValue(0) // 0 = outline only, 100 = fully printed
  const [val, setVal] = useState(0)
  const dragging = useRef(false)
  const hint = useRef(null)

  // printed layer is revealed from the left edge up to the handle
  const clip = useTransform(pos, (v) => `inset(0% ${100 - v}% 0% 0%)`)
  // keep the handle fully inside the card at both ends
  const left = useTransform(pos, (v) => `${Math.min(96, Math.max(4, v))}%`)
  const hintOpacity = useTransform(pos, [0, 12], [1, 0])

  useEffect(() => pos.on('change', (v) => setVal(Math.round(v))), [pos])

  // small nudge to show the card can be dragged
  useEffect(() => {
    if (!inView || reduce) return
    hint.current = animate(pos, [0, 32, 0], {
      duration: 2.4,
      ease: 'easeInOut',
      delay: 0.5,
    })
    return () => hint.current?.stop()
  }, [inView, reduce, pos])

  const setFromEvent = (e) => {
    const r = boxRef.current.getBoundingClientRect()
    pos.set(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)))
  }

  const onPointerDown = (e) => {
    hint.current?.stop()
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    setFromEvent(e)
  }
  const onPointerMove = (e) => {
    if (dragging.current) setFromEvent(e)
  }
  const endDrag = () => {
    dragging.current = false
  }

  const onKeyDown = (e) => {
    const step = e.shiftKey ? 15 : 5
    if (e.key === 'ArrowLeft') pos.set(Math.max(0, pos.get() - step))
    else if (e.key === 'ArrowRight') pos.set(Math.min(100, pos.get() + step))
    else if (e.key === 'Home') pos.set(0)
    else if (e.key === 'End') pos.set(100)
    else return
    hint.current?.stop()
    e.preventDefault()
  }

  const stage = val < 6 ? 'Outline' : val > 94 ? 'Finished print' : 'Printing…'
  const done = val > 94

  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand/30 to-violet/30 blur-2xl" />

      <div
        ref={boxRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        style={{ touchAction: 'pan-y' }}
        className="relative aspect-square w-full cursor-ew-resize select-none overflow-hidden rounded-[2rem] border border-line bg-card"
      >
        {/* BASE: outline drawing (what you see before printing) */}
        <div className="absolute inset-0 bg-[#07101e]" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage: `
                linear-gradient(rgba(24,140,192,.55) 1px, transparent 1px),
                linear-gradient(90deg, rgba(24,140,192,.55) 1px, transparent 1px)
              `,
              backgroundSize: '28px 28px',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center p-8">
            {USE_SVG_ART ? (
              <ProductArt printed={false} />
            ) : (
              <>
                <img
                  src={servicesImg}
                  alt=""
                  draggable={false}
                  className="max-h-full w-full object-contain"
                  style={{ filter: 'grayscale(1) contrast(1.3) brightness(.85)' }}
                />
                <div
                  className="absolute inset-0 bg-[#188CC0]/30"
                  style={{ mixBlendMode: 'color' }}
                />
              </>
            )}
          </div>
          <div className="absolute inset-6 rounded-2xl border border-dashed border-[#188CC0]/50" />
        </div>

        {/* TOP: finished printed artwork, revealed from the left */}
        <motion.div
          className="absolute inset-0 bg-card"
          style={{ clipPath: clip }}
        >
          <div className="absolute inset-0 flex items-center justify-center p-8">
            {USE_SVG_ART ? (
              <ProductArt printed />
            ) : (
              <img
                src={servicesImg}
                alt="Printed products by Vector Vision"
                loading="lazy"
                draggable={false}
                className="max-h-full w-full object-contain"
              />
            )}
          </div>
        </motion.div>

        {/* Stage label */}
        <span
          className={`pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur transition-colors duration-300 ${
            done
              ? 'border-[#EC008C]/60 bg-[#EC008C]/20 text-white'
              : 'border-white/15 bg-black/50 text-white/90'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${done ? 'bg-[#EC008C]' : 'bg-[#188CC0]'}`}
          />
          {stage}
        </span>

        {/* Drag hint */}
        <motion.span
          style={{ opacity: hintOpacity }}
          className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-black/50 px-4 py-1.5 text-[11px] font-medium text-white/85 backdrop-blur"
        >
          Drag to print →
        </motion.span>

        {/* Print-head line + drag handle */}
        <motion.div
          style={{ left }}
          className="pointer-events-none absolute inset-y-0 z-10 w-[3px] -translate-x-1/2 bg-gradient-to-b from-[#00AEEF] via-[#EC008C] to-[#FFF200] shadow-[0_0_20px_rgba(236,0,140,.55)]"
        >
          <div
            role="slider"
            tabIndex={0}
            aria-label="Print the outline drawing"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={val}
            aria-valuetext={stage}
            onKeyDown={onKeyDown}
            className="pointer-events-auto absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-[#0d1220]/90 shadow-xl shadow-black/50 backdrop-blur focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
            </svg>
          </div>
        </motion.div>
      </div>

      
    </div>
  )
}

// ==========================================
// PROCESS STRIP
// ==========================================

function ProcessStrip() {
  return (
    <div className="mt-24">
      <h3 className="mb-10 text-xl font-bold sm:text-2xl">
        How every job moves through our studio
      </h3>

      <div className="relative">
        {/* base line + CMYK line that draws itself */}
        <div className="absolute inset-x-0 top-[22px] hidden h-px bg-white/10 sm:block" />
        <motion.div
          className="absolute inset-x-0 top-[22px] hidden h-px origin-left bg-gradient-to-r from-[#00AEEF] via-[#EC008C] to-[#FFF200] sm:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />

        <ol className="relative grid gap-8 sm:grid-cols-5 sm:gap-6">
          {STEPS.map(([I, title, text, c], i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delay: i * 0.28, duration: 0.5 }}
              className="flex gap-4 sm:flex-col sm:gap-3"
            >
              <span
                className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border bg-card"
                style={{
                  borderColor: `${c}99`,
                  boxShadow: `0 0 24px -6px ${c}`,
                }}
              >
                <I size={18} style={{ color: c }} />
              </span>

              <div>
                <p className="flex items-baseline gap-2 text-sm font-semibold">
                  <span className="text-xs tabular-nums text-mute">0{i + 1}</span>
                  {title}
                </p>
                <p className="mt-1 max-w-[18ch] text-xs leading-relaxed text-mute sm:max-w-none">
                  {text}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  )
}

// ==========================================
// ABOUT SECTION
// ==========================================

export default function About() {
  return (
    <section id="about" className="sec bg-panel">
      <div className="wrap">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <OutlineToPrint />
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="text-4xl font-extrabold leading-[1.05] sm:text-6xl">
              CREATIVITY MEETS PRECISION.
            </h2>

            <p className="mt-6 max-w-xl text-mute">
              At Vector Vision, we bring ideas to life through creative graphic
              designing, professional printing, and innovative packaging
              solutions. We combine creativity, attention to detail, and quality
              printing to help businesses build a powerful visual identity.
            </p>

            <ul className="mt-9 grid gap-4 sm:grid-cols-2">
              {PTS.map(([I, t, c]) => (
                <li
                  key={t}
                  className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-line bg-card py-4 pl-5 pr-4 transition-colors duration-300 hover:border-white/20"
                >
                  <span
                    className="absolute inset-y-0 left-0 w-1 transition-all duration-300 group-hover:w-1.5"
                    style={{ backgroundColor: c }}
                  />
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${c}22` }}
                  >
                    <I size={18} style={{ color: c }} />
                  </span>
                  <span className="font-medium">{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <ProcessStrip />
      </div>
    </section>
  )
}