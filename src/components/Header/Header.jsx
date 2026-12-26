import { useEffect, useState } from 'react';
import { navigation } from '../../data/navigation';
import { profile } from '../../data/profile';
import useActiveSection from '../../hooks/useActiveSection';
import useScrolled from '../../hooks/useScrolled';
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher';
import Icon from '../Icon/Icon';
import './Header.css';

const SECTION_IDS = navigation.map((item) => item.id);

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(16);
  const active = useActiveSection(SECTION_IDS);

  // While the mobile menu is open: lock page scroll, close on Escape or when resized to desktop.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    const onResize = () => window.innerWidth > 1024 && setMenuOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  // The mobile menu is a sibling of <header>, not a child: the header's backdrop-filter
  // would otherwise become the containing block for the fixed-position menu.
  return (
    <>
      <header className={`header ${scrolled || menuOpen ? 'header--scrolled' : ''}`}>
        <div className="container header__inner">
          <a href="#home" className="header__logo" aria-label={`${profile.name}, back to top`} onClick={closeMenu}>
            <span className="header__logo-mark" aria-hidden="true">
              PG
            </span>
            <span className="header__logo-text">
              {profile.firstName}
              <span className="text-accent">.</span>
            </span>
          </a>

          <nav className="header__nav" aria-label="Main">
            <ul className="header__list">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`header__link ${active === item.id ? 'is-active' : ''}`}
                    aria-current={active === item.id ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__actions">
            <ThemeSwitcher />
            <a className="btn btn--primary btn--sm header__cv" href={profile.cvUrl} download={profile.cvFileName}>
              <Icon name="download" size={16} />
              CV
            </a>
            <button
              type="button"
              className="icon-btn header__menu-btn"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </div>
      </header>

      <nav
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile"
        inert={!menuOpen}
      >
        <ul className="mobile-menu__list container">
          {navigation.map((item, i) => (
            <li key={item.id} style={{ '--i': i }}>
              <a
                href={`#${item.id}`}
                className={`mobile-menu__link ${active === item.id ? 'is-active' : ''}`}
                onClick={closeMenu}
              >
                <span className="mobile-menu__index">{String(i + 1).padStart(2, '0')}</span>
                {item.label}
              </a>
            </li>
          ))}
          <li style={{ '--i': navigation.length }}>
            <a className="btn btn--primary mobile-menu__cv" href={profile.cvUrl} download={profile.cvFileName}>
              <Icon name="download" size={18} />
              Download CV
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}
