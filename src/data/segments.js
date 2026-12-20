// "Who it is for" pages. Sample copy for the prototype; confirm details with the content editor.
export const SEGMENTS = [
  {
    slug: 'catering',
    title: 'Catering and kitchen staff',
    short: 'Chefs, cooks, kitchen assistants, cafe and takeaway workers',
    level: 'level-2',
    lead: 'If you prepare, cook or serve open food, Level 2 is the certificate employers expect.',
    points: [
      'Covers all 15 modules, with kitchen examples throughout.',
      'Supervising a team? Add Level 3 for HACCP, records and training staff.',
      'Front-of-house with only wrapped food can take Level 1.',
    ],
    facts: ['Cook to 70\u00b0C for 2 minutes at the centre', 'Hot hold at 63\u00b0C or above', 'Chilled food at 8\u00b0C or below'],
  },
  {
    slug: 'selling-food',
    title: 'Selling food from home or a stall',
    short: 'Home bakers, market stallholders and small event sellers',
    level: 'level-2',
    lead: 'No law says you must hold a certificate to sell food, but you must be trained for what you do. A certificate is the usual way to show it.',
    points: [
      'Register your food business with your council at least 28 days before you trade. It is free.',
      'Markets, event organisers and some buyers ask for proof of training.',
      'Level 2 for open food and drink, Level 1 for sealed shop-bought goods.',
      'Food packed before sale needs a full allergen label (Natasha\u2019s Law).',
    ],
    facts: ['Councils may inspect home kitchens', 'New businesses can wait months for a first rating', 'Bring a fridge or cool box with a thermometer'],
  },
  {
    slug: 'schools',
    title: 'Schools and education settings',
    short: 'Catering teams, lunchtime staff and teaching staff who handle food',
    level: 'level-2',
    lead: 'Anyone preparing or serving open food in a school needs training that fits the job, with extra care for allergens.',
    points: [
      'Kitchen teams usually take Level 2, and the cook-in-charge often takes Level 3.',
      'Staff who only supervise packed lunches may need Level 1 or allergen awareness.',
      'Check your school, trust or council policy for the level they ask for.',
    ],
    facts: ['Allergen information matters most with children', 'Keep training records for inspection', 'Refresh about every 3 years'],
  },
  {
    slug: 'scotland',
    title: 'Food hygiene in Scotland',
    short: 'Rules and ratings that differ from England, Wales and Northern Ireland',
    level: 'level-2',
    lead: 'The principles are the same. Some temperatures, the regulator and the rating scheme differ.',
    points: [
      'The regulator is Food Standards Scotland, with its own guidance.',
      'Businesses get Pass, Improvement Required or Exempt under the Food Hygiene Information Scheme.',
      'Reheating: 82\u00b0C or above is the legal requirement in Scotland.',
      'Hot holding is above 63\u00b0C in Scotland.',
    ],
    facts: ['Food Standards Scotland issues the guidance', 'No 0 to 5 star rating', 'Our course notes where Scotland differs'],
  },
]
export const getSegment = (slug) => SEGMENTS.find((s) => s.slug === slug)
