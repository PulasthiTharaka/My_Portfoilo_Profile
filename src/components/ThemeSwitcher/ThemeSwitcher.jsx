import { useEffect, useId, useRef, useState } from 'react';
import { themes } from '../../data/themes';
import useTheme from '../../hooks/useTheme';
import Icon from '../Icon/Icon';
import './ThemeSwitcher.css';

export default function ThemeSwitcher() {
  const [theme, setTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const menuId = useId();
  const current = themes.find((t) => t.id === theme);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="theme-switcher" ref={wrapRef}>
      <button
        type="button"
        className="icon-btn theme-switcher__toggle"
        aria-label={`Change colour theme (current: ${current?.label})`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
      >
        <Icon name="palette" size={19} />
      </button>

      <div id={menuId} className={`theme-switcher__menu ${open ? 'is-open' : ''}`} inert={!open}>
        <p className="theme-switcher__title">Theme</p>
        <ul className="theme-switcher__list">
          {themes.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                className={`theme-switcher__option ${t.id === theme ? 'is-active' : ''}`}
                aria-pressed={t.id === theme}
                onClick={() => {
                  setTheme(t.id);
                  setOpen(false);
                }}
              >
                <span className="theme-switcher__swatch" aria-hidden="true">
                  <span style={{ background: t.swatch[0] }} />
                  <span style={{ background: t.swatch[1] }} />
                </span>
                <span className="theme-switcher__label">{t.label}</span>
                {t.id === theme && <Icon name="check" size={16} className="theme-switcher__check" />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
