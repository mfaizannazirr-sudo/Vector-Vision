import { motion } from 'framer-motion'
export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
)
export const Heading = ({ title, sub, center }) => (
  <div className={`mb-14 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
    <h2 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl">{title}</h2>
    {sub && <p className="mt-5 text-mute">{sub}</p>}
  </div>
)
