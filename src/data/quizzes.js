export const quizzes = [
  // ===== MATH =====
  {
    id: 'math-1',
    subject: 'Math',
    topic: 'Basic Arithmetic',
    difficulty: 'easy',
    question: 'What is 125 + 376?',
    options: ['491', '501', '511', '481'],
    correctAnswer: 1,
    explanation: '125 + 376 = 501. Add ones (5+6=11, carry 1), tens (2+7+1=10, carry 1), hundreds (1+3+1=5).'
  },
  {
    id: 'math-2',
    subject: 'Math',
    topic: 'Basic Arithmetic',
    difficulty: 'easy',
    question: 'What is 48 × 5?',
    options: ['220', '230', '240', '250'],
    correctAnswer: 2,
    explanation: '48 × 5 = 240. You can think of it as 50 × 5 = 250, minus 2 × 5 = 10, so 250 - 10 = 240.'
  },
  {
    id: 'math-3',
    subject: 'Math',
    topic: 'Fractions',
    difficulty: 'medium',
    question: 'What is 3/4 + 1/6?',
    options: ['4/10', '11/12', '5/6', '7/10'],
    correctAnswer: 1,
    explanation: 'LCM of 4 and 6 is 12. So 3/4 = 9/12 and 1/6 = 2/12. Adding: 9/12 + 2/12 = 11/12.'
  },
  {
    id: 'math-4',
    subject: 'Math',
    topic: 'Algebra',
    difficulty: 'medium',
    question: 'Solve for x: 3x + 7 = 22',
    options: ['x = 3', 'x = 5', 'x = 7', 'x = 4'],
    correctAnswer: 1,
    explanation: '3x + 7 = 22 → 3x = 22 - 7 → 3x = 15 → x = 15/3 → x = 5.'
  },
  {
    id: 'math-5',
    subject: 'Math',
    topic: 'Geometry',
    difficulty: 'medium',
    question: 'What is the area of a triangle with base 10 cm and height 6 cm?',
    options: ['16 cm²', '60 cm²', '30 cm²', '36 cm²'],
    correctAnswer: 2,
    explanation: 'Area of triangle = (1/2) × base × height = (1/2) × 10 × 6 = 30 cm².'
  },
  {
    id: 'math-6',
    subject: 'Math',
    topic: 'Percentages',
    difficulty: 'hard',
    question: 'A shirt costs ₹800. After a 15% discount, what is the sale price?',
    options: ['₹680', '₹720', '₹700', '₹660'],
    correctAnswer: 0,
    explanation: '15% of ₹800 = ₹120. Sale price = ₹800 - ₹120 = ₹680.'
  },
  {
    id: 'math-7',
    subject: 'Math',
    topic: 'Quadratic Equations',
    difficulty: 'hard',
    question: 'Find the roots of x² - 5x + 6 = 0',
    options: ['x = 1, 6', 'x = 2, 3', 'x = -2, -3', 'x = 3, -2'],
    correctAnswer: 1,
    explanation: 'x² - 5x + 6 = (x - 2)(x - 3) = 0, so x = 2 or x = 3.'
  },
  {
    id: 'math-8',
    subject: 'Math',
    topic: 'Probability',
    difficulty: 'hard',
    question: 'Two dice are thrown. What is the probability of getting a sum of 7?',
    options: ['1/6', '5/36', '1/12', '7/36'],
    correctAnswer: 0,
    explanation: 'Total outcomes = 36. Favorable outcomes for sum 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6. P = 6/36 = 1/6.'
  },

  // ===== SCIENCE =====
  {
    id: 'sci-1',
    subject: 'Science',
    topic: 'Biology',
    difficulty: 'easy',
    question: 'Which organ in the human body pumps blood?',
    options: ['Liver', 'Lungs', 'Heart', 'Brain'],
    correctAnswer: 2,
    explanation: 'The heart is a muscular organ that pumps blood throughout the body via the circulatory system.'
  },
  {
    id: 'sci-2',
    subject: 'Science',
    topic: 'Biology',
    difficulty: 'easy',
    question: 'What is the process by which plants make their own food?',
    options: ['Respiration', 'Digestion', 'Photosynthesis', 'Transpiration'],
    correctAnswer: 2,
    explanation: 'Photosynthesis is the process where plants use sunlight, water, and CO₂ to produce glucose and oxygen.'
  },
  {
    id: 'sci-3',
    subject: 'Science',
    topic: 'Chemistry',
    difficulty: 'easy',
    question: 'What is the chemical formula of water?',
    options: ['HO₂', 'H₂O', 'H₂O₂', 'OH'],
    correctAnswer: 1,
    explanation: 'Water has the chemical formula H₂O — two hydrogen atoms bonded to one oxygen atom.'
  },
  {
    id: 'sci-4',
    subject: 'Science',
    topic: 'Physics',
    difficulty: 'medium',
    question: 'What is the SI unit of force?',
    options: ['Watt', 'Joule', 'Newton', 'Pascal'],
    correctAnswer: 2,
    explanation: 'The Newton (N) is the SI unit of force. 1 N = 1 kg × 1 m/s².'
  },
  {
    id: 'sci-5',
    subject: 'Science',
    topic: 'Chemistry',
    difficulty: 'medium',
    question: 'What is the pH of a neutral solution?',
    options: ['0', '7', '14', '1'],
    correctAnswer: 1,
    explanation: 'A neutral solution has a pH of 7. pH < 7 is acidic, pH > 7 is basic (alkaline).'
  },
  {
    id: 'sci-6',
    subject: 'Science',
    topic: 'Physics',
    difficulty: 'medium',
    question: 'Which law states that every action has an equal and opposite reaction?',
    options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Conservation"],
    correctAnswer: 2,
    explanation: "Newton's Third Law of Motion states: For every action, there is an equal and opposite reaction."
  },
  {
    id: 'sci-7',
    subject: 'Science',
    topic: 'Biology',
    difficulty: 'hard',
    question: 'Which organelle is known as the powerhouse of the cell?',
    options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi body'],
    correctAnswer: 2,
    explanation: 'Mitochondria generate most of the cell\'s ATP through cellular respiration, earning the nickname "powerhouse of the cell".'
  },
  {
    id: 'sci-8',
    subject: 'Science',
    topic: 'Chemistry',
    difficulty: 'hard',
    question: 'How many moles of H₂O are produced when 2 moles of H₂ react with 1 mole of O₂?',
    options: ['1 mole', '2 moles', '3 moles', '4 moles'],
    correctAnswer: 1,
    explanation: '2H₂ + O₂ → 2H₂O. So, 2 moles of H₂ reacting with 1 mole of O₂ produces 2 moles of H₂O.'
  },
  {
    id: 'sci-9',
    subject: 'Science',
    topic: 'Physics',
    difficulty: 'hard',
    question: 'A body of mass 5 kg is accelerated at 3 m/s². What is the force applied?',
    options: ['8 N', '15 N', '2 N', '1.67 N'],
    correctAnswer: 1,
    explanation: 'F = ma = 5 kg × 3 m/s² = 15 N (Newton\'s Second Law of Motion).'
  },

  // ===== ENGLISH =====
  {
    id: 'eng-1',
    subject: 'English',
    topic: 'Grammar',
    difficulty: 'easy',
    question: 'Which of the following is a noun?',
    options: ['Quickly', 'Beautiful', 'Happiness', 'Running'],
    correctAnswer: 2,
    explanation: '"Happiness" is a noun (a naming word for feelings). "Quickly" is an adverb, "Beautiful" is an adjective, "Running" is a verb.'
  },
  {
    id: 'eng-2',
    subject: 'English',
    topic: 'Vocabulary',
    difficulty: 'easy',
    question: 'What is the synonym of "Happy"?',
    options: ['Sad', 'Angry', 'Joyful', 'Tired'],
    correctAnswer: 2,
    explanation: '"Joyful" means feeling great happiness, so it is a synonym of "Happy".'
  },
  {
    id: 'eng-3',
    subject: 'English',
    topic: 'Grammar',
    difficulty: 'easy',
    question: 'Choose the correct sentence:',
    options: ['She go to school.', 'She goes to school.', 'She going to school.', 'She gone to school.'],
    correctAnswer: 1,
    explanation: '"She goes to school" is correct — the verb "goes" agrees with the singular subject "She" in present tense.'
  },
  {
    id: 'eng-4',
    subject: 'English',
    topic: 'Grammar',
    difficulty: 'medium',
    question: 'Which is the correct passive voice of: "Ram eats an apple"?',
    options: ['An apple is eaten by Ram.', 'An apple was eaten by Ram.', 'An apple is being ate by Ram.', 'An apple eaten by Ram.'],
    correctAnswer: 0,
    explanation: 'Active: Ram eats an apple. Passive: An apple is eaten by Ram. (Simple present passive = is/are + past participle).'
  },
  {
    id: 'eng-5',
    subject: 'English',
    topic: 'Literature',
    difficulty: 'medium',
    question: 'Who wrote the play "Romeo and Juliet"?',
    options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'],
    correctAnswer: 1,
    explanation: 'William Shakespeare wrote "Romeo and Juliet", one of the most famous tragedies ever written.'
  },
  {
    id: 'eng-6',
    subject: 'English',
    topic: 'Vocabulary',
    difficulty: 'medium',
    question: 'What is the antonym of "Generous"?',
    options: ['Kind', 'Stingy', 'Brave', 'Wealthy'],
    correctAnswer: 1,
    explanation: '"Stingy" means unwilling to give or spend, which is the opposite of "Generous".'
  },
  {
    id: 'eng-7',
    subject: 'English',
    topic: 'Grammar',
    difficulty: 'hard',
    question: 'Identify the type of clause: "Because he was tired, he went to bed early."',
    options: ['Independent clause', 'Adverbial clause', 'Noun clause', 'Adjective clause'],
    correctAnswer: 1,
    explanation: '"Because he was tired" is an adverbial clause — it modifies the verb "went" by explaining why he went to bed early.'
  },
  {
    id: 'eng-8',
    subject: 'English',
    topic: 'Comprehension',
    difficulty: 'hard',
    question: 'What does the idiom "Break the ice" mean?',
    options: ['To shatter something', 'To initiate conversation in an awkward situation', 'To cool down', 'To travel to cold places'],
    correctAnswer: 1,
    explanation: '"Break the ice" is an idiom meaning to do something to relieve tension or start a conversation in a new or awkward situation.'
  },

  // ===== HISTORY =====
  {
    id: 'hist-1',
    subject: 'History',
    topic: 'Indian History',
    difficulty: 'easy',
    question: 'Who is known as the Father of the Nation in India?',
    options: ['Jawaharlal Nehru', 'Mahatma Gandhi', 'Subhas Chandra Bose', 'Sardar Patel'],
    correctAnswer: 1,
    explanation: 'Mahatma Gandhi is known as the Father of the Nation for his leading role in the Indian independence movement.'
  },
  {
    id: 'hist-2',
    subject: 'History',
    topic: 'Indian History',
    difficulty: 'easy',
    question: 'In which year did India gain independence?',
    options: ['1942', '1945', '1947', '1950'],
    correctAnswer: 2,
    explanation: 'India gained independence from British rule on August 15, 1947.'
  },
  {
    id: 'hist-3',
    subject: 'History',
    topic: 'Ancient History',
    difficulty: 'medium',
    question: 'The Indus Valley Civilization was also known as:',
    options: ['Vedic Civilization', 'Harappan Civilization', 'Mauryan Civilization', 'Gupta Civilization'],
    correctAnswer: 1,
    explanation: 'The Indus Valley Civilization is also called the Harappan Civilization, named after Harappa, one of its major sites.'
  },
  {
    id: 'hist-4',
    subject: 'History',
    topic: 'World History',
    difficulty: 'hard',
    question: 'Which treaty ended World War I?',
    options: ['Treaty of Paris', 'Treaty of Versailles', 'Treaty of Vienna', 'Treaty of Westphalia'],
    correctAnswer: 1,
    explanation: 'The Treaty of Versailles, signed in June 1919, officially ended World War I between Germany and the Allied Powers.'
  }
];

export const subjects = ['All', 'Math', 'Science', 'English', 'History'];
export const difficulties = ['All', 'easy', 'medium', 'hard'];

export function getSubjectIcon(subject) {
  const icons = {
    Math: '🔢',
    Science: '🔬',
    English: '📖',
    History: '🏛️'
  };
  return icons[subject] || '📚';
}

export function getSubjectColor(subject) {
  const colors = {
    Math: 'subject-math',
    Science: 'subject-science',
    English: 'subject-english',
    History: 'subject-history'
  };
  return colors[subject] || 'subject-math';
}

export function getDifficultyBadge(difficulty) {
  const badges = {
    easy: 'badge-easy',
    medium: 'badge-medium',
    hard: 'badge-hard'
  };
  return badges[difficulty] || 'badge-easy';
}
