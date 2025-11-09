import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { useTranslation } from 'react-i18next';
import StatusTimeline from '../components/StatusTimeline.jsx';

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

function Track() {
  const { t } = useTranslation();
  const query = useQuery();
  const { applications, getApplicationById, getStatusTimeline } = useAppContext();
  const defaultRef = query.get('ref') ?? applications[0]?.id ?? '';
  const [reference, setReference] = useState(defaultRef);
  const [input, setInput] = useState(defaultRef);

  const selectedApplication = reference ? getApplicationById(reference) : null;
  const timeline = reference ? getStatusTimeline(reference) : [];
  const contactCenter = selectedApplication?.center ?? 'Regional Passport Office';

  const handleSearch = (event) => {
    event.preventDefault();
    if (!input.trim()) {
      return;
    }
    setReference(input.trim());
  };

  return (
    <div className="grid grid-2 track-page">
      <section className="card">
        <h1>{t('track.title')}</h1>
        <p>{t('track.subtitle')}</p>
        <form className="track-form" onSubmit={handleSearch}>
          <label>
            {t('track.referenceId')}
            <div className="input-with-action">
              <input value={input} onChange={(event) => setInput(event.target.value)} placeholder={t('track.placeholder')} />
              <button className="btn-primary" type="submit">
                {t('track.checkStatus')}
              </button>
            </div>
          </label>
        </form>
        {selectedApplication ? (
          <div className="track-summary">
            <h3>{t('track.snapshot')}</h3>
            <div className="grid grid-2">
              <div>
                <p>
                  <strong>{t('track.applicant')}:</strong> {selectedApplication.applicant}
                </p>
                <p>
                  <strong>{t('track.service')}:</strong> {selectedApplication.type}
                </p>
                <p>
                  <strong>{t('track.center')}:</strong> {selectedApplication.center}
                </p>
              </div>
              <div>
                <p>
                  <strong>{t('track.submitted')}:</strong> {selectedApplication.submittedOn}
                </p>
                <p>
                  <strong>{t('track.status')}:</strong> {selectedApplication.status}
                </p>
                <p>
                  <strong>{t('track.completion')}:</strong> {Math.round(selectedApplication.progress * 100)}%
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="notice">
            {t('track.notFound')}
          </div>
        )}
      </section>
      <section className="card">
        <h2>{t('track.timeline')}</h2>
        {timeline.length ? (
          <StatusTimeline steps={timeline} />
        ) : (
          <p>{t('track.timelineEmpty')}</p>
        )}
        <div className="notice">
          {t('track.helpText')}
        </div>
        <div className="card accent">
          <h3>{t('track.qrTitle')}</h3>
          <p>{t('track.qrDesc')}</p>
          <div className="qr-placeholder">QR</div>
        </div>
      </section>
    </div>
  );
}

export default Track;
