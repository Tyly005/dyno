const stats = [
  { num: '350+', label: 'Projects Completed' },
  { num: '12', label: 'Years in Business' },
  { num: '98%', label: 'Client Satisfaction' },
  { num: '5★', label: 'Average Rating' },
]

const steps = [
  {
    num: '01',
    title: 'Consultation',
    desc: 'We meet at your home to understand your vision, lifestyle, and budget. No pressure, just conversation.',
  },
  {
    num: '02',
    title: 'Design & Planning',
    desc: 'Our design team develops detailed plans, material selections, and a transparent fixed-price quote.',
  },
  {
    num: '03',
    title: 'Construction',
    desc: 'Skilled tradespeople execute your project with precision — on schedule and on budget, always.',
  },
  {
    num: '04',
    title: 'Final Walkthrough',
    desc: "We don't consider a project complete until every detail meets your expectations. Full warranty included.",
  },
]

export default function WhyUs() {
  return (
    <section id="why-us">
      {/* Stats Bar */}
      <div className="bg-charcoal grid grid-cols-2 md:grid-cols-4 border-t border-gold/30">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`py-10 px-8 text-center ${i < stats.length - 1 ? 'border-r border-white/7' : ''}`}
          >
            <div className="font-display text-5xl font-light text-gold leading-none mb-2">{s.num}</div>
            <div className="text-[0.72rem] tracking-[0.16em] uppercase text-light-stone font-normal">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Process */}
      <div className="bg-charcoal px-10 md:px-16 pb-28">
        <div className="pt-20 mb-16">
          <div className="section-tag">How We Work</div>
          <h2 className="section-title text-white">
            A Seamless Process<br />
            <em>From Concept to Completion</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 border-t border-white/10">
          {steps.map((s, i) => (
            <div
              key={s.num}
              className={`pt-12 pb-12 pr-10 ${i > 0 ? 'pl-10' : ''} ${i < steps.length - 1 ? 'border-r border-white/7' : ''}`}
            >
              <div className="font-display text-6xl font-light text-gold/25 leading-none mb-5">{s.num}</div>
              <h3 className="font-display text-2xl text-white font-normal mb-3">{s.title}</h3>
              <p className="text-sm leading-[1.75] text-white/50 font-light">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
