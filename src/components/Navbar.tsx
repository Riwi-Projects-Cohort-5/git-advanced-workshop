import { NavLink } from 'react-router-dom'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/reservas', label: 'Reservas' },
  { to: '/perfil', label: 'Perfil' },
]

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink className="brand" to="/dashboard">
        CineScope
      </NavLink>
      <ul>
        {links.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
