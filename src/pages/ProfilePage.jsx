import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const { progress, getOverallAccuracy } = useProgress();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    studentClass: user?.studentClass || '6',
    language: user?.language || 'English'
  });
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    updateProfile(form);
    setEditing(false);
    setSuccess('Profile updated successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const accuracy = getOverallAccuracy();
  const initial = user?.name?.charAt(0)?.toUpperCase() || '?';

  return (
    <div className="main-content">
      <div className="page-header animate-slide-up">
        <h1 className="page-title">👤 My Profile</h1>
      </div>

      {/* Profile Header */}
      <div className="profile-header animate-slide-up stagger-1">
        <div className="profile-avatar">{initial}</div>
        <div className="profile-info">
          <h2>{user?.name}</h2>
          <p>Class {user?.studentClass} • {user?.language}</p>
          <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>
            Joined {new Date(user?.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="profile-stats animate-slide-up stagger-2">
        <div className="glass-card stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-value">{progress.quizResults.length}</div>
          <div className="stat-label">Quizzes</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-value">{accuracy}%</div>
          <div className="stat-label">Accuracy</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-value">{progress.totalPoints}</div>
          <div className="stat-label">Points</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-icon">📖</div>
          <div className="stat-value">{progress.completedLessons.length}</div>
          <div className="stat-label">Lessons</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-icon">🔥</div>
          <div className="stat-value">{progress.streak}</div>
          <div className="stat-label">Streak</div>
        </div>
      </div>

      {/* Edit Profile */}
      <div className="glass-card animate-slide-up stagger-3">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 'var(--space-lg)'
        }}>
          <h3 style={{ fontSize: 'var(--font-lg)', fontWeight: 700 }}>Edit Profile</h3>
          {!editing && (
            <button className="btn btn-outline btn-sm" onClick={() => setEditing(true)}>
              ✏️ Edit
            </button>
          )}
        </div>

        {success && (
          <div style={{
            padding: '0.75rem 1rem',
            background: 'rgba(0, 184, 148, 0.1)',
            border: '1px solid rgba(0, 184, 148, 0.3)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--success)',
            fontSize: 'var(--font-sm)',
            marginBottom: 'var(--space-md)'
          }}>
            ✅ {success}
          </div>
        )}

        <div className="profile-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-input"
              value={form.name}
              onChange={handleChange}
              disabled={!editing}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              value={user?.email || ''}
              disabled
              style={{ opacity: 0.5 }}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Class</label>
            <select
              name="studentClass"
              className="form-select"
              value={form.studentClass}
              onChange={handleChange}
              disabled={!editing}
            >
              {[...Array(12)].map((_, i) => (
                <option key={i + 1} value={String(i + 1)}>Class {i + 1}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Preferred Language</label>
            <select
              name="language"
              className="form-select"
              value={form.language}
              onChange={handleChange}
              disabled={!editing}
            >
              <option value="English">English</option>
              <option value="Hindi">हिंदी (Hindi)</option>
              <option value="Marathi">मराठी (Marathi)</option>
            </select>
          </div>
          {editing && (
            <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
              <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
              <button className="btn btn-ghost" onClick={() => {
                setEditing(false);
                setForm({
                  name: user?.name || '',
                  studentClass: user?.studentClass || '6',
                  language: user?.language || 'English'
                });
              }}>Cancel</button>
            </div>
          )}
        </div>
      </div>

      {/* Logout */}
      <div className="animate-slide-up stagger-4" style={{ marginTop: 'var(--space-xl)' }}>
        <button
          className="btn btn-outline btn-block"
          onClick={logout}
          style={{ borderColor: 'var(--error)', color: 'var(--error)' }}
          id="logout-btn"
        >
          🚪 Log Out
        </button>
      </div>
    </div>
  );
}
