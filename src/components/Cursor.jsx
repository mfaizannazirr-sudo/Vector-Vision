/* import { useEffect, useRef } from 'react'

// Liquid-glass cursor: a frosted lens that trails the pointer, stretches along
// its direction of travel like a droplet, and swells over clickable elements.
export default function Cursor() {
  const lens = useRef(null), dot = useRef(null)

  useEffect(() => {
    const fine = matchMedia('(pointer: fine)').matches
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || calm) return
    const root = document.documentElement
    root.classList.add('has-cursor')

    let tx = -100, ty = -100, x = -100, y = -100, s = 1, ts = 1, st = 0, ang = 0, raf, seen = false
    const HOVER = 'a,button,input,select,textarea,label,[role="button"]'
    const show = v => { lens.current.style.opacity = v; dot.current.style.opacity = v }

    const move = e => {
      tx = e.clientX; ty = e.clientY
      if (!seen) { seen = true; x = tx; y = ty; show(1) }
    }
    const over = e => { ts = e.target.closest?.(HOVER) ? 1.9 : 1 }
    const down = () => { ts = 0.8 }
    const up = e => { ts = e.target.closest?.(HOVER) ? 1.9 : 1 }
    const leave = () => show(0)
    const enter = () => seen && show(1)

    const tick = () => {
      const dx = tx - x, dy = ty - y
      x += dx * 0.16; y += dy * 0.16
      s += (ts - s) * 0.14
      const speed = Math.min(Math.hypot(dx, dy) / 70, 0.5)
      st += (speed - st) * 0.18
      if (Math.hypot(dx, dy) > 1) ang = Math.atan2(dy, dx)
      lens.current.style.transform =
        `translate3d(${x - 24}px,${y - 24}px,0) rotate(${ang}rad) scale(${s * (1 + st)},${s * (1 - st * 0.45)})`
      dot.current.style.transform = `translate3d(${tx - 3}px,${ty - 3}px,0) scale(${ts > 1.5 ? 0 : 1})`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    addEventListener('mousemove', move, { passive: true })
    addEventListener('mouseover', over, { passive: true })
    addEventListener('mousedown', down); addEventListener('mouseup', up)
    document.addEventListener('mouseleave', leave); document.addEventListener('mouseenter', enter)
    return () => {
      cancelAnimationFrame(raf); root.classList.remove('has-cursor')
      removeEventListener('mousemove', move); removeEventListener('mouseover', over)
      removeEventListener('mousedown', down); removeEventListener('mouseup', up)
      document.removeEventListener('mouseleave', leave); document.removeEventListener('mouseenter', enter)
    }
  }, [])

  return (
    <div aria-hidden="true">
      <div ref={lens} className="glass-lens" style={{ opacity: 0 }} />
      <div ref={dot} className="glass-dot" style={{ opacity: 0 }} />
    </div>
  )
}


*/


