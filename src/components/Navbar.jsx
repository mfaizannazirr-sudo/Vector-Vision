import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'
import { NAV } from '../data'
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false), [open, setOpen] = useState(false)
  useEffect(() => { const f = () => setScrolled(window.scrollY > 24); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${scrolled || open ? 'bg-ink/85 backdrop-blur-xl border-b border-line' : 'bg-transparent'}`}>
      <nav className="wrap flex h-20 items-center justify-between" aria-label="Main">
        <a href="#home" aria-label="Vector Vision home"><img src={logo} alt="Vector Vision logo" className="h-14 w-auto" /></a>
        <ul className="hidden items-center gap-9 text-sm text-mute lg:flex">
          {NAV.map(([n, h]) => <li key={h}><a href={h} className="transition hover:text-white">{n}</a></li>)}
        </ul>
        <a href="#contact" className="btn-primary hidden lg:inline-flex">Get a Quote</a>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <div className="border-t border-line bg-ink/95 lg:hidden">
          <ul className="wrap flex flex-col gap-1 py-4">
            {NAV.map(([n, h]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-lg hover:bg-card">{n}</a></li>)}
            <li className="pt-2"><a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full">Get a Quote</a></li>
          </ul>
        </div>
      )}
    </header>
  )
}
