import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { id: 'landing', label: 'Inicio', type: 'page' },
  { id: 'producto', label: 'Producto', type: 'section' },
  { id: 'ingredientes', label: 'Ingredientes', type: 'section' },
  { id: 'proceso', label: 'Proceso', type: 'section' },
  { id: 'surveys', label: 'Encuestas', type: 'page' },
  { id: 'open', label: 'INMUNOGUMMIS OPEN', type: 'page', highlight: true },
  { id: 'community', label: 'Comunidad', type: 'page' },
  { id: 'equipo', label: 'Equipo', type: 'section' },
];

export default function Navbar({ currentPage, onNavigate, onNavigateSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (item) => {
    setMenuOpen(false);
    if (item.type === 'section') {
      onNavigateSection(item.id);
    } else {
      onNavigate(item.id);
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-logo" onClick={() => onNavigate('landing')}>
        <div className="logo-badge">🌿</div>
        <div className="logo-text-group">
          <span className="logo-name">INMUNOGUMMIS</span>
          <span className="logo-sub">Crea y Emprende 2026</span>
        </div>
      </div>

      <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <button
              className={`
                ${currentPage === item.id ? 'active' : ''}
                ${item.highlight ? 'btn-open-nav' : ''}
              `}
              onClick={() => handleClick(item)}
            >
              {item.highlight && <span style={{ marginRight: '4px' }}>💡</span>}
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      <button
        className="mobile-menu-btn"
        aria-label="Abrir menú"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
