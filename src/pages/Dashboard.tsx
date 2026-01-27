const stats = [
  { label: 'Ventas de hoy', value: '12.480' },
  { label: 'Reservas activas', value: '348' },
  { label: 'Funciones hoy', value: '24' },
]

const ocupacion = [
  { sala: 'Sala 1', pct: 82 },
  { sala: 'Sala 2', pct: 64 },
  { sala: 'Sala 3', pct: 95 },
  { sala: 'Sala 4', pct: 38 },
]

export default function Dashboard() {
  return (
    <section>
      <h1>Dashboard</h1>
      <div className="stats">
        {stats.map(({ label, value }) => (
          <article className="card" key={label}>
            <h2>{label}</h2>
            <p>{value}</p>
          </article>
        ))}
      </div>
      <h2>Ocupación por sala</h2>
      <ul className="occupancy">
        {ocupacion.map(({ sala, pct }) => (
          <li key={sala}>
            <span>{sala}</span>
            <div className="bar">
              <div className="bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <span>{pct}%</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
