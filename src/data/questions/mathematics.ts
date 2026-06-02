import type { Question } from '../../types'

// Mathematics (10%): Word Problems, Probability/Statistics, Discrete Math.
// Every numerical answer is worked out in the explanation.

export const MATHEMATICS: Question[] = [
  // ── Word Problems ─────────────────────────────────────────────────────────
  {
    id: 'ma-wp-1',
    section: 'mathematics',
    subtopic: 'word-problems',
    difficulty: 'easy',
    question: 'A train travels 240 km in 3 hours. What is its average speed?',
    options: ['60 km/h', '70 km/h', '80 km/h', '90 km/h'],
    correctIndex: 2,
    explanation: 'Speed = distance ÷ time = 240 ÷ 3 = 80 km/h.',
  },
  {
    id: 'ma-wp-2',
    section: 'mathematics',
    subtopic: 'word-problems',
    difficulty: 'medium',
    question: 'If 5 workers build a wall in 12 days, how long will 10 workers take, working at the same rate?',
    options: ['4 days', '6 days', '8 days', '24 days'],
    correctIndex: 1,
    explanation:
      'The job is 5 × 12 = 60 worker-days. With 10 workers: 60 ÷ 10 = 6 days. (More workers means less time — an inverse proportion.)',
  },
  {
    id: 'ma-wp-3',
    section: 'mathematics',
    subtopic: 'word-problems',
    difficulty: 'medium',
    question: 'After a 20% discount, a shirt costs Rs. 1,200. What was its original price?',
    options: ['Rs. 1,440', 'Rs. 1,500', 'Rs. 1,520', 'Rs. 1,600'],
    correctIndex: 1,
    explanation:
      'A 20% discount means the price paid is 80% of the original. Original = 1200 ÷ 0.80 = Rs. 1,500.',
  },
  {
    id: 'ma-wp-4',
    section: 'mathematics',
    subtopic: 'word-problems',
    difficulty: 'easy',
    question: 'An amount of Rs. 600 is divided in the ratio 2 : 3. What is the larger share?',
    options: ['Rs. 240', 'Rs. 300', 'Rs. 360', 'Rs. 400'],
    correctIndex: 2,
    explanation:
      'Total parts = 2 + 3 = 5, so each part = 600 ÷ 5 = 120. The larger share is 3 × 120 = Rs. 360.',
  },
  {
    id: 'ma-wp-5',
    section: 'mathematics',
    subtopic: 'word-problems',
    difficulty: 'hard',
    question:
      'A is three times as old as B. In 10 years, A will be twice as old as B. What is A\'s present age?',
    options: ['20 years', '30 years', '40 years', '45 years'],
    correctIndex: 1,
    explanation:
      'Let B = x, so A = 3x. In 10 years: 3x + 10 = 2(x + 10) → 3x + 10 = 2x + 20 → x = 10. So B = 10 and A = 3 × 10 = 30 years.',
  },
  {
    id: 'ma-wp-6',
    section: 'mathematics',
    subtopic: 'word-problems',
    difficulty: 'medium',
    question:
      'A shopkeeper buys an item for Rs. 500 and sells it for Rs. 600. What is the profit percentage?',
    options: ['10%', '16.7%', '20%', '25%'],
    correctIndex: 2,
    explanation:
      'Profit = 600 − 500 = 100. Profit % = (100 ÷ 500) × 100 = 20%.',
  },
  {
    id: 'ma-wp-7',
    section: 'mathematics',
    subtopic: 'word-problems',
    difficulty: 'medium',
    question:
      'Find the simple interest on Rs. 10,000 at 8% per annum for 2 years.',
    options: ['Rs. 800', 'Rs. 1,600', 'Rs. 1,800', 'Rs. 2,000'],
    correctIndex: 1,
    explanation:
      'Simple Interest = (P × R × T) ÷ 100 = (10000 × 8 × 2) ÷ 100 = Rs. 1,600.',
  },
  {
    id: 'ma-wp-8',
    section: 'mathematics',
    subtopic: 'word-problems',
    difficulty: 'hard',
    question:
      'The average of five numbers is 20. If one number, 30, is removed, what is the average of the remaining four?',
    options: ['16.5', '17.5', '18', '19'],
    correctIndex: 1,
    explanation:
      'Sum of five numbers = 5 × 20 = 100. After removing 30: 100 − 30 = 70. New average = 70 ÷ 4 = 17.5.',
  },

  // ── Probability / Statistics ──────────────────────────────────────────────
  {
    id: 'ma-ps-1',
    section: 'mathematics',
    subtopic: 'probability-statistics',
    difficulty: 'easy',
    question: 'A fair six-sided die is rolled once. What is the probability of getting an even number?',
    options: ['1/6', '1/3', '1/2', '2/3'],
    correctIndex: 2,
    explanation:
      'The even outcomes are 2, 4 and 6 — that is 3 of the 6 faces. Probability = 3/6 = 1/2.',
  },
  {
    id: 'ma-ps-2',
    section: 'mathematics',
    subtopic: 'probability-statistics',
    difficulty: 'medium',
    question: 'A fair coin is tossed twice. What is the probability of getting two heads?',
    options: ['1/2', '1/3', '1/4', '1/8'],
    correctIndex: 2,
    explanation:
      'The outcomes are HH, HT, TH, TT (4 equally likely). Only HH is favourable, so the probability is 1/4.',
  },
  {
    id: 'ma-ps-3',
    section: 'mathematics',
    subtopic: 'probability-statistics',
    difficulty: 'medium',
    question: 'One card is drawn from a standard 52-card deck. What is the probability that it is a king?',
    options: ['1/13', '1/26', '1/52', '4/13'],
    correctIndex: 0,
    explanation: 'There are 4 kings in 52 cards: 4/52 = 1/13.',
  },
  {
    id: 'ma-ps-4',
    section: 'mathematics',
    subtopic: 'probability-statistics',
    difficulty: 'easy',
    question: 'What is the mean (average) of the numbers 4, 8, 6, 10, 2?',
    options: ['5', '6', '7', '8'],
    correctIndex: 1,
    explanation: 'Sum = 4 + 8 + 6 + 10 + 2 = 30. Mean = 30 ÷ 5 = 6.',
  },
  {
    id: 'ma-ps-5',
    section: 'mathematics',
    subtopic: 'probability-statistics',
    difficulty: 'medium',
    question: 'Find the median of the data set: 3, 7, 9, 5, 11.',
    options: ['5', '7', '9', '11'],
    correctIndex: 1,
    explanation:
      'Arrange in order: 3, 5, 7, 9, 11. The middle (third) value is 7, which is the median.',
  },
  {
    id: 'ma-ps-6',
    section: 'mathematics',
    subtopic: 'probability-statistics',
    difficulty: 'easy',
    question: 'Find the mode of the data set: 2, 3, 3, 5, 7, 3, 8.',
    options: ['2', '3', '5', '7'],
    correctIndex: 1,
    explanation: 'The mode is the most frequent value. 3 appears three times, more than any other number.',
  },
  {
    id: 'ma-ps-7',
    section: 'mathematics',
    subtopic: 'probability-statistics',
    difficulty: 'hard',
    question: 'Two fair dice are rolled. What is the probability that the sum is 7?',
    options: ['1/6', '1/8', '5/36', '7/36'],
    correctIndex: 0,
    explanation:
      'Sums of 7 occur as (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) — 6 outcomes out of 36. Probability = 6/36 = 1/6.',
  },
  {
    id: 'ma-ps-8',
    section: 'mathematics',
    subtopic: 'probability-statistics',
    difficulty: 'medium',
    question: 'A bag contains 3 red and 2 blue balls. One ball is drawn at random. What is the probability it is red?',
    options: ['2/5', '3/5', '1/2', '3/2'],
    correctIndex: 1,
    explanation: 'There are 3 red balls out of 5 total: probability = 3/5.',
  },

  // ── Discrete Math ─────────────────────────────────────────────────────────
  {
    id: 'ma-dm-1',
    section: 'mathematics',
    subtopic: 'discrete-math',
    difficulty: 'easy',
    question: 'In how many ways can the letters of the word "CAT" be arranged?',
    options: ['3', '6', '9', '27'],
    correctIndex: 1,
    explanation: 'Three distinct letters can be arranged in 3! = 3 × 2 × 1 = 6 ways.',
  },
  {
    id: 'ma-dm-2',
    section: 'mathematics',
    subtopic: 'discrete-math',
    difficulty: 'medium',
    question: 'How many subsets does a set with 3 elements have?',
    options: ['3', '6', '8', '9'],
    correctIndex: 2,
    explanation:
      'A set of n elements has 2ⁿ subsets (including the empty set and the set itself). Here 2³ = 8.',
  },
  {
    id: 'ma-dm-3',
    section: 'mathematics',
    subtopic: 'discrete-math',
    difficulty: 'medium',
    question: 'In how many ways can 2 students be chosen from a group of 5 (order does not matter)?',
    options: ['10', '15', '20', '25'],
    correctIndex: 0,
    explanation:
      'This is a combination: C(5,2) = (5 × 4) ÷ (2 × 1) = 10.',
  },
  {
    id: 'ma-dm-4',
    section: 'mathematics',
    subtopic: 'discrete-math',
    difficulty: 'hard',
    question:
      'In a class of 30 students, 18 like tea and 15 like coffee. If every student likes at least one, how many like both?',
    options: ['2', '3', '5', '7'],
    correctIndex: 1,
    explanation:
      'By inclusion–exclusion: |Both| = |Tea| + |Coffee| − |Total| = 18 + 15 − 30 = 3.',
  },
  {
    id: 'ma-dm-5',
    section: 'mathematics',
    subtopic: 'discrete-math',
    difficulty: 'medium',
    question: 'How many three-digit numbers can be formed from the digits 1–5 without repetition?',
    options: ['15', '60', '100', '125'],
    correctIndex: 1,
    explanation:
      'Choices: 5 for the first digit, 4 for the second, 3 for the third = 5 × 4 × 3 = 60.',
  },
  {
    id: 'ma-dm-6',
    section: 'mathematics',
    subtopic: 'discrete-math',
    difficulty: 'hard',
    question: 'How many diagonals does a hexagon (6-sided polygon) have?',
    options: ['6', '9', '12', '15'],
    correctIndex: 1,
    explanation:
      'Diagonals of an n-gon = n(n − 3) ÷ 2 = 6 × 3 ÷ 2 = 9.',
  },
  {
    id: 'ma-dm-7',
    section: 'mathematics',
    subtopic: 'discrete-math',
    difficulty: 'easy',
    question: 'What is the sum of the first 10 natural numbers (1 + 2 + … + 10)?',
    options: ['45', '50', '55', '100'],
    correctIndex: 2,
    explanation: 'Using n(n + 1) ÷ 2 = 10 × 11 ÷ 2 = 55.',
  },
  {
    id: 'ma-dm-8',
    section: 'mathematics',
    subtopic: 'discrete-math',
    difficulty: 'medium',
    question: 'What is the logical negation of the statement "All birds can fly"?',
    options: [
      'No birds can fly',
      'Some birds cannot fly',
      'All birds cannot fly',
      'Some birds can fly',
    ],
    correctIndex: 1,
    explanation:
      'The negation of a universal claim ("all … can") is an existential one: "at least one bird cannot fly," i.e. "some birds cannot fly."',
  },
]
