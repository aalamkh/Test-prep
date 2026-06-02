import type { Question } from '../../types'

// English (30%): Comprehension, Text Completion, Sentence Equivalence.
// Vocabulary is kept at exam (GRE-like) level to match the FIA CBT register and
// to give the tap-to-define feature meaningful words.

const PASSAGE_A = `The proliferation of misinformation in the digital age poses an insidious threat to public discourse. Unlike overt propaganda, which announces its intentions, contemporary falsehoods are often cloaked in the trappings of legitimate journalism, rendering them difficult to detect. Citizens, inundated by a ceaseless torrent of content, frequently lack the time or the requisite skills to scrutinise each claim. Consequently, the onus increasingly falls upon educational institutions to inculcate habits of critical evaluation, equipping the populace to distinguish substantiated fact from specious assertion.`

const PASSAGE_B = `Historians have long debated whether great individuals shape the course of events or are merely instruments of broader social forces. The "great man" theory, ascendant in the nineteenth century, attributed pivotal transformations to the genius of singular figures. Modern scholarship, however, tends to be more circumspect, emphasising the economic, demographic and ideological currents that constrain even the most formidable leaders. The truth, as is often the case, likely resides in a synthesis: individuals act, but always within the latitude that circumstances permit.`

export const ENGLISH: Question[] = [
  // ── Comprehension ─────────────────────────────────────────────────────────
  {
    id: 'en-comp-1',
    section: 'english',
    subtopic: 'comprehension',
    difficulty: 'medium',
    passage: PASSAGE_A,
    question: 'According to the passage, why is contemporary misinformation difficult to detect?',
    options: [
      'It is published only on social media',
      'It is disguised to resemble legitimate journalism',
      'It is written in a foreign language',
      'It openly announces its intentions',
    ],
    correctIndex: 1,
    explanation:
      'The passage states that modern falsehoods are "cloaked in the trappings of legitimate journalism," which makes them hard to detect — unlike overt propaganda.',
  },
  {
    id: 'en-comp-2',
    section: 'english',
    subtopic: 'comprehension',
    difficulty: 'medium',
    passage: PASSAGE_A,
    question: 'The word "onus" in the passage most nearly means:',
    options: ['Privilege', 'Responsibility', 'Opportunity', 'Penalty'],
    correctIndex: 1,
    explanation:
      '"Onus" means a duty or responsibility. The passage says this responsibility falls upon educational institutions.',
  },
  {
    id: 'en-comp-3',
    section: 'english',
    subtopic: 'comprehension',
    difficulty: 'hard',
    passage: PASSAGE_A,
    question: 'What solution does the author propose to combat misinformation?',
    options: [
      'Government censorship of false content',
      'Educating people to think critically',
      'Banning social media platforms',
      'Increasing the number of journalists',
    ],
    correctIndex: 1,
    explanation:
      'The author argues that educational institutions should "inculcate habits of critical evaluation," i.e. teach people to evaluate claims critically.',
  },
  {
    id: 'en-comp-4',
    section: 'english',
    subtopic: 'comprehension',
    difficulty: 'medium',
    passage: PASSAGE_B,
    question: 'According to the passage, how does modern scholarship differ from the "great man" theory?',
    options: [
      'It credits individual genius even more strongly',
      'It emphasises broader social and economic forces',
      'It denies that leaders exist at all',
      'It focuses only on the nineteenth century',
    ],
    correctIndex: 1,
    explanation:
      'Modern scholarship is described as more circumspect, "emphasising the economic, demographic and ideological currents" rather than individual genius.',
  },
  {
    id: 'en-comp-5',
    section: 'english',
    subtopic: 'comprehension',
    difficulty: 'hard',
    passage: PASSAGE_B,
    question: 'The author\'s own position on the debate is best described as:',
    options: [
      'Firmly in favour of the great man theory',
      'A balanced synthesis of both views',
      'Complete rejection of social forces',
      'Indifference to the question',
    ],
    correctIndex: 1,
    explanation:
      'The final sentence offers a synthesis: "individuals act, but always within the latitude that circumstances permit," blending both viewpoints.',
  },
  {
    id: 'en-comp-6',
    section: 'english',
    subtopic: 'comprehension',
    difficulty: 'medium',
    passage: PASSAGE_B,
    question: 'In context, the word "circumspect" most nearly means:',
    options: ['Reckless', 'Cautious', 'Enthusiastic', 'Dismissive'],
    correctIndex: 1,
    explanation:
      '"Circumspect" means careful or cautious. Modern scholarship is cautious about attributing events solely to great individuals.',
  },
  {
    id: 'en-comp-7',
    section: 'english',
    subtopic: 'comprehension',
    difficulty: 'easy',
    passage: PASSAGE_A,
    question: 'The phrase "a ceaseless torrent of content" suggests that content is:',
    options: [
      'Carefully curated',
      'Overwhelming and constant',
      'Rare and valuable',
      'Strictly factual',
    ],
    correctIndex: 1,
    explanation:
      'A "ceaseless torrent" implies a never-ending, overwhelming flood — emphasising how much content citizens must process.',
  },
  {
    id: 'en-comp-8',
    section: 'english',
    subtopic: 'comprehension',
    difficulty: 'hard',
    passage: PASSAGE_B,
    question: 'The "great man" theory was most influential during which period, according to the passage?',
    options: ['The eighteenth century', 'The nineteenth century', 'The twentieth century', 'Antiquity'],
    correctIndex: 1,
    explanation:
      'The passage states the great man theory was "ascendant in the nineteenth century."',
  },

  // ── Text Completion ───────────────────────────────────────────────────────
  {
    id: 'en-tc-1',
    section: 'english',
    subtopic: 'text-completion',
    difficulty: 'medium',
    question:
      'Despite his reputation for ______, the senator surprised everyone by donating his entire salary to charity.',
    options: ['generosity', 'parsimony', 'integrity', 'eloquence'],
    correctIndex: 1,
    explanation:
      '"Despite" signals a contrast with the generous act. "Parsimony" (extreme frugality/stinginess) creates the needed contrast; the other words do not.',
  },
  {
    id: 'en-tc-2',
    section: 'english',
    subtopic: 'text-completion',
    difficulty: 'hard',
    question:
      'The professor\'s lectures were so ______ that even complex theories became accessible to first-year students.',
    options: ['abstruse', 'lucid', 'verbose', 'tedious'],
    correctIndex: 1,
    explanation:
      'The result (complex theories became accessible) requires a positive cause. "Lucid" means clear and easily understood; "abstruse" means the opposite.',
  },
  {
    id: 'en-tc-3',
    section: 'english',
    subtopic: 'text-completion',
    difficulty: 'medium',
    question:
      'The negotiations reached an ______ when neither side was willing to compromise.',
    options: ['accord', 'impasse', 'agreement', 'overture'],
    correctIndex: 1,
    explanation:
      'A deadlock where neither side will compromise is an "impasse." "Accord" and "agreement" imply the opposite.',
  },
  {
    id: 'en-tc-4',
    section: 'english',
    subtopic: 'text-completion',
    difficulty: 'hard',
    question:
      'Her ______ remarks, intended to wound, left a lasting bitterness among her colleagues.',
    options: ['benign', 'caustic', 'tepid', 'candid'],
    correctIndex: 1,
    explanation:
      '"Caustic" means bitingly sarcastic or hurtful, matching "intended to wound." "Benign" and "tepid" are too mild.',
  },
  {
    id: 'en-tc-5',
    section: 'english',
    subtopic: 'text-completion',
    difficulty: 'medium',
    question:
      'The ancient manuscript was so ______ that scholars could barely decipher its faded script.',
    options: ['pristine', 'illegible', 'ornate', 'voluminous'],
    correctIndex: 1,
    explanation:
      'If scholars "could barely decipher" it, the manuscript was "illegible" (unreadable). "Pristine" would imply it was perfectly clear.',
  },
  {
    id: 'en-tc-6',
    section: 'english',
    subtopic: 'text-completion',
    difficulty: 'hard',
    question:
      'The dictator\'s ______ rule brooked no dissent; critics were swiftly silenced.',
    options: ['benevolent', 'tyrannical', 'lenient', 'transient'],
    correctIndex: 1,
    explanation:
      'Allowing no dissent and silencing critics describes "tyrannical" (oppressive) rule. "Benevolent" and "lenient" contradict the context.',
  },
  {
    id: 'en-tc-7',
    section: 'english',
    subtopic: 'text-completion',
    difficulty: 'medium',
    question:
      'Although the evidence was ______, the jury ultimately found the defendant not guilty.',
    options: ['conclusive', 'circumstantial', 'irrefutable', 'damning'],
    correctIndex: 1,
    explanation:
      '"Although" signals contrast with a not-guilty verdict. "Circumstantial" evidence is indirect and may not prove guilt; the other options would strongly suggest guilt.',
  },
  {
    id: 'en-tc-8',
    section: 'english',
    subtopic: 'text-completion',
    difficulty: 'medium',
    question:
      'The committee praised the report for its ______ analysis, which left no relevant detail unexamined.',
    options: ['cursory', 'thorough', 'biased', 'ambiguous'],
    correctIndex: 1,
    explanation:
      'Leaving "no relevant detail unexamined" describes a "thorough" analysis. "Cursory" means hasty and superficial — the opposite.',
  },

  // ── Sentence Equivalence ──────────────────────────────────────────────────
  {
    id: 'en-se-1',
    section: 'english',
    subtopic: 'sentence-equivalence',
    difficulty: 'medium',
    question:
      'Select the word closest in meaning to the bold word: His EPHEMERAL fame faded within months.',
    options: ['Permanent', 'Fleeting', 'Widespread', 'Hard-earned'],
    correctIndex: 1,
    explanation:
      '"Ephemeral" means lasting a very short time. "Fleeting" is the closest synonym; fame that "faded within months" confirms this.',
  },
  {
    id: 'en-se-2',
    section: 'english',
    subtopic: 'sentence-equivalence',
    difficulty: 'hard',
    question:
      'Select the word closest in meaning to the bold word: The critic was known for his ACERBIC reviews.',
    options: ['Flattering', 'Sharp and harsh', 'Lengthy', 'Indifferent'],
    correctIndex: 1,
    explanation:
      '"Acerbic" describes speech or tone that is sharp, bitter and cutting. "Sharp and harsh" captures this meaning.',
  },
  {
    id: 'en-se-3',
    section: 'english',
    subtopic: 'sentence-equivalence',
    difficulty: 'medium',
    question:
      'Select the word closest in meaning to the bold word: She gave a CANDID account of the incident.',
    options: ['Frank', 'Deceptive', 'Hesitant', 'Confusing'],
    correctIndex: 0,
    explanation:
      '"Candid" means honest and straightforward. "Frank" is its closest synonym.',
  },
  {
    id: 'en-se-4',
    section: 'english',
    subtopic: 'sentence-equivalence',
    difficulty: 'hard',
    question:
      'Select the word closest in meaning to the bold word: The new policy was met with widespread TREPIDATION.',
    options: ['Excitement', 'Apprehension', 'Approval', 'Indifference'],
    correctIndex: 1,
    explanation:
      '"Trepidation" means fear or anxiety about something that may happen. "Apprehension" is the closest synonym.',
  },
  {
    id: 'en-se-5',
    section: 'english',
    subtopic: 'sentence-equivalence',
    difficulty: 'medium',
    question:
      'Select the word closest in meaning to the bold word: The instructions were so VERBOSE that no one read them fully.',
    options: ['Concise', 'Wordy', 'Clear', 'Illustrated'],
    correctIndex: 1,
    explanation:
      '"Verbose" means using more words than necessary. "Wordy" is the direct synonym; "concise" is its antonym.',
  },
  {
    id: 'en-se-6',
    section: 'english',
    subtopic: 'sentence-equivalence',
    difficulty: 'hard',
    question:
      'Select the word closest in meaning to the bold word: The diplomat\'s OBSEQUIOUS manner irritated his peers.',
    options: ['Arrogant', 'Excessively obedient', 'Honest', 'Reserved'],
    correctIndex: 1,
    explanation:
      '"Obsequious" means excessively eager to please or obey — fawning and servile. "Excessively obedient" matches it.',
  },
  {
    id: 'en-se-7',
    section: 'english',
    subtopic: 'sentence-equivalence',
    difficulty: 'medium',
    question:
      'Select the word closest in meaning to the bold word: The general\'s PRUDENT strategy avoided unnecessary losses.',
    options: ['Reckless', 'Wise and careful', 'Aggressive', 'Hasty'],
    correctIndex: 1,
    explanation:
      '"Prudent" means showing care and good judgement. "Wise and careful" is the correct match.',
  },
  {
    id: 'en-se-8',
    section: 'english',
    subtopic: 'sentence-equivalence',
    difficulty: 'hard',
    question:
      'Select the word closest in meaning to the bold word: Her PLACID temperament made her easy to work with.',
    options: ['Volatile', 'Calm', 'Ambitious', 'Stubborn'],
    correctIndex: 1,
    explanation:
      '"Placid" means calm and peaceful, not easily upset. "Calm" is the closest synonym.',
  },

  // ── Comprehension (additional) ────────────────────────────────────────────
  {
    id: 'en-comp-9',
    section: 'english',
    subtopic: 'comprehension',
    difficulty: 'medium',
    passage: PASSAGE_A,
    question: 'The overall tone of the passage can best be described as:',
    options: ['Humorous', 'Concerned and cautionary', 'Indifferent', 'Celebratory'],
    correctIndex: 1,
    explanation:
      'The author warns of an "insidious threat" and the erosion of public discourse, adopting a concerned, cautionary tone.',
  },
  {
    id: 'en-comp-10',
    section: 'english',
    subtopic: 'comprehension',
    difficulty: 'hard',
    passage: PASSAGE_A,
    question: 'In the passage, "specious" most nearly means:',
    options: [
      'Genuinely true',
      'Misleadingly plausible',
      'Highly detailed',
      'Completely obvious',
    ],
    correctIndex: 1,
    explanation:
      '"Specious" describes something that seems plausible or correct but is actually false — contrasted in the passage with "substantiated fact".',
  },
  {
    id: 'en-comp-11',
    section: 'english',
    subtopic: 'comprehension',
    difficulty: 'medium',
    passage: PASSAGE_B,
    question: 'In context, the word "latitude" most nearly means:',
    options: ['Geographic position', 'Freedom of action', 'Strict limitation', 'Lengthy delay'],
    correctIndex: 1,
    explanation:
      'Here "latitude" means scope or freedom of action — leaders act within the freedom that their circumstances allow.',
  },
  {
    id: 'en-comp-12',
    section: 'english',
    subtopic: 'comprehension',
    difficulty: 'hard',
    passage: PASSAGE_B,
    question: 'Which statement best reflects the passage\'s view of great leaders?',
    options: [
      'They have unlimited power over events',
      'They act, but are constrained by circumstances',
      'They are irrelevant to history',
      'They always achieve their goals',
    ],
    correctIndex: 1,
    explanation:
      'The synthesis offered is that individuals do act, yet always "within the latitude that circumstances permit" — i.e. they are constrained by circumstances.',
  },

  // ── Text Completion (additional) ──────────────────────────────────────────
  {
    id: 'en-tc-9',
    section: 'english',
    subtopic: 'text-completion',
    difficulty: 'medium',
    question:
      'The scientist\'s ______ approach, testing each hypothesis rigorously, earned her wide respect.',
    options: ['haphazard', 'methodical', 'careless', 'reckless'],
    correctIndex: 1,
    explanation:
      'Testing each hypothesis rigorously describes a "methodical" (systematic, orderly) approach. The other options imply disorder.',
  },
  {
    id: 'en-tc-10',
    section: 'english',
    subtopic: 'text-completion',
    difficulty: 'hard',
    question:
      'Far from being ______, his speech was riddled with contradictions and vague claims.',
    options: ['incoherent', 'coherent', 'brief', 'emotional'],
    correctIndex: 1,
    explanation:
      '"Far from being X" means it was NOT X. Since the speech was full of contradictions, it was not "coherent" (logically consistent).',
  },
  {
    id: 'en-tc-11',
    section: 'english',
    subtopic: 'text-completion',
    difficulty: 'medium',
    question:
      'The committee deemed the proposal ______ and rejected it without further discussion.',
    options: ['meritorious', 'untenable', 'promising', 'feasible'],
    correctIndex: 1,
    explanation:
      'A proposal rejected outright is judged "untenable" (indefensible, unworkable). The other words would suggest acceptance.',
  },
  {
    id: 'en-tc-12',
    section: 'english',
    subtopic: 'text-completion',
    difficulty: 'medium',
    question:
      'Her ______ nature meant she noticed every small error that others overlooked.',
    options: ['careless', 'meticulous', 'impulsive', 'indifferent'],
    correctIndex: 1,
    explanation:
      'Noticing every small error reflects a "meticulous" (extremely careful and precise) nature.',
  },

  // ── Sentence Equivalence (additional) ─────────────────────────────────────
  {
    id: 'en-se-9',
    section: 'english',
    subtopic: 'sentence-equivalence',
    difficulty: 'medium',
    question:
      'Select the word closest in meaning to the bold word: The GARRULOUS guest dominated every conversation.',
    options: ['Silent', 'Talkative', 'Rude', 'Shy'],
    correctIndex: 1,
    explanation: '"Garrulous" means excessively talkative, especially about trivial matters.',
  },
  {
    id: 'en-se-10',
    section: 'english',
    subtopic: 'sentence-equivalence',
    difficulty: 'hard',
    question:
      'Select the word closest in meaning to the bold word: Engineers worked to MITIGATE the flood damage.',
    options: ['Worsen', 'Lessen', 'Ignore', 'Cause'],
    correctIndex: 1,
    explanation: '"Mitigate" means to make less severe or to lessen the impact of something.',
  },
  {
    id: 'en-se-11',
    section: 'english',
    subtopic: 'sentence-equivalence',
    difficulty: 'medium',
    question:
      'Select the word closest in meaning to the bold word: Her TENACIOUS pursuit of the truth never wavered.',
    options: ['Weak', 'Persistent', 'Careless', 'Reluctant'],
    correctIndex: 1,
    explanation: '"Tenacious" means holding firmly to a purpose — persistent and determined.',
  },
  {
    id: 'en-se-12',
    section: 'english',
    subtopic: 'sentence-equivalence',
    difficulty: 'medium',
    question:
      'Select the word closest in meaning to the bold word: The instructions were so AMBIGUOUS that no two readers agreed.',
    options: ['Precise', 'Unclear', 'Honest', 'Brief'],
    correctIndex: 1,
    explanation: '"Ambiguous" means open to more than one interpretation — unclear or vague.',
  },
]
