import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { quizzes, subjects, difficulties, getSubjectIcon, getSubjectColor, getDifficultyBadge } from '../data/quizzes';

export default function QuizListPage() {
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const navigate = useNavigate();

  // Group quizzes by subject and topic
  const groupedQuizzes = {};
  quizzes.forEach(q => {
    const key = `${q.subject}-${q.topic}`;
    if (!groupedQuizzes[key]) {
      groupedQuizzes[key] = {
        subject: q.subject,
        topic: q.topic,
        questions: [],
        difficulties: new Set()
      };
    }
    groupedQuizzes[key].questions.push(q);
    groupedQuizzes[key].difficulties.add(q.difficulty);
  });

  const quizTopics = Object.values(groupedQuizzes).filter(group => {
    const subjectMatch = selectedSubject === 'All' || group.subject === selectedSubject;
    const difficultyMatch = selectedDifficulty === 'All' || group.difficulties.has(selectedDifficulty);
    return subjectMatch && difficultyMatch;
  });

  const startQuiz = (subject, topic) => {
    let filtered = quizzes.filter(q => q.subject === subject && q.topic === topic);
    if (selectedDifficulty !== 'All') {
      filtered = filtered.filter(q => q.difficulty === selectedDifficulty);
    }
    if (filtered.length === 0) return;
    const ids = filtered.map(q => q.id).join(',');
    navigate(`/quiz?ids=${ids}`);
  };

  return (
    <div className="main-content">
      <div className="page-header animate-slide-up">
        <h1 className="page-title">📝 Quizzes</h1>
        <p className="page-subtitle">Test your knowledge across different subjects and difficulty levels</p>
      </div>

      {/* Filters */}
      <div className="animate-slide-up stagger-1">
        <div className="filter-bar">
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
        <div className="filter-bar">
          {difficulties.map(d => (
            <button
              key={d}
              className={`filter-chip ${selectedDifficulty === d ? 'active' : ''}`}
              onClick={() => setSelectedDifficulty(d)}
            >
              {d === 'All' ? 'All Levels' : d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Quiz Cards */}
      <div className="quiz-grid">
        {quizTopics.map((group, idx) => (
          <div
            key={`${group.subject}-${group.topic}`}
            className={`glass-card quiz-card animate-slide-up stagger-${Math.min(idx + 2, 6)}`}
            onClick={() => startQuiz(group.subject, group.topic)}
            id={`quiz-card-${group.subject}-${group.topic}`}
          >
            <div className="quiz-card-header">
              <div className={`quiz-card-icon ${getSubjectColor(group.subject)}`}>
                {getSubjectIcon(group.subject)}
              </div>
              <span className={`badge ${getDifficultyBadge([...group.difficulties][0])}`}>
                {group.questions.length} Qs
              </span>
            </div>
            <div className="quiz-card-title">{group.topic}</div>
            <div style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>
              {group.subject}
            </div>
            <div className="quiz-card-meta">
              {[...group.difficulties].map(d => (
                <span key={d} className={`badge ${getDifficultyBadge(d)}`}>{d}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {quizTopics.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <div className="empty-state-text">No quizzes found</div>
          <p>Try changing the filters above</p>
        </div>
      )}
    </div>
  );
}
