// Rule-based AI assistant knowledge base
// Maps keywords/phrases to structured answers

export const FAQ_KNOWLEDGE = [
  {
    id: 'faq-register',
    keywords: ['register', 'registration', 'sign up', 'enroll', 'how to vote', 'first time', 'new voter', 'form 6'],
    relatedNodes: ['registration'],
    response: {
      scenario: 'Voter Registration',
      steps: [
        'Visit voters.eci.gov.in or download the Voter Helpline app',
        'Click "New Voter Registration" and fill Form 6',
        'Upload proof of age (Aadhar/Birth Certificate) and proof of address',
        'Submit and save your reference number',
        'A BLO (Booth Level Officer) will verify your details within 1–3 weeks',
        'Download your EPIC card once approved',
      ],
      tip: '💡 The entire process takes 15–20 minutes online. Do it today!',
      link: 'https://voters.eci.gov.in',
    },
  },
  {
    id: 'faq-check-name',
    keywords: ['check name', 'voter list', 'am i registered', 'on the list', 'find name', 'electoral roll', 'verify name'],
    relatedNodes: ['verification'],
    response: {
      scenario: 'Check Voter List',
      steps: [
        'Go to electoralsearch.eci.gov.in',
        'Enter your name, date of birth, and state',
        'Or search by EPIC number (Voter ID card number)',
        'Your serial number, booth number, and polling station will be shown',
        'Note these down — you\'ll need them on election day',
      ],
      tip: '💡 Rolls are updated quarterly. Always verify before each election!',
    },
  },
  {
    id: 'faq-no-voter-id',
    keywords: ['lost voter id', 'no voter id', 'voter id missing', 'forgot voter id', 'alternative id', 'alternate', 'without id', 'no id', 'lost id', 'lost epic'],
    relatedNodes: ['whatif-lost-id', 'voting'],
    response: {
      scenario: 'Voting Without EPIC Card',
      steps: [
        'You can use ANY of these 12 approved alternate IDs:',
        '→ Aadhar Card (physical or digital)',
        '→ PAN Card',
        '→ Passport',
        '→ Driving Licence',
        '→ MNREGA Job Card',
        '→ Bank/Post Office Passbook with photo',
        '→ CGHS / ESIC Health Card',
        '→ Arms Licence',
        '→ Pension Document with photo',
        '→ Government service photo ID',
        'Just bring ONE valid document — you can still vote!',
      ],
      tip: '💡 Download your Voter ID digitally from voters.eci.gov.in as a backup.',
    },
  },
  {
    id: 'faq-moved',
    keywords: ['moved', 'shifted', 'new address', 'changed address', 'relocated', 'new city', 'new house', 'transferred', 'different place', 'different city'],
    relatedNodes: ['whatif-moved', 'registration'],
    response: {
      scenario: 'Voting After Moving',
      steps: [
        'Option 1 — Vote from old address: Your name is still on old roll, just travel back',
        'Option 2 — Same constituency: Submit Form 8A at voters.eci.gov.in for address update',
        'Option 3 — New constituency: Submit Form 6 (new address) + Form 7 (delete from old roll)',
        'Update at least 1 month before election dates are announced',
        'Contact your local BLO for assistance',
      ],
      tip: '💡 Double registration is illegal. Always delete from old roll when you transfer.',
    },
  },
  {
    id: 'faq-election-day',
    keywords: ['election day', 'voting day', 'how to vote', 'polling booth', 'polling station', 'booth', 'evm', 'cast vote'],
    relatedNodes: ['voting'],
    response: {
      scenario: 'Voting on Election Day',
      steps: [
        'Carry your EPIC card or any approved alternate photo ID',
        'Go to YOUR designated polling booth (find it at electoralsearch.eci.gov.in)',
        'Join the queue and wait for your turn',
        'Show ID to the inner table officer — they ink your left index finger',
        'Enter the voting compartment alone',
        'Press the button next to your chosen candidate on the EVM',
        'Watch the VVPAT screen — it shows your vote for 7 seconds',
        'Your vote is cast! Leave the compartment',
      ],
      tip: '💡 Vote early (7–9 AM) to avoid long queues. Booths are open until 6 PM.',
    },
  },
  {
    id: 'faq-evm',
    keywords: ['evm', 'electronic voting machine', 'machine', 'vvpat', 'hack', 'tamper', 'reliable', 'trust'],
    relatedNodes: ['voting', 'counting'],
    response: {
      scenario: 'About EVMs',
      steps: [
        'EVMs are standalone devices — NO internet, NO wireless, NO Bluetooth',
        'They are sealed with numbered seals verified before and after elections',
        'VVPAT is attached — it prints a paper slip you can verify (7 seconds)',
        'EVMs are stored in secure, CCTV-monitored locations between elections',
        '5 EVMs per constituency are randomly VVPAT-verified during counting',
        'ECI uses different manufacturers and regular technical audits',
      ],
      tip: '💡 EVMs have been used in Indian elections since 1982 with no successful tamper case proven in court.',
    },
  },
  {
    id: 'faq-wrong-booth',
    keywords: ['wrong booth', 'wrong polling', 'different booth', 'went to wrong'],
    relatedNodes: ['voting'],
    response: {
      scenario: 'Wrong Polling Booth',
      steps: [
        'You CANNOT vote at a booth where your name is not registered',
        'Ask the officer which booth you should go to',
        'Find your correct booth at electoralsearch.eci.gov.in',
        'Your booth number is also on your EPIC card and Voter Information Slip',
        'Travel to the correct booth immediately — you have until 6 PM',
      ],
      tip: '💡 Always check your booth location the day before — booths can change from previous elections.',
    },
  },
  {
    id: 'faq-results',
    keywords: ['results', 'counting', 'announcement', 'who won', 'exit poll', 'when results'],
    relatedNodes: ['counting', 'results'],
    response: {
      scenario: 'Election Results',
      steps: [
        'Counting starts at 8 AM on the declared counting day (different from election day)',
        'Follow live on results.eci.gov.in — official and round-by-round',
        'Exit polls are projections — official results only come from counting centres',
        'Full results declared within 12–18 hours of counting starting',
        'Winning candidates get their election certificate from the Returning Officer',
        'Disputes must be filed as Election Petitions in High Court within 45 days',
      ],
      tip: '💡 Do NOT spread unverified "results" during counting — it is an offence under the Representation of the People Act.',
    },
  },
  {
    id: 'faq-age',
    keywords: ['age', 'how old', '18', 'minimum age', 'eligible'],
    relatedNodes: ['registration'],
    response: {
      scenario: 'Voting Age Eligibility',
      steps: [
        'Minimum age to vote in India: 18 years',
        'Age is calculated as of January 1 of the qualifying year',
        'Register on or after your 18th birthday at voters.eci.gov.in',
        'Electoral rolls are updated 4 times a year — you can be added immediately after turning 18',
      ],
      tip: '💡 You can apply to register BEFORE turning 18 if you turn 18 by the next qualifying date (Jan 1, Apr 1, Jul 1, Oct 1).',
    },
  },
  {
    id: 'faq-model-code',
    keywords: ['model code', 'mcc', 'campaign', 'rules', 'what can party do'],
    relatedNodes: ['campaigning'],
    response: {
      scenario: 'Model Code of Conduct',
      steps: [
        'MCC comes into effect the day ECI announces election dates',
        'Parties cannot distribute cash, gifts, or liquor to influence voters',
        'Government cannot announce new schemes or freebies during MCC period',
        '48-hour silence period: no campaigning within 2 days of voting',
        'No campaign within 200 metres of a polling booth on election day',
      ],
      tip: '💡 Report MCC violations via the cVIGIL app — Flying Squads respond within 100 minutes.',
    },
  },
  {
    id: 'faq-bribery',
    keywords: ['bribe', 'bribery', 'money', 'cash', 'gift', 'inducement', 'offer'],
    relatedNodes: ['campaigning'],
    response: {
      scenario: 'Voter Bribery',
      steps: [
        'Accepting money/gifts to vote is a criminal offence for BOTH the giver and receiver',
        'Open the cVIGIL app immediately if someone offers you a bribe',
        'Capture photo/video evidence if safe to do so',
        'Submit — Flying Squads are dispatched within 100 minutes',
        'You can remain anonymous when reporting',
      ],
      tip: '💡 Your vote is worth more than any amount they offer — it determines your governance for 5 years.',
    },
  },
  {
    id: 'faq-helpline',
    keywords: ['helpline', 'help', 'contact', 'phone', 'call', '1950', 'support', 'complaint'],
    relatedNodes: ['registration', 'verification'],
    response: {
      scenario: 'Election Helpline',
      steps: [
        'National Voter Helpline: 1950 (toll-free, 24x7 during elections)',
        'Online help: voters.eci.gov.in and eci.gov.in',
        'Voter Helpline App: Available on Android and iOS',
        'cVIGIL App: For reporting MCC violations, bribery, and irregularities',
        'District Election Officer: Visit in person for complex cases',
      ],
      tip: '💡 Call 1950 for anything from checking your registration to reporting polling issues on election day.',
    },
  },
];

// Default greeting responses
export const ASSISTANT_GREETING = {
  message: "👋 Hi! I'm your Election Guide. Ask me anything about the Indian election process!",
  suggestions: [
    'How do I register to vote?',
    'What ID do I need on election day?',
    'I shifted house — can I still vote?',
    'My name is not on the voter list',
    'How does vote counting work?',
  ],
};

// Context-aware suggestions per node
export const NODE_SUGGESTIONS = {
  registration: [
    'How do I register online?',
    'I turned 18 — when can I register?',
    'What documents do I need to register?',
  ],
  verification: [
    'How do I check if my name is on the voter list?',
    'My name is spelled wrong on Voter ID',
    'What is a voter information slip?',
  ],
  campaigning: [
    'What is the Model Code of Conduct?',
    'How do I report a bribery attempt?',
    'When does the silence period start?',
  ],
  voting: [
    'What IDs are accepted at the polling booth?',
    'What happens if I go to the wrong booth?',
    'How does the EVM work?',
  ],
  counting: [
    'How are votes counted?',
    'Are EVMs safe from tampering?',
    'What is VVPAT verification?',
  ],
  results: [
    'When are results declared?',
    'What if my candidate loses by 1 vote?',
    'How do I track my MP\'s performance?',
  ],
  'whatif-name-missing': [
    'My name was on the list before but isn\'t now',
    'Can I file a complaint about missing registration?',
    'What is a Tendered Vote?',
  ],
  'whatif-lost-id': [
    'Which alternate IDs are accepted?',
    'How do I download digital Voter ID?',
    'Can I use my phone to show Aadhar?',
  ],
  'whatif-moved': [
    'Can I vote from my old address after moving?',
    'How do I transfer my voter registration?',
    'What is Form 8A?',
  ],
};

// Keyword search function
export function findAnswer(query) {
  const q = query.toLowerCase().trim();
  
  // Find best matching FAQ
  let bestMatch = null;
  let bestScore = 0;
  
  for (const faq of FAQ_KNOWLEDGE) {
    const score = faq.keywords.reduce((acc, keyword) => {
      return acc + (q.includes(keyword.toLowerCase()) ? 1 : 0);
    }, 0);
    
    if (score > bestScore) {
      bestScore = score;
      bestMatch = faq;
    }
  }
  
  if (bestMatch && bestScore > 0) {
    return { found: true, ...bestMatch };
  }
  
  // Fallback generic response
  return {
    found: false,
    relatedNodes: [],
    response: {
      scenario: 'General Query',
      steps: [
        'I couldn\'t find a specific answer for that query.',
        'Try asking about: registration, voter ID, election day, voting booth, results, or EVM.',
        'Or call 1950 (National Voter Helpline) for assistance.',
      ],
      tip: '💡 You can also visit voters.eci.gov.in for official information.',
    },
  };
}
