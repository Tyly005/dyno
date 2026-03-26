import kitchenHero from '/kitchen-hero.webp'

export default function CTABanner() {
  return (
    <section
      className="relative py-32 px-10 md:px-16 flex items-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${kitchenHero})` }}
      />
      <div className="absolute inset-0 bg-charcoal/80" />

      <div className="relative z-10 max-w-2xl">
        <div className="section-tag">Ready to Start?</div>
        <h2
          className="font-display font-light text-white leading-tight mb-6"
          style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)' }}
        >
          Your Dream Home is<br />
          <em className="italic text-gold-light">One Call Away</em>
        </h2>
        <p className="text-white/65 text-base leading-[1.75] max-w-md mb-10 font-light">
          Book a free in-home consultation and let's talk about what's possible for your space.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#contact" className="btn-primary">Book Free Consultation</a>
          <a href="tel:+15195550190" className="btn-outline">
            📞 (519) 555-0190
          </a>
        </div>
      </div>
    </section>
  )
}
