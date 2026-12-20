export const LEVELS = [
  {
    slug: 'level-1',
    name: 'Level 1',
    price: 7,
    who: 'Staff who only handle wrapped or low-risk food',
    examples: ['Front of house and tills', 'Kitchen porters', 'Delivery and warehouse staff'],
    covers: 'Basic hygiene, handwashing, and what to report.',
    summary:
      'For people who never prepare, cook or serve open food. If you touch open food, take Level 2 instead.',
  },
  {
    slug: 'level-2',
    name: 'Level 2',
    price: 12,
    who: 'Anyone who prepares, cooks or serves open food',
    examples: ['Chefs, cooks and kitchen assistants', 'Café and takeaway staff', 'Home bakers and market sellers'],
    covers: 'All 15 modules: contamination, temperature control, cleaning, allergens, HACCP.',
    summary:
      'The level most UK employers ask for. Covers every module in the free course, tested in 30 questions.',
    recommended: true,
  },
  {
    slug: 'level-3',
    name: 'Level 3',
    price: 19,
    who: 'Supervisors, head chefs and managers',
    examples: ['Head chefs', 'Shift supervisors', 'Owners and managers'],
    covers: 'HACCP, food safety records, supervising staff, risk assessment, food safety culture.',
    summary:
      'Scenario questions for people who run a kitchen. Level 2 is recommended first, but not required.',
  },
  {
    slug: 'allergen',
    name: 'Allergen awareness',
    price: 9,
    who: 'Anyone who takes orders, serves, prepares or labels food',
    examples: ['Waiting staff', 'Prep and packing teams', 'Deli and bakery counters'],
    covers: 'The 14 UK allergens, Natasha\u2019s Law labelling, cross-contact, responding to anaphylaxis.',
    summary:
      'A focused certificate on allergens. Level 2 already includes allergens as one module.',
  },
]

export const getLevel = (slug) => LEVELS.find((l) => l.slug === slug)

export const FAQ_HOME = [
  {
    q: 'Do I really pay nothing if I fail?',
    a: 'Correct. The course, practice test, certificate test and retakes are free. We take no card details before the test. You pay for the certificate only after you pass.',
  },
  {
    q: 'Is this a regulated qualification?',
    a: 'No. These are certificates of completion, not Ofqual-regulated or accredited qualifications. Most food businesses ask for proof of training, not a regulated award, but check with your employer or college if you are unsure.',
  },
  {
    q: 'How long does the certificate last?',
    a: 'There is no legal expiry date. The certificate shows your pass date, and employers commonly expect a refresher about every 3 years.',
  },
  {
    q: 'How does an employer check my certificate?',
    a: 'Every certificate has an ID like HP-XXXX-XXXX and a QR code. Scanning it, or typing the ID into the checker, shows your name, level and pass date. The check is free and needs no account.',
  },
  {
    q: 'Can I take the test on my phone?',
    a: 'Yes. The course and test work on phones, tablets and computers, and there is no time limit.',
  },
]
