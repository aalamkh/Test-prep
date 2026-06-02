import type { Question } from '../../types'

// General Knowledge (40%): Analytical Reasoning, Computers & AI, World Affairs, Science.
// All facts checked for accuracy; reasoning items have worked explanations.

export const GENERAL_KNOWLEDGE: Question[] = [
  // ── Analytical Reasoning ──────────────────────────────────────────────────
  {
    id: 'gk-ar-1',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'medium',
    question: 'Find the next number in the series: 2, 6, 12, 20, 30, ?',
    options: ['40', '42', '44', '46'],
    correctIndex: 1,
    explanation:
      'The differences between terms are 4, 6, 8, 10 — increasing by 2 each time. The next difference is 12, so 30 + 12 = 42.',
  },
  {
    id: 'gk-ar-2',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'medium',
    question:
      'If FRIEND is coded as HTKGPF, how is CANDLE coded in the same scheme?',
    options: ['ECPFNG', 'DBPENF', 'ECQGNF', 'FDPGNH'],
    correctIndex: 0,
    explanation:
      'Each letter is shifted forward by 2 places. C→E, A→C, N→P, D→F, L→N, E→G gives ECPFNG (just as F→H, R→T, I→K, E→G, N→P, D→F gives HTKGPF).',
  },
  {
    id: 'gk-ar-3',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'hard',
    question:
      "Pointing to a photograph, a man said, 'I have no brother or sister, but that man's father is my father's son.' Whose photograph is it?",
    options: ['His own', 'His son', 'His father', 'His nephew'],
    correctIndex: 1,
    explanation:
      "Since the man has no brothers, 'my father's son' must be the man himself. So 'that man's father is myself' — the photograph is of his son.",
  },
  {
    id: 'gk-ar-4',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'easy',
    question:
      'Statements: All cats are animals. All animals are living things. Which conclusion necessarily follows?',
    options: [
      'All living things are cats',
      'All cats are living things',
      'Some animals are not living things',
      'No cat is a living thing',
    ],
    correctIndex: 1,
    explanation:
      'Chaining the two universal statements: cats ⊆ animals ⊆ living things, therefore all cats are living things. The other options reverse or contradict the premises.',
  },
  {
    id: 'gk-ar-5',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'medium',
    question:
      'A man walks 3 km north, then turns right and walks 4 km. How far is he from his starting point?',
    options: ['1 km', '5 km', '7 km', '12 km'],
    correctIndex: 1,
    explanation:
      'North then east form two sides of a right triangle (3 and 4). The straight-line distance is the hypotenuse: √(3² + 4²) = √25 = 5 km.',
  },
  {
    id: 'gk-ar-6',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'medium',
    question: 'Find the next term: 3, 7, 15, 31, 63, ?',
    options: ['95', '111', '127', '128'],
    correctIndex: 2,
    explanation:
      'Each term follows the rule ×2 + 1: 3→7, 7→15, 15→31, 31→63. So 63 × 2 + 1 = 127.',
  },
  {
    id: 'gk-ar-7',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'easy',
    question: 'Choose the odd one out: 3, 5, 7, 9, 11',
    options: ['3', '7', '9', '11'],
    correctIndex: 2,
    explanation:
      '3, 5, 7 and 11 are prime numbers. 9 = 3 × 3 is composite, making it the odd one out.',
  },
  {
    id: 'gk-ar-8',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'hard',
    question:
      'In a row of students facing north, Ali is 7th from the left and 18th from the right. How many students are in the row?',
    options: ['23', '24', '25', '26'],
    correctIndex: 1,
    explanation:
      "Total = (position from left) + (position from right) − 1 = 7 + 18 − 1 = 24. We subtract 1 because Ali is counted in both directions.",
  },

  // ── Computers & AI ────────────────────────────────────────────────────────
  {
    id: 'gk-cs-1',
    section: 'general-knowledge',
    subtopic: 'computers-ai',
    difficulty: 'easy',
    question: 'What does the abbreviation CPU stand for?',
    options: [
      'Central Processing Unit',
      'Computer Personal Unit',
      'Central Program Utility',
      'Core Processing Unit',
    ],
    correctIndex: 0,
    explanation:
      'The CPU (Central Processing Unit) is the primary component that executes instructions and performs the calculations that run a program.',
  },
  {
    id: 'gk-cs-2',
    section: 'general-knowledge',
    subtopic: 'computers-ai',
    difficulty: 'easy',
    question: 'How many bits are there in one byte?',
    options: ['4', '8', '16', '32'],
    correctIndex: 1,
    explanation: 'One byte consists of 8 bits, which can represent 256 (2⁸) distinct values.',
  },
  {
    id: 'gk-cs-3',
    section: 'general-knowledge',
    subtopic: 'computers-ai',
    difficulty: 'medium',
    question: 'Which type of memory is volatile, losing its contents when power is off?',
    options: ['ROM', 'Hard disk', 'RAM', 'Flash drive'],
    correctIndex: 2,
    explanation:
      'RAM (Random Access Memory) is volatile working memory; its contents are erased when the computer is powered down. ROM and storage devices retain data.',
  },
  {
    id: 'gk-cs-4',
    section: 'general-knowledge',
    subtopic: 'computers-ai',
    difficulty: 'medium',
    question: 'Who is widely regarded as the "Father of the Computer"?',
    options: ['Alan Turing', 'Charles Babbage', 'John von Neumann', 'Bill Gates'],
    correctIndex: 1,
    explanation:
      'Charles Babbage conceived the Analytical Engine, a programmable mechanical computer, in the 19th century, earning him the title "Father of the Computer".',
  },
  {
    id: 'gk-cs-5',
    section: 'general-knowledge',
    subtopic: 'computers-ai',
    difficulty: 'medium',
    question: 'Machine Learning is best described as:',
    options: [
      'A type of computer hardware',
      'A subset of Artificial Intelligence in which systems learn from data',
      'A programming language',
      'A computer network protocol',
    ],
    correctIndex: 1,
    explanation:
      'Machine Learning is a subfield of Artificial Intelligence where algorithms improve their performance on a task by learning patterns from data rather than following explicitly coded rules.',
  },
  {
    id: 'gk-cs-6',
    section: 'general-knowledge',
    subtopic: 'computers-ai',
    difficulty: 'hard',
    question:
      'The test proposed to judge whether a machine can exhibit intelligent behaviour indistinguishable from a human is called the:',
    options: ['Boolean Test', 'Turing Test', 'Babbage Test', 'Logic Test'],
    correctIndex: 1,
    explanation:
      'The Turing Test, proposed by Alan Turing in 1950, evaluates a machine\'s ability to produce responses indistinguishable from those of a human.',
  },
  {
    id: 'gk-cs-7',
    section: 'general-knowledge',
    subtopic: 'computers-ai',
    difficulty: 'easy',
    question: 'What does "HTTP" stand for?',
    options: [
      'HyperText Transfer Protocol',
      'High Transfer Text Protocol',
      'HyperText Transmission Process',
      'Home Tool Transfer Protocol',
    ],
    correctIndex: 0,
    explanation:
      'HTTP stands for HyperText Transfer Protocol, the foundational protocol used to transfer web pages and data on the World Wide Web.',
  },
  {
    id: 'gk-cs-8',
    section: 'general-knowledge',
    subtopic: 'computers-ai',
    difficulty: 'hard',
    question: 'The binary number 1011 is equal to which decimal number?',
    options: ['9', '11', '13', '15'],
    correctIndex: 1,
    explanation:
      'Reading place values from the right: 1×8 + 0×4 + 1×2 + 1×1 = 8 + 0 + 2 + 1 = 11.',
  },

  // ── World Affairs ─────────────────────────────────────────────────────────
  {
    id: 'gk-wa-1',
    section: 'general-knowledge',
    subtopic: 'world-affairs',
    difficulty: 'easy',
    question: 'Where is the headquarters of the United Nations located?',
    options: ['Geneva', 'New York City', 'Paris', 'Vienna'],
    correctIndex: 1,
    explanation:
      'The UN headquarters is in New York City, USA. (Geneva hosts a major UN office, but the official headquarters is in New York.)',
  },
  {
    id: 'gk-wa-2',
    section: 'general-knowledge',
    subtopic: 'world-affairs',
    difficulty: 'medium',
    question: 'How many permanent members does the UN Security Council have?',
    options: ['4', '5', '10', '15'],
    correctIndex: 1,
    explanation:
      'The UN Security Council has 5 permanent members with veto power: the United States, United Kingdom, France, Russia and China.',
  },
  {
    id: 'gk-wa-3',
    section: 'general-knowledge',
    subtopic: 'world-affairs',
    difficulty: 'medium',
    question: 'In which city is the headquarters of the Organisation of Islamic Cooperation (OIC)?',
    options: ['Riyadh', 'Jeddah', 'Mecca', 'Istanbul'],
    correctIndex: 1,
    explanation:
      'The OIC, the second-largest intergovernmental organisation after the UN, is headquartered in Jeddah, Saudi Arabia.',
  },
  {
    id: 'gk-wa-4',
    section: 'general-knowledge',
    subtopic: 'world-affairs',
    difficulty: 'easy',
    question: 'In which year was the United Nations founded?',
    options: ['1919', '1945', '1948', '1950'],
    correctIndex: 1,
    explanation:
      'The United Nations was established on 24 October 1945, after the Second World War, succeeding the League of Nations.',
  },
  {
    id: 'gk-wa-5',
    section: 'general-knowledge',
    subtopic: 'world-affairs',
    difficulty: 'medium',
    question: 'The International Court of Justice (ICJ) is located in which city?',
    options: ['Geneva', 'Brussels', 'The Hague', 'Vienna'],
    correctIndex: 2,
    explanation:
      'The ICJ, the principal judicial organ of the UN, sits in the Peace Palace in The Hague, Netherlands.',
  },
  {
    id: 'gk-wa-6',
    section: 'general-knowledge',
    subtopic: 'world-affairs',
    difficulty: 'medium',
    question: 'SAARC is a regional organisation of which region, and where is it headquartered?',
    options: [
      'Southeast Asia — Jakarta',
      'South Asia — Kathmandu',
      'Middle East — Riyadh',
      'Africa — Addis Ababa',
    ],
    correctIndex: 1,
    explanation:
      'SAARC (South Asian Association for Regional Cooperation) was founded in 1985 and is headquartered in Kathmandu, Nepal. Pakistan is a founding member.',
  },
  {
    id: 'gk-wa-7',
    section: 'general-knowledge',
    subtopic: 'world-affairs',
    difficulty: 'hard',
    question: 'The headquarters of NATO is located in which city?',
    options: ['Washington D.C.', 'Brussels', 'London', 'Paris'],
    correctIndex: 1,
    explanation:
      'NATO (North Atlantic Treaty Organization), formed in 1949, has its headquarters in Brussels, Belgium.',
  },
  {
    id: 'gk-wa-8',
    section: 'general-knowledge',
    subtopic: 'world-affairs',
    difficulty: 'easy',
    question: 'The World Health Organization (WHO) is headquartered in which city?',
    options: ['New York', 'Geneva', 'Rome', 'Vienna'],
    correctIndex: 1,
    explanation:
      'The WHO, a specialised agency of the UN responsible for international public health, is headquartered in Geneva, Switzerland.',
  },

  // ── Science ───────────────────────────────────────────────────────────────
  {
    id: 'gk-sci-1',
    section: 'general-knowledge',
    subtopic: 'science',
    difficulty: 'easy',
    question: 'What is the chemical formula of water?',
    options: ['CO₂', 'H₂O', 'O₂', 'NaCl'],
    correctIndex: 1,
    explanation:
      'Water is H₂O — two hydrogen atoms covalently bonded to one oxygen atom.',
  },
  {
    id: 'gk-sci-2',
    section: 'general-knowledge',
    subtopic: 'science',
    difficulty: 'easy',
    question: 'How many bones are there in the adult human body?',
    options: ['198', '206', '212', '226'],
    correctIndex: 1,
    explanation:
      'An adult human skeleton has 206 bones. Infants are born with around 270, many of which fuse during growth.',
  },
  {
    id: 'gk-sci-3',
    section: 'general-knowledge',
    subtopic: 'science',
    difficulty: 'medium',
    question: 'Which gas do plants primarily absorb from the atmosphere during photosynthesis?',
    options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
    correctIndex: 2,
    explanation:
      'During photosynthesis, plants absorb carbon dioxide (CO₂) and release oxygen, using sunlight to produce glucose.',
  },
  {
    id: 'gk-sci-4',
    section: 'general-knowledge',
    subtopic: 'science',
    difficulty: 'medium',
    question: 'The approximate speed of light in a vacuum is:',
    options: [
      '3 × 10⁵ km/s',
      '3 × 10⁸ m/s',
      '3 × 10⁶ m/s',
      '3 × 10¹⁰ m/s',
    ],
    correctIndex: 1,
    explanation:
      'Light travels at approximately 3 × 10⁸ metres per second (about 300,000 km/s) in a vacuum.',
  },
  {
    id: 'gk-sci-5',
    section: 'general-knowledge',
    subtopic: 'science',
    difficulty: 'medium',
    question: "According to Newton's second law of motion, force equals:",
    options: [
      'mass ÷ acceleration',
      'mass × acceleration',
      'mass × velocity',
      'mass ÷ velocity',
    ],
    correctIndex: 1,
    explanation:
      "Newton's second law states F = ma: the net force on an object equals its mass multiplied by its acceleration.",
  },
  {
    id: 'gk-sci-6',
    section: 'general-knowledge',
    subtopic: 'science',
    difficulty: 'easy',
    question: 'Which is the largest planet in our solar system?',
    options: ['Saturn', 'Jupiter', 'Neptune', 'Earth'],
    correctIndex: 1,
    explanation:
      'Jupiter is the largest planet in the solar system, with a mass greater than all the other planets combined.',
  },
  {
    id: 'gk-sci-7',
    section: 'general-knowledge',
    subtopic: 'science',
    difficulty: 'hard',
    question: 'On the pH scale, a solution with a pH of 7 is considered:',
    options: ['Strongly acidic', 'Weakly acidic', 'Neutral', 'Basic (alkaline)'],
    correctIndex: 2,
    explanation:
      'A pH of 7 is neutral (pure water). Values below 7 are acidic and values above 7 are basic (alkaline).',
  },
  {
    id: 'gk-sci-8',
    section: 'general-knowledge',
    subtopic: 'science',
    difficulty: 'medium',
    question: 'Which part of the human cell is known as the "powerhouse of the cell"?',
    options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi apparatus'],
    correctIndex: 2,
    explanation:
      'Mitochondria generate most of the cell\'s ATP (energy) through respiration, earning the nickname "powerhouse of the cell".',
  },

  // ── Analytical Reasoning (additional, for full-length mock coverage) ───────
  {
    id: 'gk-ar-9',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'easy',
    question: 'Find the next number in the series: 1, 4, 9, 16, 25, ?',
    options: ['30', '32', '36', '49'],
    correctIndex: 2,
    explanation: 'These are perfect squares: 1², 2², 3², 4², 5². The next is 6² = 36.',
  },
  {
    id: 'gk-ar-10',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'medium',
    question:
      'If TEACHER is coded as VGCEJGT, how is STUDENT coded in the same scheme?',
    options: ['UVWFGPV', 'UWVFGPV', 'TVWFGPV', 'UVWGFPV'],
    correctIndex: 0,
    explanation:
      'Each letter shifts forward by 2. S→U, T→V, U→W, D→F, E→G, N→P, T→V gives UVWFGPV.',
  },
  {
    id: 'gk-ar-11',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'easy',
    question: 'Pen is to Write as Knife is to:',
    options: ['Sharp', 'Cut', 'Metal', 'Kitchen'],
    correctIndex: 1,
    explanation:
      'A pen is used to write; analogously, a knife is used to cut. The relationship is tool-to-function.',
  },
  {
    id: 'gk-ar-12',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'easy',
    question: 'Choose the odd one out: Dog, Cat, Lion, Cow, Horse',
    options: ['Dog', 'Lion', 'Cow', 'Horse'],
    correctIndex: 1,
    explanation:
      'Dog, cat, cow and horse are domestic animals, whereas the lion is a wild animal — making it the odd one out.',
  },
  {
    id: 'gk-ar-13',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'medium',
    question: 'A person facing east turns 90° clockwise. Which direction are they now facing?',
    options: ['North', 'South', 'West', 'East'],
    correctIndex: 1,
    explanation:
      'Turning 90° clockwise from east points you toward the south (east → south → west → north going clockwise).',
  },
  {
    id: 'gk-ar-14',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'easy',
    question: 'Find the next term: 5, 10, 20, 40, ?',
    options: ['60', '70', '80', '100'],
    correctIndex: 2,
    explanation: 'Each term is double the previous one: 40 × 2 = 80.',
  },
  {
    id: 'gk-ar-15',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'hard',
    question: 'Find the next letter in the series: B, D, G, K, ?',
    options: ['N', 'O', 'P', 'Q'],
    correctIndex: 2,
    explanation:
      'The gaps grow by one each step: B(+2)D(+3)G(+4)K(+5)→P. K is the 11th letter; 11 + 5 = 16, the 16th letter is P.',
  },
  {
    id: 'gk-ar-16',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    difficulty: 'hard',
    question:
      'Statements: Some pens are books. All books are papers. Which conclusion follows?',
    options: [
      'All pens are papers',
      'Some pens are papers',
      'No pen is a paper',
      'All papers are pens',
    ],
    correctIndex: 1,
    explanation:
      'The pens that are books must also be papers (since all books are papers). Therefore "some pens are papers" necessarily follows.',
  },

  // ── Computers & AI (additional) ───────────────────────────────────────────
  {
    id: 'gk-cs-9',
    section: 'general-knowledge',
    subtopic: 'computers-ai',
    difficulty: 'easy',
    question: 'What does "URL" stand for?',
    options: [
      'Universal Resource Link',
      'Uniform Resource Locator',
      'Unified Reference Locator',
      'Universal Reference Link',
    ],
    correctIndex: 1,
    explanation:
      'URL stands for Uniform Resource Locator — the address used to access a resource on the web.',
  },
  {
    id: 'gk-cs-10',
    section: 'general-knowledge',
    subtopic: 'computers-ai',
    difficulty: 'medium',
    question: 'The first generation of computers primarily used which technology?',
    options: ['Transistors', 'Vacuum tubes', 'Integrated circuits', 'Microprocessors'],
    correctIndex: 1,
    explanation:
      'First-generation computers (1940s–1950s) used vacuum tubes. Transistors, integrated circuits and microprocessors defined later generations.',
  },

  // ── World Affairs (additional) ────────────────────────────────────────────
  {
    id: 'gk-wa-9',
    section: 'general-knowledge',
    subtopic: 'world-affairs',
    difficulty: 'easy',
    question: 'What is the currency of the United Kingdom?',
    options: ['Euro', 'Dollar', 'Pound Sterling', 'Franc'],
    correctIndex: 2,
    explanation: 'The official currency of the United Kingdom is the Pound Sterling (£).',
  },
  {
    id: 'gk-wa-10',
    section: 'general-knowledge',
    subtopic: 'world-affairs',
    difficulty: 'medium',
    question: 'The Suez Canal connects the Mediterranean Sea to which body of water?',
    options: ['The Black Sea', 'The Red Sea', 'The Caspian Sea', 'The Arabian Sea'],
    correctIndex: 1,
    explanation:
      'The Suez Canal in Egypt links the Mediterranean Sea to the Red Sea, providing a vital shipping route between Europe and Asia.',
  },

  // ── Science (additional) ──────────────────────────────────────────────────
  {
    id: 'gk-sci-9',
    section: 'general-knowledge',
    subtopic: 'science',
    difficulty: 'easy',
    question: 'Which vitamin is produced by the human body when the skin is exposed to sunlight?',
    options: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'],
    correctIndex: 2,
    explanation:
      'Exposure to sunlight (ultraviolet B) enables the skin to synthesise Vitamin D, important for bone health.',
  },
  {
    id: 'gk-sci-10',
    section: 'general-knowledge',
    subtopic: 'science',
    difficulty: 'medium',
    question: 'What is the chemical symbol for gold?',
    options: ['Go', 'Gd', 'Au', 'Ag'],
    correctIndex: 2,
    explanation:
      'The chemical symbol for gold is Au, from its Latin name "aurum". (Ag is silver.)',
  },
]
