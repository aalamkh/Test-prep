import type { EnglishSubModule } from './types'

const PASSAGE_AI = `The advent of artificial intelligence has precipitated a profound reconfiguration of the labour market. Tasks once deemed the exclusive province of human cognition — drafting documents, diagnosing ailments, even composing music — are now performed, with disconcerting facility, by algorithms. Sanguine commentators contend that, as with every prior technological upheaval, displaced workers will migrate to novel occupations not yet imagined. Sceptics, however, caution that the velocity of the present transformation may outstrip society's capacity to adapt, leaving a substantial cohort permanently unmoored. What is incontrovertible is that the institutions of education and governance must evolve with commensurate alacrity, lest they be rendered obsolete by the very technologies they failed to anticipate.`

const PASSAGE_MOUNTAINS = `There is a particular solace to be found in the mountains that the plains can never afford. Amid those vast, indifferent peaks, the petty anxieties that loom so large in the city are reduced to their true insignificance. The traveller, dwarfed by the immensity around him, paradoxically feels not diminished but enlarged, as though some constricted part of the spirit had at last been given room to breathe. It is no accident that hermits and philosophers of every age have sought the heights; for the mountains, in their austere grandeur, compel a humility that the comfortable monotony of the lowlands rarely inspires.`

export const WRITING: EnglishSubModule[] = [
  // ── Précis Writing ───────────────────────────────────────────────────────────
  {
    id: 'precis-writing',
    group: 'writing',
    title: 'Précis Writing',
    blurb: 'Condense a passage to a third of its length without losing its essence.',
    notes: [
      { kind: 'para', text: 'A précis is a clear, faithful and proportionate summary of a passage, expressed in the writer’s own words. Its purpose is to capture the central thought and essential supporting points while discarding all that is illustrative or superfluous.' },
      { kind: 'heading', text: 'Step-by-step method' },
      { kind: 'list', items: [
        'Read the passage carefully — at least twice — until you grasp its central idea.',
        'Underline the key points and strike out examples, repetitions and rhetorical flourishes.',
        'Draft the summary in your own words, in the third person and (generally) the past tense.',
        'Aim for roughly one-third of the original length; then revise for concision and coherence.',
        'Supply a short, apt title that reflects the main theme.',
      ] },
      { kind: 'heading', text: 'Do’s and Don’ts' },
      { kind: 'list', items: [
        'DO preserve the central idea, logical order and tone of the original.',
        'DO write a single, connected paragraph in reported speech.',
        'DON’T insert your own opinions, comments or new information.',
        'DON’T copy whole sentences, retain examples, or use direct quotations.',
      ] },
      { kind: 'heading', text: 'Worked example 1' },
      { kind: 'example', label: 'Original (≈ 88 words)', text: 'Punctuality is a virtue that is often underrated in modern life. The person who is habitually late not only wastes his own time but also squanders the time of others who are kept waiting. In offices and institutions, unpunctuality breeds inefficiency and erodes discipline, for one delayed individual can disrupt the work of an entire team. Conversely, the punctual person earns the trust and respect of colleagues, and demonstrates that he values both his own commitments and the convenience of those around him.' },
      { kind: 'example', label: 'Model précis (≈ 29 words) — Title: “The Value of Punctuality”', text: 'Punctuality, though undervalued today, is vital: the habitually late waste their own and others’ time and breed inefficiency, whereas punctual people earn trust by honouring their commitments.' },
      { kind: 'heading', text: 'Worked example 2' },
      { kind: 'example', label: 'Original (≈ 95 words)', text: 'Reading is among the most rewarding of human pursuits. A good book transports the reader to distant ages and unfamiliar lands, acquaints him with the noblest minds of every era, and enlarges his sympathies beyond the narrow confines of his own experience. Unlike fleeting amusements, the pleasures of reading endure and deepen with time. Moreover, the habit of reading disciplines the mind, refines the taste, and furnishes the memory with a store of knowledge upon which one may draw throughout life. A nation of readers is, almost invariably, a nation of thinkers.' },
      { kind: 'example', label: 'Model précis (≈ 33 words) — Title: “The Rewards of Reading”', text: 'Reading is uniquely rewarding: it broadens experience, introduces great minds and yields lasting pleasure. It also disciplines the mind and enriches knowledge for life, so reading nations tend to be thinking nations.' },
    ],
    mcqs: [
      { id: 'pcs-1', question: 'The ideal length of a précis is approximately what fraction of the original passage?', options: ['One-half', 'One-third', 'Two-thirds', 'One-tenth'], correctIndex: 1, explanation: 'A précis should be about one-third the length of the original.' },
      { id: 'pcs-2', question: 'In whose words should a précis be written?', options: ['The original author’s exact words', 'The précis writer’s own words', 'A mixture of quotations', 'The examiner’s words'], correctIndex: 1, explanation: 'A précis must be in the writer’s own words, not copied phrases.' },
      { id: 'pcs-3', question: 'Which of the following should a précis NOT contain?', options: ['The central idea', 'Examples and illustrations', 'Logical order', 'A title'], correctIndex: 1, explanation: 'Examples, illustrations and details are omitted; only the essence is retained.' },
      { id: 'pcs-4', question: 'A précis is normally written in which person?', options: ['First person', 'Second person', 'Third person', 'Any person'], correctIndex: 2, explanation: 'A précis is written in the third person (reported) form.' },
      { id: 'pcs-5', question: 'A complete précis must always include:', options: ['A direct quotation', 'A suitable title', 'The author’s name', 'A personal comment'], correctIndex: 1, explanation: 'A short, relevant title reflecting the theme is required.' },
      { id: 'pcs-6', question: 'Should a précis include the writer’s own opinion of the passage?', options: ['Yes, always', 'No, never', 'Only at the end', 'Only if asked'], correctIndex: 1, explanation: 'A précis is objective; personal opinions are never added.' },
      { id: 'pcs-7', question: 'When the original passage uses direct speech, the précis should:', options: ['Retain it verbatim', 'Convert it into indirect speech', 'Omit it entirely', 'Place it in quotation marks'], correctIndex: 1, explanation: 'Direct speech is changed to indirect (reported) speech in a précis.' },
      { id: 'pcs-8', question: 'What is the very first step in writing a précis?', options: ['Count the words', 'Read the passage carefully to grasp its main idea', 'Write a title', 'Draft the summary immediately'], correctIndex: 1, explanation: 'You must first read the passage (more than once) to understand its central idea.' },
      { id: 'pcs-9', question: 'A précis is best presented as:', options: ['A bulleted list', 'A single connected paragraph', 'A set of headings', 'A dialogue'], correctIndex: 1, explanation: 'A précis is normally a single, coherent paragraph.' },
      { id: 'pcs-10', question: 'Which is a précis "don’t"?', options: ['Preserving the main idea', 'Adding information not in the passage', 'Using your own words', 'Maintaining logical order'], correctIndex: 1, explanation: 'You must never introduce new information absent from the original.' },
      { id: 'pcs-11', question: 'Repetition and verbose expressions in the original should be:', options: ['Reproduced faithfully', 'Condensed or removed', 'Expanded for clarity', 'Quoted directly'], correctIndex: 1, explanation: 'Wordiness and repetition are pruned to achieve concision.' },
      { id: 'pcs-12', question: 'The tense generally used in a précis (when reporting) is:', options: ['Future', 'Past', 'Present continuous', 'Present perfect'], correctIndex: 1, explanation: 'A précis is generally written in the past tense (universal truths may stay present).' },
      { id: 'pcs-13', question: 'The title of a précis should be:', options: ['Long and elaborate', 'Short and relevant to the theme', 'A full sentence', 'A direct quotation'], correctIndex: 1, explanation: 'The title is brief and reflects the central theme.' },
      { id: 'pcs-14', question: 'A précis must, above all, preserve the original’s:', options: ['Exact wording', 'Central idea and tone', 'Length', 'Examples'], correctIndex: 1, explanation: 'The essence — central idea, logical order and tone — must be retained.' },
      { id: 'pcs-15', question: 'If the original is 300 words, an appropriate précis length is about:', options: ['30 words', '100 words', '200 words', '250 words'], correctIndex: 1, explanation: 'One-third of 300 is roughly 100 words.' },
    ],
  },

  // ── Reading Comprehension ─────────────────────────────────────────────────
  {
    id: 'reading-comprehension',
    group: 'writing',
    title: 'Reading Comprehension',
    blurb: 'Explicit and implicit meaning, tone, main idea and vocabulary-in-context.',
    notes: [
      { kind: 'para', text: 'Comprehension questions fall into a few predictable types: explicit detail (stated outright), implicit inference (logically implied), main idea, tone/attitude, and vocabulary-in-context. Identify the type first, then return to the passage for evidence rather than relying on memory.' },
      { kind: 'list', items: [
        'Explicit: the answer is stated directly — locate the exact line.',
        'Implicit / inference: the answer is logically entailed but not stated — choose "what must be true".',
        'Tone: infer the author’s attitude from charged word-choice.',
        'Main idea: the single sentence that captures the whole passage, not one detail.',
        'Vocabulary-in-context: substitute each option into the sentence and keep the sense intact.',
      ] },
    ],
    mcqs: [
      { id: 'rc-1', passage: PASSAGE_AI, question: '(Explicit) Which task does the passage say is now performed by algorithms?', options: ['Drafting documents only', 'Diagnosing ailments only', 'Composing music only', 'All of these'], correctIndex: 3, explanation: 'The passage lists drafting documents, diagnosing ailments and composing music as tasks now done by algorithms.' },
      { id: 'rc-2', passage: PASSAGE_AI, question: '(Vocabulary) In the passage, "sanguine" most nearly means:', options: ['pessimistic', 'optimistic', 'indifferent', 'confused'], correctIndex: 1, explanation: '"Sanguine" means cheerfully optimistic — these commentators expect a positive outcome.' },
      { id: 'rc-3', passage: PASSAGE_AI, question: '(Inference) The sceptics’ chief concern is that:', options: ['AI will never match human skill', 'the pace of change may exceed society’s ability to adapt', 'workers refuse to learn new skills', 'governments will ban the technology'], correctIndex: 1, explanation: 'The sceptics fear the "velocity" of change may "outstrip society’s capacity to adapt".' },
      { id: 'rc-4', passage: PASSAGE_AI, question: '(Tone) The author’s tone is best described as:', options: ['flippant and dismissive', 'measured and analytical', 'euphoric', 'despairing'], correctIndex: 1, explanation: 'The author weighs both optimists and sceptics evenly, ending with a balanced conclusion — a measured, analytical tone.' },
      { id: 'rc-5', passage: PASSAGE_AI, question: '(Main idea) The central idea of the passage is that:', options: ['AI will eliminate all jobs', 'AI is transforming work, and institutions must adapt swiftly', 'technology should be resisted', 'education is already obsolete'], correctIndex: 1, explanation: 'The passage argues AI is reshaping labour and that institutions must "evolve with commensurate alacrity".' },
      { id: 'rc-6', passage: PASSAGE_AI, question: '(Vocabulary) "incontrovertible" most nearly means:', options: ['debatable', 'indisputable', 'irrelevant', 'temporary'], correctIndex: 1, explanation: '"Incontrovertible" means not able to be denied or disputed.' },
      { id: 'rc-7', passage: PASSAGE_AI, question: '(Explicit) What does the author say institutions of education and governance must do?', options: ['Ban new technologies', 'Evolve with commensurate alacrity', 'Reduce their budgets', 'Ignore the change'], correctIndex: 1, explanation: 'The passage states they "must evolve with commensurate alacrity" or risk obsolescence.' },
      { id: 'rc-8', passage: PASSAGE_AI, question: '(Vocabulary in context) "unmoored" in the passage suggests workers left:', options: ['well rewarded', 'without stability or security', 'highly skilled', 'in management'], correctIndex: 1, explanation: '"Unmoored" (cut adrift) implies being left without security or a settled place.' },
      { id: 'rc-9', passage: PASSAGE_MOUNTAINS, question: '(Main idea) The passage is chiefly about:', options: ['the dangers of mountaineering', 'the spiritual solace the mountains offer', 'the geography of the plains', 'the lives of hermits'], correctIndex: 1, explanation: 'The passage dwells on the psychological and spiritual comfort the mountains afford.' },
      { id: 'rc-10', passage: PASSAGE_MOUNTAINS, question: '(Vocabulary) "solace" most nearly means:', options: ['danger', 'comfort', 'boredom', 'wealth'], correctIndex: 1, explanation: '"Solace" means comfort or consolation.' },
      { id: 'rc-11', passage: PASSAGE_MOUNTAINS, question: '(Implicit) The phrase "vast, indifferent peaks" implies the mountains are:', options: ['hostile to humans', 'unconcerned with human troubles', 'easily conquered', 'man-made'], correctIndex: 1, explanation: '"Indifferent" suggests the peaks are unconcerned with — not actively hostile to — human anxieties.' },
      { id: 'rc-12', passage: PASSAGE_MOUNTAINS, question: '(Inference) The traveller feels "enlarged" because:', options: ['he climbs higher than others', 'freed from petty anxieties, his spirit feels expanded', 'the air is thinner', 'he conquers the peak'], correctIndex: 1, explanation: 'Dwarfed physically, the traveller is liberated from trivial worries, so the spirit feels expanded — a paradox the author highlights.' },
      { id: 'rc-13', passage: PASSAGE_MOUNTAINS, question: '(Explicit) Who, according to the passage, have long sought the heights?', options: ['Merchants and soldiers', 'Hermits and philosophers', 'Farmers and traders', 'Kings and courtiers'], correctIndex: 1, explanation: 'The passage states that "hermits and philosophers of every age have sought the heights".' },
      { id: 'rc-14', passage: PASSAGE_MOUNTAINS, question: '(Tone) The tone of the passage is best described as:', options: ['reflective and reverent', 'humorous', 'angry', 'indifferent'], correctIndex: 0, explanation: 'The contemplative, almost reverent meditation on the mountains marks a reflective tone.' },
      { id: 'rc-15', passage: PASSAGE_MOUNTAINS, question: '(Vocabulary) "austere" most nearly means:', options: ['lavish', 'stark and unadorned', 'gentle', 'fertile'], correctIndex: 1, explanation: '"Austere" means severe, stark and without ornament.' },
    ],
  },
]
