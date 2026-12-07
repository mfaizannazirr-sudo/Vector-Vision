import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Work from './components/Work'
import { Why, Process } from './components/WhyProcess'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'
/* import Cursor from './components/Cursor' */
import { waLink } from './data'

export default function App() {
  const [service, setService] = useState('')
  const quote = s => { setService(s); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }
  return (
    <>
      <Navbar />
    
      <main class ="pb-24 lg:pb-0">
        <Hero /><About /><Services onQuote={quote} /><Work onQuote={quote} /><Why /><Process /><CTA />
        <Contact service={service} setService={setService} />
      </main>
      <Footer />
      <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-black/40 transition hover:scale-110"><MessageCircle /></a>
    </>
  )
}

