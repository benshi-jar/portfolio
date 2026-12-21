// Jobs and leadership roles.
// kind: 'work' | 'leadership'   (each kind gets its own group in the Experience section)
// Dates are 'YYYY' or 'YYYY-MM'. end: null means "Present".
// For roles you return to (e.g. every tax season), use `periods` instead of start/end.
// tags and location are optional.

export const experience = [
  {
    id: 'windloch',
    kind: 'work',
    role: 'Production Assistant',
    org: 'Windloch LLC',
    location: 'Deer Park, NY',
    start: '2026-06',
    end: '2026-08',
    bullets: [
      'Assembled window frames and receptors using measurements, hand/power tools, gaskets, silicone, and protective tape.',
      'Operated a CNC machine and followed technical drawings to build window frame assemblies to exact specifications.',
      'Produced hundreds of units on a small team, following set procedures and inspecting work for accuracy and defects.',
    ],
  },
  {
    id: 'rossman-tax',
    kind: 'work',
    role: 'Staff Assistant',
    org: 'Rossman Tax Service Inc.',
    location: 'Port Jefferson Station, NY',
    periods: [
      { start: '2026-01', end: '2026-04' },
      { start: '2025-01', end: '2025-04' },
    ],
    bullets: [
      'Handled 1,000+ confidential client tax files over two tax seasons, keeping client records accurate in ATOM and Onvio.',
      'Served about 15 walk-in clients daily, and 30+ daily when processing online client submissions in the Onvio portal.',
      'Answered client calls, contacted clients for missing documents, and coordinated appointments and tax return pickups.',
    ],
    tags: ['ATOM', 'Onvio'],
  },
  {
    id: 'mu-alpha-theta',
    kind: 'leadership',
    role: 'Vice President',
    org: 'Mu Alpha Theta, Ward Melville High School',
    location: 'East Setauket, NY',
    start: '2024',
    end: '2026',
    bullets: [
      'As vice president (2025-2026), led a new peer math tutoring program and helped run club events.',
    ],
  },
  {
    id: 'cteen',
    kind: 'leadership',
    role: 'Chapter Leader',
    org: 'CTeen, Village Chabad Stony Brook',
    location: 'Stony Brook, NY',
    start: '2022',
    end: '2026',
    bullets: [
      'Helped lead a chapter of about 30 teens as chapter leader from 2024 to 2026, organizing activities and chapter events.',
      'Gave a talk on Jewish identity and pride at a Shabbaton, and spoke to groups at chapter events.',
    ],
  },
  {
    id: 'wm-cs-club',
    kind: 'leadership',
    role: 'Member',
    org: 'Ward Melville Computer Science Club',
    location: 'East Setauket, NY',
    start: '2023',
    end: '2026',
    bullets: [
      "Competed for Ward Melville at UPenn's PClassic programming contest, solving timed problems as a team.",
    ],
  },
];
