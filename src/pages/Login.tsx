export default function Login() {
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
          <input type="password" placeholder="••••••••" />
        </label>
        <button type="submit">Iniciar sesión</button>
      </form>
    </div>
  )
}
