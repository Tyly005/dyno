const serviceLinks = [
  'Kitchen Renovations',
  'Bathroom Renovations',
  'Full Home Renovations',
  'Basement Finishing',
  'Custom Millwork',
]

const companyLinks = [
  'About Us',
  'Our Portfolio',
  'Testimonials',
  'Blog',
  'Careers',
]

const serviceAreas = [
  'Kitchener, ON',
  'Waterloo, ON',
  'Cambridge, ON',
  'Guelph, ON',
  'Baden, ON',
]

const socialLinks = [
  { label: 'Instagram', href: '#' },
  { label: 'Houzz', href: '#' },
  { label: 'Facebook', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal">
      <div className="px-10 md:px-16 pt-20 pb-10">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-14 pb-14 border-b border-white/8">

          {/* Brand */}
          <div>
            <a href="#" className="font-display text-2xl font-semibold text-white tracking-widest block mb-5">
              DYNO<span className="text-gold">.</span>
            </a>
            <p className="text-sm leading-[1.8] text-white/40 font-light">
              Kitchener-Waterloo's trusted home renovation specialists. Quality
              craftsmanship, honest pricing, and results you'll love for years to come.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[0.72rem] tracking-[0.18em] uppercase text-gold font-medium mb-6">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-white/45 text-sm font-light hover:text-gold-light transition-colors duration-300">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[0.72rem] tracking-[0.18em] uppercase text-gold font-medium mb-6">
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {companyLinks.map((c) => (
                <li key={c}>
                  <a href="#" className="text-white/45 text-sm font-light hover:text-gold-light transition-colors duration-300">
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-[0.72rem] tracking-[0.18em] uppercase text-gold font-medium mb-6">
              Service Areas
            </h4>
            <ul className="flex flex-col gap-3">
              {serviceAreas.map((a) => (
                <li key={a}>
                  <span className="text-white/45 text-sm font-light">{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8">
          <p className="text-[0.78rem] text-white/30 font-light">
            © {new Date().getFullYear()} Dyno Renovations Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="text-[0.78rem] tracking-[0.12em] uppercase text-white/35 hover:text-gold transition-colors duration-300"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
