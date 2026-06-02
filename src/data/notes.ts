import type { Note } from '../types'

// ───────────────────────────────────────────────────────────────────────────
// Study library — one concise, exam-focused note per subtopic, written in
// advanced English. Every string here is rendered through <SmartText>, so the
// deliberately elevated vocabulary doubles as tap-to-define practice.
// ───────────────────────────────────────────────────────────────────────────

export const NOTES: Note[] = [
  // ── General Knowledge ─────────────────────────────────────────────────────
  {
    id: 'note-analytical-reasoning',
    section: 'general-knowledge',
    subtopic: 'analytical-reasoning',
    title: 'Analytical Reasoning',
    summary: 'Deduce what must be true, scrutinise arguments, and decode patterns.',
    points: [
      'Logical deduction yields conclusions that are necessarily true given the premises — never confuse a valid deduction with a merely plausible assumption.',
      'Syllogisms hold only if the conclusion is true in every case the premises permit. Beware illicit conversion: "All A are B" does not entail "All B are A".',
      'To evaluate an argument, isolate its premise, conclusion and unstated assumption. An argument is weakened by undermining the assumption and strengthened by corroborating it.',
      'A strengthener supports the underlying assumption; a weakener supplies an alternative explanation that the argument failed to exclude.',
      'For number series, test successively for a constant difference (arithmetic), a constant ratio (geometric), squares and cubes, or two interwoven alternating rules.',
      'In coding–decoding, infer the letter shift from the worked example and verify it before applying it to the target word.',
      'For blood relations and seating puzzles, sketch a diagram; resolve self-referential clues such as "my father\'s son" deliberately.',
      'In direction-sense problems, treat turns as rotations and compute net displacement with the Pythagorean theorem.',
    ],
  },
  {
    id: 'note-computers-ai',
    section: 'general-knowledge',
    subtopic: 'computers-ai',
    title: 'Computers & Artificial Intelligence',
    summary: 'Fundamentals of computing plus modern AI, generative models and LLMs.',
    points: [
      'The CPU executes instructions; RAM is volatile working memory wiped at power-off, whereas ROM and storage are non-volatile. One byte comprises eight bits.',
      'Binary (base 2) underpins all computation; convert to decimal using place values 8, 4, 2, 1 (e.g. 1011 = 11).',
      'An operating system (Windows, Linux, macOS) mediates between hardware and applications.',
      'On the web, HTTP/HTTPS transfer pages, a URL is a resource\'s address, and IP addresses identify devices on a network.',
      'Artificial Intelligence is the broad pursuit of machine intelligence; Machine Learning is the subset in which systems infer patterns from data rather than follow hand-coded rules.',
      'Neural networks are layered models loosely inspired by the brain; "deep learning" simply denotes many such layers.',
      'Generative AI creates novel content — text, images, audio or code — instead of merely classifying existing data.',
      'Large Language Models (LLMs) are generative systems trained on vast corpora to predict the next token; they power modern chatbots but can "hallucinate" — assert fluent yet false statements — so their output warrants verification.',
      'The Turing Test (Alan Turing, 1950) deems a machine intelligent when its responses are indistinguishable from a human\'s.',
    ],
  },
  {
    id: 'note-world-affairs',
    section: 'general-knowledge',
    subtopic: 'world-affairs',
    title: 'World Affairs & International Organisations',
    summary: 'The UN system, the OIC, SAARC, major blocs and contemporary geopolitics.',
    points: [
      'The United Nations (founded 1945, headquartered in New York) safeguards international peace; its Security Council has five permanent, veto-wielding members — the US, UK, France, Russia and China.',
      'Key UN institutions include the International Court of Justice (The Hague) and the World Health Organization (Geneva).',
      'The OIC (Organisation of Islamic Cooperation, headquartered in Jeddah) is the second-largest intergovernmental body after the UN; Pakistan is an active member.',
      'SAARC (established 1985, headquartered in Kathmandu) promotes South Asian regional cooperation; Pakistan is a founding member.',
      'Other consequential blocs: NATO (collective defence, Brussels), the European Union, ASEAN, and the G7/G20 economic forums.',
      'Contemporary geopolitics is increasingly multipolar — defined by US–China strategic rivalry, the war in Ukraine, instability in the Middle East and intensifying climate diplomacy at the COP summits.',
      'For rapid marks, memorise capitals, currencies, and that the current UN Secretary-General is António Guterres.',
    ],
  },
  {
    id: 'note-science',
    section: 'general-knowledge',
    subtopic: 'science',
    title: 'General Science Essentials',
    summary: 'High-yield facts across physics, chemistry and biology.',
    points: [
      'Newton\'s second law: force equals mass times acceleration (F = ma). Light travels at roughly 3 × 10⁸ metres per second in a vacuum.',
      'Water is H₂O; gold is Au; common salt is NaCl. The pH scale runs 0–14, with 7 being neutral.',
      'Photosynthesis absorbs carbon dioxide and releases oxygen, harnessing sunlight to synthesise glucose.',
      'The adult human body has 206 bones; mitochondria are the cell\'s powerhouse, producing ATP.',
      'Jupiter is the largest planet; the Sun is a star at the centre of the solar system.',
      'Sunlight enables the skin to synthesise Vitamin D, essential for bone health.',
    ],
  },

  // ── English ───────────────────────────────────────────────────────────────
  {
    id: 'note-comprehension',
    section: 'english',
    subtopic: 'comprehension',
    title: 'Reading Comprehension Strategy',
    summary: 'Read purposefully, separate claim from detail, and infer tone.',
    points: [
      'Skim the questions first, then read the passage with their demands in mind, locating the relevant lines rather than memorising everything.',
      'Distinguish the main idea — the author\'s central contention — from the supporting details that merely illustrate it.',
      'Infer tone and attitude from charged diction; words like "insidious" or "alarming" betray a critical, cautionary stance.',
      'For vocabulary-in-context items, substitute each option into the sentence and retain the one that preserves the intended meaning.',
      'Treat inference questions as "what must follow", not "what could conceivably be true".',
      'Eliminate options that are factually accurate yet irrelevant, and distrust extreme absolutes such as "always" or "never".',
    ],
  },
  {
    id: 'note-text-completion',
    section: 'english',
    subtopic: 'text-completion',
    title: 'Text Completion Strategy',
    summary: 'Let signal words dictate the polarity of each blank.',
    points: [
      'Signal words steer the logic: contrast markers (although, despite, yet) reverse the blank\'s polarity, while continuation markers (because, thus, moreover) sustain it.',
      'Predict the missing word in your own terms before consulting the options — this guards against being seduced by a familiar but wrong choice.',
      'In multi-blank sentences every blank must cohere; solve the most constrained blank first and let it discipline the rest.',
      'Cultivate a stock of recurrent exam vocabulary — parsimony, lucid, impasse, caustic, prudent — and their precise connotations.',
    ],
  },
  {
    id: 'note-sentence-equivalence',
    section: 'english',
    subtopic: 'sentence-equivalence',
    title: 'Sentence Equivalence Strategy',
    summary: 'Decode meaning from context, connotation and word roots.',
    points: [
      'Choose the word demanded by the sentence\'s logic; rely on context clues, not on memorised synonyms detached from meaning.',
      'Use connotation — the positive or negative charge of a word — to discard options that clash with the sentence\'s sentiment.',
      'Decode unfamiliar words through roots and affixes: "bene-" connotes good, "mal-" bad, "-ous" forms adjectives.',
      'Confirm your choice by re-reading the completed sentence; the meaning should be coherent and unforced.',
    ],
  },

  // ── Mathematics ─────────────────────────────────────────────────────────────
  {
    id: 'note-word-problems',
    section: 'mathematics',
    subtopic: 'word-problems',
    title: 'Word Problems — Formulas & Method',
    summary: 'Translate prose into equations using core arithmetic relations.',
    points: [
      'Speed = Distance ÷ Time; rearrange to find any one quantity. Example: 240 km in 3 hours gives 80 km/h.',
      'Work rate: if A finishes a task in x days, A completes 1/x per day; combined rates add. Five workers in 12 days = 60 worker-days, so ten workers take 6 days.',
      'Percentage: to reverse a discount, divide rather than multiply — original = price ÷ (1 − discount). A shirt costing 1,200 after 20% off was 1,500.',
      'Simple Interest = (P × R × T) ÷ 100. Profit % = (Profit ÷ Cost) × 100.',
      'Ratios: divide the total by the sum of parts. Splitting 600 as 2 : 3 gives parts of 120, hence 240 and 360.',
      'Averages: Average = Sum ÷ Count; to recover a missing value, reason from the total.',
    ],
  },
  {
    id: 'note-probability-statistics',
    section: 'mathematics',
    subtopic: 'probability-statistics',
    title: 'Probability & Statistics',
    summary: 'Outcome counting and the measures of central tendency.',
    points: [
      'Probability = favourable outcomes ÷ total outcomes, always between 0 and 1.',
      'Independent events: P(A and B) = P(A) × P(B). Mutually exclusive events: P(A or B) = P(A) + P(B).',
      'Two dice yield 36 equally likely outcomes; the sum of 7 occurs six ways, so its probability is 6/36 = 1/6.',
      'A standard deck has 52 cards: P(king) = 4/52 = 1/13.',
      'Mean = sum ÷ count; Median = the middle value of ordered data; Mode = the most frequent value; Range = maximum − minimum.',
    ],
  },
  {
    id: 'note-discrete-math',
    section: 'mathematics',
    subtopic: 'discrete-math',
    title: 'Discrete Mathematics',
    summary: 'Counting, sets and elementary logic.',
    points: [
      'Factorial n! = n × (n−1) × … × 1; the number of arrangements of n distinct items is n!.',
      'Permutations (order matters): nPr = n! ÷ (n−r)!. Combinations (order irrelevant): nCr = n! ÷ [r!(n−r)!].',
      'Inclusion–exclusion: |A ∪ B| = |A| + |B| − |A ∩ B|. With 18 tea- and 15 coffee-drinkers among 30 who like at least one, 18 + 15 − 30 = 3 like both.',
      'A set of n elements has 2ⁿ subsets, including the empty set and itself.',
      'Useful identities: the sum of the first n naturals is n(n+1)/2; an n-sided polygon has n(n−3)/2 diagonals.',
      'Negation of a universal claim is existential: the negation of "all birds can fly" is "some birds cannot fly".',
    ],
  },

  // ── Pakistan Studies ──────────────────────────────────────────────────────
  {
    id: 'note-history-culture',
    section: 'pakistan-studies',
    subtopic: 'history-culture',
    title: 'Path to Pakistan (1857–1947)',
    summary: 'The freedom struggle from the 1857 uprising to independence.',
    points: [
      'The War of Independence of 1857 failed, ending Mughal authority and inaugurating direct British Crown rule over India.',
      'Sir Syed Ahmad Khan\'s Aligarh Movement championed modern education for Muslims, founding the MAO College in 1875.',
      'The All-India Muslim League was founded in 1906 at Dhaka to defend Muslim political rights.',
      'The Minto–Morley Reforms of 1909 secured separate electorates for Muslims; the 1916 Lucknow Pact briefly aligned the Congress and the League.',
      'In his 1930 Allahabad Address, Allama Iqbal envisioned a consolidated Muslim state; in 1933 Chaudhry Rahmat Ali coined the name "Pakistan".',
      'The Lahore (Pakistan) Resolution of 23 March 1940 demanded independent states for the subcontinent\'s Muslims.',
      'Independence came on 14 August 1947; Quaid-e-Azam Muhammad Ali Jinnah became the first Governor-General and Liaquat Ali Khan the first Prime Minister.',
    ],
  },
  {
    id: 'note-economy',
    section: 'pakistan-studies',
    subtopic: 'economy',
    title: 'Economy of Pakistan',
    summary: 'Currency, institutions, sectors and structural challenges.',
    points: [
      'The currency is the Pakistani Rupee; the central bank is the State Bank of Pakistan, established in 1948. The fiscal year runs 1 July – 30 June.',
      'Agriculture employs the largest share of the labour force; cotton is the principal cash crop and wheat the staple food crop.',
      'The services sector contributes the greatest share of GDP, while textiles dominate the export basket.',
      'The China–Pakistan Economic Corridor (CPEC) is the flagship infrastructure and energy initiative.',
      'Persistent challenges include fiscal deficits, inflation and a reliance on external borrowing that periodically necessitates IMF assistance.',
    ],
  },
  {
    id: 'note-geography',
    section: 'pakistan-studies',
    subtopic: 'geography',
    title: 'Geography of Pakistan',
    summary: 'Administrative units, borders, mountains and rivers.',
    points: [
      'The capital is Islamabad. There are four provinces — Punjab (most populous), Sindh, Khyber Pakhtunkhwa and Balochistan (largest by area) — alongside Gilgit-Baltistan and Azad Jammu & Kashmir.',
      'Pakistan borders India to the east, China to the north-east, Afghanistan to the west and north-west, and Iran to the south-west, with the Arabian Sea to the south.',
      'K2 (8,611 m) in the Karakoram is the highest peak and the world\'s second-highest mountain; the Indus is the longest river and the spine of the irrigation system.',
      'The Khyber Pass links Pakistan to Afghanistan; the Thar and Cholistan deserts lie in the south-east.',
      'Climate ranges from the alpine north to the arid south, shaping agriculture and water management.',
    ],
  },

  // ── Islamiat ────────────────────────────────────────────────────────────────
  {
    id: 'note-seerat-un-nabi',
    section: 'islamiat',
    subtopic: 'seerat-un-nabi',
    title: 'Seerat-un-Nabi ﷺ',
    summary: 'The life of the Holy Prophet ﷺ and its defining milestones.',
    points: [
      'Born in 570 CE (the Year of the Elephant) in Makkah to Abdullah and Aminah, the Prophet ﷺ was raised by his grandfather Abdul Muttalib and then his uncle Abu Talib.',
      'He married Hazrat Khadijah (RA), who became the first person to embrace Islam.',
      'The first revelation descended at the age of 40 in the Cave of Hira — the opening verses of Surah Al-Alaq — conveyed by the Angel Jibrael.',
      'After thirteen years of preaching amid persecution in Makkah, the Hijrah to Madinah took place in 622 CE, marking the start of the Islamic calendar.',
      'Pivotal events followed: the Battle of Badr (2 AH), Uhud (3 AH), the Treaty of Hudaybiyyah (6 AH) and the Conquest of Makkah (8 AH).',
      'The Farewell Sermon (10 AH) proclaimed human equality, the sanctity of life and property, and mutual rights; the Prophet ﷺ passed away in 11 AH (632 CE).',
    ],
  },
  {
    id: 'note-articles-of-faith',
    section: 'islamiat',
    subtopic: 'articles-of-faith',
    title: 'Articles of Faith',
    summary: 'The six tenets of belief in Iman-e-Mufassal.',
    points: [
      'Iman-e-Mufassal enumerates six articles: Tawhid (the Oneness of Allah), belief in His Angels, His Books, His Messengers, the Day of Judgment (Akhirah) and Divine Decree (Taqdeer).',
      'The principal angels are Jibrael (revelation), Mikail (sustenance and rain), Israfil (the trumpet on the Day of Judgment) and Izrael (the angel of death).',
      'Four major divine books were revealed: the Tawrat to Musa, the Zabur to Dawood, the Injil to Isa and the Quran to Muhammad ﷺ — the final and divinely preserved revelation.',
      'Muslims affirm all prophets without distinction, holding Muhammad ﷺ to be the last of them (Khatam an-Nabiyyin).',
    ],
  },
  {
    id: 'note-pillar-of-islam',
    section: 'islamiat',
    subtopic: 'pillar-of-islam',
    title: 'Pillars of Islam',
    summary: 'The five obligatory foundations of Muslim practice.',
    points: [
      'The five pillars are Shahada (declaration of faith), Salah (the five daily prayers), Zakat (obligatory almsgiving), Sawm (fasting in Ramadan) and Hajj (pilgrimage to Makkah).',
      'The Shahada is the gateway to Islam; Salah, comprising seventeen obligatory rak\'ahs across five prayers, is its most constant observance.',
      'Zakat is levied at 2.5% of qualifying wealth held above the nisab, purifying wealth and supporting the needy.',
      'Sawm, the dawn-to-sunset fast of Ramadan, cultivates self-restraint and taqwa; Hajj, performed in Dhul-Hijjah, is incumbent once upon those who are able.',
    ],
  },
]
