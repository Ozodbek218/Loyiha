import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useI18n } from '../context/I18nContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import './AuthPages.css';

function AuthCard({ initialMode = 'signin' }) {
  const { t } = useI18n();
  const { login, register, socialLogin } = useAuth();
  const nav = useNavigate();
  
  const [mode, setMode] = useState(initialMode);
  const [signin, setSignin] = useState({ email: '', password: '' });
  const [signup, setSignup] = useState({ first: '', last: '', email: '', phone: '', password: '', confirm: '' });
  const [show, setShow] = useState(false);

  const handleSignin = async (e) => {
    e.preventDefault();
    const result = await login(signin.email, signin.password);
    if (result.ok) nav(result.user?.role === 'admin' ? '/admin' : '/');
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (signup.password !== signup.confirm) {
      toast.error('Passwords do not match');
      return;
    }
    const result = await register(signup);
    if (result.ok) nav('/');
  };

  const handleGoogle = async () => {
    const result = await socialLogin();
    if (result.ok) nav('/');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Tab Switch */}
        <div className="auth-tabs">
          <button
            type="button"
            onClick={() => setMode('signin')}
            className={`auth-tab ${mode === 'signin' ? 'active' : ''}`}
          >
            {t.auth.signin}
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`auth-tab ${mode === 'signup' ? 'active' : ''}`}
          >
            {t.auth.register}
          </button>
        </div>

        <h2 className="auth-title">
          {mode === 'signin' ? t.auth.login : t.auth.register}
        </h2>
        <p className="auth-subtitle">
          {mode === 'signin' ? 'Kirish uchun email va parolni kiriting.' : 'Create an account and continue shopping securely.'}
        </p>

        {/* Google Button */}
        <button type="button" onClick={handleGoogle} className="google-btn">
          <span className="google-icon">G</span>
          Continue with Google
        </button>

        <div className="divider">
          <span>or</span>
        </div>

        {mode === 'signin' ? (
          <form onSubmit={handleSignin} className="auth-form">
            <div className="form-group">
              <label className="form-label">{t.auth.email}</label>
              <input
                type="email"
                value={signin.email}
                onChange={e => setSignin({ ...signin, email: e.target.value })}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t.auth.password}</label>
              <div className="password-wrapper">
                <input
                  type={show ? 'text' : 'password'}
                  value={signin.password}
                  onChange={e => setSignin({ ...signin, password: e.target.value })}
                  required
                  className="form-input"
                />
                <button type="button" onClick={() => setShow(!show)} className="show-btn">
                  {show ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center text-sm mb-6">
              <label className="flex items-center gap-2">
                <input type="checkbox" /> {t.auth.remember}
              </label>
              <a href="#" className="forgot-link">{t.auth.forgot}</a>
            </div>

            <button type="submit" className="submit-btn">
              {t.auth.signin}
            </button>

            <div className="switch-text">
              {t.auth.no_account} 
              <button type="button" onClick={() => setMode('signup')} className="link-btn">{t.auth.register}</button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="auth-form grid grid-cols-2 gap-3">
            <div className="form-group">
              <label className="form-label">{t.auth.first}</label>
              <input value={signup.first} onChange={e => setSignup({ ...signup, first: e.target.value })} required className="form-input" />
            </div>
            <div className="form-group">
              <label className="form-label">{t.auth.last}</label>
              <input value={signup.last} onChange={e => setSignup({ ...signup, last: e.target.value })} required className="form-input" />
            </div>

            <div className="form-group col-span-2">
              <label className="form-label">{t.auth.email}</label>
              <input type="email" value={signup.email} onChange={e => setSignup({ ...signup, email: e.target.value })} required className="form-input" />
            </div>

            <div className="form-group col-span-2">
              <label className="form-label">{t.auth.phone}</label>
              <input type="tel" value={signup.phone} onChange={e => setSignup({ ...signup, phone: e.target.value })} className="form-input" />
            </div>

            <div className="form-group">
              <label className="form-label">{t.auth.password}</label>
              <input type="password" value={signup.password} onChange={e => setSignup({ ...signup, password: e.target.value })} required className="form-input" />
            </div>

            <div className="form-group">
              <label className="form-label">{t.auth.confirm}</label>
              <input type="password" value={signup.confirm} onChange={e => setSignup({ ...signup, confirm: e.target.value })} required className="form-input" />
            </div>

            <button type="submit" className="submit-btn col-span-2">
              {t.auth.create}
            </button>

            <div className="switch-text col-span-2">
              {t.auth.have_account} 
              <button type="button" onClick={() => setMode('signin')} className="link-btn">Login</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export function LoginPage() {
  return <AuthCard initialMode="signin" />;
}

export function RegisterPage() {
  return <AuthCard initialMode="signup" />;
}