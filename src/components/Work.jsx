import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FILTERS, WORK } from '../data'
import { Heading } from './ui'
export default function Work({ onQuote }) {
  const [f, setF] = useState('All')
  const list = WORK.filter(w => f === 'All' || w.c === f)
  return (
    <section id="work" className="sec bg-panel">
      <div className="wrap">
        <Heading title="FEATURED WORK" sub="A preview of the kind of projects we produce. Sample tiles are placeholders until your own photos are added." />
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {FILTERS.map(x => (
            <button key={x} onClick={() => setF(x)} aria-pressed={f === x}
              className={`rounded-full border px-4 py-2 text-sm transition ${f === x ? 'grad-bg border-transparent' : 'border-line text-mute hover:border-cyan hover:text-white'}`}>{x}</button>
          ))}
        </div>
        <motion.div layout className="grid auto-rows-[200px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map(w => (
              <motion.figure layout key={w.t} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
                className={`group relative overflow-hidden rounded-3xl border border-line bg-card ${w.span || ''}`}>
                {w.image
                  ? <img src={w.image} alt={w.t} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  : <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${w.g} opacity-70 transition duration-700 group-hover:scale-110`}><w.icon size={72} strokeWidth={1.2} /></div>}
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/95 to-transparent p-5">
                  <div><p className="font-display font-bold">{w.t}</p><p className="text-xs text-mute">{w.c}</p></div>
                  <button onClick={() => onQuote(w.c)} className="rounded-full bg-white/10 px-3 py-1.5 text-xs opacity-100 backdrop-blur transition hover:bg-white/20 sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100">Order similar</button>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
