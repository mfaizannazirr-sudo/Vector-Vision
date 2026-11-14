import { Sparkles, Gem, Eye, Layers } from 'lucide-react'
import { Reveal } from './ui'
import logo from '../assets/logo.png'
const PTS = [[Sparkles, 'Creative Excellence'], [Gem, 'Premium Print Quality'], [Eye, 'Attention to Detail'], [Layers, 'Complete Printing Solutions']]
export default function About() {
  return (
    <section id="about" className="sec bg-panel">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand/30 to-violet/30 blur-2xl" />
            <div className="relative rounded-[2rem] border border-line bg-card p-10">
              <img src={logo} alt="Vector Vision pen-nib W logo" loading="lazy" className="w-full" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-4xl font-extrabold leading-[1.05] sm:text-6xl">CREATIVITY MEETS PRECISION.</h2>
          <p className="mt-6 max-w-xl text-mute">At Vector Vision, we bring ideas to life through creative graphic designing, professional printing, and innovative packaging solutions. We combine creativity, attention to detail, and quality printing to help businesses build a powerful visual identity.</p>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {PTS.map(([I, t]) => (
              <li key={t} className="flex items-center gap-3 rounded-2xl border border-line bg-card px-4 py-4">
                <I className="shrink-0 text-cyan" size={20} /><span className="font-medium">{t}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
