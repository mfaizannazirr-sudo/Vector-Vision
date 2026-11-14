import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { SERVICES } from '../data'
import { Heading, Reveal } from './ui'
export default function Services({ onQuote }) {
  return (
    <section id="services" className="sec">
      <div className="wrap">
        <Heading title="EVERYTHING YOUR BRAND NEEDS, DESIGNED AND PRINTED." sub="Three service lines, one team. Pick a category to see what we make." />
        <div className="grid gap-6 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1} className="h-full">
              <motion.article whileHover={{ y: -8 }} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card transition-colors hover:border-brand/60">
                <div className={`relative flex h-40 items-center justify-center bg-gradient-to-br ${s.grad} opacity-90`}>
                  <s.icon size={64} strokeWidth={1.3} className="transition duration-500 group-hover:scale-110 group-hover:rotate-3" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-2xl font-bold">{s.id}</h3>
                  <p className="mt-2 text-sm text-mute">{s.desc}</p>
                  <ul className="mt-6 grid flex-1 grid-cols-1 gap-x-4 gap-y-2 text-sm sm:grid-cols-2">
                    {s.items.map(x => <li key={x} className="flex items-start gap-2 text-mute"><Check size={14} className="mt-1 shrink-0 text-cyan" />{x}</li>)}
                  </ul>
                  <button onClick={() => onQuote(s.id)} className="btn-ghost mt-8 w-full">Get a Quote</button>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
