const stats = [
  { label: 'Ventas de hoy', value: '12.480' },
  { label: 'Reservas activas', value: '348' },
  { label: 'Funciones hoy', value: '24' },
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
    </section>
  )
}
