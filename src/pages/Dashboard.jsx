import { NavLink } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { useTranslation } from 'react-i18next';
import ApplicationList from '../components/ApplicationList.jsx';

function Dashboard() {
  const { t } = useTranslation();
  const { user, applications, savedDocuments, feedback, notifications } = useAppContext();

  const activeApplications = applications.filter((app) => app.progress < 1);
  const completedApplications = applications.filter((app) => app.progress >= 1);

  const loyaltyProgress = Math.min(100, (user.loyaltyPoints / 1000) * 100);

  return (
    <div className="dashboard-page">
      <section className="grid grid-2">
        <div className="card">
          <h2>{t('dashboard.profileTitle')}</h2>
          <p>
            <strong>{user.name}</strong>
          </p>
          <p>Linked Aadhaar: {user.aadhaar}</p>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <div className="notice">
            Passport expiry: {user.upcomingExpiry} — we will notify you 6 months in advance.
          </div>
        </div>
        <div className="card">
          <h2>{t('dashboard.loyaltyTitle')}</h2>
          <p>
            {t('dashboard.tier')}: <strong>{user.loyaltyTier}</strong>
          </p>
          <div className="progress-bar large">
            <span style={{ width: `${loyaltyProgress}%` }} />
          </div>
          <p>{user.loyaltyPoints} {t('dashboard.pointsText')}</p>
          <NavLink className="btn-secondary" to="/support">
            {t('dashboard.redeemBenefits')}
          </NavLink>
        </div>
      </section>

      <section className="card">
        <div className="section-title">
          <h2>{t('dashboard.applicationActivity')}</h2>
          <NavLink to="/apply">{t('dashboard.startNew')}</NavLink>
        </div>
        <div className="metrics">
          <div className="metric-card">
            <strong>{activeApplications.length}</strong>
            {t('dashboard.inProgress')}
          </div>
          <div className="metric-card">
            <strong>{completedApplications.length}</strong>
            {t('dashboard.completed')}
          </div>
          <div className="metric-card">
            <strong>{notifications.length}</strong>
            {t('dashboard.alerts')}
          </div>
        </div>
        <ApplicationList applications={applications} />
      </section>

      <section className="grid grid-2">
        <div className="card">
          <h2>{t('dashboard.savedDocuments')}</h2>
          <ul className="document-list">
            {savedDocuments.map((document) => (
              <li key={document.id}>
                <span>{document.name}</span>
                <small>{t('dashboard.uploadedOn')} {document.uploadedOn}</small>
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h2>{t('dashboard.recentFeedback')}</h2>
          {feedback.length ? (
            <ul className="feedback-list">
              {feedback.slice(0, 4).map((item) => (
                <li key={item.id}>
                  <strong>{item.rating}/5</strong>
                  <p>{item.comments}</p>
                  <small>{item.createdOn.split('T')[0]}</small>
                </li>
              ))}
            </ul>
          ) : (
            <p>{t('dashboard.noFeedback')}</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
