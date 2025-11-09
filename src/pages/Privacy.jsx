function Privacy() {
  return (
    <article className="card legal-page">
      <h1>Data Privacy Policy</h1>
      <p>
        Passport Ease adheres to the Information Technology Act 2000, Aadhaar Act guidelines, and global
        best practices (including GDPR principles) for safeguarding citizen data.
      </p>
      <h2>Data Collection</h2>
      <ul>
        <li>Personal details provided during application for identity verification.</li>
        <li>Document uploads stored securely with AES-256 encryption.</li>
        <li>Transaction metadata collected for payment compliance.</li>
      </ul>
      <h2>Usage</h2>
      <ul>
        <li>Processing passport applications in line with MEA regulations.</li>
        <li>Providing updates via email, SMS, WhatsApp, and in-app notifications.</li>
        <li>Improving services through anonymized analytics and feedback loops.</li>
      </ul>
      <h2>Citizen Rights</h2>
      <p>
        Citizens can request access, correction, or deletion of data by contacting privacy@passportease.gov.in.
        Requests are processed within 15 working days.
      </p>
      <h2>Security & Storage</h2>
      <p>
        Data is hosted on NIC empanelled infrastructure with continuous monitoring. All transmissions use
        TLS 1.3. Two-factor authentication protects user accounts.
      </p>
      <p>Last updated: July 2025.</p>
    </article>
  );
}

export default Privacy;
