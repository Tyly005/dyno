import { useState } from 'react'
import { Send, MapPin, Phone, Mail } from 'lucide-react'

const projectTypes = [
  'Kitchen Renovation',
  'Bathroom Renovation',
  'Full Home Renovation',
  'Basement Finishing',
  'Living Room / Open Concept',
  'Custom Millwork',
  'Other',
]

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1500)
  }

  return (
    <section id="contact" className="py-28 px-10 md:px-16 bg-cream">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">

        {/* Left – text + info */}
        <div>
          <div className="section-tag">Get Started</div>
          <h2 className="section-title mb-6">
            Ready to Transform<br />
            <em>Your Home?</em>
          </h2>
          <p className="text-sm leading-[1.85] text-stone font-light max-w-md mb-10">
            Tell us about your project and we'll arrange a free in-home consultation
            within 48 hours. Serving Kitchener, Waterloo, Cambridge, and surrounding areas.
          </p>

          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gold/10 flex items-center justify-center flex-shrink-0">
                <Phone size={16} className="text-gold" />
              </div>
              <div>
                <div className="text-[0.7rem] tracking-[0.14em] uppercase text-stone mb-0.5">Call Us</div>
                <a href="tel:+15195550190" className="text-charcoal font-medium text-sm hover:text-gold transition-colors">
                  (519) 555-0190
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gold/10 flex items-center justify-center flex-shrink-0">
                <Mail size={16} className="text-gold" />
              </div>
              <div>
                <div className="text-[0.7rem] tracking-[0.14em] uppercase text-stone mb-0.5">Email</div>
                <a href="mailto:hello@dynorenov.ca" className="text-charcoal font-medium text-sm hover:text-gold transition-colors">
                  hello@dynorenov.ca
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gold/10 flex items-center justify-center flex-shrink-0">
                <MapPin size={16} className="text-gold" />
              </div>
              <div>
                <div className="text-[0.7rem] tracking-[0.14em] uppercase text-stone mb-0.5">Service Area</div>
                <span className="text-charcoal font-medium text-sm">
                  Kitchener · Waterloo · Cambridge
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right – form */}
        <div>
          {submitted ? (
            <div className="bg-white p-12 text-center border-t-2 border-gold">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="font-display text-2xl font-light text-charcoal mb-3">
                We'll Be in Touch!
              </h3>
              <p className="text-sm text-stone font-light leading-relaxed">
                Thank you for reaching out. A Dyno team member will contact you
                within 48 hours to schedule your free consultation.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    placeholder="First Name"
                    required
                    className="w-full px-5 py-4 border border-light-stone bg-white font-sans text-sm text-charcoal outline-none focus:border-gold transition-colors placeholder:text-light-stone"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Last Name"
                    required
                    className="w-full px-5 py-4 border border-light-stone bg-white font-sans text-sm text-charcoal outline-none focus:border-gold transition-colors placeholder:text-light-stone"
                  />
                </div>
              </div>

              <input
                type="email"
                placeholder="Email Address"
                required
                className="w-full px-5 py-4 border border-light-stone bg-white font-sans text-sm text-charcoal outline-none focus:border-gold transition-colors placeholder:text-light-stone"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-5 py-4 border border-light-stone bg-white font-sans text-sm text-charcoal outline-none focus:border-gold transition-colors placeholder:text-light-stone"
              />

              <select
                required
                defaultValue=""
                className="w-full px-5 py-4 border border-light-stone bg-white font-sans text-sm text-charcoal outline-none focus:border-gold transition-colors appearance-none"
              >
                <option value="" disabled>Project Type</option>
                {projectTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>

              <textarea
                placeholder="Tell us about your project..."
                rows={4}
                className="w-full px-5 py-4 border border-light-stone bg-white font-sans text-sm text-charcoal outline-none focus:border-gold transition-colors placeholder:text-light-stone resize-none"
              />

              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex items-center justify-center gap-2.5 border-none cursor-pointer"
                style={{ opacity: loading ? 0.7 : 1 }}
              >
                {loading ? (
                  'Sending...'
                ) : (
                  <>
                    <Send size={15} />
                    Request Free Consultation
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
