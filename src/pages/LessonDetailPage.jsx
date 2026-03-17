import { useParams, Link, useNavigate } from 'react-router-dom';
import { lessons } from '../data/lessons';
import { useProgress } from '../context/ProgressContext';
import { getSubjectIcon, getDifficultyBadge } from '../data/quizzes';
import { quizzes } from '../data/quizzes';

export default function LessonDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { completeLesson, isLessonCompleted } = useProgress();

  const lesson = lessons.find(l => l.id === id);
  if (!lesson) {
    return (
      <div className="main-content">
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <div className="empty-state-text">Lesson not found</div>
          <Link to="/lessons" className="btn btn-primary" style={{ marginTop: 'var(--space-md)' }}>
            Back to Lessons
          </Link>
        </div>
      </div>
    );
  }

  const completed = isLessonCompleted(lesson.id);

  // Find related quiz
  const relatedQuiz = quizzes.find(q =>
    q.subject === lesson.subject &&
    q.topic.toLowerCase().includes(lesson.topic.toLowerCase().split(' ')[0])
  );

  const handleComplete = () => {
    completeLesson(lesson.id);
  };

  return (
    <div className="main-content">
      <div className="lesson-detail animate-fade-in">
        {/* Back button */}
        <button
          onClick={() => navigate('/lessons')}
          className="btn btn-ghost"
          style={{ marginBottom: 'var(--space-md)' }}
        >
          ← Back to Lessons
        </button>

        {/* Header */}
        <div className="glass-card" style={{ marginBottom: 'var(--space-xl)' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 'var(--space-md)',
            marginBottom: 'var(--space-md)'
          }}>
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-sm)',
                marginBottom: 'var(--space-sm)'
              }}>
                <span style={{ fontSize: '1.5rem' }}>{getSubjectIcon(lesson.subject)}</span>
                <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>
                  {lesson.subject}
                </span>
                <span className={`badge ${getDifficultyBadge(lesson.difficulty)}`}>
                  {lesson.difficulty}
                </span>
              </div>
              <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800 }}>{lesson.topic}</h1>
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: 'var(--font-sm)',
                marginTop: 'var(--space-xs)'
              }}>
                ⏱️ {lesson.estimatedMinutes} min read
              </p>
            </div>
            {completed && (
              <span className="lesson-completed-badge" style={{ fontSize: 'var(--font-base)' }}>
                ✅ Completed
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div
          className="lesson-content"
          dangerouslySetInnerHTML={{ __html: lesson.content }}
        />

        {/* Key Points */}
        <div className="glass-card key-points">
          <h3>💡 Key Takeaways</h3>
          {lesson.keyPoints.map((point, idx) => (
            <div key={idx} className="key-point-item">
              <span style={{ color: 'var(--primary-light)' }}>✦</span>
              <span>{point}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{
          display: 'flex',
          gap: 'var(--space-md)',
          marginTop: 'var(--space-xl)',
          flexWrap: 'wrap'
        }}>
          {!completed && (
            <button
              className="btn btn-primary btn-lg"
              onClick={handleComplete}
              id="complete-lesson"
            >
              ✅ Mark as Complete (+20 pts)
            </button>
          )}
          {relatedQuiz && (
            <Link
              to={`/quiz?ids=${quizzes.filter(q => q.subject === lesson.subject).map(q => q.id).join(',')}`}
              className="btn btn-secondary btn-lg"
            >
              📝 Take Related Quiz
            </Link>
          )}
          <Link to="/lessons" className="btn btn-ghost btn-lg">
            ← Back to Lessons
          </Link>
        </div>
      </div>
    </div>
  );
}
