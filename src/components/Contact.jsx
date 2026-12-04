import { useState } from 'react'
import { Phone, Facebook, Instagram, Send, MessageCircle } from 'lucide-react'
import { BRAND, SERVICES, waLink } from '../data'
import { Heading } from './ui'

const OPTIONS = [...SERVICES.flatMap(s => s.items), 'Other']
const field = 'w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm outline-none transition placeholder:text-mute/60 focus:border-cyan'

export default function Contact({ service, setService }) {
  const [v, setV] = useState({ name: '', phone: '', email: '', details: '' })
  const [err, setErr] = useState({}), [sent, setSent] = useState(false)
  const set = k => e => setV({ ...v, [k]: e.target.value })

  const submit = e => {
    e.preventDefault()
    const x = {}
    if (v.name.trim().length < 2) x.name = 'Enter your full name.'
    if (!/^(\+?92|0)3\d{9}$|^\+?\d{9,14}$/.test(v.phone.replace(/[\s-]/g, ''))) x.phone = 'Enter a valid phone number.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = 'Enter a valid email address.'
    if (!service) x.service = 'Choose the service you need.'
    if (v.details.trim().length < 10) x.details = 'Describe your project in at least 10 characters.'
    setErr(x); setSent(false)
    if (Object.keys(x).length) return
    const msg = `Hello Vector Vision,\nName: ${v.name}\nPhone: ${v.phone}\nEmail: ${v.email}\nService: ${service}\nProject: ${v.details}`
    window.open(waLink(msg), '_blank', 'noopener,noreferrer'); setSent(true)
  }
  const E = ({ k }) => err[k] ? <p role="alert" className="mt-1 text-xs text-red-400">{err[k]}</p> : null

  return (
    <section id="contact" className="sec bg-panel"><div className="wrap grid gap-12 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <Heading title="LET'S TALK ABOUT YOUR PROJECT" sub="Send the details and we'll reply on WhatsApp with next steps." />
        <ul className="space-y-4 text-sm">
          <li className="rounded-2xl border border-line bg-card p-5"><p className="text-mute">Business</p><p className="font-display text-lg font-bold">{BRAND.name}</p></li>
          <li><a href= "https://wa.me/+923000440490" className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 transition hover:border-cyan"><Phone className="text-cyan" /><span><span className="block text-mute">Phone</span>{BRAND.phone}</span></a></li>
          <li><a href= "https://www.facebook.com/profile.php?id=61572063392339" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 transition hover:border-cyan"><Facebook className="text-cyan" /><span><span className="block text-mute">Facebook</span>Vector Vision</span></a></li>
          <li><a href= "https://www.instagram.com/vectorvision.printer/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 transition hover:border-cyan"><Instagram className="text-cyan" /><span><span className="block text-mute">Instagram</span>Vector Vision</span></a></li>
        </ul>
      </div>
      <form onSubmit={submit} noValidate className="grid gap-5 rounded-3xl border border-line bg-card p-6 sm:grid-cols-2 sm:p-9 lg:col-span-3">
        <div><label htmlFor="n" className="mb-2 block text-sm">Full Name</label><input id="n" className={field} value={v.name} onChange={set('name')} autoComplete="name" /><E k="name" /></div>
        <div><label htmlFor="p" className="mb-2 block text-sm">Phone Number</label><input id="p" type="tel" className={field} value={v.phone} onChange={set('phone')} autoComplete="tel" placeholder="03XX XXXXXXX" /><E k="phone" /></div>
        <div><label htmlFor="e" className="mb-2 block text-sm">Email Address</label><input id="e" type="email" className={field} value={v.email} onChange={set('email')} autoComplete="email" /><E k="email" /></div>
        <div><label htmlFor="s" className="mb-2 block text-sm">Service Required</label>
          <select id="s" className={field} value={service} onChange={e => setService(e.target.value)}>
            <option value="">Select a service</option>
            {SERVICES.map(c => <optgroup key={c.id} label={c.id}>{c.items.map(i => <option key={i}>{i}</option>)}</optgroup>)}
            <option>Other</option>
          </select><E k="service" /></div>
        <div className="sm:col-span-2"><label htmlFor="d" className="mb-2 block text-sm">Project Description</label><textarea id="d" rows={5} className={field} value={v.details} onChange={set('details')} placeholder="Size, quantity, material, deadline…" /><E k="details" /></div>
        <div className="sm:col-span-2">
          <button className="btn-primary w-full sm:w-auto" type="submit"><Send size={16} /> Send Quote Request on WhatsApp</button>
          {sent && <p role="status" className="mt-3 text-sm text-cyan">WhatsApp opened with your request. Press send there to deliver it.</p>}
          <p className="mt-3 text-xs text-mute">This form opens WhatsApp with your details filled in. Nothing is stored on this site.</p>
        </div>
      </form>
    </div></section>
  )
}
