import { Facebook, Instagram } from 'lucide-react'
import logo from '../assets/logo.png'
import { BRAND, NAV, SERVICES } from '../data'
export default function Footer() {
  return (
    <footer className="border-t border-line pt-16 pb-8"><div className="wrap">
      <div className="grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <img src={logo} alt="Vector Vision" loading="lazy" className="h-20 w-auto" />
          <p className="mt-4 font-display text-sm font-bold grad-text">WE PRINT WHAT YOU IMAGINE.</p>
          <p className="mt-3 text-sm text-mute">Graphic designing, printing and custom packaging for businesses across Pakistan.</p>
        </div>
        <div><h3 className="mb-4 text-base font-bold">Quick Links</h3><ul className="space-y-2 text-sm text-mute">{NAV.map(([n, h]) => <li key={h}><a className="hover:text-white" href={h}>{n}</a></li>)}</ul></div>
        <div><h3 className="mb-4 text-base font-bold">Services</h3><ul className="space-y-2 text-sm text-mute">{SERVICES.map(s => <li key={s.id}><a className="hover:text-white" href="#services">{s.id}</a></li>)}</ul></div>
        <div><h3 className="mb-4 text-base font-bold">Contact</h3>
          <ul className="space-y-2 text-sm text-mute"><li><a className="hover:text-white" href={`tel:${BRAND.phone}`}>{BRAND.phone}</a></li><li>Pakistan</li></ul>
          <div className="mt-4 flex gap-3">
            <a aria-label="Facebook" href={BRAND.facebook} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line p-2.5 hover:border-cyan hover:text-cyan"><Facebook size={18} /></a>
            <a aria-label="Instagram" href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line p-2.5 hover:border-cyan hover:text-cyan"><Instagram size={18} /></a>
          </div>
        </div>
      </div>
      <p className="mt-14 border-t border-line pt-6 text-center text-xs text-mute">© {new Date().getFullYear()} Vector Vision. All rights reserved.</p>
    </div></footer>
  )
}
