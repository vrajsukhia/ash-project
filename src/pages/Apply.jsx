import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { useTranslation } from 'react-i18next';

const centers = [
  'Delhi PSK',
  'Mumbai PSK',
  'Bengaluru PSK',
  'Chennai PSK',
  'Kolkata PSK',
];

const appointmentSlots = [
  '09:30 AM',
  '10:15 AM',
  '11:00 AM',
  '01:30 PM',
  '02:15 PM',
  '03:00 PM',
];

const applicationTypes = ['New Passport', 'Tatkal Renewal', 'Re-issue / Damaged', 'Minor Passport'];

const initialForm = {
  applicationType: applicationTypes[0],
  fullName: '',
  dateOfBirth: '',
  placeOfBirth: '',
  gender: 'Female',
  email: '',
  phone: '',
  address: '',
  aadhaar: '',
  center: centers[0],
  slotDate: '',
  slotTime: appointmentSlots[0],
  paymentMethod: 'UPI',
  digitalSignature: false,
};

function Apply() {
  const navigate = useNavigate();
  const { submitApplication, addSavedDocument } = useAppContext();
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [documents, setDocuments] = useState([]);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [paymentReference, setPaymentReference] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmationId, setConfirmationId] = useState(null);

  const steps = [t('apply.step1'), t('apply.step2'), t('apply.step3'), t('apply.step4')];

  const canProceed = useMemo(() => {
    if (currentStep === 0) {
      return (
        form.fullName &&
        form.dateOfBirth &&
        form.email &&
        form.phone &&
        form.address &&
        form.aadhaar.length >= 12
      );
    }
    if (currentStep === 1) {
      return documents.length >= 2 && form.digitalSignature;
    }
    if (currentStep === 2) {
      return Boolean(form.slotDate) && Boolean(form.slotTime);
    }
    return termsAccepted && paymentReference.length >= 6;
  }, [currentStep, form, documents, termsAccepted, paymentReference]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleDocumentUpload = (event) => {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) {
      return;
    }
    const mapped = files.map((file) => ({
      id: `${file.name}-${file.lastModified}`,
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
      uploadedOn: new Date().toISOString().split('T')[0],
    }));
    setDocuments((prev) => [...mapped, ...prev]);
    mapped.forEach((doc) => addSavedDocument(doc));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting || !canProceed) {
      return;
    }
    try {
      setSubmitting(true);
      const applicationId = await submitApplication({
        ...form,
        documents,
        paymentReference,
      });
      setConfirmationId(applicationId);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm(initialForm);
    setDocuments([]);
    setPaymentReference('');
    setTermsAccepted(false);
    setCurrentStep(0);
  };

  if (confirmationId) {
    return (
      <section className="card">
        <h2>{t('global.successTitle')}</h2>
        <p>
          {t('apply.success')} <strong>{confirmationId}</strong>. {t('apply.successDesc')}
        </p>
        <div className="hero-actions">
          <button className="btn-primary" type="button" onClick={() => navigate(`/track?ref=${confirmationId}`)}>
            {t('apply.trackStatus')}
          </button>
          <button
            className="btn-secondary"
            type="button"
            onClick={() => {
              resetForm();
              setConfirmationId(null);
            }}
          >
            {t('apply.submitAnother')}
          </button>
        </div>
      </section>
    );
  }

  return (
    <form className="card application-form" onSubmit={handleSubmit}>
      <header className="form-header">
        <h1>{t('apply.title')}</h1>
        <p>{t('apply.subtitle')}</p>
      </header>
      <div className="stepper">
        {steps.map((label, index) => (
          <div key={label} className={`step ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'complete' : ''}`}>
            <span>{index + 1}</span>
            <p>{label}</p>
          </div>
        ))}
      </div>

      {currentStep === 0 ? (
        <section className="grid grid-2">
          <label>
            {t('apply.appType')}
            <select name="applicationType" value={form.applicationType} onChange={handleChange}>
              {applicationTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('apply.fullName')}
            <input name="fullName" value={form.fullName} onChange={handleChange} placeholder={t('apply.fullName')} />
          </label>
          <label>
            {t('apply.dob')}
            <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} />
          </label>
          <label>
            {t('apply.pob')}
            <input name="placeOfBirth" value={form.placeOfBirth} onChange={handleChange} placeholder="City, State" />
          </label>
          <label>
            {t('apply.gender')}
            <select name="gender" value={form.gender} onChange={handleChange}>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Non-binary">Non-binary</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </label>
          <label>
            {t('apply.email')}
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="name@email.com" />
          </label>
          <label>
            {t('apply.phone')}
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit mobile" />
          </label>
          <label>
            {t('apply.aadhaar')}
            <input name="aadhaar" value={form.aadhaar} onChange={handleChange} placeholder="12-digit Aadhaar" />
          </label>
          <label className="grid-span-2">
            {t('apply.address')}
            <textarea name="address" value={form.address} onChange={handleChange} placeholder="House, Street, City, Pincode" rows={3} />
          </label>
        </section>
      ) : null}

      {currentStep === 1 ? (
        <section className="document-upload">
          <p className="notice">
            Upload clear scans of required documents (PDF or high-resolution JPG/PNG). Max size 5MB each.
          </p>
          <label className="upload-box" htmlFor="document-input">
            Drag & drop your files here or click to upload
            <input id="document-input" type="file" accept=".pdf,.jpg,.jpeg,.png" multiple onChange={handleDocumentUpload} />
          </label>
          <label className="digital-signature">
            <input type="checkbox" name="digitalSignature" checked={form.digitalSignature} onChange={handleChange} />
            I confirm that the data provided is accurate and consent to digital signature
          </label>
          <div className="upload-list">
            {documents.length ? (
              documents.map((document) => (
                <div key={document.id} className="upload-item">
                  <div>
                    <strong>{document.name}</strong>
                    <small>Uploaded on {document.uploadedOn}</small>
                  </div>
                  <span>{document.size}</span>
                </div>
              ))
            ) : (
              <p>No documents uploaded yet.</p>
            )}
          </div>
        </section>
      ) : null}

      {currentStep === 2 ? (
        <section className="grid grid-2">
          <label>
            Preferred Regional Center
            <select name="center" value={form.center} onChange={handleChange}>
              {centers.map((center) => (
                <option key={center} value={center}>
                  {center}
                </option>
              ))}
            </select>
          </label>
          <label>
            Appointment Date
            <input type="date" name="slotDate" value={form.slotDate} onChange={handleChange} />
          </label>
          <label>
            Appointment Slot
            <select name="slotTime" value={form.slotTime} onChange={handleChange}>
              {appointmentSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </label>
          <div className="card accent">
            <h3>Appointment Checklist</h3>
            <ul>
              <li>Carry originals of uploaded documents.</li>
              <li>Reach the center 20 minutes prior to your slot.</li>
              <li>Download the token from your dashboard.</li>
            </ul>
          </div>
        </section>
      ) : null}

      {currentStep === 3 ? (
        <section className="grid grid-2">
          <div>
            <h3>Payment Summary</h3>
            <table className="table">
              <tbody>
                <tr>
                  <td>Service Type</td>
                  <td>{form.applicationType}</td>
                </tr>
                <tr>
                  <td>Base Fee</td>
                  <td>₹1,500</td>
                </tr>
                <tr>
                  <td>Seva Service Charge</td>
                  <td>₹150</td>
                </tr>
                <tr>
                  <td>Tax (18%)</td>
                  <td>₹297</td>
                </tr>
                <tr>
                  <th>Total Payable</th>
                  <th>₹1,947</th>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="payment-options">
            <label>
              Payment Method
              <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
                <option value="UPI">UPI (BHIM, Paytm, PhonePe)</option>
                <option value="NetBanking">NetBanking</option>
                <option value="Card">Debit / Credit Card</option>
              </select>
            </label>
            <label>
              Enter Payment Reference ID
              <input name="paymentReference" value={paymentReference} onChange={(event) => setPaymentReference(event.target.value)} placeholder="e.g. UPI12345" />
            </label>
            <label className="terms">
              <input type="checkbox" checked={termsAccepted} onChange={(event) => setTermsAccepted(event.target.checked)} />
              I accept Passport Ease terms, privacy policy and refund policy.
            </label>
            <p className="notice">
              Payment is processed via Razorpay secure gateway. Refunds follow MEA processing timelines.
            </p>
          </div>
        </section>
      ) : null}

      <footer className="form-actions">
        <div>
          {currentStep > 0 ? (
            <button className="btn-secondary" type="button" onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}>
              Back
            </button>
          ) : null}
        </div>
        {currentStep < steps.length - 1 ? (
          <button
            className="btn-primary"
            type="button"
            onClick={() => setCurrentStep((prev) => Math.min(steps.length - 1, prev + 1))}
            disabled={!canProceed}
          >
            {t('apply.continue')}
          </button>
        ) : (
          <button className="btn-primary" type="submit" disabled={!canProceed || submitting}>
            {submitting ? 'Submitting…' : t('apply.submit')}
          </button>
        )}
      </footer>
    </form>
  );
}

export default Apply;
