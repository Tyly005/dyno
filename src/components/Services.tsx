const services = [
  {
    num: '01',
    name: 'Kitchen Renovations',
    desc: 'Custom cabinetry, premium countertops, and thoughtful layouts that make cooking a pleasure every day.',
  },
  {
    num: '02',
    name: 'Bathroom Transformations',
    desc: 'Spa-inspired retreats or sleek functional spaces — we handle every tile, fixture, and finish.',
  },
  {
    num: '03',
    name: 'Full Home Renovations',
    desc: 'Complete interior overhauls delivered on schedule, with a single point of contact throughout.',
  },
  {
    num: '04',
    name: 'Living Room & Open Concept',
    desc: 'Structural changes, flooring, lighting design, and bespoke built-ins to redefine how you live.',
  },
  {
    num: '05',
    name: 'Basement Finishing',
    desc: 'Transform underutilized space into a home theatre, gym, in-law suite, or rental unit.',
  },
  {
    num: '06',
    name: 'Custom Millwork',
    desc: 'Hand-crafted built-ins, shelving, and architectural details that add character and value to your home.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-28 px-10 md:px-16 bg-warm-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-8">
        <div>
          <div className="section-tag">What We Do</div>
          <h2 className="section-title">
            Renovation Services<br />
            <em>Built Around You</em>
          </h2>
        </div>
        <p className="text-sm leading-[1.75] text-stone max-w-sm md:text-right">
          Every project is unique. We tailor our approach to your vision, your home, and your budget.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-light-stone">
        {services.map((s) => (
          <div
            key={s.num}
            className="service-card relative bg-warm-white hover:bg-cream px-11 py-13 transition-colors duration-300 cursor-pointer overflow-hidden p-12"
          >
            <div className="font-display text-base text-gold mb-6 font-normal">{s.num}</div>
            <h3 className="font-display text-2xl font-normal text-charcoal mb-4 leading-snug">{s.name}</h3>
            <p className="text-sm leading-[1.75] text-stone font-light">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
