// Sample course copy for the prototype. Facts follow UK guidance (FSA / FSS) as listed on the live site.
// Have the content editor re-check every figure before launch.

export const MODULES = [
  {
    n: 1,
    slug: 'what-food-hygiene-is',
    title: 'What food hygiene is',
    minutes: 10,
    intro:
      'Food hygiene is everything you do to stop food from making someone ill. It is a legal duty for every food business and every person who handles food.',
    points: [
      'Food businesses must make sure staff are supervised and trained to a level that fits their work.',
      'Hygiene protects customers, but also the business: outbreaks lead to closures, fines and a poor rating.',
      'Four things cause harm: bacteria and other microbes, chemicals, physical objects and allergens.',
      'Your job is to prevent, spot and report problems. You are not expected to fix everything alone.',
    ],
    questions: [
      {
        q: 'Who is responsible for food hygiene in a food business?',
        options: ['Only the manager', 'Everyone who handles food', 'Only the environmental health officer', 'Only the supplier'],
        answer: 1,
        why: 'Everyone who handles food has a part in keeping it safe, and the business must train them for it.',
      },
    ],
  },
  {
    n: 2,
    slug: 'food-contamination',
    title: 'Food contamination',
    minutes: 12,
    mostTested: true,
    intro:
      'Contamination means something harmful has got into food. Knowing the four types, and how they travel, is the base of the whole test.',
    points: [
      'Biological: bacteria, viruses, moulds. The cause of most food poisoning.',
      'Chemical: cleaning products, pesticides. Always store them away from food, in labelled containers.',
      'Physical: glass, plastic, plasters, jewellery, hair. Blue plasters are used so they can be spotted.',
      'Allergenic: allergens passing from one food to another.',
      'Cross-contamination moves harmful microbes from raw food to ready-to-eat food, by hands, boards, knives, cloths or drips.',
    ],
    questions: [
      {
        q: 'Why are kitchen plasters usually blue?',
        options: ['They are cheaper', 'They are easy to spot if they fall into food', 'They are waterproof only in blue', 'It is the law for all plasters'],
        answer: 1,
        why: 'Blue is not a colour found in most food, so a lost plaster is easier to see.',
      },
      {
        q: 'Which is an example of cross-contamination?',
        options: [
          'Cooking chicken to 70\u00b0C for 2 minutes',
          'Using one chopping board for raw chicken and then salad',
          'Storing food in a labelled container',
          'Washing hands before starting work',
        ],
        answer: 1,
        why: 'Microbes from the raw chicken transfer to the salad, which will not be cooked afterwards.',
      },
    ],
  },
  {
    n: 3,
    slug: 'food-poisoning-bacteria',
    title: 'Food poisoning bacteria',
    minutes: 14,
    mostTested: true,
    intro:
      'Bacteria need food, moisture, warmth and time. Remove any one of those and they stop multiplying. Under the right conditions they can double in as little as 10 to 20 minutes.',
    points: [
      'Campylobacter: raw poultry. The most common cause of food poisoning in the UK.',
      'Salmonella: raw eggs, poultry and meat.',
      'E. coli O157: undercooked minced meat, unwashed vegetables. Very small doses can make people seriously ill.',
      'Listeria: chilled ready-to-eat foods such as pate and smoked fish. It grows in the fridge, and is dangerous in pregnancy.',
      'Bacillus cereus: cooked rice left warm. Staphylococcus aureus: carried on skin and in noses.',
    ],
    questions: [
      {
        q: 'Which bacterium is the most common cause of food poisoning in the UK?',
        options: ['Listeria', 'Campylobacter', 'Bacillus cereus', 'E. coli O157'],
        answer: 1,
        why: 'Campylobacter is mostly found on raw poultry.',
      },
      {
        q: 'Bacteria need four things to grow. Which is NOT one of them?',
        options: ['Moisture', 'Warmth', 'Time', 'Bright light'],
        answer: 3,
        why: 'They need food, moisture, warmth and time. Light is not required.',
      },
    ],
  },
  {
    n: 4,
    slug: 'handwashing-and-fitness-to-work',
    title: 'Handwashing and fitness to work',
    minutes: 10,
    mostTested: true,
    intro:
      'Hands are the main route by which microbes get from people to food. Washing properly, and staying off work when ill, prevents most of it.',
    points: [
      'Wash with warm water and soap for about 20 seconds, then dry with a single-use towel.',
      'Wash before starting, after the toilet, after handling raw food or waste, after breaks, and after touching your face or phone.',
      'Tell your manager before working if you have diarrhoea or vomiting. Stay off work until you have had no symptoms for 48 hours.',
      'Cover cuts with a waterproof blue plaster. Keep nails short and clean, and remove jewellery and watches.',
      'Wear clean work clothes and keep your hair tied back or covered.',
    ],
    questions: [
      {
        q: 'You have had vomiting. When can you go back to handling food?',
        options: [
          'As soon as you feel better',
          'After 12 hours without symptoms',
          'After 48 hours without symptoms',
          'After your next shift starts',
        ],
        answer: 2,
        why: 'Stay off work until you have been symptom-free for 48 hours.',
      },
    ],
  },
  {
    n: 5,
    slug: 'safe-food-preparation',
    title: 'Safe food preparation',
    minutes: 12,
    mostTested: true,
    intro:
      'Safe preparation is mostly about keeping raw and ready-to-eat food apart, and not giving bacteria time.',
    points: [
      'Use separate, colour-coded boards and knives for raw meat, fish, cooked food, vegetables and dairy.',
      'Do not wash raw chicken. It spreads droplets around the kitchen and does not remove bacteria.',
      'Defrost in the fridge, on the lowest shelf, in a container that catches drips.',
      'Wash fruit and vegetables that will be eaten raw.',
      'Take only as much food out of the fridge as you can work on, and return the rest.',
    ],
    boards: [
      { colour: 'Red', use: 'Raw meat and poultry', hex: '#c62f2f' },
      { colour: 'Blue', use: 'Raw fish', hex: '#2f6fd1' },
      { colour: 'Yellow', use: 'Cooked meat', hex: '#e8b923' },
      { colour: 'Green', use: 'Salad and fruit', hex: '#2e9e5b' },
      { colour: 'Brown', use: 'Vegetables', hex: '#8a5a2b' },
      { colour: 'White', use: 'Bakery and dairy', hex: '#ffffff' },
    ],
    questions: [
      {
        q: 'Where should raw meat be stored in a fridge?',
        options: ['On the top shelf', 'On the bottom shelf', 'Next to cooked food', 'In the door'],
        answer: 1,
        why: 'Bottom shelf, so nothing can drip onto food below it.',
      },
    ],
  },
  {
    n: 6,
    slug: 'fifo-and-date-labels',
    title: 'FIFO and date labels',
    minutes: 8,
    intro:
      'FIFO means first in, first out: use the oldest stock first. Labels tell you how long food stays safe or good.',
    points: [
      'Use by is about safety. Never use food past its use-by date, even if it looks and smells fine.',
      'Best before is about quality. Food past it is usually safe but may not be at its best.',
      'Label opened and prepared food with the date it was made or opened, and when to use it by.',
      'Store dry goods off the floor, in sealed containers.',
    ],
    questions: [
      {
        q: 'Food is one day past its use-by date. What should you do?',
        options: ['Cook it thoroughly and use it', 'Sniff it first', 'Throw it away', 'Sell it at a discount'],
        answer: 2,
        why: 'Use-by is about safety. Food past it must not be used.',
      },
    ],
  },
  {
    n: 7,
    slug: 'temperature-control',
    title: 'Temperature control',
    minutes: 15,
    mostTested: true,
    intro:
      'Most food safety rules come down to temperature. Keep cold food cold, hot food hot, and cook it through.',
    points: [
      'Chilled food must be kept at 8\u00b0C or below by law in England, Wales and Northern Ireland. Set fridges to 5\u00b0C or below.',
      'Keep freezers at -18\u00b0C or below.',
      'The danger zone is 8\u00b0C to 63\u00b0C. Bacteria multiply fastest in it.',
      'Cook to 70\u00b0C for 2 minutes at the centre, or an equivalent combination.',
      'Hot hold at 63\u00b0C or above. Cool cooked food quickly and get it into the fridge within 1 to 2 hours.',
      'Check probes with iced water (-1\u00b0C to 1\u00b0C) and boiling water (99\u00b0C to 101\u00b0C).',
    ],
    table: {
      caption: 'Key UK food temperatures',
      head: ['Situation', 'Temperature', 'Notes'],
      rows: [
        ['Chilled food', '8\u00b0C or below', 'Legal limit in England, Wales and Northern Ireland'],
        ['Fridge setting', '5\u00b0C or below', 'Advice'],
        ['Freezer', '-18\u00b0C or below', 'Advice'],
        ['Danger zone', '8\u00b0C to 63\u00b0C', 'Bacteria multiply fastest'],
        ['Cooking', '70\u00b0C for 2 minutes', 'Or 65\u00b0C for 10 min, 75\u00b0C for 30 sec, 80\u00b0C for 6 sec'],
        ['Hot holding', '63\u00b0C or above', 'In Scotland: above 63\u00b0C'],
        ['Cooling', 'In the fridge within 1 to 2 hours', 'Some councils advise below 8\u00b0C within 90 minutes'],
      ],
    },
    questions: [
      {
        q: 'What is the legal maximum temperature for chilled food in England?',
        options: ['3\u00b0C', '5\u00b0C', '8\u00b0C', '63\u00b0C'],
        answer: 2,
        why: '8\u00b0C or below is the legal limit. 5\u00b0C is the advised fridge setting.',
      },
      {
        q: 'Which is a safe cooking combination at the centre of the food?',
        options: ['63\u00b0C for 2 minutes', '70\u00b0C for 2 minutes', '50\u00b0C for 10 minutes', '70\u00b0C for 2 seconds'],
        answer: 1,
        why: '70\u00b0C held for 2 minutes at the centre.',
      },
    ],
  },
  {
    n: 8,
    slug: 'cleaning-schedules',
    title: 'Cleaning schedules',
    minutes: 10,
    intro:
      'Cleaning removes dirt and grease. Disinfecting kills the microbes left behind. Surfaces that touch food need both.',
    points: [
      'Clean first, then disinfect. Disinfectant does not work well on a dirty surface.',
      'Leave disinfectant on the surface for the contact time on the label.',
      'A cleaning schedule says what is cleaned, how, how often, by whom, and with what.',
      'Clean as you go, and wash and dry cloths, or use single-use wipes. A damp cloth is a breeding ground.',
    ],
    questions: [
      {
        q: 'What is the correct order for cleaning a work surface?',
        options: ['Disinfect, then clean', 'Clean, then disinfect', 'Disinfect only', 'Wipe with a dry cloth'],
        answer: 1,
        why: 'Remove dirt first so the disinfectant can reach the microbes.',
      },
    ],
  },
  {
    n: 9,
    slug: 'pest-control-and-waste',
    title: 'Pest control and waste',
    minutes: 8,
    intro:
      'Pests carry bacteria and contaminate food. Waste attracts them. Controlling one controls the other.',
    points: [
      'Signs of pests: droppings, gnaw marks, nests, damaged packaging, live or dead insects.',
      'Report any sign straight away. Do not try to deal with it yourself.',
      'Keep bins lidded, emptied often and away from food areas. Wash hands after handling waste.',
      'Seal gaps, keep doors closed, and use fly screens where windows open.',
    ],
    questions: [
      {
        q: 'You find droppings in a dry store. What do you do?',
        options: ['Sweep them up and say nothing', 'Report it straight away', 'Wait to see if it happens again', 'Move the stock'],
        answer: 1,
        why: 'Always report signs of pests so the manager can arrange control.',
      },
    ],
  },
  {
    n: 10,
    slug: 'kitchen-hygiene-requirements',
    title: 'Kitchen hygiene requirements',
    minutes: 10,
    intro: 'The premises themselves must make good hygiene possible.',
    points: [
      'A dedicated handwash basin with hot and cold water, soap and a way to dry hands. Not the food sink.',
      'Smooth, easy-to-clean, non-absorbent surfaces for floors, walls and worktops.',
      'Good lighting and ventilation, and drainage that works.',
      'Separate space or time for raw and ready-to-eat food.',
      'Staff changing and toilet facilities that do not open straight onto food areas.',
    ],
    questions: [
      {
        q: 'Which sink should staff use to wash their hands?',
        options: ['The vegetable sink', 'The dishwashing sink', 'A dedicated handwash basin', 'Any sink with water'],
        answer: 2,
        why: 'Handwash basins are separate so hands are never washed where food is.',
      },
    ],
  },
  {
    n: 11,
    slug: 'the-14-allergens',
    title: 'The 14 allergens',
    minutes: 14,
    intro:
      'In the UK, 14 allergens must be declared. A reaction can be fatal, so accurate information is a matter of safety, not service.',
    allergens: [
      'Celery',
      'Cereals containing gluten',
      'Crustaceans',
      'Eggs',
      'Fish',
      'Lupin',
      'Milk',
      'Molluscs',
      'Mustard',
      'Tree nuts',
      'Peanuts',
      'Sesame',
      'Soya',
      'Sulphur dioxide and sulphites',
    ],
    points: [
      'Businesses must give allergen information for all food they sell. Prepacked-for-direct-sale food needs a full ingredient label with allergens in bold (Natasha\u2019s Law).',
      'Never guess. If you do not know, say so and ask someone who does.',
      'Cross-contact happens through shared oil, utensils, boards, hands or surfaces. Cooking does not remove an allergen.',
      'If someone shows signs of a severe reaction, call 999 and say "anaphylaxis".',
    ],
    questions: [
      {
        q: 'How many allergens must be declared in the UK?',
        options: ['8', '12', '14', '20'],
        answer: 2,
        why: 'There are 14 declarable allergens.',
      },
      {
        q: 'A customer asks if a dish contains sesame and you do not know. What do you do?',
        options: ['Say it is probably fine', 'Say no to be safe', 'Check with someone who knows, then answer', 'Ask them to taste a little'],
        answer: 2,
        why: 'Never guess about allergens. Check, then give accurate information.',
      },
    ],
  },
  {
    n: 12,
    slug: 'haccp-7-principles',
    title: 'HACCP\u2019s 7 principles',
    minutes: 14,
    intro:
      'HACCP is a way to find what could go wrong in your kitchen and put controls on the steps that matter most. UK food businesses must have food safety procedures based on its principles.',
    steps: [
      'Identify the hazards.',
      'Find the critical control points.',
      'Set critical limits for each one.',
      'Monitor them.',
      'Decide the corrective action if a limit is missed.',
      'Verify that the system works.',
      'Keep records.',
    ],
    points: [
      'Cooking chicken is a classic critical control point. The critical limit is the core temperature and time.',
      'Small businesses can use a simple, flexible method such as Safer Food, Better Business.',
    ],
    questions: [
      {
        q: 'What is a critical limit?',
        options: [
          'The maximum number of staff in a kitchen',
          'The value that must be met to keep a hazard under control',
          'The last date a food can be sold',
          'A type of inspection',
        ],
        answer: 1,
        why: 'For example, a core temperature of 70\u00b0C for 2 minutes when cooking.',
      },
    ],
  },
  {
    n: 13,
    slug: 'uk-food-safety-law',
    title: 'UK food safety law',
    minutes: 12,
    intro: 'Law sets the minimum. It also sets out who is responsible and what happens if rules are broken.',
    points: [
      'The Food Safety Act 1990 makes it an offence to sell food that is unsafe or not what the customer asked for.',
      'Retained EU hygiene rules and the Food Safety and Hygiene Regulations set the detailed requirements.',
      'Food businesses must register with the local council at least 28 days before trading. Registration is free.',
      'Environmental health officers can inspect without notice, and can serve notices or close premises that pose a risk.',
      'In Scotland the regulator is Food Standards Scotland, with some different rules.',
    ],
    questions: [
      {
        q: 'How long before trading must a food business register with its council?',
        options: ['The day it opens', '7 days', '28 days', '6 months'],
        answer: 2,
        why: 'Register at least 28 days before trading. It is free.',
      },
    ],
  },
  {
    n: 14,
    slug: 'delivery-checks',
    title: 'Delivery checks',
    minutes: 8,
    intro: 'Food can be unsafe before it reaches your door. Check every delivery, and reject what fails.',
    points: [
      'Check temperatures on arrival: chilled at 8\u00b0C or below, frozen at -18\u00b0C or below, with no sign of thawing.',
      'Check dates, packaging, labels, and the cleanliness of the vehicle.',
      'Get chilled and frozen items into storage quickly.',
      'Keep a record of the checks, and of anything rejected. Traceability depends on it.',
    ],
    questions: [
      {
        q: 'A chilled delivery measures 12\u00b0C. What do you do?',
        options: ['Accept it and refrigerate', 'Reject it and record why', 'Cook it today', 'Freeze it'],
        answer: 1,
        why: 'It is above the 8\u00b0C limit, so reject it and note the reason.',
      },
    ],
  },
  {
    n: 15,
    slug: 'food-safety-checks-and-audits',
    title: 'Food safety checks and audits',
    minutes: 10,
    intro: 'Writing it down proves you did it. Records are what an inspector asks for first.',
    points: [
      'Typical records: fridge and hot-hold temperatures, cooking probe checks, cleaning, deliveries, training and pest checks.',
      'In England, Wales and Northern Ireland, inspections lead to a rating from 5 (very good) to 0 (urgent improvement necessary).',
      'In Scotland, businesses get Pass, Improvement Required or Exempt.',
      'Fix problems quickly and write down what you did.',
    ],
    questions: [
      {
        q: 'What is the best rating under the Food Hygiene Rating Scheme in England?',
        options: ['1', '3', '5', '10'],
        answer: 2,
        why: 'Ratings run from 0 to 5. 5 is very good.',
      },
    ],
  },
]

export const getModule = (slug) => MODULES.find((m) => m.slug === slug)
