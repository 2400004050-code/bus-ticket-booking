import { useState } from 'react'
import { Link } from 'react-router-dom'

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const menuItems = [
    { label: 'Home', to: '/' },
    { label: 'Search Ticket', to: '/search-ticket' },
    { label: 'Routes', to: '/routes' },
    { label: 'News', to: '/news' },
    { label: 'Contact', to: '/contact' },
    { label: 'Profile', to: '/profile' },
    { label: 'Login', to: '/login' },
    { label: 'Register', to: '/register' },
  ]

  return (
    <header className="clientHeader">
      <div className="brandWrap">
        <div className="brandIcon">🚌</div>
        <Link to="/" className="brandName">
          Bus Ticket Booking
        </Link>
      </div>

      <button
        type="button"
        className="mobileMenuButton"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label="Toggle menu"
      >
        ☰
      </button>

      <nav className={`navLinks ${mobileOpen ? 'open' : ''}`}>
        {menuItems.map((item) => (
          <Link key={item.label} to={item.to} onClick={() => setMobileOpen(false)}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}

export default Header
