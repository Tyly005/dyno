import { Phone } from 'lucide-react'

export default function StickyCallButton() {
  return (
    <a
      href="tel:+15195550190"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-gold hover:bg-gold-light text-white px-5 py-3.5 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl text-sm font-medium tracking-wide"
      aria-label="Call Dyno Renovations"
    >
      <Phone size={16} />
      <span className="hidden sm:inline">(519) 555-0190</span>
    </a>
  )
}
