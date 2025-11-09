import { useTranslation } from 'react-i18next';

const locales = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिंदी' },
];

function LocaleSwitcher() {
  const { i18n } = useTranslation();

  const handleLanguageChange = (event) => {
    const newLang = event.target.value;
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  return (
    <div className="relative">
      <label htmlFor="locale-select" className="sr-only">
        Select language
      </label>
      <select
        id="locale-select"
        value={i18n.language || 'en'}
        onChange={handleLanguageChange}
        aria-label="Select language"
        className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
      >
        {locales.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default LocaleSwitcher;
