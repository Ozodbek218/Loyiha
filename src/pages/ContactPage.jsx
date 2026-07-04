import { useState } from 'react';
import { toast } from 'sonner';
import { useI18n } from '../context/I18nContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import './ContactPage.css';

export function ContactPage() {
  const { t } = useI18n();
  const { messages, setMessages } = useStore();
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) { toast.error('Fill required fields'); return; }
    setMessages([{ id: 'm' + Date.now(), ...form, text: form.message, read: false, date: new Date().toISOString().slice(0, 10) }, ...messages]);
    toast.success('Message sent');
    setForm({ name: '', phone: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 grid lg:grid-cols-2 gap-12">
      <div>
        <h1 className="font-display text-[44px]">{t.contact_page.h1}</h1>
        <p className="text-zinc-600 dark:text-zinc-300 mt-2">{t.contact_page.p}</p>
        <div className="mt-7 space-y-3 text-[15px] text-zinc-700 dark:text-zinc-300">
          <div><b>{t.contact_page.address}:</b> {t.contact_page.address_v}</div>
          <div><b>Tel:</b> +998 78 150-45-45</div>
          <div><b>Email:</b> hello@elitedoor.uz</div>
          <div><b>Telegram / WhatsApp:</b> +998 90 987-65-43</div>
          <div><b>{t.contact_page.hours}:</b> {t.contact_page.hours_v}</div>
        </div>
        <div className="mt-6 rounded-2xl overflow-hidden ring-1 ring-[#e6d4c2] dark:ring-zinc-800">
          <iframe
            title="map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=69.2%2C41.27%2C69.26%2C41.3&layer=mapnik&marker=41.285%2C69.23"
            className="w-full h-[270px] bg-[#efe6da]"
            loading="lazy"
          />
        </div>
      </div>

      <form onSubmit={submit} className="bg-white dark:bg-zinc-900 rounded-3xl p-7 ring-1 ring-[#e6d4c2] dark:ring-zinc-800 shadow-sm">
        <div className="space-y-4">
          <div>
            <label className="text-sm text-zinc-600 dark:text-zinc-300">{t.contact_page.name}</label>
            <input
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="mt-1 w-full rounded-xl px-4 py-3 bg-[#f8f3ec] dark:bg-zinc-950 border border-[#e3cfbb] dark:border-zinc-800 outline-none"
            />
          </div>
          <div>
            <label className="text-sm text-zinc-600 dark:text-zinc-300">{t.contact_page.phone}</label>
            <input
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
              className="mt-1 w-full rounded-xl px-4 py-3 bg-[#f8f3ec] dark:bg-zinc-950 border border-[#e3cfbb] dark:border-zinc-800 outline-none"
            />
          </div>
          <div>
            <label className="text-sm text-zinc-600 dark:text-zinc-300">{t.contact_page.message}</label>
            <textarea
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              rows={5}
              className="mt-1 w-full rounded-xl px-4 py-3 bg-[#f8f3ec] dark:bg-zinc-950 border border-[#e3cfbb] dark:border-zinc-800 outline-none"
            />
          </div>
          <button className="w-full rounded-full py-3 bg-elite-primary text-white font-medium hover:bg-[#7a5234] transition">
            {t.contact_page.send}
          </button>
        </div>
      </form>
    </div>
  );
}
