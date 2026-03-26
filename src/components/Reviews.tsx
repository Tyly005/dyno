const reviews = [
  {
    name: 'Sarah M.',
    location: 'Waterloo, ON',
    text: 'Dyno completely transformed our kitchen. The craftsmanship is outstanding and they finished on time and on budget. We couldn\'t be happier!',
    rating: 5,
  },
  {
    name: 'James & Lisa T.',
    location: 'Kitchener, ON',
    text: 'Professional from start to finish. The bathroom renovation exceeded our expectations — every detail was handled with care.',
    rating: 5,
  },
  {
    name: 'Karen R.',
    location: 'Cambridge, ON',
    text: 'We\'ve used Dyno twice now and they never disappoint. The team communicates clearly, respects your home, and delivers exceptional results.',
    rating: 5,
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="py-28 px-10 md:px-16 bg-cream">
      <div className="mb-16 text-center">
        <div className="section-tag justify-center">Client Stories</div>
        <h2 className="section-title text-center mx-auto" style={{ maxWidth: 500 }}>
          What Our Clients <em>Are Saying</em>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((r) => (
          <div key={r.name} className="bg-warm-white p-10 border-t-2 border-gold">
            <div className="flex gap-1 mb-6">
              {Array.from({ length: r.rating }).map((_, i) => (
                <span key={i} className="text-gold text-lg">★</span>
              ))}
            </div>
            <p className="text-sm leading-[1.85] text-stone font-light mb-8 italic font-display text-base">
              "{r.text}"
            </p>
            <div>
              <div className="font-medium text-charcoal text-sm">{r.name}</div>
              <div className="text-xs tracking-[0.1em] text-light-stone uppercase mt-1">{r.location}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
