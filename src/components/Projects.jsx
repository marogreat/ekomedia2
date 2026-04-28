import { useState } from 'react'

const filters = ['All', 'Social Media', 'Events', 'Project', 'Eko Circle']
const projects = [
  { cat: 'social', img: 'Assets/IMG_8.JPG', title: 'Brand Campaign', tag: 'Social Media' },
  { cat: 'events', img: 'Assets/IMG_1.JPG', title: 'Luxury Event Coverage', tag: 'Events' },
  { cat: 'print', img: 'Assets/IMG_3.JPG', title: 'Brand Identity Kit', tag: 'Project' },
  { cat: 'eko', img: 'Assets/IMG_7.JPG', title: 'Eko Circle Launch', tag: 'Eko Circle' },
  { cat: 'social', img: 'Assets/IMG_5.JPG', title: 'Content Strategy', tag: 'Social Media' },
  { cat: 'events', img: 'Assets/IMG_4.JPG', title: 'Press Event Coverage', tag: 'Events' },
]

const filterMap = {
  'All': 'all',
  'Social Media': 'social',
  'Events': 'events',
  'Project': 'print',
  'Eko Circle': 'eko',
}

export default function Projects() {
  const [active, setActive] = useState('All')

  const activeCode = filterMap[active]
  const visible = projects.filter((p) => activeCode === 'all' || p.cat === activeCode)

  return (
    <section className="projects" id="projects">
      <div className="section-tag reveal">Portfolio</div>
      <h2 className="section-title reveal">Our Projects</h2>
      <div className="title-line reveal"></div>
      <p className="section-sub reveal">
        Work that moves culture forward — from brand campaigns to live event coverage.
      </p>
      <div className="filter-tabs reveal">
        {filters.map((f) => (
          <button
            key={f}
            className={`filter-btn${active === f ? ' active' : ''}`}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="projects-grid" id="projectsGrid">
        {visible.map((p, i) => (
          <div className="project-card" key={i} data-cat={p.cat}>
            <img src={p.img} alt={p.title} className="project-card-bg" loading="lazy" />
            <div className="project-overlay">
              <h4>{p.title}</h4>
              <span>{p.tag}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="see-more-wrap reveal">
        <a href="#contact" className="btn-outline">Work With Us</a>
      </div>
    </section>
  )
}

