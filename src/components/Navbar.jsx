import { useState } from 'react';
import logoImg from '../assets/logo-ept.png';

const NAV_ITEMS = [
  { id: 'landing', label: 'Inicio' },
  { id: 'builder', label: 'Crear Encuesta' },
  { id: 'viewer', label: 'Responder' },
  { id: 'results', label: 'Resultados' },
  { id: 'ai', label: 'IA' },
];

export default function Navbar({ currentPage, onNavigate, editMode, onToggleEdit }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useState(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-logo" onClick={() => { onNavigate('landing'); setMenuOpen(false); }}>
        <img src={logoImg} alt="EPT Logo" />
        <span>EPT</span>
      </div>

      <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <button
              className={currentPage === item.id ? 'active' : ''}
              onClick={() => {
                onNavigate(item.id);
                setMenuOpen(false);
              }}
            >
              {item.label}
            </button>
          </li>
        ))}
        <li>
          <button
            className={`btn-edit-mode ${editMode ? 'editing' : ''}`}
            onClick={onToggleEdit}
          >
            {editMode ? '✏️ Editando' : '🔒 Ver'}
          </button>
        </li>
      </ul>

      <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
