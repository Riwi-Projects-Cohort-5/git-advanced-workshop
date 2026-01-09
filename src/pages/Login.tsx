import { useState } from 'react'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="login">
      <h1>CineScope Admin</h1>
      <form className="login-card">
        <label>
          Correo
          <input type="email" placeholder="admin@cinescope.dev" />
        </label>
        <label>
          Contraseña
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
          />
        </label>
        <button type="button" onClick={() => setShowPassword((v) => !v)}>
          {showPassword ? 'Ocultar' : 'Mostrar'} contraseña
        </button>
        <button type="submit" className="submit-btn">
          Iniciar sesión
        </button>
      </form>
    </div>
  )
}
