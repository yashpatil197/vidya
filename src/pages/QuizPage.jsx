import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { quizzes, getSubjectIcon, getDifficultyBadge } from '../data/quizzes';
import { useProgress } from '../context/ProgressContext';

export default function QuizPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addQuizResult } = useProgress();

  const ids = searchParams.get('ids')?.split(',') || [];
  const questions = quizzes.filter(q => ids.includes(q.id));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    if (questions.length === 0) {
      navigate('/quizzes');
    }
  }, [questions.length, navigate]);

  if (questions.length === 0) return null;

  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedAnswers[currentQuestion.id] !== undefined;
  const letters = ['A', 'B', 'C', 'D'];

  const selectAnswer = (optionIndex) => {
    if (submitted) return;
    setSelectedAnswers({ ...selectedAnswers, [currentQuestion.id]: optionIndex });
  };

  const goNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const submitQuiz = () => {
    setSubmitted(true);
    const timeTaken = Math.round((Date.now() - startTime) / 1000);
    let correctCount = 0;
    const answers = questions.map(q => {
      const selected = selectedAnswers[q.id];
      const isCorrect = selected === q.correctAnswer;
      if (isCorrect) correctCount++;
      return {
        questionId: q.id,
        selected,
        correct: q.correctAnswer,
        isCorrect
      };
    });

    const result = {
      subject: questions[0].subject,
      topic: questions[0].topic,
      totalQuestions: questions.length,
      correctAnswers: correctCount,
      score: correctCount / questions.length,
      timeTaken,
      answers
    };

    const points = addQuizResult(result);
    setShowResult(true);
    // Store result temporarily for result page
    sessionStorage.setItem('vidya_last_result', JSON.stringify({ ...result, points }));
    navigate('/quiz-result');
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const progressPct = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="main-content">
      <div className="quiz-active animate-fade-in">
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 'var(--space-md)'
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
            {getSubjectIcon(currentQuestion.subject)}
            <span style={{ fontWeight: 600 }}>{currentQuestion.topic}</span>
          </span>
          <span className={`badge ${getDifficultyBadge(currentQuestion.difficulty)}`}>
            {currentQuestion.difficulty}
          </span>
        </div>

        {/* Progress */}
        <div className="quiz-progress">
          <span className="quiz-progress-text">
            {currentIndex + 1} / {questions.length}
          </span>
          <div className="progress-bar-container" style={{ flex: 1 }}>
            <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <span className="quiz-progress-text">
            {answeredCount} answered
          </span>
        </div>

        {/* Question */}
        <div className="glass-card" style={{ marginBottom: 'var(--space-xl)' }}>
          <div className="quiz-question">{currentQuestion.question}</div>

          <div className="quiz-options">
            {currentQuestion.options.map((option, idx) => {
              let className = 'quiz-option';
              const isSelected = selectedAnswers[currentQuestion.id] === idx;
              if (isSelected && !submitted) className += ' selected';
              if (submitted) {
                if (idx === currentQuestion.correctAnswer) className += ' correct';
                else if (isSelected && idx !== currentQuestion.correctAnswer) className += ' incorrect';
              }

              return (
                <button
                  key={idx}
                  className={className}
                  onClick={() => selectAnswer(idx)}
                  disabled={submitted}
                  id={`option-${idx}`}
                >
                  <span className="option-letter">{letters[idx]}</span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          {/* Explanation after submit */}
          {submitted && (
            <div style={{
              marginTop: 'var(--space-lg)',
              padding: 'var(--space-md)',
              background: 'rgba(108, 92, 231, 0.08)',
              borderRadius: 'var(--radius-md)',
              borderLeft: '3px solid var(--primary)',
              fontSize: 'var(--font-sm)',
              color: 'var(--text-secondary)'
            }}>
              <strong style={{ color: 'var(--primary-light)' }}>💡 Explanation:</strong>{' '}
              {currentQuestion.explanation}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="quiz-actions">
          <button
            className="btn btn-secondary"
            onClick={goPrev}
            disabled={currentIndex === 0}
          >
            ← Previous
          </button>

          {!submitted && currentIndex === questions.length - 1 ? (
            <button
              className="btn btn-primary"
              onClick={submitQuiz}
              disabled={answeredCount < questions.length}
              id="submit-quiz"
            >
              ✅ Submit Quiz ({answeredCount}/{questions.length})
            </button>
          ) : (
            <button
              className="btn btn-primary"
              onClick={goNext}
              disabled={currentIndex === questions.length - 1}
            >
              Next →
            </button>
          )}
        </div>

        {/* Question dots */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '6px',
          marginTop: 'var(--space-xl)',
          flexWrap: 'wrap'
        }}>
          {questions.map((q, idx) => (
            <button
              key={q.id}
              onClick={() => setCurrentIndex(idx)}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: 'var(--radius-sm)',
                border: idx === currentIndex ? '2px solid var(--primary)' : '1px solid var(--glass-border)',
                background: submitted
                  ? (selectedAnswers[q.id] === q.correctAnswer ? 'rgba(0,184,148,0.3)' : selectedAnswers[q.id] !== undefined ? 'rgba(225,112,85,0.3)' : 'var(--surface)')
                  : (selectedAnswers[q.id] !== undefined ? 'rgba(108,92,231,0.3)' : 'var(--surface)'),
                color: 'var(--text-primary)',
                fontSize: 'var(--font-xs)',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all var(--transition-fast)'
              }}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
