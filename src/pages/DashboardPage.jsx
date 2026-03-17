import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { getSubjectIcon } from '../data/quizzes';

export default function DashboardPage() {
  const { user } = useAuth();
  const {
    progress,
    getOverallAccuracy,
    getSubjectAccuracy,
    getRecentActivity,
    getWeakSubjects
  } = useProgress();

  const accuracy = getOverallAccuracy();
  const subjectAccuracy = getSubjectAccuracy();
  const recentActivity = getRecentActivity();
  const weakSubjects = getWeakSubjects();

  const formatTimeAgo = (dateStr) => {
    const now = new Date();
    const date = new Date(dateStr);
    const diff = Math.floor((now - date) / 1000);
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <div className="main-content">
      <div className="page-header animate-slide-up">
        <h1 className="page-title">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
        <p className="page-subtitle">Class {user?.studentClass} • Keep learning, keep growing!</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="glass-card stat-card animate-slide-up stagger-1">
          <div className="stat-icon">🔥</div>
          <div className="stat-value">{progress.streak}</div>
          <div className="stat-label">Day Streak</div>
        </div>
        <div className="glass-card stat-card animate-slide-up stagger-2">
          <div className="stat-icon">🎯</div>
          <div className="stat-value">{accuracy}%</div>
          <div className="stat-label">Accuracy</div>
        </div>
        <div className="glass-card stat-card animate-slide-up stagger-3">
          <div className="stat-icon">📝</div>
          <div className="stat-value">{progress.quizResults.length}</div>
          <div className="stat-label">Quizzes Taken</div>
        </div>
        <div className="glass-card stat-card animate-slide-up stagger-4">
          <div className="stat-icon">⭐</div>
          <div className="stat-value">{progress.totalPoints}</div>
          <div className="stat-label">Points</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-xl)' }}>
        {/* Quick Actions */}
        <div className="animate-slide-up stagger-3">
          <h2 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
            Quick Actions
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-md)' }}>
            <Link to="/quizzes" style={{ textDecoration: 'none' }}>
              <div className="glass-card" style={{ textAlign: 'center', cursor: 'pointer' }}>
                <div style={{ fontSize: '2rem', marginBottom: 'var(--space-sm)' }}>📝</div>
                <div style={{ fontWeight: 600 }}>Take a Quiz</div>
                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>Test your knowledge</div>
              </div>
            </Link>
            <Link to="/lessons" style={{ textDecoration: 'none' }}>
              <div className="glass-card" style={{ textAlign: 'center', cursor: 'pointer' }}>
                <div style={{ fontSize: '2rem', marginBottom: 'var(--space-sm)' }}>📖</div>
                <div style={{ fontWeight: 600 }}>Read a Lesson</div>
                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>Learn something new</div>
              </div>
            </Link>
            <Link to="/profile" style={{ textDecoration: 'none' }}>
              <div className="glass-card" style={{ textAlign: 'center', cursor: 'pointer' }}>
                <div style={{ fontSize: '2rem', marginBottom: 'var(--space-sm)' }}>👤</div>
                <div style={{ fontWeight: 600 }}>My Profile</div>
                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>View your progress</div>
              </div>
            </Link>
          </div>
        </div>

        {/* Subject Performance */}
        {subjectAccuracy.length > 0 && (
          <div className="animate-slide-up stagger-4">
            <h2 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
              📊 Subject Performance
            </h2>
            <div className="glass-card">
              {subjectAccuracy.map((s) => (
                <div key={s.subject} style={{ marginBottom: 'var(--space-md)' }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 'var(--space-sm)'
                  }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                      {getSubjectIcon(s.subject)} {s.subject}
                    </span>
                    <span style={{
                      fontWeight: 700,
                      color: s.accuracy >= 70 ? 'var(--success)' : s.accuracy >= 40 ? 'var(--warning)' : 'var(--error)'
                    }}>
                      {s.accuracy}%
                    </span>
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-bar-fill" style={{
                      width: `${s.accuracy}%`,
                      background: s.accuracy >= 70
                        ? 'linear-gradient(90deg, var(--success), var(--accent-mint))'
                        : s.accuracy >= 40
                          ? 'linear-gradient(90deg, var(--warning), var(--accent-amber))'
                          : 'linear-gradient(90deg, var(--error), var(--accent-coral))'
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Weak Areas */}
        {weakSubjects.length > 0 && (
          <div className="animate-slide-up stagger-5">
            <h2 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
              ⚠️ Needs Improvement
            </h2>
            <div className="glass-card" style={{ borderColor: 'rgba(225, 112, 85, 0.3)' }}>
              {weakSubjects.map(s => (
                <div key={s.subject} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: 'var(--space-sm) 0'
                }}>
                  <span>{getSubjectIcon(s.subject)} {s.subject}</span>
                  <Link to="/quizzes" className="btn btn-sm btn-outline">Practice Now</Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Activity */}
        {recentActivity.length > 0 && (
          <div className="animate-slide-up stagger-5">
            <h2 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
              🕐 Recent Activity
            </h2>
            <div className="activity-feed">
              {recentActivity.map((activity, idx) => (
                <div key={idx} className="activity-item">
                  <div className="activity-icon" style={{
                    background: activity.score >= 0.7
                      ? 'rgba(0, 184, 148, 0.15)'
                      : 'rgba(225, 112, 85, 0.15)'
                  }}>
                    {activity.type === 'quiz' ? '📝' : '📖'}
                  </div>
                  <div className="activity-text">
                    <strong>{activity.subject}: {activity.topic}</strong>
                    <p>Score: {Math.round(activity.score * 100)}% • +{activity.points} pts</p>
                  </div>
                  <span className="activity-time">{formatTimeAgo(activity.date)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {progress.quizResults.length === 0 && (
          <div className="glass-card animate-slide-up stagger-4" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
            <div style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>🎓</div>
            <h3 style={{ fontSize: 'var(--font-xl)', marginBottom: 'var(--space-sm)' }}>Start Your Learning Journey!</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>
              Take your first quiz or read a lesson to see your progress here.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/quizzes" className="btn btn-primary">Take a Quiz</Link>
              <Link to="/lessons" className="btn btn-secondary">Read a Lesson</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
