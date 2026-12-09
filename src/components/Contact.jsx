import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  Facebook,
  Instagram,
  Send,
  Phone,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Pencil,
  PenTool,
  Package,
  Tag,
  CreditCard,
  Flag,
  Printer,
  Layers,
  Sparkles,
} from 'lucide-react'
import { BRAND, SERVICES, waLink } from '../data'
import { Heading, Reveal } from './ui'

const INK = ['#00AEEF', '#EC008C', '#FFF200', '#9aa0ad', '#6D66FF']
const QUICK = [
  'I have my own artwork',
  'Need design help',
  'Needed urgently',
  'Need a sample first',
]
const STEP_NAMES = ['Need', 'Product', 'Details', 'Contact', 'Send']

const field =
  'w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm text-white outline-none transition placeholder:text-mute/60 focus:border-cyan focus:ring-2 focus:ring-cyan/30'

const makeJob = () => `VV-${Math.floor(1000 + Math.random() * 9000)}`

const catOf = (service) =>
  SERVICES.find((c) => c.items.includes(service))?.id ?? null

const iconFor = (id) => {
  const s = String(id).toLowerCase()
  if (/design|graphic|logo|brand/.test(s)) return PenTool
  if (/pack|box|bag/.test(s)) return Package
  if (/label|sticker/.test(s)) return Tag
  if (/card|stationer|office/.test(s)) return CreditCard
  if (/banner|flex|large|sign|outdoor/.test(s)) return Flag
  if (/print/.test(s)) return Printer
  return Layers
}

// ==========================================
// LIVE PRINT TICKET (fills in as they answer)
// ==========================================

function Row({ label, value, onEdit, locked }) {
  return (
    <div className="flex items-start justify-between gap-3 py-3">
      <div className="min-w-0">
        <p className="text-[11px] text-mute">{label}</p>
        {value ? (
          <p className="mt-0.5 line-clamp-3 break-words text-sm font-medium text-white">
            {value}
          </p>
        ) : (
          <p className="mt-0.5 text-sm italic text-white/25">Not added yet</p>
        )}
      </div>
      {value && !locked && (
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${label}`}
          className="shrink-0 rounded-full p-1.5 text-mute transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <Pencil size={13} />
        </button>
      )}
    </div>
  )
}

function Ticket({ job, service, v, sent, goTo }) {
  const reduce = useReducedMotion()
  const seed = parseInt(job.slice(3), 10) || 1234

  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-card">
      {/* CMYK stripe */}
      <div className="flex h-1.5" aria-hidden="true">
        <span className="flex-1 bg-[#00AEEF]" />
        <span className="flex-1 bg-[#EC008C]" />
        <span className="flex-1 bg-[#FFF200]" />
        <span className="flex-1 bg-[#231F20]" />
      </div>

      <div className="flex items-center justify-between px-6 pb-4 pt-5">
        <div>
          <p className="text-[11px] text-mute">Your print ticket</p>
          <p className="font-mono text-lg font-semibold tabular-nums text-white">
            {job}
          </p>
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06]">
          <Printer size={18} className="text-cyan" />
        </span>
      </div>

      {/* Tear line */}
      <div className="relative h-px border-t border-dashed border-white/20" aria-hidden="true">
        <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-panel" />
        <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-panel" />
      </div>

      <div className="divide-y divide-white/5 px-6 py-1">
        <Row label="Service" value={service} locked={sent} onEdit={() => goTo(0)} />
        <Row label="Project" value={v.details.trim()} locked={sent} onEdit={() => goTo(2)} />
        <Row label="Name" value={v.name.trim()} locked={sent} onEdit={() => goTo(3)} />
        <Row label="Phone" value={v.phone.trim()} locked={sent} onEdit={() => goTo(3)} />
        <Row label="Email" value={v.email.trim()} locked={sent} onEdit={() => goTo(3)} />
      </div>

      {/* Barcode */}
      <div className="flex h-9 items-end justify-center gap-[3px] px-6 pb-5 pt-2" aria-hidden="true">
        {Array.from({ length: 30 }, (_, i) => (
          <span
            key={i}
            className="block h-full bg-white/35"
            style={{ width: `${((i * 7 + seed) % 3) + 1}px` }}
          />
        ))}
      </div>

      {/* SENT stamp */}
      <AnimatePresence>
        {sent && (
          <motion.div
            initial={reduce ? false : { scale: 2.4, rotate: -30, opacity: 0 }}
            animate={{ scale: 1, rotate: -12, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 240, damping: 15 }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-card/55 backdrop-blur-[1px]"
            role="status"
          >
            <span className="flex items-center gap-2 rounded-lg border-[3px] border-[#25D366] px-6 py-2 text-[#25D366]">
              <CheckCircle2 size={26} />
              <span className="font-display text-2xl font-extrabold tracking-widest">
                SENT
              </span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ==========================================
// STEP PROGRESS
// ==========================================

function Progress({ step, goTo, locked }) {
  return (
    <div className="mb-8">
      <ol className="relative flex justify-between">
        <div className="absolute inset-x-3.5 top-3.5 h-px bg-white/10" aria-hidden="true" />
        <motion.div
          aria-hidden="true"
          className="absolute left-3.5 top-3.5 h-px bg-gradient-to-r from-[#00AEEF] via-[#EC008C] to-[#FFF200]"
          animate={{ width: `calc((100% - 28px) * ${step / 4})` }}
          transition={{ type: 'spring', stiffness: 140, damping: 22 }}
        />
        {STEP_NAMES.map((name, i) => {
          const done = i < step
          const active = i === step
          return (
            <li key={name} className="relative flex flex-col items-center gap-2">
              <button
                type="button"
                disabled={locked || i >= step}
                onClick={() => goTo(i)}
                aria-label={`${name}${done ? ', completed. Go back to this step' : ''}`}
                aria-current={active ? 'step' : undefined}
                className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  done
                    ? 'border-transparent bg-white text-ink'
                    : active
                      ? 'border-[#EC008C] bg-ink text-white shadow-[0_0_16px_-2px_#EC008C]'
                      : 'border-white/15 bg-ink text-white/40'
                }`}
              >
                {done ? <Check size={13} strokeWidth={3} /> : i + 1}
              </button>
              <span
                className={`hidden text-[11px] sm:block ${
                  active ? 'font-medium text-white' : 'text-mute'
                }`}
              >
                {name}
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

// ==========================================
// QUOTE BUILDER
// ==========================================

function QuoteBuilder({ service, setService }) {
  const reduce = useReducedMotion()
  const [job, setJob] = useState(makeJob)
  const [step, setStep] = useState(service ? 2 : 0)
  const [dir, setDir] = useState(1)
  const [cat, setCat] = useState(() => catOf(service) ?? SERVICES[0]?.id ?? null)
  const [v, setV] = useState({ name: '', phone: '', email: '', details: '' })
  const [err, setErr] = useState({})
  const [sent, setSent] = useState(false)

  const stepRef = useRef(null)
  const focusPending = useRef(false)

  // a service chosen elsewhere on the site jumps straight to "Details"
  useEffect(() => {
    if (!service) return
    const c = catOf(service)
    if (c) setCat(c)
    setStep((s) => (s < 2 ? 2 : s))
  }, [service])

  const goTo = (n) => {
    focusPending.current = true
    setDir(n > step ? 1 : -1)
    setStep(n)
  }

  const set = (k) => (e) => {
    setV({ ...v, [k]: e.target.value })
    if (err[k]) setErr((x) => ({ ...x, [k]: undefined }))
  }

  const items = SERVICES.find((c) => c.id === cat)?.items ?? []

  const chooseCategory = (id) => {
    setCat(id)
    goTo(1)
  }

  const chooseItem = (item) => {
    setService(item)
    setErr((x) => ({ ...x, service: undefined }))
    goTo(2)
  }

  const toggleQuick = (text) => {
    setV((cur) => {
      const has = cur.details.includes(text)
      const next = has
        ? cur.details.replace(`${text}. `, '').replace(text, '')
        : `${cur.details}${cur.details && !/\s$/.test(cur.details) ? ' ' : ''}${text}. `
      return { ...cur, details: next }
    })
    if (err.details) setErr((x) => ({ ...x, details: undefined }))
  }

  const check = () => {
    const x = {}
    if (!service) x.service = 'Choose the service you need.'
    if (v.details.trim().length < 10)
      x.details = 'Describe your project in at least 10 characters.'
    if (v.name.trim().length < 2) x.name = 'Enter your full name.'
    if (!/^(\+?92|0)3\d{9}$|^\+?\d{9,14}$/.test(v.phone.replace(/[\s-]/g, '')))
      x.phone = 'Enter a valid phone number.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = 'Enter a valid email address.'
    return x
  }

  const next = () => {
    const x = check()
    if (step === 2 && x.details) return setErr({ details: x.details })
    if (step === 3) {
      const e3 = { name: x.name, phone: x.phone, email: x.email }
      if (e3.name || e3.phone || e3.email) return setErr(e3)
    }
    setErr({})
    goTo(step + 1)
  }

  const submit = () => {
    const x = check()
    setErr(x)
    if (Object.keys(x).length) {
      goTo(x.service ? 0 : x.details ? 2 : 3)
      return
    }
    const msg = `Hello Vector Vision,\nTicket: ${job}\nName: ${v.name}\nPhone: ${v.phone}\nEmail: ${v.email}\nService: ${service}\nProject: ${v.details}`
    window.open(waLink(msg), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  const reset = () => {
    setSent(false)
    setV({ name: '', phone: '', email: '', details: '' })
    setErr({})
    setService('')
    setJob(makeJob())
    setDir(-1)
    setStep(0)
  }

  const slide = {
    enter: (d) => ({ opacity: 0, x: reduce ? 0 : d * 36 }),
    center: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: reduce ? 0 : d * -36 }),
  }

  const E = ({ k }) => (
    <p
      role={err[k] ? 'alert' : undefined}
      className="mt-1.5 min-h-[1rem] text-xs text-[#ff6b8f]"
    >
      {err[k]}
    </p>
  )

  const Heading3 = ({ children, sub }) => (
    <div className="mb-6">
      <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">
        {children}
      </h3>
      {sub && <p className="mt-2 text-sm text-mute">{sub}</p>}
    </div>
  )

  const BackBtn = ({ to }) => (
    <button
      type="button"
      onClick={() => goTo(to)}
      className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-mute transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
    >
      <ArrowLeft size={15} /> Back
    </button>
  )

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.35fr_1fr]">
      {/* LEFT: the question */}
      <div className="relative">
        <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand/20 to-violet/20 blur-2xl" />

        <div className="relative rounded-[1.75rem] border border-line bg-card p-6 sm:p-9">
          {sent ? (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-10 text-center"
            >
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366]/15">
                <CheckCircle2 size={34} className="text-[#25D366]" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold">
                Ticket {job} is ready
              </h3>
              <p className="mx-auto mt-3 max-w-sm text-sm text-mute">
                WhatsApp opened with your request. Press send there to deliver
                it, and we will reply with next steps.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-8 rounded-full border border-white/15 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                Start a new request
              </button>
            </motion.div>
          ) : (
            <>
              <Progress step={step} goTo={goTo} locked={sent} />

              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.div
                  key={step}
                  ref={stepRef}
                  tabIndex={-1}
                  custom={dir}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  onAnimationComplete={() => {
                    if (focusPending.current) {
                      stepRef.current?.focus({ preventScroll: true })
                      focusPending.current = false
                    }
                  }}
                  className="outline-none"
                >
                  {/* STEP 1: category */}
                  {step === 0 && (
                    <>
                      <Heading3 sub="Pick the closest match. You can fine-tune it next.">
                        What do you need?
                      </Heading3>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {SERVICES.map((c, i) => {
                          const color = INK[i % INK.length]
                          const Icon = iconFor(c.id)
                          const holds = catOf(service) === c.id
                          return (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => chooseCategory(c.id)}
                              className="group relative flex flex-col items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition duration-300 hover:-translate-y-1 hover:border-[var(--c)] hover:shadow-[0_14px_30px_-14px_var(--c)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                              style={{ '--c': color }}
                            >
                              <span
                                className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                                style={{ backgroundColor: color }}
                              >
                                <Icon size={20} className="text-ink" strokeWidth={2.2} />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold leading-tight text-white">
                                  {c.id}
                                </span>
                                <span className="mt-0.5 block text-[11px] text-mute">
                                  {c.items.length} options
                                </span>
                              </span>
                              {holds && (
                                <span
                                  className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full"
                                  style={{ backgroundColor: color }}
                                >
                                  <Check size={12} strokeWidth={3} className="text-ink" />
                                </span>
                              )}
                            </button>
                          )
                        })}

                        <button
                          type="button"
                          onClick={() => {
                            setService('Other')
                            goTo(2)
                          }}
                          className="group flex flex-col items-start gap-3 rounded-2xl border border-dashed border-white/20 bg-transparent p-4 text-left transition duration-300 hover:-translate-y-1 hover:border-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                            <Sparkles size={20} className="text-white" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold leading-tight text-white">
                              Something else
                            </span>
                            <span className="mt-0.5 block text-[11px] text-mute">
                              Tell us in your own words
                            </span>
                          </span>
                        </button>
                      </div>
                      <E k="service" />
                    </>
                  )}

                  {/* STEP 2: product */}
                  {step === 1 && (
                    <>
                      <Heading3 sub={`Options in ${cat}.`}>Which one exactly?</Heading3>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {[...items, 'Other'].map((item, n) => {
                          const sel = service === item
                          const color = INK[SERVICES.findIndex((c) => c.id === cat) % INK.length] || INK[0]
                          return (
                            <motion.button
                              key={item}
                              type="button"
                              aria-pressed={sel}
                              onClick={() => chooseItem(item)}
                              initial={reduce ? false : { opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: reduce ? 0 : n * 0.04 }}
                              whileTap={{ scale: 0.98 }}
                              className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition hover:border-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
                              style={{
                                borderColor: sel ? color : 'rgba(255,255,255,.1)',
                                backgroundColor: sel ? `${color}22` : 'rgba(255,255,255,.03)',
                              }}
                            >
                              <span className="break-words font-medium text-white">{item}</span>
                              <ArrowRight size={15} className="shrink-0 text-mute" />
                            </motion.button>
                          )
                        })}
                      </div>
                      <div className="mt-6">
                        <BackBtn to={0} />
                      </div>
                    </>
                  )}

                  {/* STEP 3: details */}
                  {step === 2 && (
                    <>
                      <Heading3
                        sub={service ? `You picked: ${service}.` : 'Tell us what you have in mind.'}
                      >
                        Tell us about it
                      </Heading3>

                      <label htmlFor="d" className="sr-only">Project description</label>
                      <textarea
                        id="d"
                        rows={5}
                        className={`${field} resize-none`}
                        value={v.details}
                        onChange={set('details')}
                        placeholder="Size, quantity, material, deadline…"
                        aria-invalid={!!err.details}
                      />
                      <E k="details" />

                      <p className="mb-2 mt-3 text-xs text-mute">Tap to add:</p>
                      <div className="flex flex-wrap gap-2">
                        {QUICK.map((q) => {
                          const on = v.details.includes(q)
                          return (
                            <button
                              key={q}
                              type="button"
                              aria-pressed={on}
                              onClick={() => toggleQuick(q)}
                              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                                on
                                  ? 'border-transparent bg-gradient-to-r from-[#188CC0] to-[#6D66FF] text-white'
                                  : 'border-white/10 bg-white/[0.03] text-white/75 hover:border-white/25'
                              }`}
                            >
                              {q}
                            </button>
                          )
                        })}
                      </div>

                      <div className="mt-7 flex items-center justify-between">
                        <BackBtn to={service && catOf(service) ? 1 : 0} />
                        <button type="button" onClick={next} className="btn-primary">
                          Continue <ArrowRight size={16} />
                        </button>
                      </div>
                    </>
                  )}

                  {/* STEP 4: contact */}
                  {step === 3 && (
                    <>
                      <Heading3 sub="So we know where to send your quote.">
                        Who are we replying to?
                      </Heading3>

                      <div className="grid gap-x-5 gap-y-1 sm:grid-cols-2">
                        <div>
                          <label htmlFor="n" className="mb-2 block text-sm">Full Name</label>
                          <input id="n" className={field} value={v.name} onChange={set('name')} autoComplete="name" aria-invalid={!!err.name} />
                          <E k="name" />
                        </div>
                        <div>
                          <label htmlFor="p" className="mb-2 block text-sm">Phone Number</label>
                          <input id="p" type="tel" className={field} value={v.phone} onChange={set('phone')} autoComplete="tel" placeholder="03XX XXXXXXX" aria-invalid={!!err.phone} />
                          <E k="phone" />
                        </div>
                        <div className="sm:col-span-2">
                          <label htmlFor="e" className="mb-2 block text-sm">Email Address</label>
                          <input id="e" type="email" className={field} value={v.email} onChange={set('email')} autoComplete="email" aria-invalid={!!err.email} />
                          <E k="email" />
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between">
                        <BackBtn to={2} />
                        <button type="button" onClick={next} className="btn-primary">
                          Review ticket <ArrowRight size={16} />
                        </button>
                      </div>
                    </>
                  )}

                  {/* STEP 5: send */}
                  {step === 4 && (
                    <>
                      <Heading3 sub="Check your ticket. Use the pencil icons to change anything.">
                        Ready to send?
                      </Heading3>

                      <button
                        type="button"
                        onClick={submit}
                        className="btn-primary w-full justify-center sm:w-auto"
                      >
                        <Send size={16} /> Send Quote Request on WhatsApp
                      </button>
                      <p className="mt-4 text-xs text-mute">
                        This opens WhatsApp with your details filled in. Nothing is stored on this site.
                      </p>

                      <div className="mt-7">
                        <BackBtn to={3} />
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </>
          )}
        </div>
      </div>

      {/* RIGHT: live ticket */}
      <Ticket job={job} service={service} v={v} sent={sent} goTo={goTo} />
    </div>
  )
}

// ==========================================
// DIRECT CONTACT PILLS
// ==========================================

function Pill({ icon: Icon, label, href, color }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 rounded-full border border-line bg-card py-2.5 pl-2.5 pr-5 transition duration-300 hover:-translate-y-0.5 hover:border-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <span
        className="flex h-9 w-9 items-center justify-center rounded-full transition-shadow duration-300 group-hover:shadow-[0_0_20px_-2px_var(--c)]"
        style={{ backgroundColor: `${color}26`, '--c': color }}
      >
        <Icon size={17} style={{ color }} />
      </span>
      <span className="text-sm font-medium text-white">{label}</span>
    </a>
  )
}

// ==========================================
// CONTACT SECTION
// ==========================================

export default function Contact({ service, setService }) {
  const reduce = useReducedMotion()

  return (
    <section id="contact" className="sec relative overflow-hidden bg-panel">
      {/* Background: halftone, glow, registration mark */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute -left-10 top-10 h-[420px] w-[420px] opacity-[0.12]"
          style={{
            backgroundImage: 'radial-gradient(#188CC0 1.5px, transparent 1.5px)',
            backgroundSize: '14px 14px',
            maskImage: 'radial-gradient(circle, black, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(circle, black, transparent 70%)',
          }}
        />
        <div className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-[#6D66FF]/15 blur-[130px]" />
        <motion.svg
          viewBox="0 0 100 100"
          fill="none"
          className="absolute right-[5%] top-[6%] hidden h-24 w-24 sm:block"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="50" cy="50" r="28" stroke="#188CC0" strokeOpacity=".4" />
          <circle cx="50" cy="50" r="15" stroke="#6D66FF" strokeOpacity=".55" />
          <path d="M50 5V95M5 50H95" stroke="#188CC0" strokeOpacity=".5" />
          <circle cx="50" cy="50" r="3" fill="#6D66FF" />
        </motion.svg>
      </div>

      <div className="wrap relative">
        <Reveal>
          <Heading
            title="LET'S TALK ABOUT YOUR PROJECT"
            sub="Answer a few quick questions and we'll reply on WhatsApp with next steps."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <QuoteBuilder service={service} setService={setService} />
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col items-center gap-5 text-center">
            <p className="text-sm text-mute">
              Prefer to talk? Message us directly.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Pill
                icon={Phone}
                label={`WhatsApp/Phone ${BRAND.phone}`}
                href={waLink('Hello Vector Vision, I would like a quote.')}
                color="#25D366"
              />
              <Pill
                icon={Facebook}
                label="Facebook"
                href="https://www.facebook.com/profile.php?id=61572063392339"
                color="#4C8DFF"
              />
              <Pill
                icon={Instagram}
                label="Instagram"
                href="https://www.instagram.com/vectorvision.printer/"
                color="#EC008C"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}