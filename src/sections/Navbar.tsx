import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profileData } from '../data/profile';
import './Navbar.scss';

const navLinks = [
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Trayectoria', href: '#trayectoria' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const monogramBase = profileData.monogram.replace('.', '');

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#inicio" className="navbar__brand" aria-label={profileData.name}>
          {monogramBase}
          <span>.</span>
        </a>

        <nav
          className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}
          aria-label="Navegación principal"
        >
          <ul className="navbar__list">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="navbar__link"
                  onClick={handleLinkClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contacto"
            className="btn btn--primary navbar__cta-mobile"
            onClick={handleLinkClick}
          >
            Hablemos
            <ArrowUpRight size={16} />
          </a>
        </nav>

        <div className="navbar__actions">
          <a href="#contacto" className="btn btn--primary navbar__cta">
            Hablemos
            <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}