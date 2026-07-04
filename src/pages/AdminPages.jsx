import { useState } from 'react';
import { Link, Navigate, useLocation, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { useI18n } from '../context/I18nContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { formatUZS } from '../components/Icon.jsx';
import { PRODUCT_IMAGES } from '../data/products.js';
import './AdminPages.css';

export function RequireAdmin({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

export function AdminLayout() {
  const { t } = useI18n();
  const loc = useLocation();
  const tabs = [
    ['/admin', t.admin.dashboard],
    ['/admin/products', t.admin.products],
    ['/admin/orders', t.admin.orders],
    ['/admin/users', t.admin.users],
    ['/admin/reviews', t.admin.reviews],
    ['/admin/messages', t.admin.messages],
    ['/admin/settings', t.admin.settings],
  ];

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-9 grid lg:grid-cols-[250px_1fr] gap-8">
      <aside className="bg-white dark:bg-zinc-900 rounded-[22px] ring-1 ring-[#e4cfba] dark:ring-zinc-800 p-3 h-fit sticky top-[92px]">
        <div className="px-3 py-2 font-display text-[18px]">ELITE DOOR • Admin</div>
        <nav className="mt-2 space-y-1 text-[14px]">
          {tabs.map(([to, label]) => (
            <Link
              key={to}
              to={to}
              className={`block px-3 py-2.5 rounded-xl ${loc.pathname === to ? 'bg-[#f3e6d8] dark:bg-zinc-800 text-elite-primary font-medium' : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300'}`}
            >{label}</Link>
          ))}
        </nav>
        <div className="px-3 pt-3 mt-2 text-[12.5px] text-zinc-500">v2.1 • production</div>
      </aside>
      <div>
        <Routes>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="reviews" element={<AdminReviews />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="settings" element={<AdminSettings />} />
        </Routes>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const { t } = useI18n();
  const { products, orders } = useStore();
  const revenue = orders.reduce((s, o) => s + o.total, 0);

  return (
    <div>
      <h2 className="font-display text-[32px] mb-5">{t.admin.dashboard}</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          [t.admin.total_products, products.length],
          [t.admin.total_orders, orders.length],
          [t.admin.total_users, 184],
          [t.admin.revenue, formatUZS(revenue)]
        ].map(([label, val]) => (
          <div key={label} className="bg-white dark:bg-zinc-900 rounded-[18px] ring-1 ring-[#e6d2bc] dark:ring-zinc-800 px-5 py-5">
            <div className="text-[12.8px] text-zinc-500">{label}</div>
            <div className="text-[28px] font-display mt-1">{val}</div>
          </div>
        ))}
      </div>
      <div className="bg-white dark:bg-zinc-900 rounded-[18px] ring-1 ring-[#e6d2bc] dark:ring-zinc-800 p-5 mt-5">
        <div className="font-medium mb-3">Monthly Sales</div>
        <svg viewBox="0 0 600 160" className="w-full h-40">
          <polyline fill="none" stroke="#C68B59" strokeWidth="3" points="0,120 90,92 170,104 250,70 340,80 430,46 520,58 600,32" />
          <g fill="#b77846" opacity=".22">
            {[120, 92, 104, 70, 80, 46, 58, 32].map((y, i) => <circle key={i} cx={i * 86} cy={y} r="5" />)}
          </g>
        </svg>
        <div className="flex justify-between text-[11.5px] text-zinc-500 mt-1">
          <span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span>
        </div>
      </div>
      <div className="bg-white dark:bg-zinc-900 rounded-[18px] ring-1 ring-[#e6d2bc] dark:ring-zinc-800 p-5 mt-4">
        <div className="font-medium mb-3">Latest Orders</div>
        <table className="w-full text-sm">
          <thead className="text-zinc-500">
            <tr>
              <th className="text-left py-2">ID</th>
              <th className="text-left">Customer</th>
              <th className="text-left">Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} className="border-t border-[#efe1d2] dark:border-zinc-800">
                <td className="py-2">{o.id}</td>
                <td>{o.customer}</td>
                <td>{formatUZS(o.total)}</td>
                <td><span className="px-2 py-1 rounded-full text-[11.5px] bg-[#f4e7d8] dark:bg-zinc-800">{o.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminProducts() {
  const { t, lang } = useI18n();
  const { products, setProducts } = useStore();
  const [editing, setEditing] = useState(null);

  const save = () => {
    if (!editing) return;
    setProducts(ps => ps.find(p => p.id === editing.id) ? ps.map(p => p.id === editing.id ? editing : p) : [editing, ...ps]);
    setEditing(null);
    toast.success('Saved');
  };

  const remove = (id) => {
    setProducts(ps => ps.filter(p => p.id !== id));
    toast('Deleted');
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-[30px]">{t.admin.products}</h2>
        <button
          onClick={() => setEditing({ id: 'p_' + Date.now(), category: 'doors', price: 1000000, stock: 1, rating: 4.5, status: 'in_stock', image: PRODUCT_IMAGES[0], name: { uz: 'Yangi', ru: 'Новый', en: 'New' }, desc: { uz: '...', ru: '...', en: '...' } })}
            className="px-4 py-2 rounded-full bg-elite-primary text-white text-sm"
        >{t.admin.add_product}</button>
      </div>
      <div className="bg-white dark:bg-zinc-900 rounded-[18px] ring-1 ring-[#e6d2bc] dark:ring-zinc-800 overflow-auto">
        <table className="w-full text-sm min-w-[760px]">
          <thead className="bg-[#faf3ea] dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400">
            <tr>
              <th className="text-left px-4 py-3">Image</th>
              <th className="text-left px-4 py-3">{t.admin.name}</th>
              <th className="text-left px-4 py-3">{t.admin.category}</th>
              <th className="text-left px-4 py-3">{t.admin.price}</th>
              <th className="text-left px-4 py-3">{t.admin.stock}</th>
              <th className="px-4" />
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-t border-[#f0e2d1] dark:border-zinc-800">
                <td className="px-4 py-3"><img src={p.image} className="w-14 h-14 rounded-lg object-cover" alt="" /></td>
                <td className="px-4 py-3">{p.name[lang]}</td>
                <td className="px-4 py-3">{p.category}</td>
                <td className="px-4 py-3">{formatUZS(p.price)}</td>
                <td className="px-4 py-3">{p.stock}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => setEditing(p)} className="text-elite-primary mr-3">{t.common.edit}</button>
                  <button onClick={() => remove(p.id)} className="text-red-500">{t.common.delete}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {editing && (
          <>
            <motion.div className="fixed inset-0 bg-black/50 z-80" onClick={() => setEditing(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div
              initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}
              className="fixed z-81 left-1/2 -translate-x-1/2 top-[7vh] w-[min(760px,92vw)] bg-white dark:bg-zinc-900 rounded-[22px] ring-1 ring-[#e4cfb9] dark:ring-zinc-800 p-6 shadow-2xl max-h-[86vh] overflow-auto"
            >
              <div className="font-display text-[24px] mb-4">Edit Product</div>
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="col-span-2 text-sm">
                  Name (UZ / RU / EN)
                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {['uz', 'ru', 'en'].map(l => (
                      <input
                        key={l}
                        value={editing.name[l]}
                        onChange={e => setEditing({ ...editing, name: { ...editing.name, [l]: e.target.value } })}
                        className="rounded-lg px-3 py-2 bg-[#f8f3ec] dark:bg-zinc-950 border border-[#e3cfbb] dark:border-zinc-800"
                      />
                    ))}
                  </div>
                </label>
                <label className="text-sm">
                  {t.admin.price}
                  <input type="number" value={editing.price} onChange={e => setEditing({ ...editing, price: Number(e.target.value) })} className="mt-1 w-full rounded-lg px-3 py-2 bg-[#f8f3ec] dark:bg-zinc-950 border border-[#e3cfbb] dark:border-zinc-800" />
                </label>
                <label className="text-sm">
                  {t.admin.category}
                  <select value={editing.category} onChange={e => setEditing({ ...editing, category: e.target.value })} className="mt-1 w-full rounded-lg px-3 py-2 bg-[#f8f3ec] dark:bg-zinc-950 border border-[#e3cfbb] dark:border-zinc-800">
                    {['doors', 'kitchen', 'wardrobe', 'office', 'custom'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </label>
                <label className="text-sm">
                  {t.admin.stock}
                  <input type="number" value={editing.stock} onChange={e => setEditing({ ...editing, stock: Number(e.target.value) })} className="mt-1 w-full rounded-lg px-3 py-2 bg-[#f8f3ec] dark:bg-zinc-950 border border-[#e3cfbb] dark:border-zinc-800" />
                </label>
                <label className="text-sm">
                  Image URL
                  <input value={editing.image} onChange={e => setEditing({ ...editing, image: e.target.value })} className="mt-1 w-full rounded-lg px-3 py-2 bg-[#f8f3ec] dark:bg-zinc-950 border border-[#e3cfbb] dark:border-zinc-800" />
                </label>
                <label className="col-span-2 text-sm">
                  Description
                  <textarea value={editing.desc.uz} onChange={e => setEditing({ ...editing, desc: { ...editing.desc, uz: e.target.value, ru: e.target.value, en: e.target.value } })} rows={3} className="mt-1 w-full rounded-lg px-3 py-2 bg-[#f8f3ec] dark:bg-zinc-950 border border-[#e3cfbb] dark:border-zinc-800" />
                </label>
              </div>
              <div className="flex justify-end gap-2 mt-5">
                <button onClick={() => setEditing(null)} className="px-4 py-2 rounded-full bg-[#f0e4d5] dark:bg-zinc-800">{t.common.cancel}</button>
                <button onClick={save} className="px-4 py-2 rounded-full bg-elite-primary text-white">{t.common.save}</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function AdminOrders() {
  const { orders } = useStore();
  return (
    <div>
      <h2 className="font-display text-[30px] mb-4">Orders</h2>
      <div className="bg-white dark:bg-zinc-900 rounded-[18px] ring-1 ring-[#e6d2bc] dark:ring-zinc-800 p-4">
        <table className="w-full text-sm">
          <thead className="text-zinc-500">
            <tr>
              <th className="text-left py-2 px-2">ID</th>
              <th className="text-left px-2">Date</th>
              <th className="text-left px-2">Customer</th>
              <th className="text-left px-2">Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} className="border-t border-[#f0e2d1] dark:border-zinc-800">
                <td className="py-3 px-2">{o.id}</td>
                <td className="px-2">{o.date}</td>
                <td className="px-2">{o.customer}</td>
                <td className="px-2">{formatUZS(o.total)}</td>
                <td>
                  <select defaultValue={o.status} className="bg-transparent border border-[#e6d2bc] dark:border-zinc-700 rounded-lg px-2 py-1 text-[12.5px]">
                    <option>pending</option>
                    <option>processing</option>
                    <option>completed</option>
                    <option>cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminUsers() {
  const users = [
    { id: 'a1', email: 'admin@elitedoor.uz', name: 'Elite Admin', role: 'admin' },
    { id: 'u1', email: 'dilnoza@mail.uz', name: 'Dilnoza K.', role: 'user' },
    { id: 'u2', email: 'artem@mail.ru', name: 'Artem V.', role: 'user' },
  ];
  return (
    <div>
      <h2 className="font-display text-[30px] mb-4">Users</h2>
      <div className="bg-white dark:bg-zinc-900 rounded-[18px] ring-1 ring-[#e6d2bc] dark:ring-zinc-800 p-4">
        <table className="w-full text-sm">
          <thead className="text-zinc-500">
            <tr>
              <th className="text-left py-2">Name</th>
              <th className="text-left">Email</th>
              <th>Role</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-t border-[#f0e2d1] dark:border-zinc-800">
                <td className="py-3">{u.name}</td>
                <td>{u.email}</td>
                <td className="text-center">{u.role}</td>
                <td className="text-right"><button className="text-red-500 text-sm">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminReviews() {
  const { reviews, setReviews } = useStore();
  const { lang } = useI18n();
  return (
    <div>
      <h2 className="font-display text-[30px] mb-4">Reviews</h2>
      <div className="space-y-3">
        {reviews.map(r => (
          <div key={r.id} className="bg-white dark:bg-zinc-900 rounded-2xl ring-1 ring-[#e6d2bc] dark:ring-zinc-800 px-4 py-3 flex items-center justify-between">
            <div>
              <b>{r.name}</b> • {"★".repeat(r.rating)}
              <div className="text-sm text-zinc-600 dark:text-zinc-400">{r.text[lang]}</div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setReviews(rs => rs.map(x => x.id === r.id ? { ...x, approved: !x.approved } : x))}
                className={`px-3 py-1.5 rounded-full text-sm ${r.approved ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300' : 'bg-zinc-200 dark:bg-zinc-800'}`}
              >{r.approved ? 'Approved' : 'Approve'}</button>
              <button
                onClick={() => setReviews(rs => rs.filter(x => x.id !== r.id))}
                className="text-red-500 text-sm"
              >Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminMessages() {
  const { messages, setMessages } = useStore();
  return (
    <div>
      <h2 className="font-display text-[30px] mb-4">Contact Messages</h2>
      <div className="space-y-3">
        {messages.map(m => (
          <div key={m.id} className="bg-white dark:bg-zinc-900 rounded-2xl ring-1 ring-[#e6d2bc] dark:ring-zinc-800 px-4 py-3 flex items-start justify-between">
            <div>
              <div className="font-medium">{m.name} • {m.phone} <span className="text-zinc-500 text-sm">{m.date}</span></div>
              <div className="text-zinc-600 dark:text-zinc-300">{m.text}</div>
            </div>
            <div className="flex gap-2 shrink-0 ml-4">
              <button
                onClick={() => setMessages(ms => ms.map(x => x.id === m.id ? { ...x, read: !x.read } : x))}
                className="text-sm text-elite-primary"
              >{m.read ? 'Unread' : 'Read'}</button>
              <button
                onClick={() => setMessages(ms => ms.filter(x => x.id !== m.id))}
                className="text-sm text-red-500"
              >Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminSettings() {
  const [s, setS] = useLocalStorage('elite_settings', { logo: 'Elite Door', phone: '+998 78 150 45 45', email: 'hello@elitedoor.uz', telegram: '@elitedoor', color: '#8B5E3C' });
  return (
    <div>
      <h2 className="font-display text-[30px] mb-4">Settings</h2>
      <div className="bg-white dark:bg-zinc-900 rounded-[18px] ring-1 ring-[#e6d2bc] dark:ring-zinc-800 p-6 max-w-2xl space-y-4">
        {Object.entries(s).map(([k, v]) => (
          <label key={k} className="block text-sm capitalize">
            {k}
            <input
              value={v}
              onChange={e => setS({ ...s, [k]: e.target.value })}
              className="mt-1 w-full rounded-lg px-3 py-2 bg-[#f8f3ec] dark:bg-zinc-950 border border-[#e3cfbb] dark:border-zinc-800"
            />
          </label>
        ))}
        <button onClick={() => toast.success('Settings saved')} className="px-4 py-2 rounded-full bg-elite-primary text-white">
          Save
        </button>
      </div>
    </div>
  );
}
