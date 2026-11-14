import { motion } from 'framer-motion'
import { WHY, STEPS } from '../data'
import { Heading, Reveal } from './ui'
export function Why() {
  return (
    <section className="sec"><div className="wrap">
      <Heading title="WHY BUSINESSES CHOOSE VECTOR VISION" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {WHY.map((w, i) => (
          <Reveal key={w.t} delay={i * 0.08}>
            <div className="h-full rounded-3xl border border-line bg-card p-7 transition hover:border-cyan/60 hover:shadow-[0_0_40px_-12px_#00D4FF]">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl grad-bg"><w.icon size={22} /></div>
              <h3 className="text-xl font-bold">{w.t}</h3><p className="mt-2 text-sm text-mute">{w.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div></section>
  )
}
export function Process() {
  return (
    <section className="sec bg-panel"><div className="wrap">
      <Heading title="FROM IDEA TO PRINT IN FIVE STEPS" center />
      <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
        <motion.div className="absolute left-[10%] right-[10%] top-6 hidden h-px origin-left bg-gradient-to-r from-brand via-cyan to-violet lg:block"
          initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} />
        {STEPS.map((s, i) => (
          <Reveal key={s} delay={i * 0.12}>
            <li className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center">
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cyan/50 bg-ink font-display font-bold text-cyan shadow-[0_0_24px_-4px_#00D4FF]">0{i + 1}</span>
              <h3 className="self-center text-lg font-semibold lg:mt-4 lg:self-auto">{s}</h3>
            </li>
          </Reveal>
        ))}
      </ol>
    </div></section>
  )
}
