import type { AffairsNote, AffairsMCQ } from './types'

// ───────────────────────────────────────────────────────────────────────────
// Current Affairs notes (2024–2026). Stable facts are stated plainly; recent or
// less-certain specifics are prefixed "⚠️ VERIFY". Genuine 2026 uncertainty is
// stated openly rather than guessed. Core facts were checked against public
// sources (IMF, UN, ECP, Nobel/ICC) at build time.
// ───────────────────────────────────────────────────────────────────────────

export const AFFAIRS_NOTES: AffairsNote[] = [
  // ── Pakistan 2024 ──────────────────────────────────────────────────────────
  {
    id: 'pk-2024',
    arena: 'pakistan',
    year: '2024',
    title: 'Pakistan — 2024',
    points: [
      'General elections for the 16th National Assembly were held on 8 February 2024. PTI-backed independents won the most seats, followed by PML-N and PPP.',
      'A PML-N–PPP-led coalition formed the government; Shehbaz Sharif was elected Prime Minister on 3 March 2024.',
      'Asif Ali Zardari was elected President and sworn in on 10 March 2024 (his second, non-consecutive term).',
      'The IMF approved a 37-month Extended Fund Facility (EFF) of about US$7 billion (SDR 5.32 billion) on 25 September 2024.',
      'On 4 June 2024 Pakistan was elected a non-permanent member of the UN Security Council for the 2025–26 term (its eighth term), securing 182 votes.',
      'Headline inflation, which had peaked near 29–30% (annual average) in 2023, eased markedly through 2024 as the rupee stabilised.',
      '⚠️ VERIFY: Pakistan is reported to have hosted the SCO Council of Heads of Government meeting in Islamabad in October 2024 — confirm the exact dates before relying on them.',
    ],
  },
  // ── Pakistan 2025 ──────────────────────────────────────────────────────────
  {
    id: 'pk-2025',
    arena: 'pakistan',
    year: '2025',
    title: 'Pakistan — 2025',
    points: [
      'Pakistan assumed its UN Security Council non-permanent seat on 2 January 2025 and held the Council presidency in July 2025.',
      'Inflation fell to low single digits in 2025 (averaging roughly 4–5%), allowing the State Bank to ease the policy rate well below its 2023 peak.',
      '⚠️ VERIFY: The IMF completed the first EFF review and approved a Resilience and Sustainability Facility (RSF) arrangement in May 2025; a second review was reported completed in December 2025 — confirm exact dates/amounts.',
      '⚠️ VERIFY: A short but intense India–Pakistan military confrontation occurred in early May 2025, with a ceasefire reported on 10 May 2025 — a sensitive event; confirm details from primary sources.',
      'Army Chief General Asim Munir was promoted to Field Marshal on 20 May 2025 — only the second person in Pakistan’s history to hold the rank, after Ayub Khan.',
      '⚠️ VERIFY: Discussions on a second phase of CPEC ("CPEC 2.0"), emphasising industrial cooperation and special economic zones, continued — confirm specific project milestones.',
    ],
  },
  // ── Pakistan 2026 ──────────────────────────────────────────────────────────
  {
    id: 'pk-2026',
    arena: 'pakistan',
    year: '2026',
    title: 'Pakistan — 2026',
    points: [
      'NOTE: Confirmed knowledge of 2026 developments is limited. Treat every 2026 figure below as provisional and verify it against current official sources before the exam.',
      '⚠️ VERIFY: Inflation was reported to have risen again in early 2026 (around 10–11% in April 2026), prompting the State Bank to raise its policy rate (reported to 11.5% on 27 April 2026) — confirm the latest figures.',
      'For the most recent appointments, budget figures and events of 2026, consult up-to-date sources rather than relying on this module.',
    ],
  },
  // ── International 2024 ──────────────────────────────────────────────────────
  {
    id: 'int-2024',
    arena: 'international',
    year: '2024',
    title: 'International — 2024',
    points: [
      'The 2024 Summer Olympics were held in Paris, France (July–August 2024).',
      'India won the ICC Men’s T20 World Cup 2024, defeating South Africa in the final on 29 June 2024 in Barbados.',
      'The 2024 Nobel Peace Prize was awarded to Nihon Hidankyō, the Japanese organisation of atomic-bomb survivors (Hibakusha).',
      'Donald Trump won the November 2024 US presidential election and was inaugurated in January 2025.',
      'The UN, OIC, SAARC and the SCO remained the principal multilateral forums shaping regional and global diplomacy.',
    ],
  },
  // ── International 2025 ──────────────────────────────────────────────────────
  {
    id: 'int-2025',
    arena: 'international',
    year: '2025',
    title: 'International — 2025',
    points: [
      'The 25th SCO Heads of State summit was held in Tianjin, China (31 August–1 September 2025) — the largest in the organisation’s history; members backed exploring an SCO Development Bank and adopted the Tianjin Declaration.',
      'The 2025 Nobel Peace Prize was awarded to María Corina Machado, a Venezuelan opposition and democracy advocate.',
      'India won the ICC Champions Trophy 2025; the tournament was hosted by Pakistan, with India’s matches played at a neutral venue in the UAE. It was India’s third Champions Trophy title.',
      '⚠️ VERIFY: For other 2025 summits, treaties and election outcomes, confirm specifics against primary sources before relying on them.',
    ],
  },
]

// ── MCQ drill banks per year (built only from confident, sourced facts) ───────
export const AFFAIRS_MCQS: AffairsMCQ[] = [
  // 2024
  { id: 'ca-2024-1', year: '2024', question: 'On what date were Pakistan’s general elections for the 16th National Assembly held?', options: ['8 February 2024', '8 January 2024', '3 March 2024', '10 March 2024'], correctIndex: 0, explanation: 'The general elections were held on 8 February 2024.' },
  { id: 'ca-2024-2', year: '2024', question: 'Who was elected Prime Minister of Pakistan in March 2024?', options: ['Imran Khan', 'Shehbaz Sharif', 'Asif Ali Zardari', 'Anwaar-ul-Haq Kakar'], correctIndex: 1, explanation: 'Shehbaz Sharif was elected PM on 3 March 2024, leading a PML-N–PPP coalition.' },
  { id: 'ca-2024-3', year: '2024', question: 'Who was sworn in as President of Pakistan in March 2024?', options: ['Arif Alvi', 'Asif Ali Zardari', 'Mamnoon Hussain', 'Yousaf Raza Gillani'], correctIndex: 1, explanation: 'Asif Ali Zardari was sworn in as President on 10 March 2024 for a second term.' },
  { id: 'ca-2024-4', year: '2024', question: 'Approximately how large was the IMF Extended Fund Facility approved for Pakistan in September 2024?', options: ['US$3 billion', 'US$7 billion', 'US$11 billion', 'US$1 billion'], correctIndex: 1, explanation: 'The IMF approved a 37-month EFF of about US$7 billion (SDR 5.32 billion) on 25 September 2024.' },
  { id: 'ca-2024-5', year: '2024', question: 'For which term was Pakistan elected a non-permanent member of the UN Security Council in June 2024?', options: ['2024–2025', '2025–2026', '2026–2027', '2023–2024'], correctIndex: 1, explanation: 'Pakistan was elected for the 2025–26 term — its eighth time on the Council.' },
  { id: 'ca-2024-6', year: '2024', question: 'Which team won the ICC Men’s T20 World Cup 2024?', options: ['South Africa', 'Australia', 'India', 'England'], correctIndex: 2, explanation: 'India won, defeating South Africa in the final on 29 June 2024.' },
  { id: 'ca-2024-7', year: '2024', question: 'The 2024 Nobel Peace Prize was awarded to:', options: ['Nihon Hidankyō', 'The WHO', 'Narges Mohammadi', 'The UNHCR'], correctIndex: 0, explanation: 'It went to Nihon Hidankyō, the Japanese atomic-bomb survivors’ organisation.' },
  { id: 'ca-2024-8', year: '2024', question: 'Which city hosted the 2024 Summer Olympics?', options: ['Tokyo', 'Los Angeles', 'Paris', 'Rio de Janeiro'], correctIndex: 2, explanation: 'The 2024 Summer Olympics were held in Paris, France.' },
  { id: 'ca-2024-9', year: '2024', question: 'What is the duration of Pakistan’s IMF Extended Fund Facility approved in 2024?', options: ['12 months', '24 months', '37 months', '60 months'], correctIndex: 2, explanation: 'It is a 37-month arrangement.' },
  { id: 'ca-2024-10', year: '2024', question: 'Which group won the most National Assembly seats in the February 2024 election?', options: ['PML-N', 'PPP', 'PTI-backed independents', 'MQM-P'], correctIndex: 2, explanation: 'PTI-backed independent candidates won the most seats, ahead of PML-N and PPP.' },

  // 2025
  { id: 'ca-2025-1', year: '2025', question: 'Which city hosted the 25th SCO Heads of State summit in 2025?', options: ['Astana', 'Tianjin', 'Samarkand', 'Bishkek'], correctIndex: 1, explanation: 'The 2025 SCO summit was held in Tianjin, China (31 Aug–1 Sep 2025).' },
  { id: 'ca-2025-2', year: '2025', question: 'Who was awarded the 2025 Nobel Peace Prize?', options: ['Volodymyr Zelensky', 'María Corina Machado', 'The UN', 'Greta Thunberg'], correctIndex: 1, explanation: 'It was awarded to María Corina Machado of Venezuela.' },
  { id: 'ca-2025-3', year: '2025', question: 'Which country officially hosted the ICC Champions Trophy 2025?', options: ['India', 'Pakistan', 'United Arab Emirates', 'Sri Lanka'], correctIndex: 1, explanation: 'Pakistan was the host; India’s matches were played at a neutral venue in the UAE.' },
  { id: 'ca-2025-4', year: '2025', question: 'Which team won the ICC Champions Trophy 2025?', options: ['New Zealand', 'Pakistan', 'India', 'Australia'], correctIndex: 2, explanation: 'India won, defeating New Zealand in the final — its third Champions Trophy title.' },
  { id: 'ca-2025-5', year: '2025', question: 'To which rank was Army Chief Asim Munir promoted in May 2025?', options: ['General', 'Field Marshal', 'Lieutenant General', 'Admiral'], correctIndex: 1, explanation: 'He was promoted to Field Marshal on 20 May 2025.' },
  { id: 'ca-2025-6', year: '2025', question: 'When did Pakistan begin its UN Security Council non-permanent term?', options: ['January 2025', 'June 2024', 'July 2025', 'January 2026'], correctIndex: 0, explanation: 'Pakistan assumed the seat on 2 January 2025.' },
  { id: 'ca-2025-7', year: '2025', question: 'Asim Munir became which person in Pakistan’s history to hold the rank of Field Marshal?', options: ['The first', 'The second', 'The third', 'The fifth'], correctIndex: 1, explanation: 'He is the second, after Ayub Khan.' },
  { id: 'ca-2025-8', year: '2025', question: 'In which month of 2025 did Pakistan hold the UN Security Council presidency?', options: ['January', 'July', 'September', 'December'], correctIndex: 1, explanation: 'Pakistan held the rotating presidency in July 2025.' },
  { id: 'ca-2025-9', year: '2025', question: 'The 2025 SCO summit — the largest in its history — adopted which declaration?', options: ['Samarkand Declaration', 'Tianjin Declaration', 'Beijing Declaration', 'Astana Declaration'], correctIndex: 1, explanation: 'Members adopted the Tianjin Declaration.' },
  { id: 'ca-2025-10', year: '2025', question: 'New financing facility the IMF approved for Pakistan alongside the EFF review in 2025:', options: ['Rapid Financing Instrument', 'Resilience and Sustainability Facility', 'Stand-By Arrangement', 'Flexible Credit Line'], correctIndex: 1, explanation: 'The IMF approved a Resilience and Sustainability Facility (RSF) arrangement. (⚠️ Verify exact timing.)' },
]
