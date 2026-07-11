import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
let CHAT_ID = process.env.TELEGRAM_CHAT_ID;

async function tg(method, body = {}) {
  const res = await fetch(`https://api.telegram.org/bot${TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return res.json();
}

// Auto-detect chat_id from recent messages if not set
async function ensureChatId() {
  if (CHAT_ID) return CHAT_ID;
  const data = await tg('getUpdates', { limit: 20 });
  if (data.ok && data.result.length) {
    for (const u of data.result) {
      const chat = u.message?.chat || u.my_chat_member?.chat;
      if (chat && chat.id) {
        CHAT_ID = String(chat.id);
        return CHAT_ID;
      }
    }
  }
  return null;
}

// Health check
app.get('/api/ping', (_, res) => res.json({ ok: true }));

// Get chat ID (for setup)
app.get('/api/setup', async (_, res) => {
  const id = await ensureChatId();
  if (id) {
    res.json({ ok: true, chat_id: id, message: 'Bot is connected!' });
  } else {
    res.json({ ok: false, message: 'Send /start to @Elitedo431or_bot first, then try again.' });
  }
});

// Contact form message
app.post('/api/contact', async (req, res) => {
  const { name, phone, message } = req.body;
  if (!name || !phone) return res.status(400).json({ ok: false, error: 'name and phone required' });

  const chatId = await ensureChatId();
  if (!chatId) return res.status(500).json({ ok: false, error: 'Bot not configured. Send /start to the bot first.' });

  const text = [
    `📩 *Yangi xabar (Kontakt)*`,
    ``,
    `👤 *Ism:* ${name}`,
    `📞 *Telefon:* ${phone}`,
    `💬 *Xabar:* ${message || '—'}`,
    ``,
    `📅 ${new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' })}`,
  ].join('\n');

  const result = await tg('sendMessage', { chat_id: chatId, text, parse_mode: 'Markdown' });
  res.json({ ok: result.ok });
});

// Order notification
app.post('/api/order', async (req, res) => {
  const { orderId, customer, phone, address, note, items, total } = req.body;
  if (!customer || !phone) return res.status(400).json({ ok: false, error: 'customer and phone required' });

  const chatId = await ensureChatId();
  if (!chatId) return res.status(500).json({ ok: false, error: 'Bot not configured.' });

  const itemList = (items || []).map(i => `  • ${i.name} × ${i.qty} = ${i.price}`).join('\n');

  const text = [
    `🛒 *Yangi buyurtma!*`,
    ``,
    `📦 *ID:* ${orderId || '—"}`,
    `👤 *Mijoz:* ${customer}`,
    `📞 *Telefon:* ${phone}`,
    `📍 *Manzil:* ${address || '—'}`,
    `📝 *Izoh:* ${note || '—'}`,
    ``,
    `*Buyurtmalar:*`,
    itemList || '  —',
    ``,
    `💰 *Jami:* ${total}`,
    ``,
    `📅 ${new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' })}`,
  ].join('\n');

  const result = await tg('sendMessage', { chat_id: chatId, text, parse_mode: 'Markdown' });
  res.json({ ok: result.ok });
});

// New review notification
app.post('/api/review', async (req, res) => {
  const { name, rating, text } = req.body;
  if (!name) return res.status(400).json({ ok: false, error: 'name required' });

  const chatId = await ensureChatId();
  if (!chatId) return res.status(500).json({ ok: false, error: 'Bot not configured.' });

  const msg = [
    `⭐ *Yangi sharh!*`,
    ``,
    `👤 *Ism:* ${name}`,
    `🌟 *Baho:* ${'★'.repeat(rating || 5)}`,
    `💬 *Sharh:* ${text || '—'}`,
    ``,
    `📅 ${new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' })}`,
  ].join('\n');

  const result = await tg('sendMessage', { chat_id: chatId, text: msg, parse_mode: 'Markdown' });
  res.json({ ok: result.ok });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`🚀 Telegram server running on http://localhost:${PORT}`));
