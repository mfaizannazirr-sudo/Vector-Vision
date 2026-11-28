import { image } from 'framer-motion/client'
import { Printer, Package, PenTool, Gem, Sparkles, Target, Layers, Smile } from 'lucide-react'

export const BRAND = {
  name: 'Vector Vision', phone: '03000440490', wa: '923000440490',
  // Replace with your real page links when ready:
  facebook: 'https://www.facebook.com/search/top?q=Vector%20Vision',
  instagram: 'https://www.instagram.com/explore/search/keywords/?q=Vector%20Vision',
}
export const waLink = (text = 'Hello Vector Vision, I would like a quote.') =>
  `https://wa.me/${BRAND.wa}?text=${encodeURIComponent(text)}`

export const NAV = [['Home', '#home'], ['About Us', '#about'], ['Services', '#services'], ['Our Work', '#work'], ['Contact', '#contact']]

export const SERVICES = [
  { id: 'Printing Services', icon: Printer, grad: 'from-brand to-cyan', desc: 'Sharp offset and digital printing for everyday business and special occasions.',
    items: ['Offset Printing','Digital Printing','Business Cards','Flyers & Brochures','Posters & Banners','Certificates','Catalogues','Booklets','Folders','Envelopes','Invoice Books','Bill Books','Paper Pads','Diaries','Menus','Lanyards','PVC Cards','Wristbands'] },
  { id: 'Packaging & Product Printing', icon: Package, grad: 'from-violet to-brand', desc: 'Boxes, bags, labels and stickers that make your product look ready for the shelf.',
    items: ['Custom Packaging Boxes','Premium Custom Boxes','Die-Cut Packaging','Kraft Packaging','Fast Food Packaging','Food Bags','Shopping Bags','Product Tags','Product Labels','Transparent Stickers','Custom Stickers','Jewelry Display Cards'] },
  { id: 'Graphic Designing', icon: PenTool, grad: 'from-cyan to-violet', desc: 'Logos, brand identities and creatives designed to be printed or posted.',
    items: ['Logo Designing','Brand Identity','Social Media Designs','Business Stationery','Packaging Design','Product Label Design','Marketing Materials','Advertising Creatives','Promotional Designs'] },
]

export const FILTERS = ['All','Business Cards','Packaging','Labels & Stickers','Shopping Bags','Branding','Marketing Materials','Graphic Designing']
// Add your own work: set `image: '/work/your-file.jpg'` (put the file in /public/work).
export const WORK = [
  { t: 'Premium Business Cards', c: 'Business Cards', g: 'from-brand to-violet', image:'Image/card.jpg', icon: Gem, span: 'sm:row-span-2' },
  { t: 'Custom Packaging Box', c: 'Packaging', g: 'from-violet to-cyan', image:'Image/pkg.jpg', icon: Package },
  { t: 'Product Label Set', c: 'Labels & Stickers', g: 'from-cyan to-brand', image:'Image/productlabel.jpg', icon: Layers },
  { t: 'Kraft Shopping Bags', c: 'Shopping Bags', g: 'from-brand to-cyan', image:'Image/kraft.jpg', icon: Package, span: 'sm:row-span-2' },
  { t: 'Brand Identity Kit', c: 'Branding', g: 'from-violet to-brand', image:'Image/branding.jpg', icon: Sparkles },
  { t: 'Brochure & Flyer Suite', c: 'Marketing Materials', g: 'from-cyan to-violet', image:'Image/flyer.jpg', icon: Printer },
  { t: 'Logo Design', c: 'Graphic Designing', g: 'from-brand to-violet',image:'Image/logo.jpg', icon: PenTool },
  { t: 'Die-Cut Packaging', c: 'Packaging', g: 'from-violet to-brand', image:'Image/dpkg.jpg', icon: Package },
  { t: 'Transparent Stickers', c: 'Labels & Stickers', g: 'from-cyan to-brand', image:'Image/transparent.jpg', icon: Layers },
]

export const WHY = [
  { icon: Sparkles, t: 'Creative Approach', d: 'Designs that make your brand stand out.' },
  { icon: Target, t: 'Quality Printing', d: 'Professional finishing and attention to detail.' },
  { icon: Layers, t: 'Complete Solutions', d: 'From initial design to final printed product.' },
  { icon: Smile, t: 'Customer Satisfaction', d: 'We focus on delivering what our customers imagine.' },
]
export const STEPS = ['Share Your Idea','Design & Concept','Review & Approval','Professional Printing','Final Delivery']
