import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../../../shared/constants/navigation';
import './Header.scss';

const WheelIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="18" stroke="#e63946" strokeWidth="3" />
    <circle cx="20" cy="20" r="6" fill="#e63946" />
    <line x1="20" y1="2" x2="20" y2="14" stroke="#e63946" strokeWidth="2.5" />
    <line x1="20" y1="26" x2="20" y2="38" stroke="#e63946" strokeWidth="2.5" />
    <line x1="2" y1="20" x2="14" y2="20" stroke="#e63946" strokeWidth="2.5" />
    <line x1="26" y1="20" x2="38" y2="20" stroke="#e63946" strokeWidth="2.5" />
    <line x1="7.3" y1="7.3" x2="15.5" y2="15.5" stroke="#e63946" strokeWidth="2.5" />
    <line x1="24.5" y1="24.5" x2="32.7" y2="32.7" stroke="#e63946" strokeWidth="2.5" />
    <line x1="32.7" y1="7.3" x2="24.5" y2="15.5" stroke="#e63946" strokeWidth="2.5" />
    <line x1="15.5" y1="24.5" x2="7.3" y2="32.7" stroke="#e63946" strokeWidth="2.5" />
  </svg>
);

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location]);

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner container">
        <Link to="/" className="header__logo">
          <WheelIcon />
          <span className="header__logo-text">modum</span>
        </Link>

        <nav className={`header__nav ${mobileOpen ? 'header__nav--open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <div
              key={item.path}
              className="header__nav-item"
              onMouseEnter={() => item.children && setActiveDropdown(item.path)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link to={item.children ? item.children[0].path : item.path} className="header__nav-link">
                {item.label}
                {item.children && <span className="header__nav-arrow">▾</span>}
              </Link>
              {item.children && activeDropdown === item.path && (
                <div className="header__dropdown">
                  {item.children.map((child) => (
                    <Link key={child.path} to={child.path} className="header__dropdown-link">
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="header__actions">
          <button className="header__lang-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10"/>
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            Рус
          </button>
          <Link to="/order" className="header__cta">
            Запрос цены
          </Link>
          <button
            className={`header__burger ${mobileOpen ? 'header__burger--open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Меню"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
};
