import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { profile } from '../../data/profile';
import './FloatingNav.css';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/projects', label: 'Projects', end: false },
  { to: '/services', label: 'Services', end: false },
  { to: '/contact', label: 'Contact', end: false },
];

export function FloatingNav() {
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const menuOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenForPath(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="floating-nav-wrap">
      <div className="container">
        <nav
          className={`floating-nav ${scrolled ? 'floating-nav--scrolled' : ''}`}
          aria-label="Primary navigation"
        >
          <Link to="/" className="floating-nav__brand" aria-label={`${profile.fullName} home`}>
            <span className="floating-nav__monogram" aria-hidden="true">
              {profile.monogram}
            </span>
            <span className="floating-nav__name">{profile.shortName}</span>
          </Link>

          <ul className="floating-nav__links">
            {navLinks.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `floating-nav__link ${isActive ? 'floating-nav__link--active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="floating-nav__actions">
            <Link to="/contact" className="floating-nav__cta">
              Get In Touch
            </Link>
            <button
              type="button"
              className="floating-nav__toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            >
              {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div id="mobile-navigation" className="floating-nav__mobile-panel">
            <ul className="floating-nav__mobile-list">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setOpenForPath(null)}
                    className={({ isActive }) =>
                      `floating-nav__mobile-link ${
                        isActive ? 'floating-nav__mobile-link--active' : ''
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
