const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>
    ),
    title: 'Social Media Management',
    desc: 'Content creation, community management, and paid ads. We build your presence and keep your audience engaged — day in, day out.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
    ),
    title: 'Media & Event Coverage',
    desc: 'Lifestyle, politics, tech, business. We\'re in the room. From red carpets to press conferences — we capture what matters.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
    ),
    title: 'Print & Brand Materials',
    desc: 'Banners, brochures, business cards, and everything in between. We make sure your brand looks as sharp offline as it does online.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
    ),
    title: 'Eko Circle',
    desc: 'A curated privilege card ecosystem for upscale Lagos. Connecting premium brands with an exclusive, high value audience.',
    badge: 'EXCLUSIVE · LAGOS',
  },
]

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="section-tag reveal">What We Do</div>
      <h2 className="section-title reveal">Full-Service. Every Angle.</h2>
      <div className="title-line reveal"></div>
      <p className="section-sub reveal">
        From strategy to execution — we cover every angle so your brand never misses a moment.
      </p>
      <div className="services-grid">
        {services.map((s, i) => (
          <div key={i} className={`service-card reveal reveal-delay-${i + 1}`}>
            <div className="service-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            {s.badge && <div className="eko-badge">{s.badge}</div>}
          </div>
        ))}
      </div>
    </section>
  )
}

