
import { useState } from 'react';

function Header({ page }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  function toggleMenu() {
    setMenuOpen((previous) => !previous);
  }

  return (
    <header className="site-header">
      <div className="header-content">

        <a
          className="site-logo"
          href="#home"
          onClick={closeMenu}
        >
          <span aria-hidden="true">🐾</span> PawMatch
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={toggleMenu}
        >
          <span aria-hidden="true">
            {menuOpen ? '✕' : '☰'}
          </span>
          {menuOpen ? ' Close' : ' Menu'}
        </button>

        <nav
          id="main-navigation"
          className={`site-nav ${menuOpen ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          <ul className="nav-list">
            <li>
              <a
                href="#home"
                className={page === 'home' ? 'active' : ''}
                aria-current={page === 'home' ? 'page' : undefined}
                onClick={closeMenu}
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#pets"
                className={page === 'pets' ? 'active' : ''}
                aria-current={page === 'pets' ? 'page' : undefined}
                onClick={closeMenu}
              >
                Explore Pets
              </a>
            </li>

            <li>
              <a
                href="#adoption"
                className={page === 'adoption' ? 'active' : ''}
                aria-current={page === 'adoption' ? 'page' : undefined}
                onClick={closeMenu}
              >
                Adoption
              </a>
            </li>

            <li>
              <a
                href="#faq"
                className={page === 'faq' ? 'active' : ''}
                aria-current={page === 'faq' ? 'page' : undefined}
                onClick={closeMenu}
              >
                FAQ
              </a>
            </li>
          </ul>
        </nav>

      </div>
    </header>
  );
}

export default Header;
