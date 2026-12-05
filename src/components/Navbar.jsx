import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems, profileData } from '../data/portfolioData.js';

export function Navbar({ activeSection, isScrolled }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
      <nav className="navbar container" aria-label="Primary Navigation">
        <a href="#home" className="brand" onClick={handleLinkClick}>
          <img
            src={profileData.logoImage}
            alt={`${profileData.brandName} logo`}
            className="brand__logo"
          />
          <span className="brand__name">
            {profileData.brandName}
            <span className="brand__dot">.</span>
          </span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div
          id="primary-navigation"
          className={`nav-drawer ${menuOpen ? 'nav-drawer--open' : ''}`}
        >
          <ul className="nav-links">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={handleLinkClick}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a href="#contact" className="nav-cta" onClick={handleLinkClick}>
            Let&apos;s Talk
          </a>
        </div>
      </nav>
    </header>
  );
}
