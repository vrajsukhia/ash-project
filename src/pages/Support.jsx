import { useState } from 'react';
import { useAppContext } from '../context/AppContext.jsx';
import { useTranslation } from 'react-i18next';

const channels = [
  {
    title: '24×7 Helpline',
    details: '1800-123-****',
    description: 'Call us anytime for application queries, appointments, or urgent travel assistance.',
  },
  {
    title: 'WhatsApp Business',
    details: '+91 75670 87542',
    description: 'Chat with our multilingual agents for quick status updates and document guidance.',
  },
  {
    title: 'Passport Seva Kendra',
    details: 'Over 120 regional centers',
    description: 'Walk-in support with prior appointment. Use the slot booking tool for scheduling.',
  },
];

const helpTopics = ['Application Assistance', 'Payment & Refund', 'Appointment', 'Delivery', 'Technical Issue'];

function Support() {
  const { addSupportTicket, supportTickets } = useAppContext();
  const { t } = useTranslation();
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: helpTopics[0],
    reference: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.message) {
      return;
    }
    addSupportTicket(form);
    setSubmitted(true);
    setForm({ name: '', email: '', topic: helpTopics[0], reference: '', message: '' });
  };

  return (
    <div className="support-page">
      <section className="grid grid-3">
        {channels.map((channel) => (
          <div key={channel.title} className="card">
            <div className="icon-circle">☎</div>
            <h3>{channel.title}</h3>
            <p className="support-detail">{channel.details}</p>
            <p>{channel.description}</p>
          </div>
        ))}
      </section>

      <section className="card">
        <h2>{t('support.title')}</h2>
        <p>{t('support.subtitle')}</p>
        {submitted ? (
          <div className="notice">
            Thank you! Your request has been received. Check your email for ticket reference.
          </div>
        ) : null}
        <form className="grid grid-2" onSubmit={handleSubmit}>
          <label>
            {t('support.name')} :-
            <input name="name" value={form.name} onChange={handleChange} placeholder={t('support.name')} required />
          </label>
          <label>
            {t('support.email')} :- 
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required />
          </label>
          <label>
            {t('support.topic')} :- 
            <select name="topic" value={form.topic} onChange={handleChange}>
              {helpTopics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('support.reference')} :- 
            <input name="reference" value={form.reference} onChange={handleChange} placeholder="e.g. PE-10231" />
          </label>
          <label className="grid-span-2">
            {t('support.describe')} :- 
            <textarea name="message" rows={4} value={form.message} onChange={handleChange} placeholder="Include details to help us resolve faster" required />
          </label>
          <div className="form-actions">
            <span />
            <button className="btn-primary" type="submit">
              {t('support.submit')}
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <h2>Recent Support Requests</h2>
        {supportTickets.length ? (
          <table className="table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Topic</th>
                <th>Reference</th>
                <th>Status</th>
                <th>Created On</th>
              </tr>
            </thead>
            <tbody>
              {supportTickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td>{ticket.id}</td>
                  <td>{ticket.topic}</td>
                  <td>{ticket.reference || '—'}</td>
                  <td>{ticket.status}</td>
                  <td>{ticket.createdOn.split('T')[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No recent support tickets.</p>
        )}
      </section>
    </div>
  );
}

export default Support;
