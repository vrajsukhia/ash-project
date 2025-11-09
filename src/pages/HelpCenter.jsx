import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

const guides = [
  {
    id: 'guide-apply',
    title: 'How to apply for a new passport',
    category: 'Application',
    summary: 'Step-by-step instructions with Aadhaar auto-fill and document checklist.',
  },
  {
    id: 'guide-tatkal',
    title: 'Tatkal passport process explained',
    category: 'Application',
    summary: 'Tatkal eligibility, appointment prioritization, and timeline expectations.',
  },
  {
    id: 'guide-payment',
    title: 'Payment and refund FAQ',
    category: 'Payment',
    summary: 'Secure payment options with Razorpay and refund policies under MEA guidelines.',
  },
  {
    id: 'guide-track',
    title: 'Track your application in real-time',
    category: 'Tracking',
    summary: 'Understand each status update and how to receive SMS/WhatsApp alerts.',
  },
];

const faqs = [
  {
    question: 'What documents do I need for a Tatkal renewal?',
    answer: 'You need your existing passport, proof of stay, employment details, and self-attested Aadhaar copy.',
  },
  {
    question: 'How do I reschedule an appointment?',
    answer: 'Log in to your dashboard, open the upcoming appointment, and select the reschedule option prior to 24 hours.',
  },
  {
    question: 'Can I link DigiLocker?',
    answer: 'Yes, use the “Link DigiLocker” option during application to autofill personal information and upload documents.',
  },
  {
    question: 'How do I download my payment receipt?',
    answer: 'Receipts are emailed instantly and available in your dashboard under Application History.',
  },
];

const downloads = [
  { name: 'Document Checklist', href: '#', size: 'PDF • 240KB' },
  { name: 'Minor Passport Annexures', href: '#', size: 'PDF • 512KB' },
  { name: 'Residence Proof Templates', href: '#', size: 'DOCX • 120KB' },
];

function HelpCenter() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return guides;
    }
    return guides.filter(
      (guide) => guide.title.toLowerCase().includes(q) || guide.summary.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="help-center">
      <section className="card">
        <h1>{t('help.title')}</h1>
        <p>{t('help.subtitle')}</p>
        <div className="search-box">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('help.search')}
          />
        </div>
      </section>

      <section className="card">
        <h2>{t('help.guides')}</h2>
        <div className="grid grid-2">
          {filteredGuides.map((guide) => (
            <div key={guide.id} className="help-card">
              <span className="tag">{guide.category}</span>
              <h3>{guide.title}</h3>
              <p>{guide.summary}</p>
              <button className="btn-secondary" type="button">
                {t('help.viewGuide')}
              </button>
            </div>
          ))}
          {!filteredGuides.length ? <p>{t('help.noGuides')}</p> : null}
        </div>
      </section>

      <section className="card">
        <h2>{t('help.faqs')}</h2>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>{t('help.downloads')}</h2>
        <ul className="download-list">
          {downloads.map((download) => (
            <li key={download.name}>
              <div>
                <strong>{download.name}</strong>
                <small>{download.size}</small>
              </div>
              <button className="btn-secondary" type="button">
                {t('help.download')}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default HelpCenter;
