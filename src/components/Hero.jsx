import { Component, useEffect, useRef } from 'react'
import {
  motion,
  useReducedMotion,
} from 'framer-motion'

import { ArrowDown, Package, Tag, Printer } from 'lucide-react'
import logo from '../assets/logo.png'

// ==========================================
// PARTICLE FIELD (90,000 dots, cursor blows through)
// ==========================================

const USE_LOGO = true // false = always use the CMY print-overlap design
const DESKTOP_COUNT = 200000
const MOBILE_COUNT = 100000
const RADIUS = 130 // cursor blast radius in px

/* ---------- build the shape the dots will form ---------- */
function sampleShape(img, count) {
  const S = 640
  const c = document.createElement('canvas')
  c.width = c.height = S
  const ctx = c.getContext('2d', { willReadFrequently: true })

  const read = (isVisible) => {
    const data = ctx.getImageData(0, 0, S, S).data
    const cand = []
    for (let i = 0; i < S * S; i++) {
      if (isVisible(data[i * 4], data[i * 4 + 1], data[i * 4 + 2], data[i * 4 + 3])) cand.push(i)
    }
    return { data, cand }
  }

  let result = null

  // 1) try the logo
  if (img) {
    const scale = Math.min(S / img.width, S / img.height) * 0.9
    const w = img.width * scale
    const h = img.height * scale
    ctx.drawImage(img, (S - w) / 2, (S - h) / 2, w, h)
    const r = read((R, G, B, A) => A > 60)
    const frac = r.cand.length / (S * S)
    // reject empty images and opaque rectangles
    if (r.cand.length > 2000 && frac < 0.8) result = r
  }

  // 2) fallback: CMY print overlap + registration mark
  if (!result) {
    ctx.clearRect(0, 0, S, S)
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, S, S)
    ctx.globalCompositeOperation = 'multiply'
    const circle = (x, y, color) => {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.arc(x, y, 150, 0, Math.PI * 2)
      ctx.fill()
    }
    circle(S / 2, S / 2 - 70, '#00AEEF')
    circle(S / 2 - 85, S / 2 + 70, '#EC008C')
    circle(S / 2 + 85, S / 2 + 70, '#FFF200')
    ctx.globalCompositeOperation = 'source-over'
    ctx.strokeStyle = '#8a93a8'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(S / 2, S / 2, 270, 0, Math.PI * 2)
    ctx.moveTo(S / 2, 20)
    ctx.lineTo(S / 2, S - 20)
    ctx.moveTo(20, S / 2)
    ctx.lineTo(S - 20, S / 2)
    ctx.stroke()
    result = read((R, G, B) => R + G + B < 720)
  }

  const { data, cand } = result
  const nx = new Float32Array(count)
  const ny = new Float32Array(count)
  const rgb = new Uint8Array(count * 3)
  const palette = [[0, 174, 239], [236, 0, 140], [255, 242, 0]]

  for (let i = 0; i < count; i++) {
    const idx = cand[(Math.random() * cand.length) | 0]
    nx[i] = ((idx % S) + Math.random()) / S
    ny[i] = (((idx / S) | 0) + Math.random()) / S
    let r = data[idx * 4]
    let g = data[idx * 4 + 1]
    let b = data[idx * 4 + 2]
    if (0.299 * r + 0.587 * g + 0.114 * b < 70) {
      // too dark for a dark site: use a light ink color
      ;[r, g, b] = Math.random() < 0.25 ? palette[(Math.random() * 3) | 0] : [205, 210, 225]
    }
    rgb[i * 3] = r
    rgb[i * 3 + 1] = g
    rgb[i * 3 + 2] = b
  }
  return { nx, ny, rgb }
}

/* ---------- WebGL shaders ---------- */
const VS = `
attribute vec2 a_pos; attribute vec3 a_col;
uniform vec2 u_res; uniform float u_size;
varying vec3 v_col;
void main(){
  vec2 c = a_pos / u_res * 2.0 - 1.0;
  gl_Position = vec4(c.x, -c.y, 0.0, 1.0);
  gl_PointSize = u_size;
  v_col = a_col;
}`

const FS = `
precision mediump float;
varying vec3 v_col;
void main(){
  float a = smoothstep(0.5, 0.15, length(gl_PointCoord - 0.5)) * 0.95;
  gl_FragColor = vec4(v_col * a, a);
}`

function compile(gl, type, src) {
  const s = gl.createShader(type)
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn('Shader compile failed:', gl.getShaderInfoLog(s))
    return null
  }
  return s
}

// Keeps the site alive if the particle layer ever fails
class ParticleBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error) {
    console.warn('ParticleField disabled:', error)
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function ParticleField({ targetRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
    })
    if (!gl || gl.isContextLost()) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4
    const N = small ? MOBILE_COUNT : DESKTOP_COUNT

    // program
    const vs = compile(gl, gl.VERTEX_SHADER, VS)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FS)
    const prog = gl.createProgram()
    if (!vs || !fs || !prog) return
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('Particle shader failed:', gl.getProgramInfoLog(prog))
      return
    }
    gl.useProgram(prog)

    const uRes = gl.getUniformLocation(prog, 'u_res')
    const uSize = gl.getUniformLocation(prog, 'u_size')
    const aPos = gl.getAttribLocation(prog, 'a_pos')
    const aCol = gl.getAttribLocation(prog, 'a_col')

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    const pos = new Float32Array(N * 2)
    const vel = new Float32Array(N * 2)
    const home = new Float32Array(N * 2)
    const kArr = new Float32Array(N)
    for (let i = 0; i < N; i++) kArr[i] = 0.02 + Math.random() * 0.04 // organic settle

    const posBuf = gl.createBuffer()
    const colBuf = gl.createBuffer()

    let W = 1
    let H = 1
    let dpr = 1
    let shape = null
    let mx = -9999
    let my = -9999
    let lastX = null
    let lastY = null
    let mSpeed = 0
    let visible = true
    let raf = 0
    let cancelled = false
    let awake = true // false = every dot is at rest, so skip all work
    let fx = 0 // logo frame position and size, in canvas px
    let fy = 0
    let fsz = 0

    const draw = () => {
      if (gl.isContextLost()) return
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos)
      gl.enableVertexAttribArray(aPos)
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
      gl.bindBuffer(gl.ARRAY_BUFFER, colBuf)
      gl.enableVertexAttribArray(aCol)
      gl.vertexAttribPointer(aCol, 3, gl.UNSIGNED_BYTE, true, 0, 0)
      gl.drawArrays(gl.POINTS, 0, N)
    }

    const layout = () => {
      if (!shape || !targetRef.current) return
      const cr = canvas.getBoundingClientRect()
      const tr = targetRef.current.getBoundingClientRect()
      const side = Math.min(tr.width, tr.height)
      const ox = tr.left - cr.left + (tr.width - side) / 2
      const oy = tr.top - cr.top + (tr.height - side) / 2
      fx = ox
      fy = oy
      fsz = side
      for (let i = 0; i < N; i++) {
        home[i * 2] = ox + shape.nx[i] * side
        home[i * 2 + 1] = oy + shape.ny[i] * side
      }
      if (reduced) {
        pos.set(home)
        draw()
      }
      awake = true // let the dots glide to their new homes
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = canvas.clientWidth
      H = canvas.clientHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, W, H)
      gl.uniform1f(uSize, Math.max(1.3, 1.7 * dpr))
      layout()
    }

    const R2 = RADIUS * RADIUS
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible || !shape || !awake) return

      mSpeed *= 0.9
      const active = mx > -9000
      let maxE = 0

      for (let i = 0; i < N; i++) {
        const ix = i * 2
        const iy = ix + 1
        let x = pos[ix]
        let y = pos[iy]
        let vx = vel[ix]
        let vy = vel[iy]

        if (active) {
          const dx = x - mx
          const dy = y - my
          const d2 = dx * dx + dy * dy
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2)
            let f = 1 - d / RADIUS
            f *= f
            const push = f * (5 + mSpeed * 0.25)
            const inv = 1 / d
            // push outward plus a little sideways swirl so it feels like wind
            vx += (dx * inv - dy * inv * 0.5) * push
            vy += (dy * inv + dx * inv * 0.5) * push
          }
        }

        const k = kArr[i]
        vx += (home[ix] - x) * k
        vy += (home[iy] - y) * k
        vx *= 0.88
        vy *= 0.88
        x += vx
        y += vy
        pos[ix] = x
        pos[iy] = y
        vel[ix] = vx
        vel[iy] = vy

        const ex = home[ix] - x
        const ey = home[iy] - y
        const e = vx * vx + vy * vy + ex * ex + ey * ey
        if (e > maxE) maxE = e
      }

      // everything is back home and nobody is touching it: go to sleep
      if (!active && maxE < 0.25) {
        pos.set(home)
        vel.fill(0)
        awake = false
      }
      draw()
    }

    // pointer
    const onLeave = () => {
      mx = my = -9999
      lastX = lastY = null
    }
    const onMove = (e) => {
      if (reduced) return
      // hovering the navbar never wakes the dots, so its animations stay smooth
      if (e.target instanceof Element && e.target.closest('header')) {
        onLeave()
        return
      }
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const m = RADIUS * 0.5
      // only react when the cursor is near the logo frame
      if (x < fx - m || x > fx + fsz + m || y < fy - m || y > fy + fsz + m) {
        onLeave()
        return
      }
      mx = x
      my = y
      if (lastX !== null) mSpeed = Math.min(Math.hypot(mx - lastX, my - lastY), 60)
      lastX = mx
      lastY = my
      awake = true
    }
    const onUp = (e) => {
      if (e.pointerType !== 'mouse') onLeave()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    window.addEventListener('scroll', onLeave, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)

    // observers
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
    })
    io.observe(canvas)
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    if (targetRef.current) ro.observe(targetRef.current)

    // build shape from the logo, then start
    const start = (img) => {
      if (cancelled) return
      try {
        shape = sampleShape(img, N)
      } catch (err) {
        console.warn('Logo sampling failed, using fallback shape:', err)
        shape = sampleShape(null, N)
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, colBuf)
      gl.bufferData(gl.ARRAY_BUFFER, shape.rgb, gl.STATIC_DRAW)
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf)
      gl.bufferData(gl.ARRAY_BUFFER, pos, gl.DYNAMIC_DRAW)
      resize()
      if (!reduced) {
        // intro: dots start scattered and rush into the shape
        for (let i = 0; i < N; i++) {
          pos[i * 2] = Math.random() * W
          pos[i * 2 + 1] = Math.random() * H
        }
        awake = true
        raf = requestAnimationFrame(tick)
      }
    }

    if (USE_LOGO) {
      const img = new Image()
      img.onload = () => start(img)
      img.onerror = () => start(null)
      img.src = logo
    } else {
      start(null)
    }

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      window.removeEventListener('scroll', onLeave)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      // free GPU objects, but do NOT lose the context (breaks StrictMode re-run)
      if (!gl.isContextLost()) {
        gl.deleteBuffer(posBuf)
        gl.deleteBuffer(colBuf)
        gl.deleteProgram(prog)
        gl.deleteShader(vs)
        gl.deleteShader(fs)
      }
    }
  }, [targetRef])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}

// ==========================================
// SHARED DATA + VARIANTS
// ==========================================

const INK = ['#00AEEF', '#EC008C', '#FFF200', '#9aa0ad']
const TINTS = [0.3, 0.5, 0.75, 1]
const SERVICES = [
  'Offset printing',
  'Digital printing',
  'Custom packaging',
  'Labels & stickers',
]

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

// ==========================================
// BACKGROUND (calm, always moving)
// ==========================================

function HeroBackdrop() {
  const reduce = useReducedMotion()

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Soft static glows */}
      <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-brand/20 blur-[140px]" />
      <div className="absolute -right-40 top-1/3 h-[460px] w-[460px] rounded-full bg-[#6D66FF]/15 blur-[140px]" />

      {/* Fine print grid, faded toward the edges */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />

      {/* Pen-tool bezier curve with anchors and handles */}
      <svg
        viewBox="0 0 1200 500"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-x-0 top-[18%] h-[60%] w-full"
        fill="none"
      >
        <motion.path
          d="M0 300 C200 50 400 450 700 200 S1000 100 1200 250"
          stroke="white"
          strokeOpacity=".10"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.8, delay: 0.8, ease: 'easeInOut' }}
        />
        <g stroke="#188CC0" strokeOpacity=".3" strokeWidth="1">
          <path d="M0 300L200 50" />
          <path d="M700 200L400 450" />
          <path d="M700 200L1000 -50" />
          <path d="M1200 250L1000 100" />
        </g>
        <g fill="#080B12" stroke="#6D66FF" strokeOpacity=".55" strokeWidth="1.5">
          <rect x="694" y="194" width="12" height="12" />
          <rect x="4" y="294" width="12" height="12" />
          <rect x="1184" y="244" width="12" height="12" />
        </g>
        <g fill="#188CC0" fillOpacity=".5">
          <circle cx="200" cy="50" r="4" />
          <circle cx="400" cy="450" r="4" />
          <circle cx="1000" cy="-50" r="4" />
          <circle cx="1000" cy="100" r="4" />
        </g>
      </svg>

      {/* Ruler along the left edge */}
      <div className="absolute left-0 top-[32%] hidden h-64 w-5 lg:block">
        <div
          className="absolute inset-0 w-2"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, rgba(255,255,255,.25) 0 1px, transparent 1px 8px)',
          }}
        />
        <div
          className="absolute inset-0 w-4"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, rgba(255,255,255,.45) 0 1px, transparent 1px 40px)',
          }}
        />
      </div>

      {/* Scrolling halftone band along the bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-28 overflow-hidden opacity-30"
        style={{
          maskImage: 'linear-gradient(to top, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to top, black, transparent)',
        }}
      >
        <motion.div
          className="absolute inset-y-0 -left-4 w-[calc(100%+32px)]"
          style={{
            backgroundImage: 'radial-gradient(#188CC0 1.6px, transparent 1.9px)',
            backgroundSize: '16px 16px',
          }}
          animate={reduce ? undefined : { x: [0, 16] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Moving layers (skipped for reduced motion) */}
      {!reduce && (
        <>
          {/* Drifting ink light: soft gradients, no blur filter or blend mode */}
          <motion.div
            className="absolute left-[-6%] top-[10%] h-[420px] w-[420px] rounded-full will-change-transform"
            style={{
              background:
                'radial-gradient(circle, rgba(0,174,239,.22), transparent 65%)',
            }}
            animate={{ x: [0, 140, 40, 0], y: [0, 60, 150, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute right-[-4%] top-[30%] h-[380px] w-[380px] rounded-full will-change-transform"
            style={{
              background:
                'radial-gradient(circle, rgba(236,0,140,.20), transparent 65%)',
            }}
            animate={{ x: [0, -130, -30, 0], y: [0, 90, -40, 0] }}
            transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}
    </div>
  )
}

// ==========================================
// KINETIC HEADLINE
// ==========================================

function KineticHeadline() {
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
          className="h-[2px] w-[58px] origin-left bg-gradient-to-r from-brand to-violet"
          animate={{ scaleX: [0.62, 1, 0.62] }}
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
          <motion.span variants={wordVariants} className="block">
            WE PRINT
          </motion.span>
        </span>

        <span className="block overflow-hidden pb-2">
          <motion.span variants={wordVariants} className="block">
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
// PROOF SHEET (frames the particle logo)
// ==========================================

function FloatChip({ icon: Icon, label, color, className, delay = 0 }) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={`absolute hidden items-center gap-2 rounded-full border border-white/15 bg-[#0d1220]/90 py-1.5 pl-1.5 pr-3.5 text-xs font-medium text-white shadow-xl shadow-black/40 sm:flex ${className}`}
      animate={reduce ? undefined : { y: [0, -8, 0] }}
      transition={{
        duration: 5 + delay,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      <span
        className="flex h-6 w-6 items-center justify-center rounded-full"
        style={{ backgroundColor: color }}
      >
        <Icon size={13} strokeWidth={2.4} className="text-white" />
      </span>
      {label}
    </motion.div>
  )
}

function ProofFrame({ targetRef }) {
  const reduce = useReducedMotion()
  const mark = 'absolute bg-white/40'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[520px]"
    >
      {/* The dots gather inside this frame */}
      <div
        ref={targetRef}
        aria-hidden="true"
        className="relative aspect-square w-full rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] via-transparent to-white/[0.02] shadow-[0_0_80px_-20px_rgba(24,140,192,0.35)]"
      />

      {/* Trim crop marks outside each corner */}
      <div className="pointer-events-none absolute inset-0 hidden sm:block" aria-hidden="true">
        <span className={`${mark} -left-7 top-0 h-px w-5`} />
        <span className={`${mark} -top-7 left-0 h-5 w-px`} />
        <span className={`${mark} -right-7 top-0 h-px w-5`} />
        <span className={`${mark} -top-7 right-0 h-5 w-px`} />
        <span className={`${mark} -left-7 bottom-0 h-px w-5`} />
        <span className={`${mark} -bottom-7 left-0 h-5 w-px`} />
        <span className={`${mark} -right-7 bottom-0 h-px w-5`} />
        <span className={`${mark} -bottom-7 right-0 h-5 w-px`} />
      </div>

      {/* Registration mark on the corner */}
      <motion.svg
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-5 -top-5 hidden h-16 w-16 sm:block"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="50" cy="50" r="28" stroke="#188CC0" strokeOpacity=".5" strokeWidth="2" />
        <circle cx="50" cy="50" r="15" stroke="#6D66FF" strokeOpacity=".7" strokeWidth="2" />
        <path d="M50 5V95M5 50H95" stroke="#188CC0" strokeOpacity=".6" strokeWidth="2" />
        <circle cx="50" cy="50" r="3" fill="#6D66FF" />
      </motion.svg>

      {/* Floating service chips on the frame edges */}
      <FloatChip icon={Printer} label="Offset printing" color="#188CC0" className="-left-2 top-[12%]" />
      <FloatChip icon={Package} label="Packaging" color="#6D66FF" className="-right-2 top-[52%]" delay={1.2} />
      <FloatChip icon={Tag} label="Labels" color="#EC008C" className="-left-2 bottom-[9%]" delay={2.2} />

      {/* CMYK color bar + tagline */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex gap-2" aria-hidden="true">
          {INK.map((color) => (
            <div key={color} className="flex">
              {TINTS.map((tint) => (
                <span
                  key={tint}
                  className="block h-2.5 w-2.5"
                  style={{ backgroundColor: color, opacity: tint }}
                />
              ))}
            </div>
          ))}
        </div>

        <p className="text-[10px] font-bold tracking-[2px] text-white/70">
          DESIGN. PRINT. DELIVER.
        </p>
      </div>
    </motion.div>
  )
}

// ==========================================
// SCROLL CUE
// ==========================================

function ScrollCue() {
  const reduce = useReducedMotion()

  return (
    <a
      href="#services"
      aria-label="Scroll to services"
      className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.3em] text-white/40 transition-colors hover:text-white/80 lg:flex"
    >
      Scroll
      <motion.span
        animate={reduce ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown size={14} />
      </motion.span>
    </a>
  )
}

// ==========================================
// MAIN HERO SECTION
// ==========================================

export default function Hero() {
  const particleTarget = useRef(null)

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-28 pt-32 sm:pt-40"
    >
      {/* Layer 1: calm moving print background */}
      <HeroBackdrop />

      {/* Layer 2: 90,000-dot particle logo (isolated so it can never crash the page) */}
      <ParticleBoundary>
        <ParticleField targetRef={particleTarget} />
      </ParticleBoundary>

      {/* Layer 3: content */}
      <div className="wrap relative z-10 grid items-center gap-14 lg:grid-cols-2">
        {/* LEFT: message */}
        <div>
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

          {/* Service tags with CMYK dots */}
          <motion.ul
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08, delayChildren: 1.6 } },
            }}
            className="mt-10 flex flex-wrap gap-2.5"
          >
            {SERVICES.map((service, i) => (
              <motion.li
                key={service}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="flex items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/75"
              >
                <span
                  className="mr-2 inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: INK[i % INK.length] }}
                />
                {service}
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* RIGHT: the dots gather inside the proof sheet */}
        <ProofFrame targetRef={particleTarget} />
      </div>

      <ScrollCue />
    </section>
  )
}