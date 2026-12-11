
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  Sun,
  Moon,
  Menu,
  X,
  Code2
} from 'lucide-react'

interface HeaderProps {
  darkMode: boolean
  setDarkMode: (value: boolean) => void
}

function Header({ darkMode, setDarkMode }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Education', path: '/education' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' }
  ]

  return (
    <header className="header">
      <div className="nav-container">

        <NavLink
          to="/"
          className="logo"
          onClick={() => setMenuOpen(false)}
        >
          <Code2 size={25} />
          <span>THOMAS<span className="logo-dot">.</span></span>
        </NavLink>

        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? 'active-link' : ''
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Change theme"
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <NavLink
            to="/contact"
            className="nav-contact"
          >
            Let's Talk <span>↗</span>
          </NavLink>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

      </div>
    </header>
  )
}

export default Header
