import type { Question } from '../../types'

// Islamiat (10%): Seerat-un-Nabi, Articles of Faith, Pillars of Islam.
// Content verified against established Islamic teaching and written respectfully.

export const ISLAMIAT: Question[] = [
  // ── Seerat-un-Nabi ﷺ ──────────────────────────────────────────────────────
  {
    id: 'is-sn-1',
    section: 'islamiat',
    subtopic: 'seerat-un-nabi',
    difficulty: 'easy',
    question: 'In which city was the Holy Prophet Muhammad ﷺ born?',
    options: ['Madinah', 'Makkah', 'Taif', 'Jerusalem'],
    correctIndex: 1,
    explanation:
      'The Holy Prophet Muhammad ﷺ was born in Makkah in 570 CE, the Year of the Elephant (Aam-ul-Fil).',
  },
  {
    id: 'is-sn-2',
    section: 'islamiat',
    subtopic: 'seerat-un-nabi',
    difficulty: 'medium',
    question: 'What was the name of the mother of the Holy Prophet ﷺ?',
    options: ['Halima Sadia', 'Aminah bint Wahb', 'Khadijah bint Khuwaylid', 'Fatimah'],
    correctIndex: 1,
    explanation:
      'The Prophet ﷺ was born to Aminah bint Wahb; his father was Abdullah, who passed away before his birth.',
  },
  {
    id: 'is-sn-3',
    section: 'islamiat',
    subtopic: 'seerat-un-nabi',
    difficulty: 'medium',
    question: 'Who was the first wife of the Holy Prophet ﷺ?',
    options: ['Hazrat Aisha (RA)', 'Hazrat Hafsa (RA)', 'Hazrat Khadijah (RA)', 'Hazrat Zainab (RA)'],
    correctIndex: 2,
    explanation:
      'Hazrat Khadijah bint Khuwaylid (RA) was the first wife of the Prophet ﷺ and the first person to accept Islam.',
  },
  {
    id: 'is-sn-4',
    section: 'islamiat',
    subtopic: 'seerat-un-nabi',
    difficulty: 'easy',
    question: 'At what age did the Holy Prophet ﷺ receive the first divine revelation?',
    options: ['25 years', '30 years', '40 years', '50 years'],
    correctIndex: 2,
    explanation:
      'The first revelation came to the Prophet ﷺ at the age of 40, in the Cave of Hira near Makkah.',
  },
  {
    id: 'is-sn-5',
    section: 'islamiat',
    subtopic: 'seerat-un-nabi',
    difficulty: 'medium',
    question: 'In which cave did the Holy Prophet ﷺ receive the first revelation?',
    options: ['Cave of Thawr', 'Cave of Hira', 'Cave of Uhud', 'Cave of Safa'],
    correctIndex: 1,
    explanation:
      'The first revelation (the opening verses of Surah Al-Alaq) was received in the Cave of Hira. (The Cave of Thawr was the hiding place during the migration.)',
  },
  {
    id: 'is-sn-6',
    section: 'islamiat',
    subtopic: 'seerat-un-nabi',
    difficulty: 'hard',
    question: 'In which year (CE) did the migration (Hijrah) from Makkah to Madinah take place?',
    options: ['610 CE', '620 CE', '622 CE', '630 CE'],
    correctIndex: 2,
    explanation:
      'The Hijrah to Madinah occurred in 622 CE; it marks the beginning of the Islamic (Hijri) calendar.',
  },
  {
    id: 'is-sn-7',
    section: 'islamiat',
    subtopic: 'seerat-un-nabi',
    difficulty: 'hard',
    question: 'In which year (AH) did the Conquest of Makkah take place?',
    options: ['2 AH', '6 AH', '8 AH', '10 AH'],
    correctIndex: 2,
    explanation:
      'The Conquest of Makkah took place in 8 AH (630 CE), when the Prophet ﷺ entered the city peacefully and the Kaaba was cleansed of idols.',
  },
  {
    id: 'is-sn-8',
    section: 'islamiat',
    subtopic: 'seerat-un-nabi',
    difficulty: 'medium',
    question: 'Who was the first muezzin (caller to prayer) in Islam?',
    options: ['Hazrat Abu Bakr (RA)', 'Hazrat Bilal (RA)', 'Hazrat Umar (RA)', 'Hazrat Ali (RA)'],
    correctIndex: 1,
    explanation:
      'Hazrat Bilal ibn Rabah (RA) was the first muezzin of Islam, chosen for his beautiful and powerful voice.',
  },

  // ── Articles of Faith ─────────────────────────────────────────────────────
  {
    id: 'is-af-1',
    section: 'islamiat',
    subtopic: 'articles-of-faith',
    difficulty: 'easy',
    question: 'How many articles of faith are there in Iman-e-Mufassal?',
    options: ['Five', 'Six', 'Seven', 'Eight'],
    correctIndex: 1,
    explanation:
      'Iman-e-Mufassal comprises six articles: belief in Allah, His Angels, His Books, His Messengers, the Day of Judgment, and Divine Decree (Taqdeer).',
  },
  {
    id: 'is-af-2',
    section: 'islamiat',
    subtopic: 'articles-of-faith',
    difficulty: 'easy',
    question: 'The belief in the absolute Oneness of Allah is known as:',
    options: ['Risalat', 'Tawhid', 'Akhirah', 'Taqdeer'],
    correctIndex: 1,
    explanation:
      'Tawhid is the belief in the absolute Oneness of Allah and is the foremost article of faith in Islam.',
  },
  {
    id: 'is-af-3',
    section: 'islamiat',
    subtopic: 'articles-of-faith',
    difficulty: 'medium',
    question: 'Which angel was responsible for bringing divine revelation to the prophets?',
    options: ['Israfil', 'Mikail', 'Jibrael', 'Izrael'],
    correctIndex: 2,
    explanation:
      'The Angel Jibrael (Gabriel) was entrusted with conveying Allah\'s revelations to the prophets.',
  },
  {
    id: 'is-af-4',
    section: 'islamiat',
    subtopic: 'articles-of-faith',
    difficulty: 'hard',
    question: 'Which angel is appointed to blow the trumpet (Soor) on the Day of Judgment?',
    options: ['Jibrael', 'Israfil', 'Mikail', 'Izrael'],
    correctIndex: 1,
    explanation:
      'The Angel Israfil is appointed to blow the trumpet (Soor) to signal the Day of Judgment. (Mikail is associated with sustenance/rain and Izrael with death.)',
  },
  {
    id: 'is-af-5',
    section: 'islamiat',
    subtopic: 'articles-of-faith',
    difficulty: 'medium',
    question: 'How many major divine books are mentioned in Islam?',
    options: ['Three', 'Four', 'Five', 'Six'],
    correctIndex: 1,
    explanation:
      'Four major divine books are named: the Torah (Tawrat), the Psalms (Zabur), the Gospel (Injil) and the Quran.',
  },
  {
    id: 'is-af-6',
    section: 'islamiat',
    subtopic: 'articles-of-faith',
    difficulty: 'hard',
    question: 'The divine book "Zabur" was revealed to which prophet?',
    options: ['Hazrat Musa (AS)', 'Hazrat Dawood (AS)', 'Hazrat Isa (AS)', 'Hazrat Ibrahim (AS)'],
    correctIndex: 1,
    explanation:
      'The Zabur (Psalms) was revealed to Hazrat Dawood (David, AS). The Tawrat was given to Musa (AS) and the Injil to Isa (AS).',
  },
  {
    id: 'is-af-7',
    section: 'islamiat',
    subtopic: 'articles-of-faith',
    difficulty: 'medium',
    question: 'Belief in destiny — that good and bad are by the will of Allah — is called:',
    options: ['Risalat', 'Taqdeer', 'Tawhid', 'Akhirah'],
    correctIndex: 1,
    explanation:
      'Taqdeer is the belief in Divine Decree — that everything occurs according to the knowledge and will of Allah.',
  },
  {
    id: 'is-af-8',
    section: 'islamiat',
    subtopic: 'articles-of-faith',
    difficulty: 'easy',
    question: 'Belief in life after death and the Day of Judgment is known as:',
    options: ['Akhirah', 'Risalat', 'Tawhid', 'Malaika'],
    correctIndex: 0,
    explanation:
      'Akhirah is the belief in the Hereafter — life after death, resurrection and the Day of Judgment.',
  },

  // ── Pillars of Islam ──────────────────────────────────────────────────────
  {
    id: 'is-pi-1',
    section: 'islamiat',
    subtopic: 'pillar-of-islam',
    difficulty: 'easy',
    question: 'How many pillars of Islam are there?',
    options: ['Three', 'Four', 'Five', 'Six'],
    correctIndex: 2,
    explanation:
      'There are five pillars of Islam: Shahada (faith), Salah (prayer), Zakat (almsgiving), Sawm (fasting) and Hajj (pilgrimage).',
  },
  {
    id: 'is-pi-2',
    section: 'islamiat',
    subtopic: 'pillar-of-islam',
    difficulty: 'easy',
    question: 'Which is the first pillar of Islam?',
    options: ['Salah', 'Shahada (declaration of faith)', 'Zakat', 'Hajj'],
    correctIndex: 1,
    explanation:
      'The first pillar is the Shahada — bearing witness that there is no god but Allah and that Muhammad ﷺ is His Messenger.',
  },
  {
    id: 'is-pi-3',
    section: 'islamiat',
    subtopic: 'pillar-of-islam',
    difficulty: 'easy',
    question: 'How many obligatory (fard) prayers must a Muslim perform each day?',
    options: ['Three', 'Four', 'Five', 'Six'],
    correctIndex: 2,
    explanation:
      'Muslims are obligated to perform five daily prayers: Fajr, Zuhr, Asr, Maghrib and Isha.',
  },
  {
    id: 'is-pi-4',
    section: 'islamiat',
    subtopic: 'pillar-of-islam',
    difficulty: 'medium',
    question: 'What is the standard rate of Zakat on accumulated wealth (above the nisab)?',
    options: ['2.5%', '5%', '10%', '20%'],
    correctIndex: 0,
    explanation:
      'Zakat is levied at 2.5% (one-fortieth) on qualifying savings and wealth held for a lunar year above the nisab threshold.',
  },
  {
    id: 'is-pi-5',
    section: 'islamiat',
    subtopic: 'pillar-of-islam',
    difficulty: 'easy',
    question: 'In which Islamic month is fasting (Sawm) obligatory?',
    options: ['Shaban', 'Ramadan', 'Muharram', 'Shawwal'],
    correctIndex: 1,
    explanation:
      'Fasting is obligatory during Ramadan, the ninth month of the Islamic calendar, from dawn (Fajr) to sunset (Maghrib).',
  },
  {
    id: 'is-pi-6',
    section: 'islamiat',
    subtopic: 'pillar-of-islam',
    difficulty: 'hard',
    question: 'In which Islamic month is the Hajj pilgrimage performed?',
    options: ['Ramadan', 'Muharram', 'Dhul-Hijjah', 'Rajab'],
    correctIndex: 2,
    explanation:
      'Hajj is performed in Dhul-Hijjah, the twelfth and final month of the Islamic calendar.',
  },
  {
    id: 'is-pi-7',
    section: 'islamiat',
    subtopic: 'pillar-of-islam',
    difficulty: 'medium',
    question: 'In which city is the Hajj pilgrimage performed?',
    options: ['Madinah', 'Makkah', 'Jerusalem', 'Taif'],
    correctIndex: 1,
    explanation:
      'Hajj is performed in and around Makkah, centred on the Kaaba in the Masjid al-Haram.',
  },
  {
    id: 'is-pi-8',
    section: 'islamiat',
    subtopic: 'pillar-of-islam',
    difficulty: 'hard',
    question: 'What is the total number of obligatory (fard) rakahs in the five daily prayers?',
    options: ['15', '17', '19', '20'],
    correctIndex: 1,
    explanation:
      'The fard rakahs total 17: Fajr 2, Zuhr 4, Asr 4, Maghrib 3 and Isha 4 (2 + 4 + 4 + 3 + 4 = 17).',
  },
]
