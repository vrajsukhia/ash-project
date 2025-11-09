import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import LocaleSwitcher from './LocaleSwitcher.jsx';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const navKeys = ['home', 'apply', 'track', 'support', 'dashboard', 'about'];

function Navbar() {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();
  const navigate = useNavigate();

  const itemClasses = ({ isActive }) =>
    `relative text-sm font-medium transition-colors duration-200 ${
      isActive ? 'text-blue-700' : 'text-slate-600 hover:text-blue-600'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-3 text-lg font-semibold text-blue-700">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-sky-400 text-2xl text-white shadow-elevated">🛂</span>
          <span className="flex flex-col">
            <span className="text-xs uppercase tracking-wide text-slate-500">Passport</span>
            <span>Ease</span>
          </span>
        </NavLink>
        <nav className="hidden items-center gap-9 lg:flex">
          {navKeys.map((key) => (
            <NavLink key={key} to={key === 'home' ? '/' : `/${key}`} className={itemClasses}>
              {t(`nav.${key}`)}
            </NavLink>
          ))}
          <NavLink to="/help" className={itemClasses}>
            {t('nav.help')}
          </NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-3 lg:flex">
            <LocaleSwitcher />
            <button className="btn-secondary" type="button" onClick={() => navigate('/login')}>
              Login / Register
            </button>
            <NavLink to="/apply" className="btn-primary">
              {t('hero.apply')}
            </NavLink>
          </div>
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-xl text-blue-600 shadow-sm transition hover:border-blue-200 hover:text-blue-700 lg:hidden"
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-slate-200/70 bg-white/95 px-4 pb-6 pt-4 shadow-soft sm:px-6 lg:px-8 lg:hidden">
          <div className="flex flex-col gap-3">
            {navKeys.map((key) => (
              <NavLink
                key={key}
                to={key === 'home' ? '/' : `/${key}`}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2 text-sm font-medium transition ${
                    isActive ? 'bg-blue-100 text-blue-700' : 'text-slate-600 hover:bg-slate-100/80'
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {t(`nav.${key}`)}
              </NavLink>
            ))}
            <NavLink
              to="/help"
              className={({ isActive }) =>
                `rounded-xl px-4 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-blue-100 text-blue-700' : 'text-slate-600 hover:bg-slate-100/80'
                }`
              }
              onClick={() => setOpen(false)}
            >
              {t('nav.help')}
            </NavLink>
            <LocaleSwitcher />
            <button className="btn-secondary" type="button" onClick={() => navigate('/login')}>
              Login / Register
            </button>
            <NavLink to="/apply" className="btn-primary" onClick={() => setOpen(false)}>
              {t('hero.apply')}
            </NavLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}

export default Navbar;
