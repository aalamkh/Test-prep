// Reading content written with deliberately advanced, exam-level vocabulary so
// the tap-to-define feature is exercised on the kind of words the FIA CBT tests.
// These feed the Dashboard's featured passage now and the Notes/Comprehension
// modules later.

export interface Passage {
  id: string
  title: string
  body: string
}

export const FEATURED_PASSAGE: Passage = {
  id: 'integrity-of-institutions',
  title: 'On the Integrity of Public Institutions',
  body: `A meritorious civil servant must cultivate an unwavering probity, for the legitimacy of any institution is contingent upon the rectitude of those who administer it. Where bureaucratic discretion is exercised with impunity, malfeasance proliferates and public confidence inexorably erodes. Conversely, scrupulous adherence to procedure—however onerous—engenders an ethos of accountability that no perfunctory reform can replicate. The astute administrator therefore eschews expediency, resists the blandishments of patronage, and remains sedulous in the discharge of every obligation entrusted to him.`,
}

export const SAMPLE_PASSAGES: Passage[] = [
  FEATURED_PASSAGE,
  {
    id: 'global-economy',
    title: 'Volatility in the Global Economy',
    body: `Protracted fiscal imprudence can precipitate a deleterious cycle of inflation and stagnation. When sovereign debt becomes untenable, creditors grow circumspect, capital flight ensues, and the currency depreciates precipitously. Prudent stewardship demands a judicious equilibrium between austerity and stimulus, lest remedial measures prove either negligible or ruinous.`,
  },
]
