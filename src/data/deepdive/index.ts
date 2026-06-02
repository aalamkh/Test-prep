import type { NoteBlock, EnglishMCQ } from '../english/types'

// ───────────────────────────────────────────────────────────────────────────
// FIA-Specific & GK Deep Dive content. Reuses the generic NoteBlock / EnglishMCQ
// shapes (and the NoteRenderer / drill components). FIA Act facts were checked
// against public sources; uncertain/recent items are flagged "⚠️ VERIFY".
// ───────────────────────────────────────────────────────────────────────────

export type DeepGroup = 'fia-act' | 'pak-gk' | 'everyday-science' | 'computers-ai'

export interface DeepSubModule {
  id: string
  group: DeepGroup
  title: string
  blurb: string
  notes: NoteBlock[]
  mcqs: EnglishMCQ[]
}

export interface DeepGroupDef {
  id: DeepGroup
  title: string
  hint: string
}

export const DEEP_GROUPS: DeepGroupDef[] = [
  { id: 'fia-act', title: 'FIA Act 1974', hint: 'Powers, structure, offences' },
  { id: 'pak-gk', title: 'Pakistan GK', hint: 'Geography, history, symbols' },
  { id: 'everyday-science', title: 'Everyday Science', hint: 'Physics, chemistry, biology' },
  { id: 'computers-ai', title: 'Computers & AI', hint: 'IT, MS Office, LLMs' },
]

export const DEEP_SUBMODULES: DeepSubModule[] = [
  // ── FIA Act 1974 ───────────────────────────────────────────────────────────
  {
    id: 'fia-act-1974',
    group: 'fia-act',
    title: 'The FIA Act, 1974',
    blurb: 'Constitution, structure, powers and scheduled offences — a known AD/SI repeat-source.',
    notes: [
      { kind: 'para', text: 'The Federal Investigation Agency was established under the Federal Investigation Agency Act, 1974; the Agency was formally constituted in January 1975. It is Pakistan’s premier federal investigative and border-control body and functions under the Ministry of Interior.' },
      { kind: 'heading', text: 'Structure' },
      { kind: 'list', items: [
        'The Agency is headed by a Director-General (DG), appointed by the Federal Government; its administration vests in the DG.',
        'The DG exercises such powers of an Inspector-General of Police under the Police Act, 1861, as are prescribed by the rules.',
        'Headquarters are in Islamabad, with zonal and regional offices across the country.',
      ] },
      { kind: 'heading', text: 'Powers' },
      { kind: 'list', items: [
        'For inquiry or investigation of scheduled offences, members have — throughout Pakistan — the powers of provincial police, including search, arrest of persons and seizure of property.',
        'A member not below the rank of Sub-Inspector, authorised by the DG, may arrest without warrant any person reasonably suspected of a scheduled offence.',
      ] },
      { kind: 'heading', text: 'Scheduled offences' },
      { kind: 'list', items: [
        'The FIA inquires into and investigates only the offences specified in the Schedule to the Act — including attempt, conspiracy and abetment of such offences.',
        'The Federal Government may amend the Schedule by notification in the official Gazette (adding, modifying or omitting entries).',
        '⚠️ VERIFY the current exact list, but scheduled laws have included offences under the Passport Act, the Foreigners Act, the Emigration Ordinance, currency/forgery and anti-money-laundering provisions, and electronic-crime law.',
      ] },
      { kind: 'heading', text: 'Functions & wings' },
      { kind: 'list', items: [
        'Core functions: anti-corruption in federal matters, economic crime, immigration and anti-human-smuggling, intellectual-property and currency offences, and counter-terrorism support.',
        'Wings/branches include Anti-Corruption (Crime), Immigration, Technical, Legal and Administration wings, plus an Interpol branch — the FIA hosts Pakistan’s Interpol National Central Bureau (NCB).',
        'Cybercrime is governed by the Prevention of Electronic Crimes Act, 2016 (PECA); the FIA’s cyber wing (NR3C, set up in 2002) handled it.',
        '⚠️ VERIFY (recent): around 2025, a new National Cyber Crime Investigation Agency (NCCIA) was reported to have taken over cybercrime investigation from the FIA’s NR3C — confirm the current arrangement.',
      ] },
    ],
    mcqs: [
      { id: 'fia-1', question: 'Under which law was the Federal Investigation Agency established?', options: ['The Police Act, 1861', 'The FIA Act, 1974', 'The Anti-Terrorism Act, 1997', 'PECA, 2016'], correctIndex: 1, explanation: 'The FIA was established under the Federal Investigation Agency Act, 1974.' },
      { id: 'fia-2', question: 'The FIA functions under which ministry?', options: ['Ministry of Defence', 'Ministry of Law', 'Ministry of Interior', 'Ministry of Foreign Affairs'], correctIndex: 2, explanation: 'The FIA operates under the Ministry of Interior.' },
      { id: 'fia-3', question: 'The FIA is headed by which officer?', options: ['Inspector-General', 'Director-General', 'Chief Commissioner', 'Secretary'], correctIndex: 1, explanation: 'A Director-General, appointed by the Federal Government, heads the Agency.' },
      { id: 'fia-4', question: 'The FIA investigates offences listed in the ___ to the Act.', options: ['Preamble', 'Schedule', 'Appendix', 'Annexure C'], correctIndex: 1, explanation: 'It investigates the "scheduled offences" specified in the Schedule.' },
      { id: 'fia-5', question: 'Who may amend the Schedule of the FIA Act?', options: ['The Supreme Court', 'The Director-General', 'The Federal Government, by notification', 'Parliament only by new Act'], correctIndex: 2, explanation: 'The Federal Government may amend the Schedule by notification in the official Gazette.' },
      { id: 'fia-6', question: 'The DG of the FIA exercises the powers of an Inspector-General of Police under which law?', options: ['The Police Act, 1861', 'The CrPC, 1898', 'The FIA Act, 1974', 'The Police Order, 2002'], correctIndex: 0, explanation: 'The DG exercises IGP powers under the Police Act, 1861, as prescribed by rules.' },
      { id: 'fia-7', question: 'An FIA member of at least which rank, if authorised by the DG, may arrest without warrant for a scheduled offence?', options: ['Constable', 'Assistant Sub-Inspector', 'Sub-Inspector', 'Inspector'], correctIndex: 2, explanation: 'A member not below the rank of Sub-Inspector, so authorised, may arrest without warrant.' },
      { id: 'fia-8', question: 'Within what territory do FIA members exercise their investigative powers?', options: ['Only the federal capital', 'Only Punjab', 'Throughout Pakistan', 'Only at airports'], correctIndex: 2, explanation: 'Members have these powers throughout Pakistan.' },
      { id: 'fia-9', question: 'The FIA serves as Pakistan’s liaison with Interpol through its:', options: ['Immigration Wing', 'National Central Bureau (NCB)', 'Technical Wing', 'Legal Branch'], correctIndex: 1, explanation: 'The FIA hosts Pakistan’s Interpol National Central Bureau (NCB).' },
      { id: 'fia-10', question: 'Which body, set up in 2002, was the FIA’s cybercrime wing?', options: ['NACTA', 'NR3C', 'NADRA', 'ISI'], correctIndex: 1, explanation: 'The National Response Centre for Cyber Crimes (NR3C) was the FIA’s cyber wing.' },
      { id: 'fia-11', question: 'Cybercrime in Pakistan is principally governed by which law?', options: ['PECA, 2016', 'PEMRA Ordinance', 'The Telegraph Act', 'The FIA Act, 1974'], correctIndex: 0, explanation: 'The Prevention of Electronic Crimes Act, 2016 (PECA) governs cybercrime.' },
      { id: 'fia-12', question: 'The FIA was formally constituted in which year?', options: ['1973', '1974', '1975', '1977'], correctIndex: 2, explanation: 'Though the Act is of 1974, the Agency was formally constituted in January 1975.' },
      { id: 'fia-13', question: 'Besides the scheduled offences themselves, the FIA may also investigate:', options: ['Civil disputes', 'Attempt, conspiracy and abetment of such offences', 'Tax assessment', 'Property registration'], correctIndex: 1, explanation: 'The Act expressly covers attempt, conspiracy and abetment of scheduled offences.' },
      { id: 'fia-14', question: 'While investigating scheduled offences, FIA members have powers equivalent to those of:', options: ['Magistrates', 'Provincial police', 'Customs officers', 'The military'], correctIndex: 1, explanation: 'They have the powers, duties and liabilities of provincial police in such investigations.' },
      { id: 'fia-15', question: 'Where are the headquarters of the FIA located?', options: ['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi'], correctIndex: 2, explanation: 'FIA headquarters are in Islamabad.' },
    ],
  },

  // ── Pakistan GK: Geography ──────────────────────────────────────────────────
  {
    id: 'pak-geography-gk',
    group: 'pak-gk',
    title: 'Pakistan GK — Geography',
    blurb: 'Ports, rivers, ranges, dams, passes, deserts and forests.',
    notes: [
      { kind: 'list', items: [
        'Ports: Karachi Port and Port Qasim (both near Karachi) and Gwadar Port (Balochistan), the deep-sea port central to CPEC.',
        'Rivers: the Indus is the longest; its main tributaries are the Jhelum, Chenab, Ravi and Sutlej, plus the Kabul River.',
        'Mountain ranges: the Karakoram (K2, 8,611 m — world’s 2nd highest), the Himalayas (Nanga Parbat, 8,126 m), the Hindu Kush (Tirich Mir), the Sulaiman Range and the Salt Range.',
        'Dams: Tarbela (on the Indus), Mangla (on the Jhelum), Warsak (on the Kabul); Diamer-Bhasha (on the Indus) is under construction.',
        'Passes: Khyber (to Afghanistan), Khunjerab (to China, on the Karakoram Highway), Bolan, Lowari and Gomal.',
        'Deserts: Thar (Sindh, the largest), Cholistan (Punjab), Thal (Punjab) and Kharan (Balochistan).',
        'Forests: cover is low (~5%); types include northern coniferous forests, mangroves of the Indus delta, the man-made Changa Manga forest (Punjab) and the juniper forests of Ziarat (Balochistan).',
      ] },
    ],
    mcqs: [
      { id: 'pg-1', question: 'Which is Pakistan’s deep-sea port in Balochistan, central to CPEC?', options: ['Karachi Port', 'Port Qasim', 'Gwadar Port', 'Ormara'], correctIndex: 2, explanation: 'Gwadar is the deep-sea port in Balochistan and a CPEC centrepiece.' },
      { id: 'pg-2', question: 'Tarbela Dam is built on which river?', options: ['Jhelum', 'Indus', 'Chenab', 'Kabul'], correctIndex: 1, explanation: 'Tarbela Dam is on the Indus River.' },
      { id: 'pg-3', question: 'Mangla Dam is built on which river?', options: ['Indus', 'Ravi', 'Jhelum', 'Sutlej'], correctIndex: 2, explanation: 'Mangla Dam is on the Jhelum River.' },
      { id: 'pg-4', question: 'K2, the world’s second-highest peak, lies in which range?', options: ['Himalayas', 'Hindu Kush', 'Karakoram', 'Sulaiman'], correctIndex: 2, explanation: 'K2 (8,611 m) is in the Karakoram range.' },
      { id: 'pg-5', question: 'The Khunjerab Pass connects Pakistan with:', options: ['Afghanistan', 'Iran', 'China', 'India'], correctIndex: 2, explanation: 'The Khunjerab Pass links Pakistan with China along the Karakoram Highway.' },
      { id: 'pg-6', question: 'Which is the largest desert in Pakistan?', options: ['Cholistan', 'Thal', 'Thar', 'Kharan'], correctIndex: 2, explanation: 'The Thar Desert in Sindh is the largest.' },
      { id: 'pg-7', question: 'Nanga Parbat lies in which mountain range?', options: ['Karakoram', 'Himalayas', 'Hindu Kush', 'Salt Range'], correctIndex: 1, explanation: 'Nanga Parbat (8,126 m) is in the Himalayas.' },
      { id: 'pg-8', question: 'Changa Manga is famous as a:', options: ['Natural lake', 'Man-made forest', 'Desert', 'Glacier'], correctIndex: 1, explanation: 'Changa Manga in Punjab is a famous man-made (planted) forest.' },
      { id: 'pg-9', question: 'The Khyber Pass connects Pakistan with:', options: ['China', 'Iran', 'Afghanistan', 'India'], correctIndex: 2, explanation: 'The Khyber Pass links Pakistan with Afghanistan.' },
      { id: 'pg-10', question: 'Which is the longest river in Pakistan?', options: ['Chenab', 'Indus', 'Jhelum', 'Ravi'], correctIndex: 1, explanation: 'The Indus is the longest river in Pakistan.' },
      { id: 'pg-11', question: 'Tirich Mir is the highest peak of which range?', options: ['Karakoram', 'Himalayas', 'Hindu Kush', 'Sulaiman'], correctIndex: 2, explanation: 'Tirich Mir is the highest peak of the Hindu Kush.' },
      { id: 'pg-12', question: 'Port Qasim is located near which city?', options: ['Gwadar', 'Karachi', 'Ormara', 'Pasni'], correctIndex: 1, explanation: 'Port Qasim is near Karachi, Sindh.' },
    ],
  },

  // ── Pakistan GK: History & Constitution ────────────────────────────────────
  {
    id: 'pak-history-gk',
    group: 'pak-gk',
    title: 'Pakistan GK — History & Constitution',
    blurb: 'Wars, the 1956/1962/1973 constitutions, Governor-Generals and PMs.',
    notes: [
      { kind: 'list', items: [
        'Wars with India: the First Kashmir War (1947–48), the 1965 war, the 1971 war (which led to the creation of Bangladesh) and the Kargil conflict (1999).',
        'Constitutions: 1956 (the first; parliamentary; named Pakistan an "Islamic Republic"), 1962 (Ayub Khan; presidential) and 1973 (the current; parliamentary; framed under PM Zulfikar Ali Bhutto).',
        'The Objectives Resolution was passed in 1949 and later became a substantive part of the Constitution.',
        'Governor-Generals: Muhammad Ali Jinnah (1947–48), Khawaja Nazimuddin, Ghulam Muhammad, and Iskander Mirza — who became the last Governor-General and then Pakistan’s first President in 1956.',
        'Martial law was first imposed in 1958; Liaquat Ali Khan was the first Prime Minister.',
      ] },
    ],
    mcqs: [
      { id: 'ph-1', question: 'In which year was Pakistan’s first constitution adopted?', options: ['1947', '1956', '1962', '1973'], correctIndex: 1, explanation: 'The first constitution was adopted in 1956.' },
      { id: 'ph-2', question: 'The 1962 constitution introduced which system of government?', options: ['Parliamentary', 'Presidential', 'Confederal', 'Monarchical'], correctIndex: 1, explanation: 'The 1962 constitution (Ayub Khan) established a presidential system.' },
      { id: 'ph-3', question: 'The current constitution of Pakistan was enacted in:', options: ['1956', '1962', '1973', '1985'], correctIndex: 2, explanation: 'The current constitution dates from 1973.' },
      { id: 'ph-4', question: 'Under which Prime Minister was the 1973 constitution framed?', options: ['Liaquat Ali Khan', 'Zulfikar Ali Bhutto', 'Nawaz Sharif', 'Benazir Bhutto'], correctIndex: 1, explanation: 'It was framed under PM Zulfikar Ali Bhutto.' },
      { id: 'ph-5', question: 'The 1971 war resulted in the creation of:', options: ['Bangladesh', 'Kashmir', 'Sikkim', 'Nepal'], correctIndex: 0, explanation: 'East Pakistan separated to become Bangladesh in 1971.' },
      { id: 'ph-6', question: 'The Kargil conflict occurred in which year?', options: ['1965', '1971', '1989', '1999'], correctIndex: 3, explanation: 'The Kargil conflict took place in 1999.' },
      { id: 'ph-7', question: 'Who was the last Governor-General and the first President of Pakistan?', options: ['Ghulam Muhammad', 'Iskander Mirza', 'Ayub Khan', 'Khawaja Nazimuddin'], correctIndex: 1, explanation: 'Iskander Mirza was the last Governor-General and became the first President in 1956.' },
      { id: 'ph-8', question: 'The Objectives Resolution was passed in:', options: ['1947', '1949', '1956', '1962'], correctIndex: 1, explanation: 'The Objectives Resolution was passed in 1949.' },
      { id: 'ph-9', question: 'Which constitution first declared Pakistan an "Islamic Republic"?', options: ['1956', '1962', '1973', '1985'], correctIndex: 0, explanation: 'The 1956 constitution named the country the Islamic Republic of Pakistan.' },
      { id: 'ph-10', question: 'The First Kashmir War between India and Pakistan was fought in:', options: ['1947–48', '1965', '1971', '1999'], correctIndex: 0, explanation: 'The First Kashmir War was fought in 1947–48.' },
      { id: 'ph-11', question: 'Martial law was first imposed in Pakistan in which year?', options: ['1954', '1958', '1969', '1977'], correctIndex: 1, explanation: 'The first martial law was imposed in 1958.' },
      { id: 'ph-12', question: 'The 1973 constitution provides for which system of government?', options: ['Presidential', 'Parliamentary', 'Military', 'Confederal'], correctIndex: 1, explanation: 'The 1973 constitution establishes a parliamentary system.' },
    ],
  },

  // ── Pakistan GK: Symbols & Firsts ───────────────────────────────────────────
  {
    id: 'pak-symbols-firsts',
    group: 'pak-gk',
    title: 'Pakistan GK — Symbols & Firsts',
    blurb: 'National symbols, top awards and "first-in-Pakistan" facts.',
    notes: [
      { kind: 'list', items: [
        'National symbols: animal — Markhor; bird — Chukar; flower — Jasmine (Chambeli); tree — Deodar; fruit — Mango; sport — Hockey; language — Urdu.',
        'The national flag (green field with white stripe, crescent and star) was adopted on 11 August 1947.',
        'The national anthem (Qaumi Taranah) has lyrics by Hafeez Jalandhari and music by Ahmed G. Chagla; it was adopted in 1954.',
        'Nishan-e-Haider is the highest military gallantry award; its first recipient was Captain Raja Muhammad Sarwar.',
        'Firsts: first Governor-General — Jinnah; first PM — Liaquat Ali Khan; first President — Iskander Mirza; first woman PM — Benazir Bhutto; first Nobel laureate — Dr. Abdus Salam (Physics, 1979).',
      ] },
    ],
    mcqs: [
      { id: 'ps-1', question: 'What is the national animal of Pakistan?', options: ['Markhor', 'Lion', 'Snow leopard', 'Ibex'], correctIndex: 0, explanation: 'The Markhor (a wild goat) is Pakistan’s national animal.' },
      { id: 'ps-2', question: 'What is the national flower of Pakistan?', options: ['Rose', 'Jasmine (Chambeli)', 'Tulip', 'Lily'], correctIndex: 1, explanation: 'Jasmine (Chambeli) is the national flower.' },
      { id: 'ps-3', question: 'What is the national tree of Pakistan?', options: ['Oak', 'Deodar', 'Banyan', 'Pine'], correctIndex: 1, explanation: 'The Deodar (Himalayan cedar) is the national tree.' },
      { id: 'ps-4', question: 'What is the national bird of Pakistan?', options: ['Eagle', 'Chukar', 'Peacock', 'Falcon'], correctIndex: 1, explanation: 'The Chukar partridge is the national bird.' },
      { id: 'ps-5', question: 'What is the national game (sport) of Pakistan?', options: ['Cricket', 'Hockey', 'Squash', 'Kabaddi'], correctIndex: 1, explanation: 'Hockey is Pakistan’s national game.' },
      { id: 'ps-6', question: 'What is the highest military gallantry award of Pakistan?', options: ['Nishan-e-Imtiaz', 'Sitara-e-Jurat', 'Nishan-e-Haider', 'Tamgha-e-Basalat'], correctIndex: 2, explanation: 'Nishan-e-Haider is the highest gallantry award.' },
      { id: 'ps-7', question: 'Who was the first recipient of the Nishan-e-Haider?', options: ['Major Aziz Bhatti', 'Captain Raja Muhammad Sarwar', 'Major Tufail Muhammad', 'Rashid Minhas'], correctIndex: 1, explanation: 'Captain Raja Muhammad Sarwar was the first recipient.' },
      { id: 'ps-8', question: 'Who was the first woman Prime Minister of Pakistan?', options: ['Fatima Jinnah', 'Benazir Bhutto', 'Fehmida Mirza', 'Hina Rabbani Khar'], correctIndex: 1, explanation: 'Benazir Bhutto became the first woman PM in 1988.' },
      { id: 'ps-9', question: 'Who was Pakistan’s first Nobel laureate?', options: ['Malala Yousafzai', 'Dr. Abdus Salam', 'Dr. Atta-ur-Rahman', 'Abdul Qadeer Khan'], correctIndex: 1, explanation: 'Dr. Abdus Salam won the Nobel Prize in Physics in 1979.' },
      { id: 'ps-10', question: 'The lyrics of Pakistan’s national anthem were written by:', options: ['Allama Iqbal', 'Hafeez Jalandhari', 'Faiz Ahmad Faiz', 'Ahmed G. Chagla'], correctIndex: 1, explanation: 'Hafeez Jalandhari wrote the lyrics; Ahmed G. Chagla composed the music.' },
      { id: 'ps-11', question: 'What is the national fruit of Pakistan?', options: ['Banana', 'Mango', 'Guava', 'Orange'], correctIndex: 1, explanation: 'The mango is Pakistan’s national fruit.' },
      { id: 'ps-12', question: 'In which year was the national flag of Pakistan adopted?', options: ['11 August 1947', '14 August 1947', '23 March 1940', '1954'], correctIndex: 0, explanation: 'The flag was adopted on 11 August 1947, just before independence.' },
    ],
  },

  // ── Everyday Science ────────────────────────────────────────────────────────
  {
    id: 'everyday-science',
    group: 'everyday-science',
    title: 'Everyday Science',
    blurb: 'Vitamins & deficiencies, SI units, instruments and core facts.',
    notes: [
      { kind: 'list', items: [
        'Vitamin deficiencies: Vitamin C → scurvy; Vitamin D → rickets; Vitamin A → night blindness; Vitamin B1 → beriberi; Vitamin K → impaired blood clotting; Iodine → goitre; Iron → anaemia.',
        'SI units: force — Newton; energy/work — Joule; power — Watt; pressure — Pascal; electric current — Ampere; frequency — Hertz.',
        'Instruments: barometer (atmospheric pressure), thermometer (temperature), hygrometer (humidity), seismograph (earthquakes), sphygmomanometer (blood pressure), lactometer (milk purity), anemometer (wind speed).',
        'Biology: an adult has 206 bones and 46 chromosomes (23 pairs); the universal blood donor group is O-negative; mitochondria are the cell’s powerhouse.',
        'Environment: carbon dioxide and methane are major greenhouse gases; the ozone layer shields the Earth from ultraviolet radiation.',
      ] },
    ],
    mcqs: [
      { id: 'es-1', question: 'Deficiency of which vitamin causes scurvy?', options: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'], correctIndex: 1, explanation: 'A lack of Vitamin C causes scurvy.' },
      { id: 'es-2', question: 'Deficiency of which vitamin causes rickets?', options: ['Vitamin D', 'Vitamin B1', 'Vitamin C', 'Vitamin E'], correctIndex: 0, explanation: 'Vitamin D deficiency causes rickets (soft, weak bones).' },
      { id: 'es-3', question: 'Night blindness is caused by a deficiency of:', options: ['Vitamin A', 'Vitamin C', 'Iron', 'Iodine'], correctIndex: 0, explanation: 'Vitamin A deficiency causes night blindness.' },
      { id: 'es-4', question: 'Goitre is caused by a deficiency of:', options: ['Iron', 'Calcium', 'Iodine', 'Vitamin D'], correctIndex: 2, explanation: 'Iodine deficiency causes goitre (enlarged thyroid).' },
      { id: 'es-5', question: 'The SI unit of force is the:', options: ['Joule', 'Newton', 'Watt', 'Pascal'], correctIndex: 1, explanation: 'Force is measured in newtons (N).' },
      { id: 'es-6', question: 'The SI unit of electric current is the:', options: ['Volt', 'Ohm', 'Ampere', 'Watt'], correctIndex: 2, explanation: 'Electric current is measured in amperes (A).' },
      { id: 'es-7', question: 'Atmospheric pressure is measured with a:', options: ['Hygrometer', 'Barometer', 'Thermometer', 'Ammeter'], correctIndex: 1, explanation: 'A barometer measures atmospheric pressure.' },
      { id: 'es-8', question: 'Blood pressure is measured with a:', options: ['Sphygmomanometer', 'Stethoscope', 'Thermometer', 'Spirometer'], correctIndex: 0, explanation: 'A sphygmomanometer measures blood pressure.' },
      { id: 'es-9', question: 'Earthquakes are recorded by a:', options: ['Barometer', 'Seismograph', 'Hygrometer', 'Lactometer'], correctIndex: 1, explanation: 'A seismograph records earthquake waves.' },
      { id: 'es-10', question: 'The purity of milk is measured with a:', options: ['Lactometer', 'Hydrometer', 'Anemometer', 'Galvanometer'], correctIndex: 0, explanation: 'A lactometer measures the relative density (purity) of milk.' },
      { id: 'es-11', question: 'Which blood group is the universal donor?', options: ['AB positive', 'O negative', 'A positive', 'B negative'], correctIndex: 1, explanation: 'O-negative blood is the universal donor.' },
      { id: 'es-12', question: 'How many chromosomes are there in a normal human body cell?', options: ['23', '44', '46', '48'], correctIndex: 2, explanation: 'Humans have 46 chromosomes (23 pairs).' },
      { id: 'es-13', question: 'Which vitamin is essential for blood clotting?', options: ['Vitamin A', 'Vitamin C', 'Vitamin K', 'Vitamin D'], correctIndex: 2, explanation: 'Vitamin K is required for normal blood clotting.' },
      { id: 'es-14', question: 'Which gas is most associated with the greenhouse effect?', options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], correctIndex: 2, explanation: 'Carbon dioxide is the principal greenhouse gas of concern.' },
      { id: 'es-15', question: 'The SI unit of energy is the:', options: ['Watt', 'Joule', 'Newton', 'Pascal'], correctIndex: 1, explanation: 'Energy and work are measured in joules (J).' },
    ],
  },

  // ── Computers fundamentals ──────────────────────────────────────────────────
  {
    id: 'computers-fundamentals',
    group: 'computers-ai',
    title: 'Computers — Fundamentals & MS Office',
    blurb: 'Hardware/software, MS Office, internet & email basics.',
    notes: [
      { kind: 'list', items: [
        'Hardware: input devices (keyboard, mouse, scanner), output devices (monitor, printer), the CPU (the "brain"), and memory — RAM (volatile) and ROM (non-volatile).',
        'Software: system software (the operating system, e.g. Windows, Linux) versus application software (e.g. MS Word, browsers).',
        'MS Office: Word (word processing, .docx), Excel (spreadsheets; a formula begins with "="), PowerPoint (presentations, .pptx) and Access (databases).',
        'Common shortcuts: Ctrl+C copy, Ctrl+V paste, Ctrl+Z undo, Ctrl+S save, Ctrl+B bold.',
        'Internet & email: the WWW is accessed via a browser using URLs over HTTP/HTTPS; email fields include To, Cc and Bcc (Blind carbon copy).',
        'Data units: 8 bits = 1 byte; 1 KB = 1024 bytes; then MB, GB, TB.',
      ] },
    ],
    mcqs: [
      { id: 'cf-1', question: 'Which of the following is an input device?', options: ['Monitor', 'Printer', 'Scanner', 'Speaker'], correctIndex: 2, explanation: 'A scanner inputs data; monitors, printers and speakers are output devices.' },
      { id: 'cf-2', question: 'Which of the following is system software?', options: ['MS Word', 'Windows', 'Photoshop', 'Chrome'], correctIndex: 1, explanation: 'Windows is an operating system (system software); the others are applications.' },
      { id: 'cf-3', question: 'MS Excel is used primarily for:', options: ['Word processing', 'Spreadsheets and calculations', 'Presentations', 'Web browsing'], correctIndex: 1, explanation: 'Excel is a spreadsheet program for tabular data and calculations.' },
      { id: 'cf-4', question: 'The default file extension of an MS Word document is:', options: ['.xlsx', '.docx', '.pptx', '.txt'], correctIndex: 1, explanation: 'Modern Word documents use the .docx extension.' },
      { id: 'cf-5', question: 'In MS Excel, every formula begins with which symbol?', options: ['+', '#', '=', '@'], correctIndex: 2, explanation: 'Excel formulas begin with an equals sign (=).' },
      { id: 'cf-6', question: 'The keyboard shortcut Ctrl + C performs which action?', options: ['Cut', 'Copy', 'Paste', 'Undo'], correctIndex: 1, explanation: 'Ctrl+C copies the selection.' },
      { id: 'cf-7', question: 'Which MS Office program is used to create presentations?', options: ['Word', 'Excel', 'PowerPoint', 'Access'], correctIndex: 2, explanation: 'PowerPoint creates slide presentations.' },
      { id: 'cf-8', question: 'One kilobyte (KB) equals how many bytes?', options: ['100', '1000', '1024', '512'], correctIndex: 2, explanation: 'In computing, 1 KB = 1024 bytes (2¹⁰).' },
      { id: 'cf-9', question: 'In email, "Bcc" stands for:', options: ['Blind carbon copy', 'Basic copy code', 'Backup copy', 'Bulk carbon copy'], correctIndex: 0, explanation: 'Bcc = Blind carbon copy; those recipients are hidden from others.' },
      { id: 'cf-10', question: 'The "brain" of the computer is the:', options: ['RAM', 'Hard disk', 'CPU', 'Monitor'], correctIndex: 2, explanation: 'The CPU (central processing unit) processes instructions.' },
      { id: 'cf-11', question: 'Which type of memory is volatile (erased when power is off)?', options: ['ROM', 'RAM', 'Hard disk', 'Flash drive'], correctIndex: 1, explanation: 'RAM is volatile working memory.' },
      { id: 'cf-12', question: 'A program used to view websites is called a:', options: ['Compiler', 'Web browser', 'Spreadsheet', 'Operating system'], correctIndex: 1, explanation: 'A web browser (e.g. Chrome, Firefox) displays websites.' },
    ],
  },

  // ── AI & Generative AI ──────────────────────────────────────────────────────
  {
    id: 'ai-genai',
    group: 'computers-ai',
    title: 'AI, LLMs & Generative AI',
    blurb: 'The newer syllabus additions — modern AI concepts explained simply.',
    notes: [
      { kind: 'list', items: [
        'Artificial Intelligence (AI) is the field of building machines that perform tasks requiring human-like intelligence; Machine Learning (ML) is the subset where systems learn patterns from data.',
        'Deep learning uses multi-layered artificial neural networks; "deep" simply means many layers.',
        'Generative AI creates new content — text, images, audio or code — rather than merely classifying existing data.',
        'A Large Language Model (LLM) is a generative model trained on vast text that works by predicting the next token (word-piece); most modern LLMs use the Transformer architecture.',
        'A "prompt" is the instruction given to a model; a "hallucination" is when a model produces fluent but false output, so answers should be verified.',
        'Narrow (weak) AI is built for one task; general (strong) AI — human-level across tasks — remains hypothetical. The Turing Test gauges human-indistinguishable responses.',
      ] },
    ],
    mcqs: [
      { id: 'ai-1', question: '"AI" stands for:', options: ['Automated Input', 'Artificial Intelligence', 'Advanced Internet', 'Applied Informatics'], correctIndex: 1, explanation: 'AI = Artificial Intelligence.' },
      { id: 'ai-2', question: 'Machine Learning is best described as:', options: ['A type of hardware', 'A subset of AI in which systems learn from data', 'A web browser', 'A spreadsheet function'], correctIndex: 1, explanation: 'ML is the subset of AI where models learn patterns from data.' },
      { id: 'ai-3', question: '"LLM" stands for:', options: ['Logical Learning Machine', 'Large Language Model', 'Linear Learning Method', 'Local Logic Module'], correctIndex: 1, explanation: 'LLM = Large Language Model.' },
      { id: 'ai-4', question: 'Generative AI primarily:', options: ['Deletes data', 'Creates new content', 'Only sorts files', 'Measures temperature'], correctIndex: 1, explanation: 'Generative AI produces new text, images, audio or code.' },
      { id: 'ai-5', question: 'An LLM generates text by:', options: ['Copying a database', 'Predicting the next token/word', 'Scanning images', 'Compiling code'], correctIndex: 1, explanation: 'LLMs predict the most likely next token given the preceding text.' },
      { id: 'ai-6', question: 'Most modern LLMs are built on which architecture?', options: ['Transformer', 'Blockchain', 'Client–server', 'Relational'], correctIndex: 0, explanation: 'The Transformer architecture underpins most modern LLMs.' },
      { id: 'ai-7', question: 'When an AI produces fluent but false information, it is called a:', options: ['Bug', 'Hallucination', 'Crash', 'Cache'], correctIndex: 1, explanation: 'A "hallucination" is confidently stated but incorrect output.' },
      { id: 'ai-8', question: 'The instruction or input given to a generative-AI model is called a:', options: ['Query key', 'Prompt', 'Macro', 'Token'], correctIndex: 1, explanation: 'The input instruction is called a prompt.' },
      { id: 'ai-9', question: 'The test of whether a machine’s responses are indistinguishable from a human’s is the:', options: ['Turing Test', 'Boolean Test', 'Stress Test', 'Litmus Test'], correctIndex: 0, explanation: 'The Turing Test (Alan Turing, 1950) assesses human-like responses.' },
      { id: 'ai-10', question: 'Deep learning is based on:', options: ['Spreadsheets', 'Artificial neural networks', 'Magnetic tape', 'Punch cards'], correctIndex: 1, explanation: 'Deep learning uses multi-layered neural networks.' },
      { id: 'ai-11', question: 'An AI designed to perform only one specific task is called:', options: ['General AI', 'Narrow (weak) AI', 'Super AI', 'Conscious AI'], correctIndex: 1, explanation: 'Task-specific AI is "narrow" or weak AI; general AI is hypothetical.' },
      { id: 'ai-12', question: 'Which of the following is an example of a generative-AI chatbot?', options: ['MS Excel', 'ChatGPT', 'Adobe Photoshop', 'Notepad'], correctIndex: 1, explanation: 'ChatGPT is a generative-AI conversational model.' },
    ],
  },
]

export function deepSubmodulesByGroup(group: DeepGroup): DeepSubModule[] {
  return DEEP_SUBMODULES.filter((m) => m.group === group)
}

export const TOTAL_DEEP_MCQS = DEEP_SUBMODULES.reduce((n, m) => n + m.mcqs.length, 0)
