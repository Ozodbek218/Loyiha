import { useState, useEffect } from 'react';
import { Link, Navigate, useLocation, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { useI18n } from '../context/I18nContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { useSettings } from '../context/SettingsContext.jsx';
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
  const { settings } = useSettings();
  const loc = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const tabs = [
    ['/admin', t.admin.dashboard, '📊'],
    ['/admin/products', t.admin.products, '📦'],
    ['/admin/orders', t.admin.orders, '🛒'],
    ['/admin/users', t.admin.users, '👥'],
    ['/admin/reviews', t.admin.reviews, '⭐'],
    ['/admin/messages', t.admin.messages, '✉'],
    ['/admin/settings', t.admin.settings, '⚙'],
  ];

  return (
    <div className="admin-layout">
      <aside className={`admin-sidebar ${collapsed ? 'admin-sidebar--collapsed' : ''}`}>
        <div className="admin-sidebar-header">
          {!collapsed && <div className="admin-logo">{settings.logo}</div>}
          <button onClick={() => setCollapsed(!collapsed)} className="admin-sidebar-toggle">
            {collapsed ? '»' : '«'}
          </button>
        </div>

        <nav className="admin-nav">
          <Link to="/" className={`admin-nav-link`} title={collapsed ? t.nav.home : undefined}>
            <span className="admin-nav-icon">🏠</span>
            {!collapsed && <span>{t.nav.home}</span>}
          </Link>
          {tabs.map(([to, label, icon]) => (
            <Link
              key={to}
              to={to}
              className={`admin-nav-link ${loc.pathname === to ? 'active' : ''}`}
              title={collapsed ? label : undefined}
            >
              <span className="admin-nav-icon">{icon}</span>
              {!collapsed && <span>{label}</span>}
            </Link>
          ))}
        </nav>

        {!collapsed && <div className="admin-version">v2.1 • production</div>}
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
  const { t, lang } = useI18n();
  const { products, orders } = useStore();
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const totalStock = products.reduce((s, p) => s + p.stock, 0);
  const outOfStock = products.filter(p => p.stock === 0).length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;

  const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
  const monthNames = {
    uz: ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'],
    ru: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  };

  const [selectedMonth, setSelectedMonth] = useState(null);

  const monthlyData = months.map((_, i) => {
    const monthOrders = orders.filter(o => {
      const d = new Date(o.date);
      return d.getMonth() === i;
    });
    const monthRevenue = monthOrders.reduce((s, o) => s + o.total, 0);
    return { count: monthOrders.length, revenue: monthRevenue, orders: monthOrders };
  });

  const chartData = monthlyData.map(m => m.count);
  const maxVal = Math.max(...chartData, 1);
  const chartW = 600;
  const chartH = 160;
  const barW = chartW / chartData.length - 6;

  return (
    <div>
      <h2 className="admin-page-title">{t.admin.dashboard}</h2>

      <div className="stats-grid">
        {[
          [t.admin.total_products, products.length, '#8B5E3C'],
          [t.admin.total_orders, orders.length, '#4A6D8C'],
          [t.admin.revenue, formatUZS(revenue), '#6B7B3A'],
          [t.admin.pending, pendingOrders, '#C68B59'],
          [t.admin.warehouse, `${totalStock} pcs`, '#9B5B6E'],
          [t.admin.out_of_stock, outOfStock, '#dc2626'],
        ].map(([label, val, color]) => (
          <div key={label} className="stat-card" style={{ borderLeft: `4px solid ${color}` }}>
            <div className="stat-label">{label}</div>
            <div className="stat-value" style={{ color }}>{val}</div>
          </div>
        ))}
      </div>

      {/* Bar Chart */}
      <div className="chart-card">
        <div className="card-title">{t.admin.monthly_sales}</div>
        <svg viewBox={`0 0 ${chartW} ${chartH + 20}`} className="chart-svg">
          {chartData.map((v, i) => {
            const barH = (v / maxVal) * chartH;
            const x = i * (chartW / chartData.length) + 3;
            const y = chartH - barH;
            const isActive = selectedMonth === i;
            return (
              <g key={i} onClick={() => setSelectedMonth(isActive ? null : i)} style={{ cursor: v > 0 ? 'pointer' : 'default' }}>
                <rect x={x} y={y} width={barW} height={barH} rx="4" fill={isActive ? '#8B5E3C' : '#C68B59'} opacity={isActive ? 1 : 0.85}>
                  <animate attributeName="height" from="0" to={barH} dur="0.6s" fill="freeze" />
                  <animate attributeName="y" from={chartH} to={y} dur="0.6s" fill="freeze" />
                </rect>
                {v > 0 && <text x={x + barW / 2} y={y - 4} textAnchor="middle" fontSize="10" fill={isActive ? '#8B5E3C' : '#8B5E3C'} fontWeight="600">{v}</text>}
              </g>
            );
          })}
          <line x1="0" y1={chartH} x2={chartW} y2={chartH} stroke="#e5d7c8" strokeWidth="1" />
        </svg>
        <div className="chart-labels">
          {months.map(m => (
            <span key={m}>{m}</span>
          ))}
        </div>

        {/* Month detail panel */}
        <AnimatePresence>
          {selectedMonth !== null && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{ overflow: 'hidden' }}
            >
              <div className="month-detail">
                <div className="month-detail-header">
                  <span className="month-detail-title">{monthNames[lang][selectedMonth]}</span>
                  <button className="month-detail-close" onClick={() => setSelectedMonth(null)}>✕</button>
                </div>
                <div className="month-detail-stats">
                  <div className="month-detail-stat">
                    <span className="month-detail-stat-label">{t.admin.total_orders}</span>
                    <span className="month-detail-stat-value">{monthlyData[selectedMonth].count}</span>
                  </div>
                  <div className="month-detail-stat">
                    <span className="month-detail-stat-label">{t.admin.revenue}</span>
                    <span className="month-detail-stat-value">{formatUZS(monthlyData[selectedMonth].revenue)}</span>
                  </div>
                </div>
                {monthlyData[selectedMonth].orders.length > 0 ? (
                  <table className="admin-table" style={{ minWidth: 0 }}>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>{t.admin.customer}</th>
                        <th>{t.admin.phone}</th>
                        <th>{t.admin.total}</th>
                        <th>{t.admin.status}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {monthlyData[selectedMonth].orders.map(o => (
                        <tr key={o.id}>
                          <td>{o.id}</td>
                          <td>{o.customer}</td>
                          <td>{o.phone || '—'}</td>
                          <td>{formatUZS(o.total)}</td>
                          <td><span className={`status-badge status-badge--${o.status}`}>{o.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="month-detail-empty">{t.admin.no_orders || 'Bu oyda buyurtmalar yo\'q'}</div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Latest Orders */}
      <div className="latest-orders-card">
        <div className="card-title">{t.admin.latest_orders}</div>
        <div className="table-container" style={{ margin: 0, padding: 0, border: 'none' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>{t.admin.customer}</th>
              <th>{t.admin.phone}</th>
                <th>{t.admin.total}</th>
                <th>{t.admin.status}</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map(o => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.customer}</td>
                  <td>{o.phone || '—'}</td>
                  <td>{formatUZS(o.total)}</td>
                  <td><span className={`status-badge status-badge--${o.status}`}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Low stock alert */}
      {outOfStock > 0 && (
        <div className="admin-alert admin-alert--danger">
          ⚠ {outOfStock} {t.admin.products_alert}
        </div>
      )}
    </div>
  );
}

/* ====================== PRODUCTS (Warehouse) ====================== */
function AdminProducts() {
  const { t, lang } = useI18n();
  const { products, setProducts } = useStore();
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState('all');

  const categories = ['all', ...new Set(products.map(p => p.category))];
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

  const save = () => {
    if (!editing) return;
    setProducts(ps => ps.find(p => p.id === editing.id) ? ps.map(p => p.id === editing.id ? editing : p) : [editing, ...ps]);
    setEditing(null);
    toast.success('Saqlandi');
  };

  const remove = (id) => {
    setProducts(ps => ps.filter(p => p.id !== id));
    toast('O\'chirildi');
  };

  const updateStock = (id, delta) => {
    setProducts(ps => ps.map(p => p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p));
  };

  return (
    <div>
      <div className="page-header">
        <h2 className="admin-page-title">{t.admin.products}</h2>
        <button onClick={() => setEditing({ id: 'p_' + Date.now(), category: 'doors', price: 1000000, stock: 1, rating: 4.5, status: 'in_stock', image: PRODUCT_IMAGES[0], name: { uz: 'Yangi', ru: 'Новый', en: 'New' }, desc: { uz: '...', ru: '...', en: '...' } })} className="add-product-btn">
          + {t.admin.add_product}
        </button>
      </div>

      {/* Category filter */}
      <div className="admin-filters">
        {categories.map(c => (
          <button key={c} onClick={() => setFilter(c)} className={`filter-btn ${filter === c ? 'filter-btn--active' : ''}`}>
            {c === 'all' ? t.admin.all : (t.categories[c] || c)}
          </button>
        ))}
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th></th>
              <th>{t.admin.name}</th>
              <th>{t.admin.category}</th>
              <th>{t.admin.price}</th>
              <th>{t.admin.stock}</th>
              <th>{t.admin.status}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} className={p.stock === 0 ? 'row-out-of-stock' : ''}>
                <td><img src={p.image} className="product-image" alt="" /></td>
                <td>
                  <div className="product-name-cell">{p.name[lang]}</div>
                </td>
                <td>{t.categories[p.category] || p.category}</td>
                <td>{p.price === 0 ? '—' : formatUZS(p.price)}</td>
                <td>
                  <div className="stock-controls">
                    <button onClick={() => updateStock(p.id, -1)} className="stock-btn" disabled={p.stock === 0}>–</button>
                    <span className={`stock-value ${p.stock === 0 ? 'stock-value--out' : ''}`}>{p.stock}</span>
                    <button onClick={() => updateStock(p.id, 1)} className="stock-btn">+</button>
                  </div>
                </td>
                <td>
                  {p.stock === 0 ? (
                    <span className="stock-badge stock-badge--out">{t.admin.tugadi}</span>
                  ) : p.stock <= 3 ? (
                    <span className="stock-badge stock-badge--low">{p.stock} {t.admin.qoldi}</span>
                  ) : (
                    <span className="stock-badge stock-badge--ok">{t.admin.mavjud}</span>
                  )}
                </td>
                <td className="actions-cell">
                  <button onClick={() => setEditing(p)} className="edit-btn">{t.admin.edit}</button>
                  <button onClick={() => remove(p.id)} className="delete-btn">{t.admin.delete}</button>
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
              <div className="modal-title">{t.admin.edit_product}</div>

              <div className="edit-form">
                <label className="form-label col-span-2">
                  {t.admin.name} (UZ / RU / EN)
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
                  {t.admin.price}
                  <input type="number" value={editing.price} onChange={e => setEditing({ ...editing, price: Number(e.target.value) })} className="form-input" />
                </label>

                <label className="form-label">
                  {t.admin.category}
                  <select value={editing.category} onChange={e => setEditing({ ...editing, category: e.target.value })} className="form-input">
                    {['doors', 'kitchen', 'wardrobe', 'office', 'custom'].map(c => <option key={c} value={c}>{t.categories[c] || c}</option>)}
                  </select>
                </label>

                <label className="form-label">
                  {t.admin.stock}
                  <input type="number" value={editing.stock} onChange={e => setEditing({ ...editing, stock: Number(e.target.value) })} className="form-input" />
                </label>

                <label className="form-label">
                  Image URL
                  <input value={editing.image} onChange={e => setEditing({ ...editing, image: e.target.value })} className="form-input" />
                </label>

                <label className="form-label col-span-2">
                  {t.admin.description}
                  <textarea
                    value={editing.desc.uz}
                    onChange={e => setEditing({ ...editing, desc: { uz: e.target.value, ru: e.target.value, en: e.target.value } })}
                    rows={3}
                    className="form-input"
                  />
                </label>
              </div>

              <div className="modal-actions">
                <button onClick={() => setEditing(null)} className="cancel-btn">{t.profile.cancel}</button>
                <button onClick={save} className="save-btn">{t.profile.save}</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ====================== ORDERS ====================== */
function AdminOrders() {
  const { t } = useI18n();
  const { orders, setOrders } = useStore();
  const { products } = useStore();

  const updateStatus = (id, newStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
    toast.success(`Order ${id} → ${newStatus}`);
  };

  return (
    <div>
      <h2 className="admin-page-title">{t.admin.orders}</h2>
      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>{t.admin.date}</th>
              <th>{t.admin.customer}</th>
              <th>{t.admin.phone}</th>
              <th>{t.admin.address}</th>
              <th>{t.admin.note}</th>
              <th>{t.admin.total}</th>
              <th>{t.admin.status}</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.date}</td>
                <td>{o.customer}</td>
                <td>{o.phone || '—'}</td>
                <td>{o.address || '—'}</td>
                <td>{o.note || '—'}</td>
                <td>{formatUZS(o.total)}</td>
                <td>
                  <select
                    defaultValue={o.status}
                    onChange={e => updateStatus(o.id, e.target.value)}
                    className={`status-select status-select--${o.status}`}
                  >
                    <option value="pending">pending</option>
                    <option value="processing">processing</option>
                    <option value="completed">completed</option>
                    <option value="cancelled">cancelled</option>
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

/* ====================== USERS ====================== */
function AdminUsers() {
  const { users } = useAuth();

  return (
    <div>
      <h2 className="admin-page-title">Users</h2>
      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Provider</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.phone || '—'}</td>
                <td><span className={`status-badge ${u.role === 'admin' ? 'status-badge--admin' : ''}`}>{u.role}</span></td>
                <td>{u.provider || 'email'}</td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr><td colSpan={5} style={{ textAlign: 'center', color: '#71717a', padding: '2rem' }}>No users yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ====================== REVIEWS ====================== */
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

/* ====================== MESSAGES ====================== */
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

/* ====================== SETTINGS ====================== */
function AdminSettings() {
  const { t } = useI18n();
  const { settings, updateSettings } = useSettings();
  const [local, setLocal] = useState({ ...settings });

  const handleChange = (key, value) => {
    setLocal(prev => ({ ...prev, [key]: value }));
  };

  const save = () => {
    updateSettings(local);
    toast.success(t.profile.save);
  };

  const fields = [
    { key: 'logo', label: 'Logo / Brand name', type: 'text' },
    { key: 'subtitle', label: 'Subtitle', type: 'text' },
    { key: 'phone', label: 'Phone', type: 'text' },
    { key: 'phone2', label: 'Phone 2', type: 'text' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'address', label: 'Address', type: 'text' },
    { key: 'telegram', label: 'Telegram', type: 'text' },
    { key: 'whatsapp', label: 'WhatsApp', type: 'text' },
    { key: 'instagram', label: 'Instagram', type: 'text' },
    { key: 'tagline', label: 'Tagline', type: 'text', full: true },
    { key: 'color', label: 'Primary color', type: 'color' },
  ];

  return (
    <div>
      <h2 className="admin-page-title">{t.admin.settings}</h2>
      <div className="settings-card">
        <div className="settings-grid">
          {fields.map(f => (
            <label key={f.key} className={`form-label ${f.full ? 'col-span-2' : ''}`}>
              {f.label}
              {f.type === 'color' ? (
                <div className="color-row">
                  <input type="color" value={local[f.key] || '#8B5E3C'} onChange={e => handleChange(f.key, e.target.value)} className="color-input" />
                  <span className="color-value">{local[f.key]}</span>
                </div>
              ) : (
                <input
                  type={f.type}
                  value={local[f.key] || ''}
                  onChange={e => handleChange(f.key, e.target.value)}
                  className="form-input"
                />
              )}
            </label>
          ))}
        </div>
        <button onClick={save} className="save-btn">{t.profile.save}</button>
      </div>
    </div>
  );
}
