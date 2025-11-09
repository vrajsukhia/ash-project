import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Login() {
  const { t } = useTranslation();
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password || (isSignup && (!form.name || !form.confirm))) {
      setError(t('login.fillRequired'));
      return;
    }
    if (isSignup && form.password !== form.confirm) {
      setError(t('login.passwordMismatch'));
      return;
    }
    // Simulate sign-up success
    setSuccess(isSignup ? t('login.signupSuccess') : t('login.loginSuccess'));
    setTimeout(() => {
      if (!isSignup) navigate('/dashboard');
      else setIsSignup(false);
    }, 1200);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-sky-100 to-blue-100">
      <form className="card w-full max-w-md space-y-6" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold text-blue-700 text-center mb-2">{isSignup ? t('login.signup') : t('login.login')}</h2>
        {error && <div className="notice bg-red-50 border-red-200 text-red-700">{error}</div>}
        {success && <div className="notice bg-green-50 border-green-200 text-green-700">{success}</div>}
        <div className={isSignup ? "grid grid-cols-1 gap-4" : "grid grid-cols-1 gap-4"}>
          {isSignup && (
            <label>
              {t('login.fullName')}
              <input name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} placeholder={t('login.fullName')} required />
            </label>
          )}
          <label>
            {t('login.email')}
            <input name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required />
          </label>
          <label>
            {t('login.password')}
            <input name="password" type="password" autoComplete={isSignup ? 'new-password' : 'current-password'} value={form.password} onChange={handleChange} placeholder={t('login.password')} required />
          </label>
          {isSignup && (
            <label>
              {t('login.confirm')}
              <input name="confirm" type="password" autoComplete="new-password" value={form.confirm} onChange={handleChange} placeholder={t('login.confirm')} required />
            </label>
          )}
        </div>
        <button className="btn-primary w-full mt-2" type="submit">
          {isSignup ? t('login.signup') : t('login.login')}
        </button>
        <div className="text-center text-sm text-slate-600">
          {isSignup ? (
            <>
              {t('login.existing')}{' '}
              <button type="button" className="text-blue-600 underline" onClick={() => setIsSignup(false)}>
                {t('login.login')}
              </button>
            </>
          ) : (
            <>
              {t('login.newUser')}{' '}
              <button type="button" className="text-blue-600 underline" onClick={() => setIsSignup(true)}>
                {t('login.signup')}
              </button>
            </>
          )}
        </div>
      </form>
    </div>
  );
}

export default Login;
