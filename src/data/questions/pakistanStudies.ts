import type { Question } from '../../types'

// Pakistan Studies (10%): History & Culture, Economy, Geography.
// Facts verified against standard, well-established records.

export const PAKISTAN_STUDIES: Question[] = [
  // ── History & Culture ─────────────────────────────────────────────────────
  {
    id: 'pk-hc-1',
    section: 'pakistan-studies',
    subtopic: 'history-culture',
    difficulty: 'easy',
    question: 'On what date did Pakistan gain independence?',
    options: ['14 August 1947', '15 August 1947', '23 March 1940', '14 August 1948'],
    correctIndex: 0,
    explanation:
      'Pakistan became an independent state on 14 August 1947, the day before India, following the end of British rule in the subcontinent.',
  },
  {
    id: 'pk-hc-2',
    section: 'pakistan-studies',
    subtopic: 'history-culture',
    difficulty: 'easy',
    question: 'Who was the first Governor-General of Pakistan?',
    options: ['Liaquat Ali Khan', 'Muhammad Ali Jinnah', 'Khawaja Nazimuddin', 'Iskander Mirza'],
    correctIndex: 1,
    explanation:
      'Quaid-e-Azam Muhammad Ali Jinnah, founder of Pakistan, served as its first Governor-General from 1947 until his death in 1948.',
  },
  {
    id: 'pk-hc-3',
    section: 'pakistan-studies',
    subtopic: 'history-culture',
    difficulty: 'medium',
    question: 'Who was the first Prime Minister of Pakistan?',
    options: ['Muhammad Ali Jinnah', 'Liaquat Ali Khan', 'Khawaja Nazimuddin', 'Feroz Khan Noon'],
    correctIndex: 1,
    explanation:
      'Liaquat Ali Khan, a close associate of Jinnah, became Pakistan\'s first Prime Minister in 1947.',
  },
  {
    id: 'pk-hc-4',
    section: 'pakistan-studies',
    subtopic: 'history-culture',
    difficulty: 'medium',
    question: 'In which year was the Lahore Resolution (Pakistan Resolution) passed?',
    options: ['1930', '1940', '1946', '1947'],
    correctIndex: 1,
    explanation:
      'The Lahore Resolution was passed on 23 March 1940 at Minto Park (now Iqbal Park), Lahore, demanding separate states for Muslims of the subcontinent.',
  },
  {
    id: 'pk-hc-5',
    section: 'pakistan-studies',
    subtopic: 'history-culture',
    difficulty: 'medium',
    question: 'In which year was the All-India Muslim League founded?',
    options: ['1885', '1906', '1916', '1940'],
    correctIndex: 1,
    explanation:
      'The All-India Muslim League was founded in 1906 in Dhaka to safeguard the political rights of Muslims in British India.',
  },
  {
    id: 'pk-hc-6',
    section: 'pakistan-studies',
    subtopic: 'history-culture',
    difficulty: 'hard',
    question:
      'In his 1930 Allahabad Address, who first articulated the idea of a separate Muslim state in north-western India?',
    options: ['Muhammad Ali Jinnah', 'Allama Muhammad Iqbal', 'Sir Syed Ahmad Khan', 'Liaquat Ali Khan'],
    correctIndex: 1,
    explanation:
      'Allama Muhammad Iqbal, in his presidential address to the Muslim League at Allahabad in 1930, presented the concept of a consolidated Muslim state in the north-west of the subcontinent.',
  },
  {
    id: 'pk-hc-7',
    section: 'pakistan-studies',
    subtopic: 'history-culture',
    difficulty: 'hard',
    question: 'In which year was Pakistan\'s first constitution adopted, declaring it an Islamic Republic?',
    options: ['1947', '1956', '1962', '1973'],
    correctIndex: 1,
    explanation:
      'Pakistan\'s first constitution came into force in 1956, formally naming the country the "Islamic Republic of Pakistan." (The current constitution dates from 1973.)',
  },
  {
    id: 'pk-hc-8',
    section: 'pakistan-studies',
    subtopic: 'history-culture',
    difficulty: 'easy',
    question: 'Who is regarded as the national poet of Pakistan?',
    options: ['Faiz Ahmad Faiz', 'Allama Muhammad Iqbal', 'Mirza Ghalib', 'Ahmad Faraz'],
    correctIndex: 1,
    explanation:
      'Allama Muhammad Iqbal is the national poet of Pakistan, whose poetry inspired the Pakistan Movement.',
  },

  // ── Economy ───────────────────────────────────────────────────────────────
  {
    id: 'pk-ec-1',
    section: 'pakistan-studies',
    subtopic: 'economy',
    difficulty: 'easy',
    question: 'What is the official currency of Pakistan?',
    options: ['Rupee', 'Taka', 'Rial', 'Afghani'],
    correctIndex: 0,
    explanation: 'The official currency of Pakistan is the Pakistani Rupee (PKR).',
  },
  {
    id: 'pk-ec-2',
    section: 'pakistan-studies',
    subtopic: 'economy',
    difficulty: 'medium',
    question: 'In which year was the State Bank of Pakistan established?',
    options: ['1947', '1948', '1956', '1962'],
    correctIndex: 1,
    explanation:
      'The State Bank of Pakistan, the country\'s central bank, was inaugurated by Quaid-e-Azam on 1 July 1948.',
  },
  {
    id: 'pk-ec-3',
    section: 'pakistan-studies',
    subtopic: 'economy',
    difficulty: 'medium',
    question: 'Which category of goods constitutes the largest share of Pakistan\'s exports?',
    options: ['Textiles', 'Electronics', 'Petroleum', 'Automobiles'],
    correctIndex: 0,
    explanation:
      'Textiles and textile products are by far Pakistan\'s largest export category, reflecting its substantial cotton-based industry.',
  },
  {
    id: 'pk-ec-4',
    section: 'pakistan-studies',
    subtopic: 'economy',
    difficulty: 'medium',
    question: 'What is the duration of Pakistan\'s fiscal (financial) year?',
    options: [
      '1 January to 31 December',
      '1 July to 30 June',
      '1 April to 31 March',
      '1 October to 30 September',
    ],
    correctIndex: 1,
    explanation:
      'Pakistan\'s fiscal year runs from 1 July to 30 June of the following year.',
  },
  {
    id: 'pk-ec-5',
    section: 'pakistan-studies',
    subtopic: 'economy',
    difficulty: 'easy',
    question: 'CPEC, a major infrastructure programme in Pakistan, is a partnership with which country?',
    options: ['United States', 'China', 'Saudi Arabia', 'Turkey'],
    correctIndex: 1,
    explanation:
      'CPEC (China–Pakistan Economic Corridor) is a flagship investment and infrastructure programme between Pakistan and China.',
  },
  {
    id: 'pk-ec-6',
    section: 'pakistan-studies',
    subtopic: 'economy',
    difficulty: 'hard',
    question: 'Which sector contributes the largest share to Pakistan\'s GDP?',
    options: ['Agriculture', 'Manufacturing', 'Services', 'Mining'],
    correctIndex: 2,
    explanation:
      'The services sector contributes the largest share (over half) of Pakistan\'s GDP, ahead of agriculture and industry.',
  },
  {
    id: 'pk-ec-7',
    section: 'pakistan-studies',
    subtopic: 'economy',
    difficulty: 'medium',
    question: 'Which is the most important cash crop of Pakistan?',
    options: ['Wheat', 'Cotton', 'Rice', 'Sugarcane'],
    correctIndex: 1,
    explanation:
      'Cotton is Pakistan\'s principal cash crop and the backbone of its export-oriented textile industry. (Wheat is the main food crop.)',
  },
  {
    id: 'pk-ec-8',
    section: 'pakistan-studies',
    subtopic: 'economy',
    difficulty: 'hard',
    question:
      'The merger of the Karachi, Lahore and Islamabad stock exchanges in 2016 created which institution?',
    options: [
      'State Bank of Pakistan',
      'Pakistan Stock Exchange',
      'Securities Commission of Pakistan',
      'National Investment Trust',
    ],
    correctIndex: 1,
    explanation:
      'In 2016 the three exchanges merged to form the Pakistan Stock Exchange (PSX).',
  },

  // ── Geography ─────────────────────────────────────────────────────────────
  {
    id: 'pk-geo-1',
    section: 'pakistan-studies',
    subtopic: 'geography',
    difficulty: 'easy',
    question: 'What is the capital of Pakistan?',
    options: ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi'],
    correctIndex: 2,
    explanation:
      'Islamabad has been the capital of Pakistan since the 1960s, when it replaced Karachi.',
  },
  {
    id: 'pk-geo-2',
    section: 'pakistan-studies',
    subtopic: 'geography',
    difficulty: 'medium',
    question: 'Which is the largest province of Pakistan by area?',
    options: ['Punjab', 'Sindh', 'Khyber Pakhtunkhwa', 'Balochistan'],
    correctIndex: 3,
    explanation:
      'Balochistan is the largest province by area (about 44% of Pakistan), though it has the smallest population. (Punjab is the most populous.)',
  },
  {
    id: 'pk-geo-3',
    section: 'pakistan-studies',
    subtopic: 'geography',
    difficulty: 'medium',
    question: 'What is the highest mountain peak in Pakistan?',
    options: ['Nanga Parbat', 'K2', 'Tirich Mir', 'Rakaposhi'],
    correctIndex: 1,
    explanation:
      'K2 (8,611 m) in the Karakoram range is the highest peak in Pakistan and the second-highest mountain in the world.',
  },
  {
    id: 'pk-geo-4',
    section: 'pakistan-studies',
    subtopic: 'geography',
    difficulty: 'easy',
    question: 'Which is the longest river in Pakistan?',
    options: ['Chenab', 'Jhelum', 'Indus', 'Ravi'],
    correctIndex: 2,
    explanation:
      'The Indus is the longest river in Pakistan and the lifeline of its agriculture and irrigation system.',
  },
  {
    id: 'pk-geo-5',
    section: 'pakistan-studies',
    subtopic: 'geography',
    difficulty: 'easy',
    question: 'How many provinces does Pakistan have?',
    options: ['3', '4', '5', '6'],
    correctIndex: 1,
    explanation:
      'Pakistan has four provinces: Punjab, Sindh, Khyber Pakhtunkhwa and Balochistan.',
  },
  {
    id: 'pk-geo-6',
    section: 'pakistan-studies',
    subtopic: 'geography',
    difficulty: 'medium',
    question: 'The Khyber Pass connects Pakistan with which neighbouring country?',
    options: ['India', 'China', 'Iran', 'Afghanistan'],
    correctIndex: 3,
    explanation:
      'The historic Khyber Pass through the mountains links Pakistan with Afghanistan and has long been a major trade and invasion route.',
  },
  {
    id: 'pk-geo-7',
    section: 'pakistan-studies',
    subtopic: 'geography',
    difficulty: 'hard',
    question: 'Pakistan shares a land border with all of the following EXCEPT:',
    options: ['India', 'China', 'Afghanistan', 'Russia'],
    correctIndex: 3,
    explanation:
      'Pakistan borders India, China, Afghanistan and Iran. It does not share a border with Russia.',
  },
  {
    id: 'pk-geo-8',
    section: 'pakistan-studies',
    subtopic: 'geography',
    difficulty: 'easy',
    question: 'Which is the most populous city of Pakistan?',
    options: ['Lahore', 'Karachi', 'Faisalabad', 'Islamabad'],
    correctIndex: 1,
    explanation:
      'Karachi, the capital of Sindh and Pakistan\'s main seaport, is the country\'s largest and most populous city.',
  },
]
