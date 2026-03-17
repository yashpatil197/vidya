import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { quizzes } from '../data/quizzes';

export default function QuizResultPage() {
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = sessionStorage.getItem('vidya_last_result');
    if (stored) {
      setResult(JSON.parse(stored));
    } else {
      navigate('/quizzes');
    }
  }, [navigate]);

  if (!result) return null;

  const scorePct = Math.round(result.score * 100);
  const wrongAnswers = result.answers.filter(a => !a.isCorrect);
  const correctAnswers = result.answers.filter(a => a.isCorrect);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
  };

  const getScoreMessage = () => {
    if (scorePct >= 90) return { emoji: '🏆', text: 'Outstanding!', color: 'var(--success)' };
    if (scorePct >= 70) return { emoji: '🎉', text: 'Great Job!', color: 'var(--accent-emerald)' };
    if (scorePct >= 50) return { emoji: '👍', text: 'Good Effort!', color: 'var(--warning)' };
    return { emoji: '💪', text: 'Keep Practicing!', color: 'var(--error)' };
  };

  const msg = getScoreMessage();

  return (
    <div className="main-content">
      <div className="quiz-result animate-scale-in">
        <div style={{ fontSize: '3rem', marginBottom: 'var(--space-sm)' }}>{msg.emoji}</div>
        <h1 style={{ fontSize: 'var(--font-3xl)', fontWeight: 800, color: msg.color }}>
          {msg.text}
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-sm)' }}>
          {result.subject} — {result.topic}
        </p>

        {/* Score Circle */}
        <div
          className="result-score-circle"
          style={{ '--score-pct': `${scorePct}%` }}
        >
          <div className="result-score-value">{scorePct}%</div>
        </div>

        {/* Stats */}
        <div className="result-stats">
          <div className="glass-card result-stat">
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--success)' }}>
              {result.correctAnswers}
            </div>
            <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>Correct</div>
          </div>
          <div className="glass-card result-stat">
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--error)' }}>
              {result.totalQuestions - result.correctAnswers}
            </div>
            <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>Wrong</div>
          </div>
          <div className="glass-card result-stat">
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-light)' }}>
              +{result.points}
            </div>
            <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>Points</div>
          </div>
        </div>

        <div className="glass-card" style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
          <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>
            ⏱️ Time: {formatTime(result.timeTaken)}
          </span>
        </div>

        {/* Wrong Answers Explanations */}
        {wrongAnswers.length > 0 && (
          <div className="result-explanation">
            <h3 style={{ fontSize: 'var(--font-lg)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
              ❌ Review Wrong Answers
            </h3>
            {wrongAnswers.map((ans) => {
              const question = quizzes.find(q => q.id === ans.questionId);
              if (!question) return null;
              return (
                <div key={ans.questionId} className="explanation-item">
                  <div style={{ fontWeight: 600, marginBottom: 'var(--space-sm)' }}>
                    {question.question}
                  </div>
                  <div style={{ fontSize: 'var(--font-sm)' }}>
                    <span style={{ color: 'var(--error)' }}>
                      Your answer: {question.options[ans.selected]}
                    </span>
                    <br />
                    <span style={{ color: 'var(--success)' }}>
                      Correct answer: {question.options[ans.correct]}
                    </span>
                  </div>
                  <div style={{
                    marginTop: 'var(--space-sm)',
                    fontSize: 'var(--font-sm)',
                    color: 'var(--text-secondary)'
                  }}>
                    💡 {question.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Correct Answers */}
        {correctAnswers.length > 0 && (
          <div className="result-explanation" style={{ marginTop: 'var(--space-xl)' }}>
            <h3 style={{ fontSize: 'var(--font-lg)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
              ✅ Correct Answers
            </h3>
            {correctAnswers.map((ans) => {
              const question = quizzes.find(q => q.id === ans.questionId);
              if (!question) return null;
              return (
                <div key={ans.questionId} className="explanation-item correct-item">
                  <div style={{ fontWeight: 600, marginBottom: 'var(--space-xs)' }}>
                    {question.question}
                  </div>
                  <div style={{ fontSize: 'var(--font-sm)', color: 'var(--success)' }}>
                    ✓ {question.options[ans.correct]}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Actions */}
        <div style={{
          display: 'flex',
          gap: 'var(--space-md)',
          justifyContent: 'center',
          marginTop: 'var(--space-2xl)',
          flexWrap: 'wrap'
        }}>
          <Link to="/quizzes" className="btn btn-primary">📝 More Quizzes</Link>
          <Link to="/" className="btn btn-secondary">🏠 Dashboard</Link>
        </div>
      </div>
    </div>
  );
}
