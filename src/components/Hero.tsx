import { ArrowRight } from 'lucide-react'
import kitchenHero from '/kitchen-hero.webp'

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 hero-zoom bg-cover bg-center"
        style={{ backgroundImage: `url(${kitchenHero})` }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

      {/* Content */}
      <div className="relative z-10 px-10 md:px-16 pb-20 max-w-3xl fade-up">
        <div className="section-tag text-gold mb-5">
          Kitchener-Waterloo's Premier Renovation Studio
        </div>

        <h1 className="font-display font-light text-white leading-[1.08] mb-7"
          style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}>
          Spaces Crafted to<br />
          <em className="italic text-gold-light">Last a Lifetime</em>
        </h1>

        <p className="text-white/70 text-base leading-[1.75] max-w-lg mb-10 font-light">
          From kitchen transformations to full home reimaginings, we bring your
          vision to life with precision craftsmanship and thoughtful design.
        </p>

        <div className="flex flex-wrap gap-5 items-center">
          <a href="#contact" className="btn-primary">Start Your Project</a>
          <a href="#gallery" className="btn-outline group">
            View Our Work
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  )
}
