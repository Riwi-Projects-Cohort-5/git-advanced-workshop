import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import Navbar from '../components/Navbar'

describe('Navbar', () => {
  it('muestra las secciones principales', () => {
    const html = renderToString(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>,
    )
    expect(html).toContain('Dashboard')
    expect(html).toContain('Reservas')
    expect(html).toContain('Perfil')
  })
})
