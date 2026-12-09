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
import WhatsAppButton from './components/WhatsAppButton'
import { PressRail, ServicesMarquee, PackagingFold } from './components/ScrollScenes'

export default function App() {
  const [service, setService] = useState('')
  const quote = s => { setService(s); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }
  return (
    <>
      <Navbar />
      <WhatsAppButton />
 
      <main class ="pb-24 lg:pb-0">
        <Hero /><About /><Services onQuote={quote} /><Work onQuote={quote} />
        <PressRail /><ServicesMarquee /><PackagingFold /><Why /><Process /><CTA />
        <Contact service={service} setService={setService} />
      </main>
      <Footer />
          </>
  )
}

