import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import Login from '../pages/Login'

describe('Login', () => {
  it('muestra el botón de iniciar sesión', () => {
    const html = renderToString(<Login />)
    expect(html).toContain('Iniciar sesión')
  })

  it('muestra el botón para alternar la contraseña', () => {
    const html = renderToString(<Login />)
    expect(html).toContain('Mostrar')
  })
})
