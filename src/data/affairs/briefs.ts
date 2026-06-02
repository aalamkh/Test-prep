import type { AnalyticalBrief } from './types'

// Short analytical briefs. These build the "evaluating arguments" / cause-and-
// effect reasoning the syllabus tests. Embedded facts are kept conservative.

export const BRIEFS: AnalyticalBrief[] = [
  {
    id: 'brief-unsc',
    title: 'Pakistan’s Non-Permanent UNSC Seat (2025–26)',
    issue: 'What is the significance of Pakistan’s election to the UN Security Council for 2025–26, and what are its limits?',
    analysis: [
      'Significance: a non-permanent seat amplifies a state’s diplomatic voice, granting it a vote on resolutions, a turn at the rotating presidency, and a platform to spotlight its priorities (for Pakistan, notably Kashmir and counter-terrorism).',
      'Cause: election by a two-thirds majority of the General Assembly reflects broad diplomatic goodwill and effective coalition-building rather than military or economic weight.',
      'Effect: the seat affords agenda-setting influence but not decisive power — non-permanent members lack the veto wielded by the five permanent members.',
      'Critical caveat: the tenure is brief (two years) and outcomes on contentious issues are constrained by great-power rivalry, so symbolic gains often outstrip substantive ones.',
    ],
  },
  {
    id: 'brief-imf',
    title: 'Why Pakistan Returns to the IMF',
    issue: 'What drives Pakistan’s recurring IMF programmes, and what trade-offs do they impose?',
    analysis: [
      'Cause: chronic twin deficits (fiscal and current-account), low tax-to-GDP ratio and thin foreign-exchange reserves periodically push the country toward a balance-of-payments crisis.',
      'Mechanism: an IMF programme unlocks financing and signals credibility, often catalysing further loans from bilateral partners and multilateral lenders.',
      'Effect: conditions typically require fiscal consolidation — higher taxes, reduced subsidies and market-based energy pricing — which stabilise the economy but raise short-term costs of living.',
      'Evaluating the argument: critics contend repeated bailouts treat symptoms rather than causes; proponents reply that, absent structural reform, the alternative is disorderly default. The durable fix lies in broadening the tax base and boosting exports, not in the loan itself.',
    ],
  },
  {
    id: 'brief-cpec',
    title: 'CPEC and Pakistan’s Strategic Economy',
    issue: 'How should one weigh the opportunities of CPEC against the debt-sustainability concerns it raises?',
    analysis: [
      'Opportunity: the China–Pakistan Economic Corridor channels investment into energy and transport infrastructure (notably Gwadar port and power projects), easing chronic bottlenecks.',
      'Strategic significance: it links western China to the Arabian Sea, giving Pakistan geo-economic leverage as a transit hub.',
      'Effect / risk: large external financing adds to the debt burden, and the gains depend on converting infrastructure into productive industrial capacity and exports.',
      'Balanced view: infrastructure is necessary but not sufficient — without governance reform, security, and a competitive private sector, corridors alone do not guarantee prosperity.',
    ],
  },
  {
    id: 'brief-multipolar',
    title: 'The Shift Toward a Multipolar World',
    issue: 'Do bodies like the SCO and BRICS signal a genuine reordering of global power, or merely rhetoric?',
    analysis: [
      'Argument for: the expansion of the SCO and BRICS, and initiatives such as cross-border settlement in local currencies, suggest a deliberate hedging against Western-dominated institutions.',
      'Argument against: these blocs are internally divided (e.g. competing interests among large members), lack the binding institutions of the West, and still transact largely in the US dollar.',
      'Significance for Pakistan: multipolarity widens its diplomatic options, allowing it to court multiple partners rather than align exclusively with one bloc.',
      'Judgement: the evidence points to incremental diffusion of power rather than an abrupt transfer — a more crowded order, not yet a wholly new one.',
    ],
  },
]
