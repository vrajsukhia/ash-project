import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Home() {
  const { t } = useTranslation();

  const processSteps = [
    {
      title: t('home.step1'),
      description: t('home.step1Desc'),
    },
    {
      title: t('home.step2'),
      description: t('home.step2Desc'),
    },
    {
      title: t('home.step3'),
      description: t('home.step3Desc'),
    },
  ];

  const stats = [
    { label: t('hero.stats.applications'), value: '2.6M+' },
    { label: t('hero.stats.approval'), value: '48h' },
    { label: t('hero.stats.satisfaction'), value: '4.8/5' },
    { label: t('hero.stats.centers'), value: '120+' },
  ];

  const partners = ['MEA', 'India Post', 'VFS Global', 'NIC', 'UIDAI'];

  return (
    <div className="space-y-16">
      <section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          <span className="badge">{t('hero.badge')}</span>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {t('hero.title')}
          </h1>
          <p className="text-lg leading-relaxed text-slate-600">{t('hero.subtitle')}</p>
          <div className="flex flex-wrap gap-4">
            <NavLink to="/apply" className="btn-primary">
              {t('hero.apply')}
            </NavLink>
            <NavLink to="/track" className="btn-secondary">
              {t('hero.track')}
            </NavLink>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-brand-200/60 bg-brand-50/80 p-4 text-center shadow-sm"
              >
                <strong className="block text-2xl font-bold text-brand-700">{stat.value}</strong>
                <span className="text-xs text-slate-600">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card space-y-3">
          <div className="rounded-xl border border-brand-200/60 bg-white p-4 shadow-soft ring-1 ring-brand-100">
            <strong className="block text-sm font-semibold text-slate-900">Step 1</strong>
            <p className="mt-1 text-sm text-slate-600">Application submitted for Tatkal renewal</p>
          </div>
          <div className="rounded-xl border border-brand-200/60 bg-white p-4 shadow-soft ring-1 ring-brand-100">
            <strong className="block text-sm font-semibold text-slate-900">Step 2</strong>
            <p className="mt-1 text-sm text-slate-600">Verification scheduled at Bengaluru PSK</p>
          </div>
          <div className="rounded-xl bg-slate-50/80 p-4">
            <strong className="block text-sm font-semibold text-slate-900">Step 3</strong>
            <p className="mt-1 text-sm text-slate-600">Printing in progress</p>
          </div>
          <div className="rounded-xl bg-slate-50/80 p-4">
            <strong className="block text-sm font-semibold text-slate-900">Step 4</strong>
            <p className="mt-1 text-sm text-slate-600">Courier dispatched via India Post</p>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">{t('home.howWorks')}</h2>
            <p className="mt-2 text-sm text-slate-600">
              {t('home.subtitle')}
            </p>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {processSteps.map((step) => (
            <div key={step.title} className="card space-y-3">
              <div className="icon-circle">✓</div>
              <h3 className="text-xl font-semibold text-slate-900">{step.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="card border border-brand-200/60 bg-gradient-to-br from-brand-50/80 via-sky-50/60 to-brand-50/40">
        <h2 className="text-2xl font-bold text-slate-900">{t('home.ready')}</h2>
        <p className="mt-3 leading-relaxed text-slate-600">
          {t('home.readyDesc')}
        </p>
        <NavLink to="/dashboard" className="btn-primary mt-6">
          Enable Smart Alerts
        </NavLink>
      </section>

      <section>
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">{t('home.trusted')}</h2>
            <p className="mt-2 text-sm text-slate-600">
              {t('home.trustedDesc')}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          {partners.map((partner) => (
            <span
              key={partner}
              className="rounded-full border border-brand-200 bg-white px-5 py-2 font-semibold text-brand-700 shadow-sm"
            >
              {partner}
            </span>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="card space-y-3">
          <h3 className="text-xl font-semibold text-slate-900">{t('home.pricing')}</h3>
          <p className="text-sm leading-relaxed text-slate-600">
            {t('home.pricingDesc')}
          </p>
          <NavLink to="/apply" className="btn-secondary">
            View Fee Structure
          </NavLink>
        </div>
        <div className="card space-y-3">
          <h3 className="text-xl font-semibold text-slate-900">{t('home.support24')}</h3>
          <p className="text-sm leading-relaxed text-slate-600">
            {t('home.supportDesc')}
          </p>
          <NavLink to="/support" className="btn-secondary">
            Contact Support
          </NavLink>
        </div>
        <div className="card space-y-3">
          <h3 className="text-xl font-semibold text-slate-900">{t('home.loyalty')}</h3>
          <p className="text-sm leading-relaxed text-slate-600">
            {t('home.loyaltyDesc')}
          </p>
          <NavLink to="/dashboard" className="btn-secondary">
            Explore Benefits
          </NavLink>
        </div>
      </section>
    </div>
  );
}

export default Home;
