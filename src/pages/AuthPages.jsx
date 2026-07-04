import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useI18n } from '../context/I18nContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import './AuthPages.css';

export function LoginPage() {
  const { t } = useI18n();
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('admin@elitedoor.uz');
  const [pass, setPass] = useState('elite123');
  const [show, setShow] = useState(false);

  return (
    <div className="min-h-[78vh] flex items-center justify-center px-5">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-[28px] ring-1 ring-[#e3cfbb] dark:ring-zinc-800 p-8 shadow-xl">
        <h2 className="font-display text-[30px] mb-1">{t.auth.login}</h2>
        <p className="text-sm text-zinc-500 mb-6">{t.auth.demo_admin}</p>
        <form
          onSubmit={async e => { e.preventDefault(); const ok = await login(email, pass); if (ok) nav('/admin'); }}
          className="space-y-4"
        >
          <div>
            <label className="text-sm">{t.auth.email}</label>
            <input
              value={email}
              onChange={e => setEmail(e.target.value)}
              type="email"
              required
              className="mt-1 w-full rounded-xl px-4 py-3 bg-[#f8f3ec] dark:bg-zinc-950 border border-[#e3cfbb] dark:border-zinc-800 outline-none"
            />
          </div>
          <div>
            <label className="text-sm">{t.auth.password}</label>
            <div className="mt-1 relative">
              <input
                value={pass}
                onChange={e => setPass(e.target.value)}
                type={show ? 'text' : 'password'}
                required
                className="w-full rounded-xl px-4 py-3 bg-[#f8f3ec] dark:bg-zinc-950 border border-[#e3cfbb] dark:border-zinc-800 outline-none"
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-zinc-500"
              >{show ? 'Hide' : 'Show'}</button>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex gap-2 items-center">
              <input type="checkbox" /> {t.auth.remember}
            </label>
            <a href="#" className="text-elite-primary">{t.auth.forgot}</a>
          </div>
          <button className="w-full py-3 rounded-full bg-[#211610] text-white dark:bg-[#dca473] dark:text-[#26170c] font-medium">
            {t.auth.signin}
          </button>
          <div className="text-sm text-center text-zinc-500">
            {t.auth.no_account} <Link to="/register" className="text-elite-primary">{t.auth.register}</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { t } = useI18n();
  const { register } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ first: '', last: '', email: '', phone: '', password: '', confirm: '' });

  const submit = async (e) => {
    e.preventDefault();
    if (f.password !== f.confirm) { toast.error('Passwords do not match'); return; }
    const ok = await register(f);
    if (ok) nav('/');
  };

  const field = (key, label, type = 'text', colSpan = false) => (
    <div className={colSpan ? 'col-span-2' : ''}>
      <label className="text-sm">{label}</label>
      <input
        required
        type={type}
        value={f[key]}
        onChange={e => setF({ ...f, [key]: e.target.value })}
        className="mt-1 w-full rounded-xl px-3 py-3 bg-[#f8f3ec] dark:bg-zinc-950 border border-[#e3cfbb] dark:border-zinc-800 outline-none"
      />
    </div>
  );

  return (
    <div className="min-h-[78vh] flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-[28px] ring-1 ring-[#e3cfbb] dark:ring-zinc-800 p-8 shadow-xl">
        <h2 className="font-display text-[30px] mb-6">{t.auth.register}</h2>
        <form onSubmit={submit} className="grid grid-cols-2 gap-3">
          {field('first', t.auth.first)}
          {field('last', t.auth.last)}
          {field('email', t.auth.email, 'email', true)}
          {field('phone', t.auth.phone, 'tel', true)}
          {field('password', t.auth.password, 'password')}
          {field('confirm', t.auth.confirm, 'password')}
          <button className="col-span-2 mt-2 w-full py-3 rounded-full bg-[#211610] text-white dark:bg-[#dca473] dark:text-[#26170c] font-medium">
            {t.auth.create}
          </button>
          <div className="col-span-2 text-center text-sm text-zinc-500">
            {t.auth.have_account} <Link to="/login" className="text-elite-primary">{t.auth.login}</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
