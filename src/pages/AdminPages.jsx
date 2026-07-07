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
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-logo">ELITE DOOR • Admin</div>
        
        <nav className="admin-nav">
          {tabs.map(([to, label]) => (
            <Link
              key={to}
              to={to}
              className={`admin-nav-link ${loc.pathname === to ? 'active' : ''}`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="admin-version">v2.1 • production</div>
      </aside>

      <div className="admin-content">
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

/* ====================== DASHBOARD ====================== */
function AdminDashboard() {
  const { t } = useI18n();
  const { products, orders } = useStore();
  const revenue = orders.reduce((s, o) => s + o.total, 0);

  return (
    <div>
      <h2 className="admin-page-title">{t.admin.dashboard}</h2>

      <div className="stats-grid">
        {[
          [t.admin.total_products, products.length],
          [t.admin.total_orders, orders.length],
          [t.admin.total_users, 184],
          [t.admin.revenue, formatUZS(revenue)]
        ].map(([label, val]) => (
          <div key={label} className="stat-card">
            <div className="stat-label">{label}</div>
            <div className="stat-value">{val}</div>
          </div>
        ))}
      </div>

      <div className="chart-card">
        <div className="card-title">Monthly Sales</div>
        <svg viewBox="0 0 600 160" className="chart-svg">
          <polyline fill="none" stroke="#C68B59" strokeWidth="3" points="0,120 90,92 170,104 250,70 340,80 430,46 520,58 600,32" />
          <g fill="#b77846" opacity=".22">
            {[120, 92, 104, 70, 80, 46, 58, 32].map((y, i) => <circle key={i} cx={i * 86} cy={y} r="5" />)}
          </g>
        </svg>
        <div className="chart-labels">
          <span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span>
        </div>
      </div>

      <div className="latest-orders-card">
        <div className="card-title">Latest Orders</div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.customer}</td>
                <td>{formatUZS(o.total)}</td>
                <td><span className="status-badge">{o.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ====================== PRODUCTS ====================== */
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
      <div className="page-header">
        <h2 className="admin-page-title">{t.admin.products}</h2>
        <button onClick={() => setEditing({ id: 'p_' + Date.now(), category: 'doors', price: 1000000, stock: 1, rating: 4.5, status: 'in_stock', image: PRODUCT_IMAGES[0], name: { uz: 'Yangi', ru: 'Новый', en: 'New' }, desc: { uz: '...', ru: '...', en: '...' } })} className="add-product-btn">
          {t.admin.add_product}
        </button>
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>{t.admin.name}</th>
              <th>{t.admin.category}</th>
              <th>{t.admin.price}</th>
              <th>{t.admin.stock}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td><img src={p.image} className="product-image" alt="" /></td>
                <td>{p.name[lang]}</td>
                <td>{p.category}</td>
                <td>{formatUZS(p.price)}</td>
                <td>{p.stock}</td>
                <td className="actions-cell">
                  <button onClick={() => setEditing(p)} className="edit-btn">Edit</button>
                  <button onClick={() => remove(p.id)} className="delete-btn">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editing && (
          <>
            <motion.div className="modal-overlay" onClick={() => setEditing(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              className="edit-modal"
            >
              <div className="modal-title">Edit Product</div>

              <div className="edit-form">
                <label className="form-label col-span-2">
                  Name (UZ / RU / EN)
                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {['uz', 'ru', 'en'].map(l => (
                      <input
                        key={l}
                        value={editing.name[l]}
                        onChange={e => setEditing({ ...editing, name: { ...editing.name, [l]: e.target.value } })}
                        className="form-input"
                      />
                    ))}
                  </div>
                </label>

                <label className="form-label">
                  Price
                  <input type="number" value={editing.price} onChange={e => setEditing({ ...editing, price: Number(e.target.value) })} className="form-input" />
                </label>

                <label className="form-label">
                  Category
                  <select value={editing.category} onChange={e => setEditing({ ...editing, category: e.target.value })} className="form-input">
                    {['doors', 'kitchen', 'wardrobe', 'office', 'custom'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </label>

                <label className="form-label">
                  Stock
                  <input type="number" value={editing.stock} onChange={e => setEditing({ ...editing, stock: Number(e.target.value) })} className="form-input" />
                </label>

                <label className="form-label">
                  Image URL
                  <input value={editing.image} onChange={e => setEditing({ ...editing, image: e.target.value })} className="form-input" />
                </label>

                <label className="form-label col-span-2">
                  Description
                  <textarea
                    value={editing.desc.uz}
                    onChange={e => setEditing({ ...editing, desc: { uz: e.target.value, ru: e.target.value, en: e.target.value } })}
                    rows={3}
                    className="form-input"
                  />
                </label>
              </div>

              <div className="modal-actions">
                <button onClick={() => setEditing(null)} className="cancel-btn">Cancel</button>
                <button onClick={save} className="save-btn">Save</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ====================== QOLGAN SAHIFALAR ====================== */
function AdminOrders() {
  const { orders } = useStore();
  return (
    <div>
      <h2 className="admin-page-title">Orders</h2>
      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.date}</td>
                <td>{o.customer}</td>
                <td>{formatUZS(o.total)}</td>
                <td>
                  <select defaultValue={o.status} className="status-select">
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
      <h2 className="admin-page-title">Users</h2>
      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td className="text-center">{u.role}</td>
                <td className="text-right"><button className="delete-btn">Delete</button></td>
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
      <h2 className="admin-page-title">Reviews</h2>
      <div className="reviews-list">
        {reviews.map(r => (
          <div key={r.id} className="review-card">
            <div>
              <b>{r.name}</b> • {"★".repeat(r.rating)}
              <div className="review-text">{r.text[lang]}</div>
            </div>
            <div className="review-actions">
              <button onClick={() => setReviews(rs => rs.map(x => x.id === r.id ? { ...x, approved: !x.approved } : x))} className={`approve-btn ${r.approved ? 'approved' : ''}`}>
                {r.approved ? 'Approved' : 'Approve'} 
              </button>
              <button onClick={() => setReviews(rs => rs.filter(x => x.id !== r.id))} className="delete-btn">Delete</button>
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
      <h2 className="admin-page-title">Contact Messages</h2>
      <div className="messages-list">
        {messages.map(m => (
          <div key={m.id} className="message-card">
            <div>
              <div className="message-header">{m.name} • {m.phone} <span className="message-date">{m.date}</span></div>
              <div className="message-text">{m.text}</div>
            </div>
            <div className="message-actions">
              <button onClick={() => setMessages(ms => ms.map(x => x.id === m.id ? { ...x, read: !x.read } : x))} className="read-btn">
                {m.read ? 'Unread' : 'Read'}
              </button>
              <button onClick={() => setMessages(ms => ms.filter(x => x.id !== m.id))} className="delete-btn">Delete</button>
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
      <h2 className="admin-page-title">Settings</h2>
      <div className="settings-card">
        {Object.entries(s).map(([k, v]) => (
          <label key={k} className="form-label">
            {k}
            <input value={v} onChange={e => setS({ ...s, [k]: e.target.value })} className="form-input" />
          </label>
        ))}
        <button onClick={() => toast.success('Settings saved')} className="save-btn">Save</button>
      </div>
    </div>
  );
}