export const mainSteps = [
  {
    id: 'registration',
    label: 'Registration',
    eyebrow: 'Step 1',
    title: 'Get your voter record created or corrected early.',
    summary:
      'Registration is where the process becomes real. A correct record, address, and identity match make every later step easier.',
    checklist: [
      'Check the registration or update deadline in your area.',
      'Prepare identity, age, and address documents before you begin.',
      'Submit a new registration or correction request through the official election channel.',
      'Save your receipt, confirmation number, or acknowledgement email.',
    ],
    dos: [
      'Apply early enough to fix mistakes before voting day.',
      'Use only official election portals or your local election office.',
      'Keep a copy of whatever you submitted.',
    ],
    donts: [
      'Do not assume an old address is still valid after moving.',
      'Do not wait for election week to start paperwork.',
      'Do not create duplicate records if you need a correction.',
    ],
    callout:
      'Best result: your name, address, and identity details match exactly across your election record and ID.',
    scenarioVariants: {
      'registered-voter': {
        summary:
          'You may already be on the roll, so this step is mostly about checking whether anything changed since your last election.',
        checklist: [
          'Confirm whether your existing registration is still active.',
          'Review your address, name spelling, and constituency details.',
          'Only submit a correction if something is outdated.',
          'Keep your previous voter record or reference number handy.',
        ],
        callout: 'If nothing changed, move quickly to verification instead of re-registering from scratch.',
      },
      'problem-case': {
        summary:
          'Use registration tools when an address change, missing record, or correction request is blocking you from voting smoothly.',
        checklist: [
          'List the exact problem first: moved, missing name, wrong details, or duplicate record.',
          'Collect supporting documents that prove the correct information.',
          'Submit the right update or fresh application through the official portal.',
          'Track the request until the new record appears correctly.',
        ],
        callout: 'Problem cases are easier to solve when you define the issue before submitting a new form.',
      },
    },
  },
  {
    id: 'verification',
    label: 'Verification',
    eyebrow: 'Step 2',
    title: 'Confirm you are listed correctly before election day.',
    summary:
      'Verification is the safety check. It tells you whether your name is on the voter roll, which polling place to use, and whether any corrections are still needed.',
    checklist: [
      'Search for your voter record on the official election lookup tool.',
      'Confirm your name spelling, address, and assigned polling location.',
      'Save the booth or polling place details somewhere easy to access.',
      'If anything is missing, start the correction process immediately.',
    ],
    dos: [
      'Verify again even if you voted in a previous election.',
      'Take note of the exact polling location, not just the neighborhood.',
      'Use this step to catch errors while there is still time to fix them.',
    ],
    donts: [
      'Do not assume your booth is the same as last time.',
      'Do not ignore small name or address mismatches.',
      'Do not wait until the morning of voting day to check.',
    ],
    callout:
      'If your name is missing or the booth looks wrong, this is the section to act on first.',
    scenarioVariants: {
      'first-time-voter': {
        callout:
          'For a first-time voter, verification is where uncertainty becomes confidence: you know you are on the list and exactly where to go.',
      },
      'problem-case': {
        summary:
          'Verification is the most important step for problem cases because it tells you whether the system has already been corrected or still needs action.',
        checklist: [
          'Look up your record using every official search option available in your area.',
          'Compare the roll details against your latest documents.',
          'Check the exact booth or polling location assigned to your record.',
          'If the record is still wrong or missing, open the matching problem flow now.',
        ],
      },
    },
  },
  {
    id: 'voting-day',
    label: 'Voting Day',
    eyebrow: 'Step 3',
    title: 'Arrive prepared, stay calm, and complete the vote correctly.',
    summary:
      'Voting day should feel simple. Bring the right identification, go to the correct polling place, and follow the booth process step by step.',
    checklist: [
      'Carry your accepted voter ID or alternate approved identification.',
      'Double-check the polling address before leaving home.',
      'Join the correct queue and follow poll worker instructions.',
      'Review your selection carefully before final submission where required.',
    ],
    dos: [
      'Leave early if you expect queues or travel delays.',
      'Keep your phone, reference slip, and ID accessible.',
      'Ask poll workers for help if your line or booth seems wrong.',
    ],
    donts: [
      'Do not rely on memory for your booth location.',
      'Do not leave ID verification until the last minute.',
      'Do not panic if something feels off; there is usually a clear escalation path.',
    ],
    callout:
      'This is the moment to simplify. Carry only what you need, know where you are going, and keep the process orderly.',
    scenarioVariants: {
      'problem-case': {
        summary:
          'If you are dealing with a missing name, wrong booth, or ID issue, voting day is about solving the immediate blocker quickly and with the right official support.',
        checklist: [
          'Carry every accepted document that could help verify your identity.',
          'Bring your confirmation slip, saved booth details, or lookup screenshot.',
          'Arrive with enough buffer time to resolve a problem on-site if needed.',
          'Ask for the presiding officer or official help desk if the first answer is unclear.',
        ],
      },
    },
  },
  {
    id: 'counting-results',
    label: 'Counting & Results',
    eyebrow: 'Step 4',
    title: 'Understand what happens after the ballot is cast.',
    summary:
      'After voting closes, ballots or machines move into counting and verification. Official results come only after those checks are complete.',
    checklist: [
      'Follow results only through official election channels or trusted broadcasters.',
      'Expect counting to happen in stages, not always all at once.',
      'Treat early trends as provisional until the final declaration.',
      'Check certified final results if you need confirmed numbers.',
    ],
    dos: [
      'Wait for official confirmation before sharing a result.',
      'Understand that recount or review steps may delay the final picture.',
      'Use official dashboards to verify constituency-level numbers.',
    ],
    donts: [
      'Do not confuse exit polls or projections with final results.',
      'Do not assume a close race is settled before certification.',
      'Do not spread unofficial screenshots without checking the source.',
    ],
    callout:
      'Results are a process, not a single moment. Counting, review, and certification are what make the outcome official.',
  },
];

export const scenarioProfiles = [
  {
    id: 'first-time-voter',
    label: 'First-time voter',
    shortLabel: 'First time',
    description: 'You want the full path from getting registered to understanding results.',
    tone: 'from-[#FF6B00]/18 via-[#FF6B00]/8 to-transparent',
    accent: '#FF6B00',
    guideSteps: ['registration', 'verification', 'voting-day', 'counting-results'],
    recommendedStep: 'registration',
    note: 'Best for learners who want the whole process explained in order.',
  },
  {
    id: 'registered-voter',
    label: 'Registered voter',
    shortLabel: 'Registered',
    description: 'You already believe you are registered and want a quick readiness check.',
    tone: 'from-[#138808]/18 via-[#138808]/8 to-transparent',
    accent: '#138808',
    guideSteps: ['verification', 'voting-day', 'counting-results'],
    recommendedStep: 'verification',
    note: 'Best for returning voters who mainly need confirmation, polling details, and voting-day prep.',
  },
  {
    id: 'problem-case',
    label: 'Problem case',
    shortLabel: 'Problem case',
    description: 'You moved, cannot find your name, or expect a booth or ID issue.',
    tone: 'from-[#FF6B00]/18 via-[#138808]/10 to-transparent',
    accent: '#0f8b4c',
    guideSteps: ['verification', 'voting-day'],
    recommendedStep: 'verification',
    note: 'Best when something is blocking you and you need practical recovery steps.',
  },
];

export const previewCards = [
  {
    id: 'registration',
    label: 'Registration',
    title: (
      <>
        <span className="highlight-orange">Start with a record</span> that makes you eligible to vote.
      </>
    ),
    description: 'Learn what to prepare, what to submit, and how to avoid common registration delays.',
    stat: 'Documents + deadlines',
  },
  {
    id: 'voting-day',
    label: 'Voting Day',
    title: (
      <>
        <span className="highlight-orange">See the count</span> and booth experience before the day arrives.
      </>
    ),
    description: 'Know what to carry, where to go, and how to handle last-minute friction without confusion.',
    stat: 'Checklist first',
  },
  {
    id: 'counting-results',
    label: 'Results',
    title: (
      <>
        <span className="highlight-orange">Understand how counting</span> becomes an official outcome.
      </>
    ),
    description: 'Separate projections from certified results and see what is verified before a winner is declared.',
    stat: 'Trends vs official result',
  },
];

export const timelineStages = [
  { label: 'Register', detail: 'Create or update your voter record.' },
  { label: 'Verify', detail: 'Confirm the roll and polling place.' },
  { label: 'Prepare', detail: 'Collect ID and final voting details.' },
  { label: 'Vote', detail: 'Follow the booth process correctly.' },
  { label: 'Count', detail: 'Ballots or machines are reviewed.' },
  { label: 'Confirm', detail: 'Official results are declared.' },
];

export const commonProblems = [
  {
    id: 'missing-id',
    title: 'Missing voter ID',
    summary: 'You cannot find your voter card or usual document.',
    stepId: 'voting-day',
    steps: [
      'Check the official list of alternate IDs accepted in your area.',
      'Download or recover a digital version if your election authority offers one.',
      'Carry one approved backup document instead of relying on memory.',
      'Verify acceptance rules before you leave for the polling place.',
    ],
  },
  {
    id: 'name-not-found',
    title: 'Name not found',
    summary: 'Your record does not appear when you search the voter roll.',
    stepId: 'verification',
    steps: [
      'Search again using alternate spelling, date, address, or record number options.',
      'Check whether your registration or correction request is still pending.',
      'Contact the local election office or official helpline immediately.',
      'If time remains, submit the correction or challenge flow recommended for your area.',
    ],
  },
  {
    id: 'wrong-booth',
    title: 'Wrong booth',
    summary: 'You reached a polling place that does not match your assigned booth.',
    stepId: 'voting-day',
    steps: [
      'Pause and confirm the assigned polling location from the official lookup tool.',
      'Ask poll staff whether you are in the correct building, queue, or precinct area.',
      'Travel to the exact assigned booth if the lookup result shows a different location.',
      'Save the final address before leaving so you do not lose time again.',
    ],
  },
];

export const assistantQuickActions = [
  { label: 'Eligibility', query: 'Am I eligible to vote in India?' },
  { label: 'Voter ID', query: 'How do I get my Voter ID?' },
  { label: 'Booth', query: 'Where is my polling booth?' },
  { label: 'Address Shift', query: 'I shifted house can I vote?' },
];

export const stepAssistantSuggestions = {
  registration: [
    'What documents do I need?',
    'I moved recently, what should I update?',
    'How early should I register?',
  ],
  verification: [
    'How do I check my name on the list?',
    'My name is missing, what now?',
    'How do I confirm my booth?',
  ],
  'voting-day': [
    'What ID should I carry?',
    'What if I reach the wrong booth?',
    'What if I have a problem at the polling place?',
  ],
  'counting-results': [
    'When are results official?',
    'How should I track counting?',
    'What is the difference between trends and results?',
  ],
};

export const helpFaqs = [
  {
    id: 'faq-register',
    question: 'How do I get started if I am voting for the first time?',
    answer:
      'Start with registration, then verify your record before election day. The Explore Process page walks through each step in order and highlights what to prepare.',
  },
  {
    id: 'faq-name',
    question: 'What should I do if my name is missing from the voter list?',
    answer:
      'Treat it as a verification problem first. Search again using alternate details, then contact the official election help channel and begin the correction path immediately.',
  },
  {
    id: 'faq-id',
    question: 'Can I still vote if I cannot find my voter ID card?',
    answer:
      'Often yes, but only with an officially accepted alternate ID. Check the approved list for your area before leaving for the polling place.',
  },
  {
    id: 'faq-booth',
    question: 'How do I know which polling booth to visit?',
    answer:
      'Use the official voter lookup tool, confirm the exact polling location attached to your record, and save that address before election day.',
  },
  {
    id: 'faq-results',
    question: 'When should I trust election results?',
    answer:
      'Treat early numbers as trends until the official channel confirms the certified result. Counting updates can change before the final declaration.',
  },
];

const assistantPlaybook = [
  {
    id: 'eligibility',
    keywords: ['eligible', 'eligibility', 'can i vote', 'am i eligible', '18', 'citizen', 'age', 'qualify'],
    title: 'Eligibility Check',
    steps: [
      'Step 1: You must be an Indian citizen and 18 years or older.',
      'Step 2: You must be a "resident" in the constituency where you want to vote.',
      'Step 3: Check if your name is already on the electoral roll.',
    ],
    note: 'If you are 18+ and a citizen, your next move is to check your registration status.',
    suggestedStepId: 'registration',
  },
  {
    id: 'polling-place',
    keywords: ['where do i vote', 'polling place', 'polling station', 'booth', 'location', 'where is my booth'],
    title: 'Find Your Polling Booth',
    steps: [
      'Step 1: Visit the official Voter Service Portal or use the Voter Helpline app.',
      'Step 2: Search by your EPIC number or personal details to find your assigned booth.',
      'Step 3: Save the address or take a screenshot of the booth details.',
    ],
    note: 'Booth assignments can change, so always verify 1-2 days before voting day.',
    suggestedStepId: 'verification',
  },
  {
    id: 'voter-id',
    keywords: ['voter id', 'epic', 'card', 'id card', 'lost my card', 'apply for id'],
    title: 'Voter ID (EPIC) Issues',
    steps: [
      'Step 1: If lost, you can download an e-EPIC from the official portal if your mobile is linked.',
      'Step 2: If you don’t have an ID, apply for a fresh Voter ID via Form 6.',
      'Step 3: On voting day, you can use other approved IDs (like Aadhaar or PAN) if your name is on the roll.',
    ],
    note: 'The most important thing is having your name on the voter list, not just the physical ID card.',
    suggestedStepId: 'registration',
  },
  {
    id: 'moved-house',
    keywords: ['shifted', 'moved', 'new address', 'changed address', 'house change', 'relocated', 'address change'],
    title: 'I shifted house, can I vote?',
    steps: [
      'Step 1: Update your address using Form 8 on the official Voter Portal to move your record.',
      'Step 2: Verify that your name appears in the new constituency’s voter list.',
      'Step 3: Once verified, you will be assigned a new polling booth near your current house.',
    ],
    note: 'Update your address as soon as possible; delays can lead to missing the voting window.',
    suggestedStepId: 'registration',
  },
  {
    id: 'missing-name',
    keywords: ['name missing', 'not on list', 'missing from roll', 'name not found', 'not registered'],
    title: 'Name missing from list',
    steps: [
      'Step 1: Search again using different spelling or your EPIC number.',
      'Step 2: If still missing, check if you need to re-apply or if your record was deleted during a roll revision.',
      'Step 3: Contact your local Electoral Registration Officer (ERO) or call 1950.',
    ],
    note: 'Missing names are high priority; resolve this during the verification window.',
    suggestedStepId: 'verification',
  },
  {
    id: 'rules',
    keywords: ['rules', 'conduct', 'mobile', 'booth rules', 'what to carry', 'laws'],
    title: 'Election Rules & Code of Conduct',
    steps: [
      'Step 1: Mobiles and cameras are strictly prohibited inside the voting compartment.',
      'Step 2: Maintain the secrecy of your vote; do not show your marked ballot to anyone.',
      'Step 3: Carry a valid photo ID and your voter information slip if provided.',
    ],
    note: 'Follow the instructions of the polling officers at the booth to ensure a smooth vote.',
    suggestedStepId: 'voting-day',
  },
];

export function getStepById(stepId) {
  return mainSteps.find((step) => step.id === stepId) ?? mainSteps[0];
}

export function getScenarioById(scenarioId) {
  return scenarioProfiles.find((scenario) => scenario.id === scenarioId) ?? scenarioProfiles[0];
}

export function getProblemById(problemId) {
  return commonProblems.find((problem) => problem.id === problemId) ?? commonProblems[0];
}

export function getStepContent(stepId, scenarioId) {
  const step = getStepById(stepId);
  const variant = step.scenarioVariants?.[scenarioId] ?? {};

  return {
    ...step,
    ...variant,
    checklist: variant.checklist ?? step.checklist,
    dos: variant.dos ?? step.dos,
    donts: variant.donts ?? step.donts,
  };
}

export function findAssistantResponse(query) {
  const normalized = query.toLowerCase().trim();

  if (!normalized) {
    return null;
  }

  let bestMatch = null;
  let bestScore = 0;

  for (const item of assistantPlaybook) {
    const score = item.keywords.reduce((count, keyword) => {
      return normalized.includes(keyword) ? count + 1 : count;
    }, 0);

    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch) {
    return bestMatch;
  }

  return {
    id: 'fallback',
    title: 'Best next step',
    steps: [
      'Start by describing the issue in plain language: registration, missing name, polling place, ID, or results.',
      'Use the explorer to open the step that matches the problem.',
      'If the situation is urgent, contact your local election office or official helpline.',
    ],
    note: 'The assistant keeps answers short on purpose so you can act quickly.',
    suggestedStepId: 'verification',
  };
}

export function getStepAssistantSuggestions(stepId) {
  return stepAssistantSuggestions[stepId] ?? [
    'What should I do first?',
    'What is the most common mistake here?',
    'How do I verify this step is complete?',
  ];
}

export function findStepAssistantResponse(stepId, query) {
  const matchedResponse = findAssistantResponse(query);

  if (matchedResponse && matchedResponse.id !== 'fallback') {
    return matchedResponse;
  }

  const step = getStepById(stepId);

  return {
    id: `${step.id}-fallback`,
    title: `${step.label}: quick guidance`,
    steps: [
      `Focus on the core goal of ${step.label.toLowerCase()}: ${step.summary.toLowerCase()}`,
      `Use the checklist in this card first, then confirm the details that matter most for ${step.label.toLowerCase()}.`,
      'If the issue feels urgent or official rules are unclear, contact the election authority before acting.',
    ],
    note: `Suggested section: stay in ${step.label} until the blocker is clear, then move forward.`,
    suggestedStepId: step.id,
  };
}
