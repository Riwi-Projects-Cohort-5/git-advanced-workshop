import { useState } from 'react'

const reservas = [
  { id: 1024, pelicula: 'Dune: Parte Tres', sala: 5, funciones: '20:30' },
  { id: 1025, pelicula: 'Oppenheimer 4K', sala: 2, funciones: '22:00' },
  { id: 1026, pelicula: 'El Conde', sala: 8, funciones: '18:45' },
]

export default function Reservas() {
  const [query, setQuery] = useState('')
  const filtradas = reservas.filter((r) =>
    r.pelicula.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <section>
      <h1>Reservas <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar película…" /></h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Película</th>
            <th>Sala</th>
            <th>Función</th>
          </tr>
        </thead>
        <tbody>
          {filtradas.map(({ id, pelicula, sala, funciones }) => (
            <tr key={id}>
              <td>{id}</td>
              <td>{pelicula}</td>
              <td>{sala}</td>
              <td>{funciones}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
