import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="relative mt-16 border-t border-slate-200/60 bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-3 text-lg font-semibold text-blue-700">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-400 text-xl text-white shadow-md">
                🛂
              </span>
              <span>
                Passport <strong>Ease</strong>
              </span>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-slate-600">
              {t('footer.tagline')}
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="tag">{t('footer.ssl')}</span>
              <span className="tag">{t('footer.govt')}</span>
              <span className="tag">{t('footer.security')}</span>
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-900">
              {t('footer.services')}
            </h4>
            <div className="flex flex-col gap-2">
              <NavLink to="/apply" className="text-sm text-slate-600 transition hover:text-blue-600">
                {t('footer.applyRenew')}
              </NavLink>
              <NavLink to="/track" className="text-sm text-slate-600 transition hover:text-blue-600">
                {t('footer.trackApp')}
              </NavLink>
              <NavLink
                to="/dashboard"
                className="text-sm text-slate-600 transition hover:text-blue-600"
              >
                {t('footer.dashboard')}
              </NavLink>
              <NavLink to="/support" className="text-sm text-slate-600 transition hover:text-blue-600">
                Support
              </NavLink>
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-900">
              {t('footer.company')}
            </h4>
            <div className="flex flex-col gap-2">
              <NavLink to="/about" className="text-sm text-slate-600 transition hover:text-blue-600">
                About
              </NavLink>
              <NavLink to="/help" className="text-sm text-slate-600 transition hover:text-blue-600">
                Help Center
              </NavLink>
              <NavLink to="/feedback" className="text-sm text-slate-600 transition hover:text-blue-600">
                Feedback
              </NavLink>
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-900">
              {t('footer.contact')}
            </h4>
            <div className="mb-4 flex flex-col gap-1 text-sm text-slate-600">
              <p>{t('footer.email')}</p>
              <p>{t('footer.whatsapp')}</p>
              <p>{t('footer.tollFree')}</p>
            </div>
            <button className="btn-secondary text-xs" type="button">
              {t('footer.reportCyber')}
            </button>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200/60 pt-8 md:flex-row">
          <span className="text-sm text-slate-500">
            © {new Date().getFullYear()} {t('footer.copyright')}
          </span>
          <div className="flex gap-4">
            <NavLink to="/terms" className="text-sm text-slate-600 transition hover:text-blue-600">
              {t('footer.terms')}
            </NavLink>
            <NavLink to="/privacy" className="text-sm text-slate-600 transition hover:text-blue-600">
              {t('footer.privacy')}
            </NavLink>
            <NavLink to="/refund" className="text-sm text-slate-600 transition hover:text-blue-600">
              {t('footer.refund')}
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
