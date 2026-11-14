import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import logo from '../assets/logo.png'

const Float = ({ className, delay = 0, rot = 0, amp = 12, children }) => (
  <motion.div className={`absolute ${className}`} style={{ rotate: rot }}
    animate={{ y: [0, -amp, 0] }} transition={{ duration: 6 + delay, repeat: Infinity, ease: 'easeInOut', delay }}>{children}</motion.div>
)
// CSS-built mockups. Swap for real product photos later if you wish.
function Mockups() {
  return (
    <div className="relative mx-auto h-[400px] w-full max-w-[560px] sm:h-[520px]" aria-hidden="true">
      <div className="absolute inset-8 rounded-full bg-gradient-to-br from-brand/30 via-violet/20 to-cyan/20 blur-3xl" />
      <Float className="left-[8%] top-[4%] w-[62%]" rot={-6} delay={0}>
        <div className="aspect-[1.7] rounded-2xl border border-white/10 bg-gradient-to-br from-card to-panel p-4 shadow-2xl shadow-brand/20">
          <img src={logo} alt="" className="h-full w-full object-contain" />
        </div>
      </Float>
      <Float className="right-[2%] top-[22%] w-[42%]" rot={8} delay={1} amp={16}>
        <div className="aspect-[1.7] rounded-2xl bg-gradient-to-br from-brand to-violet p-4 shadow-2xl shadow-violet/30">
          <div className="h-2 w-10 rounded bg-white/80" /><div className="mt-2 h-1.5 w-16 rounded bg-white/40" />
        </div>
      </Float>
      <Float className="bottom-[10%] left-[4%] w-[34%]" rot={-4} delay={2}>
        <div className="relative aspect-square">
          <div className="absolute inset-x-0 bottom-0 top-[22%] rounded-xl bg-gradient-to-b from-[#1b2740] to-card border border-white/10 shadow-xl" />
          <div className="absolute inset-x-[-4%] top-[10%] h-[18%] -skew-x-6 rounded-lg bg-gradient-to-r from-cyan to-brand" />
          <div className="absolute inset-x-[30%] top-[52%] h-3 rounded bg-white/30" />
        </div>
      </Float>
      <Float className="bottom-[8%] left-[40%] w-[26%]" rot={5} delay={1.5} amp={14}>
        <div className="relative mx-auto aspect-[3/4] w-4/5">
          <div className="absolute left-1/4 top-[-10%] h-[22%] w-1/2 rounded-t-full border-4 border-b-0 border-violet/80" />
          <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-violet to-[#4b2fb3] shadow-xl shadow-violet/30" />
          <div className="absolute inset-x-[25%] top-[40%] h-2 rounded bg-white/50" />
        </div>
      </Float>
      <Float className="bottom-[14%] right-[6%] w-[24%]" delay={0.5} amp={10}>
        <div className="aspect-square rounded-full border border-white/20 bg-gradient-to-br from-cyan via-brand to-violet shadow-xl shadow-cyan/30" style={{ boxShadow: 'inset -8px -8px 18px rgba(0,0,0,.25)' }} />
      </Float>
      <Float className="right-[8%] top-[2%] w-[24%]" rot={14} delay={2.5} amp={8}>
        <div className="aspect-[3/4] rounded-lg border border-white/10 bg-card p-2">
          <div className="h-1/2 rounded bg-gradient-to-br from-cyan/70 to-brand/70" /><div className="mt-2 h-1.5 rounded bg-white/30" /><div className="mt-1 h-1.5 w-2/3 rounded bg-white/20" />
        </div>
      </Float>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-brand/20 blur-[140px]" />
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-5xl font-extrabold leading-[1] sm:text-7xl">
            WE PRINT <span className="grad-text animate-drift">WHAT YOU IMAGINE.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="mt-7 max-w-xl text-lg text-mute">
            From creative graphic designing to premium printing and custom packaging, we transform your ideas into exceptional printed experiences.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }} className="mt-9 flex flex-wrap gap-4">
            <a href="#services" className="btn-primary">Explore Our Services <ArrowDown size={16} /></a>
            <a href="#contact" className="btn-ghost">Get a Free Quote</a>
          </motion.div>
          <p className="mt-10 text-sm text-mute">Your One Stop Printing Solution.</p>
        </div>
        <Mockups />
      </div>
    </section>
  )
}
