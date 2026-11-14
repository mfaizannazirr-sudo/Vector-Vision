import { MessageCircle } from 'lucide-react'
import { waLink } from '../data'
import { Reveal } from './ui'
export default function CTA() {
  return (
    <section className="sec"><div className="wrap"><Reveal>
      <div className="grad-bg animate-drift relative overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:px-16 sm:py-24">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan/30 blur-3xl" />
        <h2 className="relative mx-auto max-w-3xl text-4xl font-extrabold leading-[1.05] sm:text-6xl">HAVE AN IDEA? LET'S MAKE IT REAL.</h2>
        <p className="relative mx-auto mt-6 max-w-xl text-white/85">Your imagination deserves exceptional printing. Let's create something remarkable together.</p>
        <div className="relative mt-10 flex flex-wrap justify-center gap-4">
          <a href="#contact" className="btn bg-white text-ink hover:-translate-y-0.5">Start Your Project</a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn border border-white/50 hover:bg-white/10"><MessageCircle size={16} /> Contact Us on WhatsApp</a>
        </div>
      </div>
    </Reveal></div></section>
  )
}
