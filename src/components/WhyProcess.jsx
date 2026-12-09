import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { WHY, STEPS } from '../data'
import { Heading } from './ui'

const INK = ['#00AEEF', '#EC008C', '#FFF200', '#9aa0ad', '#6D66FF']

// ==========================================
// WHY: spotlight + tilt card
// ==========================================

function WhyCard({ w, i }) {
  const reduce = useReducedMotion()
  const color = INK[i % INK.length]
  const Icon = w.icon

  // cursor position inside the card (px) and normalised (-0.5 to 0.5)
  const mx = useMotionValue(-400)
  const my = useMotionValue(-400)
  const nx = useMotionValue(0)
  const ny = useMotionValue(0)

  const rotateX = useSpring(useTransform(ny, [-0.5, 0.5], [7, -7]), {
    stiffness: 200,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(nx, [-0.5, 0.5], [-7, 7]), {
    stiffness: 200,
    damping: 20,
  })

  // gradient border that lights up where the cursor is
  const border = useMotionTemplate`radial-gradient(240px circle at ${mx}px ${my}px, ${color}, transparent 70%), rgba(255,255,255,0.08)`
  // soft glow inside the card
  const glow = useMotionTemplate`radial-gradient(300px circle at ${mx}px ${my}px, ${color}24, transparent 70%)`

  const move = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    mx.set(x)
    my.set(y)
    nx.set(x / r.width - 0.5)
    ny.set(y / r.height - 0.5)
  }

  const leave = () => {
    mx.set(-400)
    my.set(-400)
    nx.set(0)
    ny.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
      style={{ perspective: 900 }}
    >
      {/* this layer gets the pointer events and never rotates, so tracking stays steady */}
      <div className="h-full" onPointerMove={move} onPointerLeave={leave}>
        <motion.div
          className="group h-full rounded-3xl p-px"
          style={{ background: border, rotateX, rotateY }}
        >
          <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] bg-card p-7">
            {/* spotlight */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: glow }}
            />

            {/* halftone corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 opacity-20 transition duration-500 group-hover:scale-110 group-hover:opacity-50"
              style={{
                backgroundImage: `radial-gradient(${color} 1.6px, transparent 2px)`,
                backgroundSize: '12px 12px',
                maskImage: 'radial-gradient(circle at center, black, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(circle at center, black, transparent 70%)',
              }}
            />

            <div
              className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
              style={{
                backgroundColor: color,
                boxShadow: `0 10px 26px -10px ${color}`,
              }}
            >
              <Icon size={22} strokeWidth={2.2} className="text-ink" />
            </div>

            <h3 className="relative text-xl font-bold">{w.t}</h3>
            <p className="relative mt-2 text-sm text-mute">{w.d}</p>

            {/* ink bar that fills on hover */}
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[3px] w-10 transition-all duration-500 group-hover:w-full"
              style={{ backgroundColor: color }}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export function Why() {
  return (
    <section className="sec relative overflow-hidden">
      {/* soft background glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 top-1/4 h-[380px] w-[380px] rounded-full bg-brand/10 blur-[130px]" />
        <div className="absolute -right-32 bottom-0 h-[380px] w-[380px] rounded-full bg-violet/10 blur-[130px]" />
      </div>

      <div className="wrap relative">
        <Heading title="WHY BUSINESSES CHOOSE VECTOR VISION" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            // even/odd cards sit at different heights on desktop
            <div key={w.t} className={i % 2 ? 'lg:pt-10' : ''}>
              <WhyCard w={w} i={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ==========================================
// PROCESS: scroll-driven press run
// ==========================================

function Step({ i, n, progress, label }) {
  const color = INK[i % INK.length]
  const t = i / (n - 1)

  // 0 = not reached yet, 1 = the sheet has arrived
  const lit = useTransform(progress, [t - 0.12, t], [0, 1])
  const scale = useTransform(lit, [0, 1], [0.9, 1])
  const textOpacity = useTransform(lit, [0, 1], [0.45, 1])
  const glow = useTransform(
    lit,
    (l) => `0 0 ${Math.round(32 * l)}px -4px ${color}`
  )

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, delay: i * 0.08 }}
      className="relative flex items-center gap-5 lg:flex-col lg:gap-4 lg:text-center"
    >
      <motion.span
        style={{ scale, boxShadow: glow }}
        className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/15 bg-ink font-display text-lg font-bold"
      >
        <span className="text-white/35">0{i + 1}</span>
        <motion.span
          aria-hidden="true"
          style={{ opacity: lit, backgroundColor: color }}
          className="absolute inset-0 flex items-center justify-center rounded-full text-ink"
        >
          0{i + 1}
        </motion.span>
      </motion.span>

      <motion.h3
        style={{ opacity: textOpacity }}
        className="text-lg font-semibold"
      >
        {label}
      </motion.h3>
    </motion.li>
  )
}

function PaperSheet() {
  return (
    <div className="h-8 w-6 -rotate-6 rounded-[3px] bg-white p-[3px] shadow-lg shadow-black/50">
      <div className="h-[5px] rounded-sm bg-[#00AEEF]" />
      <div className="mt-[3px] h-[5px] rounded-sm bg-[#EC008C]" />
      <div className="mt-[3px] h-[5px] rounded-sm bg-[#FFF200]" />
    </div>
  )
}

export function Process() {
  const reduce = useReducedMotion()
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 85%', 'end 40%'],
  })
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  })
  // visitors with reduced motion see the finished state
  const finished = useMotionValue(1)
  const progress = reduce ? finished : smooth

  const n = STEPS.length

  const clipX = useTransform(progress, (v) => `inset(0 ${100 - v * 100}% 0 0)`)
  const clipY = useTransform(progress, (v) => `inset(0 0 ${100 - v * 100}% 0)`)
  const pct = useTransform(progress, (v) => `${v * 100}%`)

  return (
    <section className="sec relative overflow-hidden bg-panel">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EC008C]/[0.07] blur-[140px]" />
      </div>

      <div className="wrap relative">
        <Heading title="FROM IDEA TO PRINT IN FIVE STEPS" center />

        <div ref={ref} className="relative">
          {/* DESKTOP line: horizontal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-7 hidden lg:block"
          >
            <div className="h-px w-full bg-white/10" />
            <motion.div
              style={{ clipPath: clipX, WebkitClipPath: clipX }}
              className="absolute inset-x-0 top-[-1px] h-[3px] rounded-full bg-gradient-to-r from-[#00AEEF] via-[#EC008C] to-[#FFF200]"
            />
            <motion.div style={{ left: pct }} className="absolute top-0 h-0 w-0">
              <div className="absolute -translate-x-1/2 -translate-y-1/2">
                <PaperSheet />
              </div>
            </motion.div>
          </div>

          {/* MOBILE line: vertical */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-7 left-[26px] top-7 w-[3px] lg:hidden"
          >
            <div className="h-full w-full bg-white/10" />
            <motion.div
              style={{ clipPath: clipY, WebkitClipPath: clipY }}
              className="absolute inset-0 rounded-full bg-gradient-to-b from-[#00AEEF] via-[#EC008C] to-[#FFF200]"
            />
            <motion.div style={{ top: pct }} className="absolute left-1/2 h-0 w-0">
              <div className="absolute -translate-x-1/2 -translate-y-1/2">
                <PaperSheet />
              </div>
            </motion.div>
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {STEPS.map((s, i) => (
              <Step key={s} i={i} n={n} progress={progress} label={s} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}