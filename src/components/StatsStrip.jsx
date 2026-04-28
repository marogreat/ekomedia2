export default function StatsStrip() {
  const stats = [
    { num: '50+', label: 'Brands Served' },
    { num: '4', label: 'Core Services' },
    { num: 'Lagos', label: '& Beyond' },
    { num: '100%', label: 'Culture-Driven' },
  ]

  return (
    <div className="about-strip reveal">
      {stats.map((s, i) => (
        <div key={i} className="stat-item">
          <div className="stat-num">{s.num}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  )
}

