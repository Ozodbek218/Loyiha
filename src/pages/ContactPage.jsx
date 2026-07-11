import { useState } from 'react';
import { toast } from 'sonner';
import { useI18n } from '../context/I18nContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { useSettings } from '../context/SettingsContext.jsx';
import { sendContactToTelegram } from '../services/telegram.js';
import './ContactPage.css';

export function ContactPage() {
  const { t } = useI18n();
  const { messages, setMessages } = useStore();
  const { settings } = useSettings();
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) { 
      toast.error('Fill required fields'); 
      return; 
    }
    
    setMessages([{ 
      id: 'm' + Date.now(), 
      ...form, 
      text: form.message, 
      read: false, 
      date: new Date().toISOString().slice(0, 10) 
    }, ...messages]);

    sendContactToTelegram({ name: form.name, phone: form.phone, message: form.message });
    
    toast.success('Message sent');
    setForm({ name: '', phone: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        {/* Chap taraf - Ma'lumotlar */}
        <div className="contact-info">
          <h1 className="contact-title">{t.contact_page.h1}</h1>
          <p className="contact-description">{t.contact_page.p}</p>

          <div className="contact-details">
            <div><b>{t.contact_page.address}:</b> {settings.address}</div>
            <div><b>Tel:</b> {settings.phone}</div>
            <div><b>Email:</b> {settings.email}</div>
            <div><b>Telegram / WhatsApp:</b> {settings.whatsapp}</div>
            <div><b>{t.contact_page.hours}:</b> {t.contact_page.hours_v}</div>
          </div>

          <div className="map-wrapper">
            <iframe
              title="map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=69.2%2C41.27%2C69.26%2C41.3&layer=mapnik&marker=41.285%2C69.23"
              className="map-frame"
              loading="lazy"
            />
          </div>
        </div>

        {/* O'ng taraf - Forma */}
        <form onSubmit={submit} className="contact-form">
          <div className="form-group">
            <label className="form-label">{t.contact_page.name}</label>
            <input
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">{t.contact_page.phone}</label>
            <input
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">{t.contact_page.message}</label>
            <textarea
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              rows={5}
              className="form-input"
            />
          </div>

          <button type="submit" className="submit-btn">
            {t.contact_page.send}
          </button>
        </form>
      </div>
    </div>
  );
}