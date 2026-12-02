
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'

import { ArrowDown } from 'lucide-react'
import logo from '../assets/logo.png'
import bag from '../assets/bag.png'

// ==========================================
// KINETIC TYPOGRAPHY HELPERS
// ==========================================

const wordVariants = {
  hidden: {
    opacity: 0,
    y: 90,
    rotateX: -70,
    filter: 'blur(12px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const letterVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    rotate: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: {
      duration: 0.45,
      ease: 'easeOut',
    },
  },
}

// ==========================================
// FLOATING PRODUCT WITH MOUSE PARALLAX
// ==========================================

const Float = ({
  className,
  delay = 0,
  rot = 0,
  amp = 12,
  depth = 20,
  mouseX,
  mouseY,
  children,
}) => {
  const moveX = useTransform(mouseX, [-0.5, 0.5], [-depth, depth])
  const moveY = useTransform(mouseY, [-0.5, 0.5], [-depth, depth])

  const tiltX = useTransform(mouseY, [-0.5, 0.5], [5, -5])
  const tiltY = useTransform(mouseX, [-0.5, 0.5], [-7, 7])

  return (
    <motion.div
      className={`absolute ${className}`}
      style={{
        x: moveX,
        y: moveY,
        rotateZ: rot,
        rotateX: tiltX,
        rotateY: tiltY,
        transformStyle: 'preserve-3d',
      }}
    >
      <motion.div
        animate={{ y: [0, -amp, 0] }}
        transition={{
          duration: 6 + delay,
          repeat: Infinity,
          ease: 'easeInOut',
          delay,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

// ==========================================
// PRODUCT MOCKUPS
// ==========================================

function Mockups({ mouseX, mouseY }) {
  return (
    <div
      className="relative mx-auto h-[400px] w-full max-w-[560px] sm:h-[520px]"
      style={{ perspective: 1000 }}
      aria-hidden="true"
    >
      {/* Background Glow */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-br from-brand/30 via-violet/20 to-cyan/20 blur-3xl" />

      {/* Business Card */}
      <Float
        className="left-[8%] top-[4%] w-[62%]"
        rot={-6}
        delay={0}
        depth={30}
        mouseX={mouseX}
        mouseY={mouseY}
      >
        <div className="aspect-[1.7] rounded-2xl border border-white/10 bg-gradient-to-br from-card to-panel p-4 shadow-2xl shadow-brand/20">
          <img
            src={logo}
            alt="Vector Vision"
            className="h-full w-full object-contain"
          />
        </div>
      </Float>

      {/* Gradient Business Card */}
      <Float
        className="right-[2%] top-[22%] w-[42%]"
        rot={8}
        delay={1}
        amp={16}
        depth={45}
        mouseX={mouseX}
        mouseY={mouseY}
      >
        <div className="aspect-[1.7] rounded-2xl bg-gradient-to-br from-brand to-violet p-4 shadow-2xl shadow-violet/30">
          <div className="h-2 w-10 rounded bg-white/80" />
          <div className="mt-2 h-1.5 w-16 rounded bg-white/40" />
        </div>
      </Float>

      {/* Packaging Box */}
      <Float
        className="bottom-[10%] left-[4%] w-[34%]"
        rot={-4}
        delay={2}
        depth={38}
        mouseX={mouseX}
        mouseY={mouseY}
      >
        <div className="relative aspect-square">
          <div className="absolute inset-x-0 bottom-0 top-[22%] rounded-xl border border-white/10 bg-gradient-to-b from-[#1b2740] to-card shadow-xl" />
          <div className="absolute inset-x-[-4%] top-[10%] h-[18%] -skew-x-6 rounded-lg bg-gradient-to-r from-cyan to-brand" />
          <div className="absolute inset-x-[30%] top-[52%] h-3 rounded bg-white/30" />
          
        </div>
      </Float>

      {/* Shopping Bag */}
      <Float
        className="bottom-[8%] left-[40%] w-[26%]"
        rot={5}
        delay={1.5}
        amp={14}
        depth={55}
        mouseX={mouseX}
        mouseY={mouseY}
      >
        <div className="relative mx-auto aspect-[3/4] w-4/5">
          <div className="absolute left-1/4 top-[-10%] h-[22%] w-1/2 rounded-t-full border-4 border-b-0 border-violet/80" />
          <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-violet to-[#4b2fb3] shadow-xl shadow-violet/30" />
          <div className="absolute inset-x-[25%] top-[40%] h-2 rounded bg-white/50" />
        </div>
      </Float>

      {/* Gradient Sphere */}
      <Float
        className="bottom-[14%] right-[6%] w-[24%]"
        delay={0.5}
        amp={10}
        depth={65}
        mouseX={mouseX}
        mouseY={mouseY}
      >
        <div
          className="aspect-square rounded-full border border-white/20 bg-gradient-to-br from-cyan via-brand to-violet shadow-xl shadow-cyan/30"
          style={{
            boxShadow: 'inset -8px -8px 18px rgba(0,0,0,.25)',
          }}
        />
      </Float>

      {/* Mini Product Card */}
      <Float
        className="right-[8%] top-[2%] w-[24%]"
        rot={14}
        delay={2.5}
        amp={8}
        depth={25}
        mouseX={mouseX}
        mouseY={mouseY}
      >
        <div className="aspect-[3/4] rounded-lg border border-white/10 bg-card p-2">
          <div className="h-1/2 rounded bg-gradient-to-br from-cyan/70 to-brand/70" />
          <div className="mt-2 h-1.5 rounded bg-white/30" />
          <div className="mt-1 h-1.5 w-2/3 rounded bg-white/20" />
        </div>
      </Float>
    </div>
  )
}

// ==========================================
// PRINT STUDIO BACKGROUND
// ==========================================

function HeroBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Halftone pattern */}
      <div
        className="absolute right-0 top-10 h-[450px] w-[450px] opacity-[0.12]"
        style={{
          backgroundImage: 'radial-gradient(#188CC0 1.5px, transparent 1.5px)',
          backgroundSize: '14px 14px',
          maskImage: 'radial-gradient(circle, black, transparent 70%)',
        }}
      />

      {/* CMYK-inspired gradient glow */}
      <motion.div
        className="absolute right-[10%] top-[20%] h-72 w-72 rounded-full bg-[#6D66FF]/10 blur-[110px]"
        animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="absolute bottom-0 left-[30%] h-64 w-64 rounded-full bg-[#188CC0]/10 blur-[100px]"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Printing registration mark */}
      <motion.div
        className="absolute right-[12%] top-[16%] hidden sm:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
      >
        <svg viewBox="0 0 100 100" width="100" height="100" fill="none">
          <circle cx="50" cy="50" r="28" stroke="#188CC0" strokeOpacity=".35" />
          <circle cx="50" cy="50" r="15" stroke="#6D66FF" strokeOpacity=".5" />
          <path d="M50 5V95M5 50H95" stroke="#188CC0" strokeOpacity=".5" />
          <circle cx="50" cy="50" r="3" fill="#6D66FF" />
        </svg>
      </motion.div>

      {/* Packaging dieline decoration */}
      <motion.div
        className="absolute -left-8 bottom-[12%] hidden lg:block"
        animate={{ y: [0, -12, 0], rotate: [-8, -5, -8] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 180 180" width="180" fill="none">
          <path
            d="M40 45L90 20L140 45V125L90 155L40 125V45Z"
            stroke="#188CC0"
            strokeWidth="1.2"
            strokeDasharray="5 5"
            strokeOpacity=".4"
          />
          <path
            d="M90 20V100M40 45L90 75L140 45M90 100L140 125M90 100L40 125"
            stroke="#6D66FF"
            strokeOpacity=".4"
            strokeDasharray="4 4"
          />
        </svg>
      </motion.div>

      {/* Floating color swatches */}
      <motion.div
        className="absolute left-[45%] top-[12%] hidden sm:flex gap-1.5"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        {['#00AEEF', '#EC008C', '#FFF200', '#231F20'].map(color => (
          <div
            key={color}
            className="h-3 w-3 rounded-full opacity-50"
            style={{ backgroundColor: color }}
          />
        ))}
      </motion.div>

      {/* Fine print grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)
          `,
          backgroundSize: '70px 70px',
        }}
      />
    </div>
  )
}

// ==========================================
// KINETIC HEADLINE
// ==========================================

function KineticHeadline() {
  const firstLine = ['WE', 'PRINT']
  const secondLine = ['WHAT', 'YOU']
  const thirdLine = ['IMAGINE.']

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.15,
      },
    },
  }

  const renderWords = (words, className = '') => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`flex flex-wrap gap-x-3 ${className}`}
      style={{ perspective: 800 }}
    >
      {words.map((word, index) => (
        <motion.span
          key={word}
          variants={wordVariants}
          className="inline-block"
          style={{ transformOrigin: 'bottom' }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  )

  return (
    <div className="relative">
      {/* Small futuristic label */}
      <motion.div
        initial={{ opacity: 0, x: -25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mb-5 flex items-center gap-3"
      >
        <motion.span
          className="h-[2px] w-9 bg-gradient-to-r from-brand to-violet"
          animate={{ width: [36, 58, 36] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <span className="text-xs font-bold uppercase tracking-[0.35em] text-brand">
          Printing • Design • Creativity
        </span>
      </motion.div>

      <motion.h1
        className="text-[clamp(3.2rem,7.2vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[-0.065em]"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.17,
              delayChildren: 0.2,
            },
          },
        }}
      >
        <span className="block overflow-hidden pb-2">
          <motion.span
            variants={wordVariants}
            className="block"
          >
            WE PRINT
          </motion.span>
        </span>

        <span className="block overflow-hidden pb-2">
          <motion.span
            variants={wordVariants}
            className="block"
          >
            WHAT YOU
          </motion.span>
        </span>

        <span className="relative block overflow-hidden pb-3">
          <motion.span
            variants={wordVariants}
            className="grad-text animate-drift relative inline-block"
          >
            IMAGINE.
          </motion.span>
        </span>
      </motion.h1>

      {/* Animated gradient underline */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: '72%', opacity: 1 }}
        transition={{
          delay: 1.15,
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative mt-4 h-[3px] max-w-[300px] overflow-hidden rounded-full bg-white/10"
      >
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#188CC0] via-[#6D66FF] to-cyan"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>

      {/* Small animated typography detail */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.25, duration: 0.6 }}
        className="mt-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-mute"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_12px_#188CC0]" />
        Ideas into printed reality
      </motion.div>
    </div>
  )
}

// ==========================================
// MAIN HERO SECTION
// ==========================================

export default function Hero() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const smoothX = useSpring(mouseX, {
    stiffness: 100,
    damping: 20,
    mass: 0.5,
  })

  const smoothY = useSpring(mouseY, {
    stiffness: 100,
    damping: 20,
    mass: 0.5,
  })

  const textX = useTransform(smoothX, [-0.5, 0.5], [10, -10])
  const textY = useTransform(smoothY, [-0.5, 0.5], [8, -8])

  const handleMouseMove = (e) => {
    if (e.pointerType !== 'mouse') return

    const rect = e.currentTarget.getBoundingClientRect()

    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5

    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      id="home"
   /*   onPointerMove={handleMouseMove}
      onPointerLeave={handleMouseLeave} */
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-brand/20 blur-[140px]" />

      <HeroBackground />

      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        {/* LEFT CONTENT */}
        <motion.div
          style={{
            x: textX,
            y: textY,
          }}
        >
          <KineticHeadline />

          <motion.p
            initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="mt-7 max-w-xl text-lg text-mute"
          >
            From creative graphic designing to premium printing and
            custom packaging, we transform your ideas into exceptional
            printed experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.7 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a href="#services" className="btn-primary">
              Explore Our Services
              <ArrowDown size={16} />
            </a>

            <a href="#contact" className="btn-ghost">
              Get a Free Quote
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.7 }}
            className="mt-10 text-sm text-mute"
          >
            Your One Stop Printing Solution.
          </motion.p>
        </motion.div>

        {/* RIGHT INTERACTIVE MOCKUPS */}
        <Mockups
          mouseX={smoothX}
          mouseY={smoothY}
        />
      </div>
    </section>
  )
}
