import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import './ProfileDropdown.css';

const AVATARS = ['#8B5E3C', '#C68B59', '#6B7B3A', '#4A6D8C', '#9B5B6E', '#7B6B8C', '#5C8A6B', '#8C7B5C', '#a36644', '#557a6b'];

export function ProfileDropdown() {
  const { t } = useI18n();
  const { user, logout, updateUser } = useAuth();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const ref = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setPhone(user.phone || '');
    }
  }, [user, open]);

  if (!user) return null;

  const initial = (user.name || 'U')[0].toUpperCase();

  const handleSave = () => {
    if (!name.trim()) return;
    updateUser({ name: name.trim(), phone: phone.trim() });
    setEditing(false);
  };

  const handleAvatarPick = (color) => {
    updateUser({ avatar: color });
  };

  return (
    <div className="profile-dropdown-wrap" ref={ref}>
      <button onClick={() => setOpen(!open)} className="profile-avatar-btn">
        {user.avatar ? (
          <div className="profile-avatar-circle" style={{ backgroundColor: user.avatar }}>
            {initial}
          </div>
        ) : (
          <div className="profile-avatar-circle profile-avatar-default">
            {initial}
          </div>
        )}
      </button>

      {open && (
        <div className="profile-dropdown">
          {/* User info header */}
          <div className="profile-dropdown-header">
            <div className="profile-dropdown-avatar">
              {user.avatar ? (
                <div className="profile-dropdown-avatar-circle" style={{ backgroundColor: user.avatar }}>
                  {initial}
                </div>
              ) : (
                <div className="profile-dropdown-avatar-circle profile-avatar-default">
                  {initial}
                </div>
              )}
            </div>
            <div className="profile-dropdown-info">
              <div className="profile-dropdown-name">{user.name}</div>
              <div className="profile-dropdown-email">{user.email}</div>
            </div>
          </div>

          <div className="profile-dropdown-divider" />

          {!editing ? (
            <>
              {/* Menu items */}
              <button onClick={() => setEditing(true)} className="profile-dropdown-item">
                <span className="profile-dropdown-icon">✎</span>
                {t.profile.edit_profile}
              </button>

              <Link to="/my-orders" onClick={() => setOpen(false)} className="profile-dropdown-item">
                <span className="profile-dropdown-icon">☰</span>
                {t.profile.my_orders}
              </Link>

              <Link to="/wishlist" onClick={() => setOpen(false)} className="profile-dropdown-item">
                <span className="profile-dropdown-icon">♡</span>
                {t.profile.wishlist}
              </Link>

              {user.role === 'admin' && (
                <Link to="/admin" onClick={() => setOpen(false)} className="profile-dropdown-item">
                  <span className="profile-dropdown-icon">⚙</span>
                  {t.profile.admin_panel}
                </Link>
              )}

              <div className="profile-dropdown-divider" />

              <button onClick={() => { logout(); setOpen(false); }} className="profile-dropdown-item profile-dropdown-item--danger">
                <span className="profile-dropdown-icon">⏻</span>
                {t.profile.logout}
              </button>
            </>
          ) : (
            /* Edit mode */
            <div className="profile-edit">
              {/* Avatar picker */}
              <div className="profile-edit-section">
                <label className="profile-edit-label">{t.profile.avatar}</label>
                <div className="profile-avatar-picker">
                  {AVATARS.map(c => (
                    <button
                      key={c}
                      onClick={() => handleAvatarPick(c)}
                      className={`profile-avatar-option ${user.avatar === c ? 'profile-avatar-option--active' : ''}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              {/* Name */}
              <div className="profile-edit-section">
                <label className="profile-edit-label">{t.profile.name}</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="profile-edit-input"
                />
              </div>

              {/* Phone */}
              <div className="profile-edit-section">
                <label className="profile-edit-label">{t.profile.phone}</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="profile-edit-input"
                  placeholder="+998 90 123 45 67"
                />
              </div>

              {/* Email (read only) */}
              <div className="profile-edit-section">
                <label className="profile-edit-label">{t.profile.email}</label>
                <input
                  type="email"
                  value={user.email}
                  className="profile-edit-input profile-edit-input--readonly"
                  readOnly
                />
              </div>

              {/* Buttons */}
              <div className="profile-edit-actions">
                <button onClick={() => setEditing(false)} className="profile-edit-cancel">
                  {t.profile.cancel}
                </button>
                <button onClick={handleSave} className="profile-edit-save">
                  {t.profile.save}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
