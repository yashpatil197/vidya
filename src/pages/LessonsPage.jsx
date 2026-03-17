import { useState } from 'react';
import { Link } from 'react-router-dom';
import { lessons } from '../data/lessons';
import { subjects, getSubjectIcon, getSubjectColor } from '../data/quizzes';
import { useProgress } from '../context/ProgressContext';

export default function LessonsPage() {
  const [selectedSubject, setSelectedSubject] = useState('All');
  const { isLessonCompleted } = useProgress();

  const filteredLessons = selectedSubject === 'All'
    ? lessons
    : lessons.filter(l => l.subject === selectedSubject);

  return (
    <div className="main-content">
      <div className="page-header animate-slide-up">
        <h1 className="page-title">📖 Lessons</h1>
        <p className="page-subtitle">Read, learn, and grow at your own pace</p>
      </div>

      {/* Filters */}
      <div className="filter-bar animate-slide-up stagger-1">
        {subjects.map(s => (
          <button
            key={s}
            className={`filter-chip ${selectedSubject === s ? 'active' : ''}`}
            onClick={() => setSelectedSubject(s)}
          >
            {s === 'All' ? '📚 All' : `${getSubjectIcon(s)} ${s}`}
          </button>
        ))}
      </div>

      {/* Lesson Cards */}
      <div className="lesson-grid">
        {filteredLessons.map((lesson, idx) => (
          <Link
            key={lesson.id}
            to={`/lessons/${lesson.id}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div
              className={`glass-card lesson-card animate-slide-up stagger-${Math.min(idx + 2, 6)}`}
              id={`lesson-card-${lesson.id}`}
            >
              <div className={`lesson-card-icon ${getSubjectColor(lesson.subject)}`}>
                {getSubjectIcon(lesson.subject)}
              </div>
              <div className="lesson-card-title">{lesson.topic}</div>
              <div className="lesson-card-desc">{lesson.description}</div>
              <div className="lesson-card-footer">
                <span className="lesson-duration">
                  ⏱️ {lesson.estimatedMinutes} min read
                </span>
                {isLessonCompleted(lesson.id) ? (
                  <span className="lesson-completed-badge">✅ Completed</span>
                ) : (
                  <span className={`badge ${lesson.difficulty === 'easy' ? 'badge-easy' : lesson.difficulty === 'medium' ? 'badge-medium' : 'badge-hard'}`}>
                    {lesson.difficulty}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredLessons.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">📚</div>
          <div className="empty-state-text">No lessons found for this subject</div>
        </div>
      )}
    </div>
  );
}
