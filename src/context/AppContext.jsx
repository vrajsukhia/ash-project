import { createContext, useContext, useMemo, useState } from 'react';

const AppContext = createContext(null);

const initialNotifications = [];

const translations = {
  en: {
    nav: {
      home: 'Home',
      apply: 'Apply',
      track: 'Track',
      support: 'Support',
      dashboard: 'Dashboard',
      about: 'About',
      help: 'Help Center',
    },
    hero: {
      title: 'Your Passport to the World',
      subtitle:
        'Passport Ease is the government-approved platform that brings passport services to every Indian with a digital-first, human-centered experience.',
      apply: 'Apply Now',
      track: 'Track Application',
    },
    global: {
      successTitle: 'Application submitted successfully',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      apply: 'आवेदन',
      track: 'ट्रैक',
      support: 'सहायता',
      dashboard: 'डैशबोर्ड',
      about: 'हमारे बारे में',
      help: 'हेल्प सेंटर',
    },
    hero: {
      title: 'दुनिया का आपका पासपोर्ट',
      subtitle:
        'पासपोर्ट ईज़ सरकारी स्वीकृत प्लेटफ़ॉर्म है जो हर भारतीय को डिजिटल प्रथम और मानवीय अनुभव के साथ पासपोर्ट सेवाएँ प्रदान करता है।',
      apply: 'अभी आवेदन करें',
      track: 'आवेदन ट्रैक करें',
    },
    global: {
      successTitle: 'आवेदन सफलतापूर्वक जमा हुआ',
    },
  },
};

const seededApplications = [
  {
    id: 'PE-10231',
    type: 'Tatkal Renewal',
    applicant: 'Ananya Gupta',
    submittedOn: '2025-10-18',
    status: 'Under Process',
    center: 'Delhi PSK',
    progress: 0.6,
  },
  {
    id: 'PE-10205',
    type: 'New Passport',
    applicant: 'Rajesh Sharma',
    submittedOn: '2025-10-11',
    status: 'Dispatched',
    center: 'Mumbai PSK',
    progress: 0.85,
  },
];

const seededStatuses = {
  'PE-10231': [
    { label: 'Submitted', description: 'Application received and payment confirmed.', completed: true },
    { label: 'Verification', description: 'Documents verified. Police verification scheduled.', completed: true },
    {
      label: 'Under Process',
      description: 'Processing at Delhi passport office. Tatkal priority enabled.',
      completed: false,
    },
    {
      label: 'Printing',
      description: 'Passport booklet queued for secure printing.',
      completed: false,
    },
    { label: 'Dispatched', description: 'Courier pickup scheduled with India Post.', completed: false },
  ],
  'PE-10205': [
    { label: 'Submitted', description: 'Application received and payment confirmed.', completed: true },
    {
      label: 'Verification',
      description: 'In-person verification completed at Mumbai PSK.',
      completed: true,
    },
    {
      label: 'Under Process',
      description: 'Security checks concluded successfully.',
      completed: true,
    },
    {
      label: 'Printing',
      description: 'Passport printed with chip validation.',
      completed: true,
    },
    {
      label: 'Dispatched',
      description: 'Out for delivery via India Post. Expected in 2 days.',
      completed: false,
    },
  ],
};

const defaultUser = {
  name: 'Priya Mehta',
  aadhaar: 'XXXX-XXXX-4321',
  email: 'priya.mehta@example.com',
  phone: '+91-98765-43210',
  loyaltyTier: 'Elite Traveller',
  loyaltyPoints: 860,
  upcomingExpiry: '2026-03-12',
};

export function AppProvider({ children }) {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [locale, setLocale] = useState('en');
  const [applications, setApplications] = useState(seededApplications);
  const [statusMap, setStatusMap] = useState(seededStatuses);
  const [user, setUser] = useState(defaultUser);
  const [feedback, setFeedback] = useState([]);
  const [supportTickets, setSupportTickets] = useState([]);
  const [savedDocuments, setSavedDocuments] = useState([
    { id: 'doc-aadhaar', name: 'Aadhaar_Card.pdf', uploadedOn: '2025-08-14' },
    { id: 'doc-visa', name: 'USA_Visa_Stamp.jpg', uploadedOn: '2025-02-02' },
  ]);

  const submitApplication = (payload) => {
    const id = `PE-${Date.now().toString().slice(-6)}`;
    const created = new Date().toISOString().split('T')[0];
    const application = {
      id,
      type: payload.applicationType,
      applicant: payload.fullName,
      submittedOn: created,
      status: 'Submitted',
      center: payload.center,
      progress: 0.2,
      payload,
    };
    const newStatuses = [
      { label: 'Submitted', description: 'Application received successfully.', completed: true },
      {
        label: 'Verification',
        description: 'Verification appointment scheduled. Carry originals.',
        completed: false,
      },
      {
        label: 'Under Process',
        description: 'Processing at regional passport office.',
        completed: false,
      },
      {
        label: 'Printing',
        description: 'Passport printing in secure facility.',
        completed: false,
      },
      {
        label: 'Dispatched',
        description: 'Courier dispatch update will be shared.',
        completed: false,
      },
    ];

    setApplications((prev) => [application, ...prev]);
    setStatusMap((prev) => ({ ...prev, [id]: newStatuses }));
    setNotifications((prev) => [
      {
        id: `ntf-${id}`,
        message: `${payload.fullName}, your application ${id} has been submitted successfully.`,
        type: 'success',
      },
      ...prev,
    ]);
    return id;
  };

  const addSavedDocument = (document) => {
    setSavedDocuments((prev) => [{ ...document, id: document.id ?? `doc-${Date.now()}` }, ...prev]);
  };

  const addFeedback = (entry) => {
    setFeedback((prev) => [{ id: `fb-${Date.now()}`, createdOn: new Date().toISOString(), ...entry }, ...prev]);
  };

  const addSupportTicket = (ticket) => {
    setSupportTickets((prev) => [
      {
        id: `ticket-${Date.now()}`,
        createdOn: new Date().toISOString(),
        status: 'Open',
        ...ticket,
      },
      ...prev,
    ]);
  };

  const updateStatus = (id, progressIndex) => {
    setStatusMap((prev) => {
      const existing = prev[id] ?? [];
      const updated = existing.map((step, idx) => ({ ...step, completed: idx <= progressIndex }));
      setApplications((apps) =>
        apps.map((app) =>
          app.id === id
            ? {
                ...app,
                status: updated[progressIndex]?.label ?? app.status,
                progress: Math.min(1, (progressIndex + 1) / updated.length),
              }
            : app,
        ),
      );
      return { ...prev, [id]: updated };
    });
  };

  const t = (path) => {
    const keys = path.split('.');
    return keys.reduce((acc, key) => (acc && acc[key] ? acc[key] : null), translations[locale]) ??
      keys.reduce((acc, key) => (acc && acc[key] ? acc[key] : null), translations.en);
  };

  const value = useMemo(() => {
    const dismissNotification = (id) =>
      setNotifications((prev) => prev.filter((notification) => notification.id !== id));

    const getStatusTimeline = (id) => statusMap[id] ?? [];
    const getApplicationById = (id) => applications.find((app) => app.id === id);

    return {
      notifications,
      dismissNotification,
      locale,
      setLocale,
      t,
      user,
      setUser,
      applications,
      submitApplication,
      getStatusTimeline,
      getApplicationById,
      updateStatus,
      feedback,
      addFeedback,
      supportTickets,
      addSupportTicket,
      savedDocuments,
      addSavedDocument,
    };
  }, [
    notifications,
    locale,
    user,
    applications,
    statusMap,
    feedback,
    supportTickets,
    savedDocuments,
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
