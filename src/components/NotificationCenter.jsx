import { useAppContext } from '../context/AppContext.jsx';
import { useTranslation } from 'react-i18next';

function NotificationCenter() {
  const { notifications, dismissNotification } = useAppContext();
  const { t } = useTranslation();

  if (!notifications.length) {
    return null;
  }

  return (
    <aside className="fixed right-4 top-20 z-30 flex max-w-sm flex-col gap-3 sm:right-6">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`card flex items-center justify-between gap-3 border-l-4 py-3 shadow-elevated ${
            notification.type === 'success'
              ? 'border-emerald-500 bg-emerald-50/90'
              : 'border-blue-500 bg-blue-50/90'
          }`}
        >
          <span className="text-sm text-slate-700">{notification.message}</span>
          <button
            type="button"
            onClick={() => dismissNotification(notification.id)}
            className="shrink-0 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
          >
            {t('global.dismiss')}
          </button>
        </div>
      ))}
    </aside>
  );
}

export default NotificationCenter;
