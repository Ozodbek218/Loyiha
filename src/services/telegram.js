const API = import.meta.env.VITE_TELEGRAM_API || 'http://localhost:3001';

export async function sendContactToTelegram({ name, phone, message }) {
  try {
    const res = await fetch(`${API}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, message }),
    });
    return await res.json();
  } catch (e) {
    console.warn('Telegram unavailable:', e);
    return { ok: false };
  }
}

export async function sendOrderToTelegram({ orderId, customer, phone, address, note, items, total }) {
  try {
    const res = await fetch(`${API}/api/order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, customer, phone, address, note, items, total }),
    });
    return await res.json();
  } catch (e) {
    console.warn('Telegram unavailable:', e);
    return { ok: false };
  }
}

export async function sendReviewToTelegram({ name, rating, text }) {
  try {
    const res = await fetch(`${API}/api/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, rating, text }),
    });
    return await res.json();
  } catch (e) {
    console.warn('Telegram unavailable:', e);
    return { ok: false };
  }
}
