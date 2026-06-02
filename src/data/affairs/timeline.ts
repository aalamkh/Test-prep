import type { TimelineEvent } from './types'

// Exam-relevant dates. Historical facts are well-established; the most recent
// entries (2024–2026) carry verify: true where confirmation is advisable.

export const TIMELINE: TimelineEvent[] = [
  // ── National days & milestones ─────────────────────────────────────────────
  { id: 'tl-pakday', date: '23 Mar 1940', sortKey: 19400323, category: 'national-day', title: 'Pakistan (Lahore) Resolution', detail: 'The All-India Muslim League adopted the Lahore Resolution demanding separate states for Muslims. Pakistan Day (23 March) also marks the 1956 Republic.' },
  { id: 'tl-indep', date: '14 Aug 1947', sortKey: 19470814, category: 'national-day', title: 'Independence of Pakistan', detail: 'Pakistan emerged as an independent state; Quaid-e-Azam Muhammad Ali Jinnah became its first Governor-General.' },
  { id: 'tl-quaid-death', date: '11 Sep 1948', sortKey: 19480911, category: 'national-day', title: 'Death of the Quaid-e-Azam', detail: 'Muhammad Ali Jinnah, founder of Pakistan, passed away in Karachi.' },
  { id: 'tl-defence', date: '6 Sep 1965', sortKey: 19650906, category: 'national-day', title: 'Defence Day (Youm-e-Difa)', detail: 'Commemorates Pakistan’s defence during the 1965 war with India.' },
  { id: 'tl-takbeer', date: '28 May 1998', sortKey: 19980528, category: 'national-day', title: 'Youm-e-Takbeer (Nuclear Tests)', detail: 'Pakistan conducted nuclear tests at Chagai, Balochistan, becoming a declared nuclear power.' },
  { id: 'tl-iqbalday', date: '9 Nov 1877', sortKey: 18771109, category: 'national-day', title: 'Birth of Allama Iqbal', detail: 'Allama Muhammad Iqbal, national poet and visionary of Pakistan, was born.' },
  { id: 'tl-quaidday', date: '25 Dec 1876', sortKey: 18761225, category: 'national-day', title: 'Birth of the Quaid-e-Azam', detail: 'Muhammad Ali Jinnah was born in Karachi; 25 December is observed as Quaid Day.' },

  // ── Organizations founded ──────────────────────────────────────────────────
  { id: 'tl-un', date: '24 Oct 1945', sortKey: 19451024, category: 'organization', title: 'United Nations founded', detail: 'The UN was established after the Second World War; headquartered in New York. Pakistan joined in 1947.' },
  { id: 'tl-nato', date: '4 Apr 1949', sortKey: 19490404, category: 'organization', title: 'NATO founded', detail: 'The North Atlantic Treaty Organization, a collective-defence alliance, was formed; headquartered in Brussels.' },
  { id: 'tl-sbp', date: '1 Jul 1948', sortKey: 19480701, category: 'organization', title: 'State Bank of Pakistan established', detail: 'Pakistan’s central bank was inaugurated by Quaid-e-Azam.' },
  { id: 'tl-oic', date: '1969', sortKey: 19690000, category: 'organization', title: 'OIC founded', detail: 'The Organisation of Islamic Cooperation was founded (Rabat, 1969); headquartered in Jeddah. Pakistan is a founding member.' },
  { id: 'tl-saarc', date: '8 Dec 1985', sortKey: 19851208, category: 'organization', title: 'SAARC founded', detail: 'The South Asian Association for Regional Cooperation was established; headquartered in Kathmandu. Pakistan is a founding member.' },
  { id: 'tl-sco', date: '15 Jun 2001', sortKey: 20010615, category: 'organization', title: 'SCO founded', detail: 'The Shanghai Cooperation Organisation was founded in Shanghai. Pakistan became a full member in 2017.' },

  // ── Treaties & wars ────────────────────────────────────────────────────────
  { id: 'tl-1965war', date: '1965', sortKey: 19650000, category: 'treaty-war', title: 'Indo-Pakistani War of 1965', detail: 'War fought primarily over Kashmir; ended by the Tashkent Declaration (1966).' },
  { id: 'tl-1971war', date: '1971', sortKey: 19710000, category: 'treaty-war', title: 'Indo-Pakistani War of 1971', detail: 'The war led to the secession of East Pakistan and the creation of Bangladesh.' },
  { id: 'tl-simla', date: '2 Jul 1972', sortKey: 19720702, category: 'treaty-war', title: 'Simla Agreement', detail: 'Pakistan and India signed the Simla Agreement, establishing the Line of Control in Kashmir.' },
  { id: 'tl-tashkent', date: '10 Jan 1966', sortKey: 19660110, category: 'treaty-war', title: 'Tashkent Declaration', detail: 'Peace agreement that ended the 1965 war, mediated by the Soviet Union.' },

  // ── Recent events (verify the most recent) ─────────────────────────────────
  { id: 'tl-ge2024', date: '8 Feb 2024', sortKey: 20240208, category: 'recent', title: 'Pakistan General Elections 2024', detail: 'Elections for the 16th National Assembly; a PML-N–PPP coalition subsequently formed the government.' },
  { id: 'tl-imf2024', date: '25 Sep 2024', sortKey: 20240925, category: 'recent', title: 'IMF approves US$7bn EFF for Pakistan', detail: 'A 37-month Extended Fund Facility (~US$7 billion) was approved.' },
  { id: 'tl-unsc2024', date: '4 Jun 2024', sortKey: 20240604, category: 'recent', title: 'Pakistan elected to UN Security Council', detail: 'Elected non-permanent member for 2025–26 (8th term) with 182 votes; term began 2 Jan 2025.' },
  { id: 'tl-fm2025', date: '20 May 2025', sortKey: 20250520, category: 'recent', title: 'Asim Munir promoted to Field Marshal', detail: 'The Army Chief became only the second Field Marshal in Pakistan’s history, after Ayub Khan.', verify: true },
  { id: 'tl-sco2025', date: 'Aug–Sep 2025', sortKey: 20250831, category: 'recent', title: 'SCO Tianjin Summit (25th)', detail: 'The largest SCO summit in history; the Tianjin Declaration was adopted and an SCO Development Bank proposed.' },
  { id: 'tl-ct2025', date: 'Feb–Mar 2025', sortKey: 20250300, category: 'recent', title: 'ICC Champions Trophy 2025', detail: 'Hosted by Pakistan (India’s matches at a UAE neutral venue); India won the title.', verify: true },
]
