import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const { user } = useAuth();
  const [progress, setProgress] = useState({
    quizResults: [],
    completedLessons: [],
    streak: 0,
    lastActiveDate: null,
    totalPoints: 0
  });

  const storageKey = user ? `vidya_progress_${user.id}` : null;

  useEffect(() => {
    if (storageKey) {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        setProgress(JSON.parse(stored));
      } else {
        setProgress({
          quizResults: [],
          completedLessons: [],
          streak: 0,
          lastActiveDate: null,
          totalPoints: 0
        });
      }
    }
  }, [storageKey]);

  const saveProgress = (newProgress) => {
    setProgress(newProgress);
    if (storageKey) {
      localStorage.setItem(storageKey, JSON.stringify(newProgress));
    }
  };

  const updateStreak = () => {
    const today = new Date().toDateString();
    const lastActive = progress.lastActiveDate;
    let newStreak = progress.streak;

    if (lastActive !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (lastActive === yesterday.toDateString()) {
        newStreak += 1;
      } else if (lastActive !== today) {
        newStreak = 1;
      }
    }

    return { streak: newStreak, lastActiveDate: today };
  };

  const addQuizResult = (result) => {
    const streakUpdate = updateStreak();
    const points = Math.round(result.score * result.totalQuestions * 10);
    const newProgress = {
      ...progress,
      ...streakUpdate,
      totalPoints: progress.totalPoints + points,
      quizResults: [
        {
          ...result,
          points,
          date: new Date().toISOString()
        },
        ...progress.quizResults
      ]
    };
    saveProgress(newProgress);
    return points;
  };

  const completeLesson = (lessonId) => {
    if (progress.completedLessons.includes(lessonId)) return;
    const streakUpdate = updateStreak();
    const points = 20;
    const newProgress = {
      ...progress,
      ...streakUpdate,
      totalPoints: progress.totalPoints + points,
      completedLessons: [...progress.completedLessons, lessonId]
    };
    saveProgress(newProgress);
  };

  const isLessonCompleted = (lessonId) => {
    return progress.completedLessons.includes(lessonId);
  };

  // Analytics
  const getOverallAccuracy = () => {
    if (progress.quizResults.length === 0) return 0;
    const totalCorrect = progress.quizResults.reduce((sum, r) => sum + r.correctAnswers, 0);
    const totalQuestions = progress.quizResults.reduce((sum, r) => sum + r.totalQuestions, 0);
    return totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  };

  const getSubjectAccuracy = () => {
    const subjects = {};
    progress.quizResults.forEach(r => {
      if (!subjects[r.subject]) {
        subjects[r.subject] = { correct: 0, total: 0 };
      }
      subjects[r.subject].correct += r.correctAnswers;
      subjects[r.subject].total += r.totalQuestions;
    });
    return Object.entries(subjects).map(([subject, data]) => ({
      subject,
      accuracy: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
      total: data.total,
      correct: data.correct
    }));
  };

  const getRecentActivity = () => {
    const activities = [];
    progress.quizResults.slice(0, 5).forEach(r => {
      activities.push({
        type: 'quiz',
        subject: r.subject,
        topic: r.topic,
        score: r.score,
        points: r.points,
        date: r.date
      });
    });
    return activities.sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  const getWeakSubjects = () => {
    const subjectAccuracy = getSubjectAccuracy();
    return subjectAccuracy
      .filter(s => s.accuracy < 60)
      .sort((a, b) => a.accuracy - b.accuracy);
  };

  return (
    <ProgressContext.Provider value={{
      progress,
      addQuizResult,
      completeLesson,
      isLessonCompleted,
      getOverallAccuracy,
      getSubjectAccuracy,
      getRecentActivity,
      getWeakSubjects
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
