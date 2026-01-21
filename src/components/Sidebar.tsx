import { Link } from 'react-router-dom'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/reservas', label: 'Reservas' },
  { to: '/perfil', label: 'Perfil' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <ul>
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link to={to}>{label}</Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}
