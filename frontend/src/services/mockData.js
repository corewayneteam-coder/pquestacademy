export const mockWorlds = [
  {
    id: 1, title: 'Python Basics', description: 'What is Python? Print, comments, strings, and numbers.', difficulty: 'Beginner', 
    status: 'unlocked', progress: 100, completedLevels: 7, totalLevels: 7, xp_reward: 500, coin_reward: 100,
    levels: [
      { id: 101, title: 'What is Python?', topic: 'Intro', type: 'True or False', status: 'completed', stars: 3 },
      { id: 102, title: 'The Print Statement', topic: 'Syntax', type: 'Output Guess', status: 'completed', stars: 3 },
      { id: 1, title: 'Variable Basics', description: 'What is a variable?', type: 'Quiz', status: 'completed', stars: 3 },
      { id: 2, title: 'String Theory', description: 'Text manipulation', type: 'Quiz', status: 'completed', stars: 2 },
      { id: 3, title: 'First Code Battle', description: 'Write your first Python program!', type: 'Coding Mission', status: 'completed', stars: 3, missionId: 1 },
      { id: 4, title: 'Variable Master', description: 'Code your variables', type: 'Coding Mission', status: 'unlocked', stars: 0, missionId: 2 }
    ]
  },
  {
    id: 2, title: 'Variables & Data', description: 'Variables, naming rules, data types, and input().', difficulty: 'Beginner', 
    status: 'unlocked', progress: 50, completedLevels: 2, totalLevels: 4, xp_reward: 600, coin_reward: 150,
    levels: [
      { id: 201, title: 'Creating Variables', topic: 'Variables', type: 'Fill in the Code', status: 'completed', stars: 2 },
      { id: 202, title: 'Naming Rules', topic: 'Variables', type: 'True or False', status: 'completed', stars: 3 },
      { id: 203, title: 'Data Types', topic: 'Variables', type: 'Match Concept', status: 'unlocked', stars: 0 },
      { id: 204, title: 'String Combiner', topic: 'Strings', type: 'Coding Mission', status: 'locked', stars: 0, missionId: 3 }
    ]
  },
  {
    id: 3, title: 'Math & Operators', description: 'Arithmetic, division, modulus, and math logic.', difficulty: 'Intermediate', 
    status: 'locked', progress: 0, completedLevels: 0, totalLevels: 4, xp_reward: 700, coin_reward: 200,
    levels: [
      { id: 301, title: 'Basic Operators', topic: 'Math', type: 'Quiz', status: 'locked', stars: 0 },
      { id: 302, title: 'The Math Vault', topic: 'Math', type: 'Coding Mission', status: 'locked', stars: 0, missionId: 4 },
      { id: 303, title: 'Division Rules', topic: 'Math', type: 'Output Guess', status: 'locked', stars: 0 },
      { id: 304, title: 'Operator Boss Fight', topic: 'Math', type: 'Boss Fight', status: 'locked', stars: 0 }
    ]
  },
  { id: 4, title: 'Conditions', description: 'Booleans, if, elif, else, and nested logic.', difficulty: 'Intermediate', status: 'locked', progress: 0, completedLevels: 0, totalLevels: 5, xp_reward: 750, coin_reward: 200, levels: [] },
  { id: 5, title: 'Loops', description: 'For loops, while loops, range(), break, and continue.', difficulty: 'Advanced', status: 'locked', progress: 0, completedLevels: 0, totalLevels: 6, xp_reward: 800, coin_reward: 250, levels: [] },
];

export const mockQuestions = [
  // Output Guess
  { id: 1, type: 'Output Guess', topic: 'Syntax', question: 'What is the output?', codeSnippet: 'print(5 + 3)', options: ['8', '53', '2', 'Error'], correct: '8', explanation: 'Python evaluates mathematical expressions inside print().' },
  { id: 2, type: 'Output Guess', topic: 'Strings', question: 'What is the output?', codeSnippet: 'print("Py" + "thon")', options: ['Py thon', 'Python', 'Error', 'Py+thon'], correct: 'Python', explanation: 'The + operator joins (concatenates) strings together.' },
  
  // Bug Fix
  { id: 4, type: 'Bug Fix Challenge', topic: 'Syntax', question: 'Fix the syntax error.', codeSnippet: 'pritn("Hello")', options: ['print("Hello")', 'print Hello', 'printf("Hello")', 'pritn("Hello")'], correct: 'print("Hello")', explanation: 'The built-in function to display text is spelled print.' },
  
  // Fill Code
  { id: 6, type: 'Fill in the Code', topic: 'Syntax', question: 'Complete the code to display text.', codeSnippet: '____("Hello World")', options: ['print', 'input', 'show', 'text'], correct: 'print', explanation: 'print() is used to send text to the console output.' },
  
  // Quiz
  { id: 8, type: 'Python Quiz Battle', topic: 'Syntax', question: 'Which symbol is used for comments in Python?', codeSnippet: null, options: ['#', '//', '<!-- -->', '*'], correct: '#', explanation: 'The # symbol marks the rest of the line as a comment.' },
  
  // True False
  { id: 10, type: 'True or False', topic: 'Syntax', question: 'Python strings must be inside quotes.', codeSnippet: null, options: ['True', 'False'], correct: 'True', explanation: 'Without quotes, Python assumes it is a variable name.' },
  
  // Predict Variable
  { id: 16, type: 'Predict the Variable', topic: 'Variables', question: 'What is the value of x?', codeSnippet: 'x = 10\nx = x + 5', options: ['10', '15', '5', 'Error'], correct: '15', explanation: 'Variables can be updated based on their previous values.' },
];

export const mockCodingMissions = [
  {
    id: 1,
    title: 'Hello World',
    objective: 'The simplest program in the universe. Command the computer to print "Hello World" to the screen exactly as shown.',
    initialCode: '# Write your code below\n\n',
    expectedOutput: 'Hello World',
    hints: ['Use the print() function', 'Don\'t forget the quotes!'],
    validationRules: ['print', 'Hello World']
  },
  {
    id: 2,
    title: 'Variable Master',
    objective: 'Create a variable named `player_health` and set its value to 100. Then print the variable.',
    initialCode: '# Create your variable below\n\n',
    expectedOutput: '100',
    hints: ['Variables are created like: name = value', 'Pass the variable name to print()'],
    validationRules: ['player_health', '=', '100', 'print']
  },
  {
    id: 3,
    title: 'String Combiner',
    objective: 'Create two variables: `first`="Super" and `second`="Hero". Combine them and print the result "SuperHero".',
    initialCode: 'first = "Super"\n# Add your code here\n',
    expectedOutput: 'SuperHero',
    hints: ['Use the + operator to join strings', 'print(first + second)'],
    validationRules: ['first', 'second', '+', 'print']
  },
  {
    id: 4,
    title: 'The Math Vault',
    objective: 'Unlock the vault! Calculate 45 multiplied by 12 and print the result.',
    initialCode: '# Calculate 45 * 12\n\n',
    expectedOutput: '540',
    hints: ['Use the * operator for multiplication'],
    validationRules: ['print', '*', '45', '12']
  }
];

export const mockDashboardData = {
  student: { name: 'Alex Student', rank: 'Python Scholar', avatar: '🎓' },
  stats: { level: 8, xp: 2450, coins: 650, streak: 12, accuracy: 92, completedLevels: 24 },
  dailyMissions: [
    { id: 1, title: 'Answer 5 questions', progress: 3, target: 5, reward: 50, claimed: false },
    { id: 2, title: 'Maintain 12-day streak', progress: 1, target: 1, reward: 100, claimed: false }
  ],
  recentBadges: [
    { id: 1, title: 'Variable Hero', icon: '📦' },
    { id: 2, title: 'Output Master', icon: '🖨️' }
  ],
  leaderboardPreview: [
    { rank: 1, name: 'Emma T.', xp: 4500, avatar: '👩‍🏫' },
    { rank: 2, name: 'Alex Student', xp: 2450, avatar: '🎓' },
    { rank: 3, name: 'Lucas M.', xp: 2100, avatar: '👦' }
  ],
  weakTopics: [
    { name: 'Strings', accuracy: 65 },
    { name: 'Conditions', accuracy: 70 }
  ]
};

const mockData = {
  worlds: mockWorlds,
  questions: mockQuestions,
  codingMissions: mockCodingMissions,
  dashboard: mockDashboardData,
  teacherDashboard: {
    totalStudents: 145,
    classProgress: 68,
    averageAccuracy: 84,
    activeAssignments: 3
  },
  adminDashboard: {
    totalSchools: 12,
    totalTeachers: 45,
    totalStudents: 1250,
    activeSubscriptions: 10
  }
};

export default mockData;
