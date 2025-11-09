import { useState } from 'react';
import { useAppContext } from '../context/AppContext.jsx';

function Feedback() {
  const { addFeedback, feedback } = useAppContext();
  const [form, setForm] = useState({ rating: 5, comments: '', consent: false });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.comments || !form.consent) {
      return;
    }
    addFeedback(form);
    setSubmitted(true);
    setForm({ rating: 5, comments: '', consent: false });
  };

  return (
    <div className="feedback-page">
      <section className="card">
        <h1>Share Your Experience</h1>
        <p>
          Help us improve Passport Ease services. Your feedback reaches our service excellence team and
          drives monthly upgrades.
        </p>
        {submitted ? <div className="notice">Thank you for your feedback!</div> : null}
        <form className="grid grid-2" onSubmit={handleSubmit}>
          <label>
            Rate our service
            <input
              type="range"
              name="rating"
              min="1"
              max="5"
              step="1"
              value={form.rating}
              onChange={handleChange}
            />
            <span className="rating-value">{form.rating} / 5</span>
          </label>
          <label className="grid-span-2">
            Your feedback
            <textarea
              name="comments"
              rows={4}
              value={form.comments}
              onChange={handleChange}
              placeholder="Tell us what worked well or what can improve"
              required
            />
          </label>
          <label className="terms grid-span-2">
            <input type="checkbox" name="consent" checked={form.consent} onChange={handleChange} />
            I consent to Passport Ease contacting me regarding this feedback if needed.
          </label>
          <div className="form-actions grid-span-2">
            <span />
            <button className="btn-primary" type="submit">
              Submit Feedback
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <h2>Recent Feedback Highlights</h2>
        {feedback.length ? (
          <ul className="feedback-list">
            {feedback.slice(0, 6).map((item) => (
              <li key={item.id}>
                <strong>{item.rating}/5</strong>
                <p>{item.comments}</p>
                <small>{item.createdOn.split('T')[0]}</small>
              </li>
            ))}
          </ul>
        ) : (
          <p>No feedback yet. Be the first to share your experience.</p>
        )}
      </section>
    </div>
  );
}

export default Feedback;
