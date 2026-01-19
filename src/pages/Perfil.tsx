export default function Perfil() {
  const user = {
    nombre: 'María Rodríguez',
    correo: 'maria@cinescope.dev',
    rol: 'Administradora',
    sede: 'CineScope Plaza Mayor',
  }

  return (
    <section>
      <h1>Perfil</h1>
      <dl className="card">
        {Object.entries(user).map(([campo, valor]) => (
          <div key={campo}>
            <dt>{campo}</dt>
            <dd>{valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
