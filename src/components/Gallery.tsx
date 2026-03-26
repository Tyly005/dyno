import kitchenHero from '/kitchen-hero.webp'
import bathroom from '/bathroom.jpg'
import kitchenModern from '/kitchen-modern.webp'
import livingRoom from '/living-room.jpeg'

const projects = [
  {
    img: kitchenHero,
    alt: 'Kitchen Renovation KW',
    type: 'Kitchen Renovation',
    name: 'Contemporary Kitchen with Vaulted Skylights',
    span: true,
  },
  {
    img: bathroom,
    alt: 'Bathroom Renovation KW',
    type: 'Bathroom Renovation',
    name: 'Master Ensuite with Walnut Vanity',
    span: false,
  },
  {
    img: kitchenModern,
    alt: 'Modern Kitchen',
    type: 'Full Renovation',
    name: 'Minimalist Open-Plan Kitchen',
    span: false,
  },
  {
    img: livingRoom,
    alt: 'Living Room',
    type: 'Living Room',
    name: 'Warm Contemporary Living Space',
    span: false,
    wide: true,
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="pb-28 bg-warm-white">
      {/* Header */}
      <div className="px-10 md:px-16 pb-16 flex flex-col md:flex-row md:justify-between md:items-end gap-6">
        <div>
          <div className="section-tag">Our Portfolio</div>
          <h2 className="section-title">
            Recent <em>Transformations</em>
          </h2>
        </div>
        <a href="#contact" className="btn-primary self-start md:self-end">
          Discuss Your Project
        </a>
      </div>

      {/* Grid */}
      <div className="px-10 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {/* Large card spans 2 rows */}
          <div className="project-card relative overflow-hidden cursor-pointer md:row-span-2">
            <img
              src={projects[0].img}
              alt={projects[0].alt}
              className="w-full h-full object-cover"
              style={{ minHeight: '620px' }}
            />
            <div className="overlay absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
            <div className="card-info absolute bottom-0 left-0 right-0 p-7">
              <div className="text-[0.68rem] tracking-[0.18em] uppercase text-gold font-medium mb-1.5">
                {projects[0].type}
              </div>
              <div className="font-display text-xl font-normal text-white leading-snug">
                {projects[0].name}
              </div>
            </div>
          </div>

          {/* Small cards */}
          {[projects[1], projects[2]].map((p) => (
            <div key={p.alt} className="project-card relative overflow-hidden cursor-pointer">
              <img
                src={p.img}
                alt={p.alt}
                className="w-full object-cover"
                style={{ height: '308px' }}
              />
              <div className="overlay absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
              <div className="card-info absolute bottom-0 left-0 right-0 p-7">
                <div className="text-[0.68rem] tracking-[0.18em] uppercase text-gold font-medium mb-1.5">{p.type}</div>
                <div className="font-display text-xl font-normal text-white leading-snug">{p.name}</div>
              </div>
            </div>
          ))}

          {/* Wide bottom card */}
          <div className="project-card relative overflow-hidden cursor-pointer md:col-span-2">
            <img
              src={projects[3].img}
              alt={projects[3].alt}
              className="w-full object-cover"
              style={{ height: '308px' }}
            />
            <div className="overlay absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
            <div className="card-info absolute bottom-0 left-0 right-0 p-7">
              <div className="text-[0.68rem] tracking-[0.18em] uppercase text-gold font-medium mb-1.5">
                {projects[3].type}
              </div>
              <div className="font-display text-xl font-normal text-white leading-snug">
                {projects[3].name}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
