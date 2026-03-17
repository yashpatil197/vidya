export const lessons = [
  {
    id: 'math-fractions',
    subject: 'Math',
    topic: 'Understanding Fractions',
    description: 'Learn what fractions are, how to compare them, and perform basic operations like addition and subtraction.',
    estimatedMinutes: 15,
    difficulty: 'easy',
    content: `
<h2>What is a Fraction?</h2>
<p>A <strong>fraction</strong> represents a part of a whole. It has two parts:</p>
<ul>
  <li><strong>Numerator</strong> (top number) — how many parts we have</li>
  <li><strong>Denominator</strong> (bottom number) — total equal parts the whole is divided into</li>
</ul>
<p>For example, <strong>3/4</strong> means we have 3 parts out of 4 equal parts.</p>

<h2>Types of Fractions</h2>
<ul>
  <li><strong>Proper Fraction:</strong> Numerator &lt; Denominator (e.g., 2/5)</li>
  <li><strong>Improper Fraction:</strong> Numerator ≥ Denominator (e.g., 7/3)</li>
  <li><strong>Mixed Fraction:</strong> A whole number + a proper fraction (e.g., 2⅓)</li>
</ul>

<h2>Adding Fractions</h2>
<h3>Same Denominator</h3>
<p>Simply add the numerators: <strong>2/7 + 3/7 = 5/7</strong></p>

<h3>Different Denominators</h3>
<ol>
  <li>Find the LCM of the denominators</li>
  <li>Convert both fractions to have the same denominator</li>
  <li>Add the numerators</li>
</ol>
<p><strong>Example:</strong> 1/3 + 1/4 → LCM(3,4) = 12 → 4/12 + 3/12 = 7/12</p>

<h2>Subtracting Fractions</h2>
<p>Follow the same steps as addition, but subtract the numerators instead.</p>
<p><strong>Example:</strong> 3/4 - 1/6 → LCM(4,6) = 12 → 9/12 - 2/12 = 7/12</p>
    `,
    keyPoints: [
      'A fraction has a numerator (top) and denominator (bottom)',
      'Proper fractions have a smaller numerator than denominator',
      'To add/subtract fractions with different denominators, find the LCM first',
      'Always simplify your final answer if possible'
    ]
  },
  {
    id: 'math-algebra-basics',
    subject: 'Math',
    topic: 'Introduction to Algebra',
    description: 'Understand variables, expressions, and how to solve simple linear equations step by step.',
    estimatedMinutes: 20,
    difficulty: 'medium',
    content: `
<h2>What is Algebra?</h2>
<p>Algebra is a branch of mathematics that uses <strong>letters</strong> (called variables) to represent unknown numbers. It helps us solve problems by forming equations.</p>

<h2>Key Terms</h2>
<ul>
  <li><strong>Variable:</strong> A letter that represents an unknown value (e.g., x, y, z)</li>
  <li><strong>Constant:</strong> A fixed number (e.g., 5, -3, 100)</li>
  <li><strong>Expression:</strong> A combination of variables and constants (e.g., 3x + 5)</li>
  <li><strong>Equation:</strong> Two expressions set equal (e.g., 3x + 5 = 20)</li>
</ul>

<h2>Solving Linear Equations</h2>
<p>Goal: Find the value of the variable that makes the equation true.</p>

<h3>Step-by-step Example</h3>
<p>Solve: <strong>2x + 3 = 11</strong></p>
<ol>
  <li>Subtract 3 from both sides: 2x = 8</li>
  <li>Divide both sides by 2: x = 4</li>
  <li>Check: 2(4) + 3 = 8 + 3 = 11 ✓</li>
</ol>

<h3>Another Example</h3>
<p>Solve: <strong>5x - 7 = 2x + 8</strong></p>
<ol>
  <li>Move variables to one side: 5x - 2x = 8 + 7</li>
  <li>Simplify: 3x = 15</li>
  <li>Solve: x = 5</li>
</ol>
    `,
    keyPoints: [
      'Variables are letters representing unknown values',
      'An equation has an equal sign (=) between two expressions',
      'To solve, isolate the variable on one side',
      'Always check your answer by substituting back',
      'Whatever you do to one side, do the same to the other side'
    ]
  },
  {
    id: 'sci-photosynthesis',
    subject: 'Science',
    topic: 'Photosynthesis',
    description: 'Learn how plants make their own food using sunlight, water, and carbon dioxide.',
    estimatedMinutes: 12,
    difficulty: 'easy',
    content: `
<h2>What is Photosynthesis?</h2>
<p><strong>Photosynthesis</strong> is the process by which green plants use sunlight to make food (glucose) from carbon dioxide (CO₂) and water (H₂O).</p>

<h2>The Equation</h2>
<p><strong>6CO₂ + 6H₂O + Sunlight → C₆H₁₂O₆ + 6O₂</strong></p>
<p>In simple words: Carbon dioxide + Water + Light energy → Glucose + Oxygen</p>

<h2>Where Does It Happen?</h2>
<p>Photosynthesis occurs in the <strong>chloroplasts</strong> of plant cells. Chloroplasts contain a green pigment called <strong>chlorophyll</strong>, which captures sunlight.</p>

<h2>Requirements</h2>
<ul>
  <li><strong>Sunlight</strong> — provides energy</li>
  <li><strong>Water</strong> — absorbed by roots from the soil</li>
  <li><strong>Carbon dioxide</strong> — enters through stomata (tiny pores on leaves)</li>
  <li><strong>Chlorophyll</strong> — the green pigment that captures light</li>
</ul>

<h2>Products</h2>
<ul>
  <li><strong>Glucose</strong> — food for the plant (stored as starch)</li>
  <li><strong>Oxygen</strong> — released into the atmosphere (we breathe this!)</li>
</ul>

<h2>Why Is It Important?</h2>
<p>Photosynthesis is essential for life on Earth:</p>
<ul>
  <li>It produces oxygen for all living organisms</li>
  <li>It is the base of the food chain</li>
  <li>It helps reduce CO₂ from the atmosphere</li>
</ul>
    `,
    keyPoints: [
      'Photosynthesis = using sunlight to make food from CO₂ and water',
      'It happens in chloroplasts using chlorophyll',
      'Products are glucose (food) and oxygen (we breathe)',
      'Plants are called autotrophs because they make their own food',
      'Without photosynthesis, there would be no oxygen for us to breathe'
    ]
  },
  {
    id: 'sci-newtons-laws',
    subject: 'Science',
    topic: "Newton's Laws of Motion",
    description: 'Understanding the three fundamental laws that govern how objects move and interact.',
    estimatedMinutes: 18,
    difficulty: 'medium',
    content: `
<h2>Sir Isaac Newton</h2>
<p>Isaac Newton (1643–1727) was an English physicist who discovered three fundamental laws of motion that explain how and why objects move.</p>

<h2>First Law: Law of Inertia</h2>
<p><strong>"An object at rest stays at rest, and an object in motion stays in motion at constant speed in a straight line, unless acted upon by an external force."</strong></p>
<ul>
  <li>A book on a table stays still until someone pushes it</li>
  <li>A ball rolling on the ground stops because of friction (external force)</li>
  <li><strong>Inertia</strong> = the tendency of an object to resist change in its state of motion</li>
</ul>

<h2>Second Law: F = ma</h2>
<p><strong>"Force equals mass times acceleration."</strong></p>
<p><strong>F = m × a</strong></p>
<ul>
  <li>More force → more acceleration</li>
  <li>More mass → less acceleration (for the same force)</li>
  <li>Unit of force: Newton (N) = kg × m/s²</li>
</ul>
<p><strong>Example:</strong> A 10 kg box accelerated at 2 m/s² needs F = 10 × 2 = 20 N of force.</p>

<h2>Third Law: Action-Reaction</h2>
<p><strong>"For every action, there is an equal and opposite reaction."</strong></p>
<ul>
  <li>When you push a wall, the wall pushes back on you</li>
  <li>Rocket engines push gas downward, rocket moves upward</li>
  <li>When you walk, you push the ground backward, and the ground pushes you forward</li>
</ul>
    `,
    keyPoints: [
      '1st Law: Objects resist changes in motion (inertia)',
      '2nd Law: F = ma — force = mass × acceleration',
      '3rd Law: Every action has an equal and opposite reaction',
      'These laws are the foundation of classical mechanics',
      'Force is measured in Newtons (N)'
    ]
  },
  {
    id: 'sci-periodic-table',
    subject: 'Science',
    topic: 'Periodic Table Basics',
    description: 'Introduction to the periodic table — understanding elements, groups, periods, and how to read it.',
    estimatedMinutes: 15,
    difficulty: 'medium',
    content: `
<h2>What is the Periodic Table?</h2>
<p>The <strong>periodic table</strong> is a chart that organizes all known chemical elements by their atomic number, electron configuration, and chemical properties.</p>

<h2>Structure</h2>
<ul>
  <li><strong>Rows (Periods)</strong> — there are 7 periods, numbered 1–7, from top to bottom</li>
  <li><strong>Columns (Groups)</strong> — there are 18 groups, numbered 1–18, from left to right</li>
  <li>Elements in the same group have similar chemical properties</li>
</ul>

<h2>Reading an Element</h2>
<p>Each box in the periodic table shows:</p>
<ul>
  <li><strong>Atomic Number</strong> — number of protons in the nucleus</li>
  <li><strong>Symbol</strong> — abbreviation (e.g., H for Hydrogen, O for Oxygen)</li>
  <li><strong>Atomic Mass</strong> — average mass of the element's atoms</li>
</ul>

<h2>Important Groups</h2>
<ul>
  <li><strong>Group 1: Alkali Metals</strong> — Li, Na, K (very reactive, soft metals)</li>
  <li><strong>Group 17: Halogens</strong> — F, Cl, Br (very reactive non-metals)</li>
  <li><strong>Group 18: Noble Gases</strong> — He, Ne, Ar (very stable, rarely react)</li>
</ul>

<h2>Metals, Non-Metals, Metalloids</h2>
<ul>
  <li><strong>Metals</strong> — left side, conduct electricity, malleable</li>
  <li><strong>Non-metals</strong> — right side, poor conductors, brittle</li>
  <li><strong>Metalloids</strong> — along the staircase line, have mixed properties</li>
</ul>
    `,
    keyPoints: [
      'Elements are arranged by atomic number',
      'Rows are called periods, columns are called groups',
      'Elements in the same group have similar properties',
      'Metals are on the left, non-metals on the right',
      'Noble gases (Group 18) are the most stable elements'
    ]
  },
  {
    id: 'eng-parts-of-speech',
    subject: 'English',
    topic: 'Parts of Speech',
    description: 'Learn the 8 parts of speech in English with clear examples for each.',
    estimatedMinutes: 15,
    difficulty: 'easy',
    content: `
<h2>What Are Parts of Speech?</h2>
<p>In English grammar, every word belongs to a category called a <strong>part of speech</strong>. There are <strong>8 parts of speech</strong>.</p>

<h2>1. Noun</h2>
<p>A word that names a person, place, thing, or idea.</p>
<p><strong>Examples:</strong> dog, Mumbai, happiness, teacher, book</p>

<h2>2. Pronoun</h2>
<p>A word that replaces a noun.</p>
<p><strong>Examples:</strong> he, she, it, they, we, you, this, that</p>

<h2>3. Verb</h2>
<p>A word that shows action or state of being.</p>
<p><strong>Examples:</strong> run, eat, is, are, think, study</p>

<h2>4. Adjective</h2>
<p>A word that describes a noun.</p>
<p><strong>Examples:</strong> big, smart, beautiful, red, five</p>

<h2>5. Adverb</h2>
<p>A word that modifies a verb, adjective, or another adverb.</p>
<p><strong>Examples:</strong> quickly, very, always, never, silently</p>

<h2>6. Preposition</h2>
<p>A word that shows the relationship between a noun and another word.</p>
<p><strong>Examples:</strong> in, on, at, under, between, through</p>

<h2>7. Conjunction</h2>
<p>A word that connects words, phrases, or clauses.</p>
<p><strong>Examples:</strong> and, but, or, because, although</p>

<h2>8. Interjection</h2>
<p>A word that expresses emotion or surprise.</p>
<p><strong>Examples:</strong> Wow!, Oh!, Ouch!, Hurray!, Alas!</p>
    `,
    keyPoints: [
      'There are 8 parts of speech in English',
      'Nouns name things; Pronouns replace nouns',
      'Verbs show action; Adjectives describe nouns',
      'Adverbs modify verbs/adjectives; Prepositions show relationships',
      'Conjunctions connect; Interjections express emotions'
    ]
  },
  {
    id: 'eng-tenses',
    subject: 'English',
    topic: 'Tenses Overview',
    description: 'A clear overview of the three main tenses in English — Past, Present, and Future — with examples.',
    estimatedMinutes: 20,
    difficulty: 'medium',
    content: `
<h2>What Are Tenses?</h2>
<p><strong>Tense</strong> tells us when an action happened. There are three main tenses, each with four forms.</p>

<h2>Present Tense</h2>
<ul>
  <li><strong>Simple Present:</strong> I study every day.</li>
  <li><strong>Present Continuous:</strong> I am studying now.</li>
  <li><strong>Present Perfect:</strong> I have studied the chapter.</li>
  <li><strong>Present Perfect Continuous:</strong> I have been studying for 2 hours.</li>
</ul>

<h2>Past Tense</h2>
<ul>
  <li><strong>Simple Past:</strong> I studied yesterday.</li>
  <li><strong>Past Continuous:</strong> I was studying when he called.</li>
  <li><strong>Past Perfect:</strong> I had studied before the test.</li>
  <li><strong>Past Perfect Continuous:</strong> I had been studying for 3 hours before a break.</li>
</ul>

<h2>Future Tense</h2>
<ul>
  <li><strong>Simple Future:</strong> I will study tomorrow.</li>
  <li><strong>Future Continuous:</strong> I will be studying at 8 PM.</li>
  <li><strong>Future Perfect:</strong> I will have studied by then.</li>
  <li><strong>Future Perfect Continuous:</strong> I will have been studying for 5 hours by evening.</li>
</ul>

<h2>Quick Tip</h2>
<p>To identify a tense, ask two questions:</p>
<ol>
  <li><strong>When?</strong> (Past, Present, or Future)</li>
  <li><strong>What kind?</strong> (Simple, Continuous, Perfect, Perfect Continuous)</li>
</ol>
    `,
    keyPoints: [
      'There are 3 main tenses: Past, Present, Future',
      'Each tense has 4 forms: Simple, Continuous, Perfect, Perfect Continuous',
      'That makes 12 tenses in total in English',
      'Simple = basic action, Continuous = ongoing, Perfect = completed',
      'Look at helping verbs (is, was, will, have, had) to identify tenses'
    ]
  },
  {
    id: 'hist-indian-independence',
    subject: 'History',
    topic: 'Indian Independence Movement',
    description: 'Key events and leaders of the Indian freedom struggle from 1857 to 1947.',
    estimatedMinutes: 20,
    difficulty: 'medium',
    content: `
<h2>Background</h2>
<p>India was under <strong>British rule</strong> for nearly 200 years (1757–1947). The Indian independence movement was a series of events and efforts by Indian leaders and citizens to achieve freedom.</p>

<h2>Key Events</h2>

<h3>1857: First War of Independence</h3>
<p>Also called the <strong>Sepoy Mutiny</strong>, it was the first major uprising against British rule, led by soldiers and supported by kings and commoners. Though it failed, it planted the seeds of nationalism.</p>

<h3>1885: Formation of Indian National Congress (INC)</h3>
<p>The INC became the main political party fighting for India's rights and eventually independence.</p>

<h3>1919: Jallianwala Bagh Massacre</h3>
<p>British General Dyer ordered troops to fire on unarmed civilians in Amritsar. Hundreds were killed. This event shocked the nation and intensified the freedom struggle.</p>

<h3>1930: Salt March (Dandi March)</h3>
<p>Mahatma Gandhi led a 388-km march to make salt from seawater, defying the British salt tax. This was a key moment of <strong>civil disobedience</strong>.</p>

<h3>1942: Quit India Movement</h3>
<p>Gandhi launched the <strong>"Do or Die"</strong> movement, demanding the British leave India immediately. Mass protests followed across the country.</p>

<h3>1947: Independence</h3>
<p>On <strong>August 15, 1947</strong>, India finally gained independence. Jawaharlal Nehru became the first Prime Minister.</p>

<h2>Key Leaders</h2>
<ul>
  <li><strong>Mahatma Gandhi</strong> — Father of the Nation, led non-violent movements</li>
  <li><strong>Jawaharlal Nehru</strong> — First Prime Minister of India</li>
  <li><strong>Subhas Chandra Bose</strong> — Led the Indian National Army (INA)</li>
  <li><strong>Sardar Vallabhbhai Patel</strong> — United the princely states</li>
  <li><strong>Bhagat Singh</strong> — Revolutionary freedom fighter</li>
</ul>
    `,
    keyPoints: [
      'The freedom struggle lasted nearly 200 years (1757–1947)',
      '1857 revolt was the first major uprising against Britain',
      'Gandhi led non-violent movements: Salt March, Quit India',
      'India gained independence on August 15, 1947',
      'Key leaders: Gandhi, Nehru, Bose, Patel, Bhagat Singh'
    ]
  },
  {
    id: 'sci-human-body',
    subject: 'Science',
    topic: 'Human Body Systems',
    description: 'An overview of the major organ systems in the human body and their functions.',
    estimatedMinutes: 18,
    difficulty: 'easy',
    content: `
<h2>Our Amazing Body</h2>
<p>The human body is made up of several <strong>organ systems</strong>, each performing specific tasks to keep us alive and healthy.</p>

<h2>Major Systems</h2>

<h3>1. Circulatory System</h3>
<p><strong>Organs:</strong> Heart, blood vessels, blood</p>
<p><strong>Function:</strong> Pumps blood to carry oxygen and nutrients to all parts of the body.</p>

<h3>2. Respiratory System</h3>
<p><strong>Organs:</strong> Nose, trachea, lungs</p>
<p><strong>Function:</strong> Breathes in oxygen and breathes out carbon dioxide.</p>

<h3>3. Digestive System</h3>
<p><strong>Organs:</strong> Mouth, stomach, intestines, liver</p>
<p><strong>Function:</strong> Breaks down food into nutrients the body can use.</p>

<h3>4. Nervous System</h3>
<p><strong>Organs:</strong> Brain, spinal cord, nerves</p>
<p><strong>Function:</strong> Controls all body functions and responds to stimuli.</p>

<h3>5. Skeletal System</h3>
<p><strong>Organs:</strong> Bones (206 in adults), joints</p>
<p><strong>Function:</strong> Supports the body, protects organs, and allows movement.</p>

<h3>6. Muscular System</h3>
<p><strong>Organs:</strong> Muscles (over 600)</p>
<p><strong>Function:</strong> Enables movement, posture, and circulation.</p>

<h3>7. Excretory System</h3>
<p><strong>Organs:</strong> Kidneys, bladder, skin</p>
<p><strong>Function:</strong> Removes waste products from the body.</p>
    `,
    keyPoints: [
      'The human body has multiple organ systems working together',
      'Heart pumps blood (circulatory), lungs breathe (respiratory)',
      'Stomach digests food (digestive), brain controls everything (nervous)',
      'We have 206 bones and over 600 muscles',
      'Kidneys filter blood and remove waste (excretory)'
    ]
  },
  {
    id: 'math-geometry-shapes',
    subject: 'Math',
    topic: 'Area and Perimeter of Shapes',
    description: 'Learn formulas and methods to calculate the area and perimeter of common geometric shapes.',
    estimatedMinutes: 15,
    difficulty: 'easy',
    content: `
<h2>What Are Area and Perimeter?</h2>
<ul>
  <li><strong>Perimeter</strong> = the total distance around a shape (measured in cm, m, etc.)</li>
  <li><strong>Area</strong> = the space inside a shape (measured in cm², m², etc.)</li>
</ul>

<h2>Rectangle</h2>
<ul>
  <li><strong>Perimeter</strong> = 2 × (length + breadth)</li>
  <li><strong>Area</strong> = length × breadth</li>
</ul>
<p><strong>Example:</strong> Length = 8 cm, Breadth = 5 cm → Perimeter = 2(8+5) = 26 cm, Area = 8×5 = 40 cm²</p>

<h2>Square</h2>
<ul>
  <li><strong>Perimeter</strong> = 4 × side</li>
  <li><strong>Area</strong> = side × side = side²</li>
</ul>
<p><strong>Example:</strong> Side = 6 cm → Perimeter = 24 cm, Area = 36 cm²</p>

<h2>Triangle</h2>
<ul>
  <li><strong>Perimeter</strong> = side₁ + side₂ + side₃</li>
  <li><strong>Area</strong> = ½ × base × height</li>
</ul>
<p><strong>Example:</strong> Base = 10 cm, Height = 6 cm → Area = ½ × 10 × 6 = 30 cm²</p>

<h2>Circle</h2>
<ul>
  <li><strong>Circumference</strong> (perimeter) = 2πr</li>
  <li><strong>Area</strong> = πr²</li>
</ul>
<p><strong>Example:</strong> Radius = 7 cm → Circumference = 2 × 3.14 × 7 = 43.96 cm, Area = 3.14 × 49 = 153.86 cm²</p>
    `,
    keyPoints: [
      'Perimeter = distance around a shape; Area = space inside',
      'Rectangle: P = 2(l+b), A = l×b',
      'Square: P = 4s, A = s²',
      'Triangle: A = ½ × base × height',
      'Circle: C = 2πr, A = πr²'
    ]
  }
];

export function getLessonsForSubject(subject) {
  if (subject === 'All') return lessons;
  return lessons.filter(l => l.subject === subject);
}
