// Voter scenarios and what-if branch definitions
export const VOTER_SCENARIOS = [
  {
    id: 'first-time',
    label: 'First-Time Voter',
    description: 'I am 18+ and want to vote for the first time',
    icon: '🌟',
    color: 'from-indigo-500 to-purple-500',
    highlightedNodes: ['registration', 'verification', 'campaigning', 'voting', 'counting', 'results'],
    startNode: 'registration',
    guidedPath: ['registration', 'verification', 'campaigning', 'voting', 'counting', 'results'],
    tip: 'Start with Registration — it takes only 15 minutes online!',
  },
  {
    id: 'registered',
    label: 'Already Registered',
    description: 'I have my Voter ID but haven\'t voted yet',
    icon: '✅',
    color: 'from-emerald-500 to-cyan-500',
    highlightedNodes: ['verification', 'campaigning', 'voting', 'counting', 'results'],
    startNode: 'verification',
    guidedPath: ['verification', 'campaigning', 'voting', 'counting', 'results'],
    tip: 'Start by verifying your name on the voter list — rolls change every quarter.',
  },
  {
    id: 'not-sure',
    label: 'Not Sure / Need Help',
    description: 'I\'m not sure if I\'m registered or what to do',
    icon: '🤔',
    color: 'from-amber-500 to-orange-500',
    highlightedNodes: ['registration', 'verification', 'campaigning', 'voting', 'counting', 'results'],
    startNode: 'registration',
    guidedPath: ['registration', 'verification', 'campaigning', 'voting', 'counting', 'results'],
    tip: 'Check your registration status first at electoralsearch.eci.gov.in — it takes 30 seconds.',
  },
];

export const WHATIF_SCENARIOS = [
  {
    id: 'whatif-name-missing',
    label: 'Name Not in Voter List',
    description: 'I checked and my name is not on the list',
    icon: '❓',
    color: 'from-red-500 to-rose-500',
    affectedNodes: ['verification', 'whatif-name-missing', 'voting'],
  },
  {
    id: 'whatif-lost-id',
    label: 'Lost My Voter ID',
    description: 'I cannot find my EPIC card',
    icon: '🪪',
    color: 'from-red-500 to-orange-500',
    affectedNodes: ['voting', 'whatif-lost-id'],
  },
  {
    id: 'whatif-moved',
    label: 'Changed My Address',
    description: 'I moved to a new house / city',
    icon: '🏠',
    color: 'from-red-500 to-amber-500',
    affectedNodes: ['registration', 'whatif-moved', 'verification'],
  },
];

// Error / mistake simulations
export const ERROR_SIMULATIONS = [
  {
    id: 'sim-wrong-booth',
    label: 'Went to Wrong Polling Booth',
    icon: '🗺️',
    color: 'from-orange-500 to-red-500',
    consequence: 'You CANNOT vote at the wrong booth. Your vote is assigned to your registered booth only.',
    consequences: [
      'Your vote will be rejected if you attempt at wrong booth',
      'Polling officer will turn you away',
      'You lose your chance to vote if booths close before you reach the right one',
    ],
    recovery: [
      'Ask the officer which booth you should go to',
      'Find your correct booth at electoralsearch.eci.gov.in or the Voter Helpline app',
      'The correct booth number is on your EPIC card or voter information slip',
      'Travel immediately — booths are open until 6 PM',
    ],
    recoveryNode: 'voting',
  },
  {
    id: 'sim-forgot-id',
    label: 'Forgot All IDs at Home',
    icon: '😰',
    color: 'from-red-500 to-purple-500',
    consequence: 'Without any valid photo ID, you will not be permitted to vote.',
    consequences: [
      'Polling officer is legally required to verify identity',
      'You cannot proceed without at least one valid photo document',
      'Verbal identification is NOT accepted',
    ],
    recovery: [
      'Return home and retrieve any valid photo ID document',
      'Use digital copies: Download Aadhar from UIDAI or Voter ID from Voter Helpline app',
      'Ask a family member to bring your ID to the booth',
      'Note: Printing from phone screen may be accepted — check with Presiding Officer',
    ],
    recoveryNode: 'whatif-lost-id',
  },
  {
    id: 'sim-pressed-wrong',
    label: 'Pressed Wrong Button on EVM',
    icon: '⚠️',
    color: 'from-yellow-500 to-red-500',
    consequence: 'Your vote is now cast for that candidate. EVM votes CANNOT be undone or changed.',
    consequences: [
      'The vote is final once registered on the EVM',
      'You cannot request a re-vote',
      'The VVPAT slip confirms your vote — it drops after 7 seconds',
    ],
    recovery: [
      'This is why you must look at the VVPAT slip BEFORE it drops',
      'VVPAT shows you a 7-second window to verify your vote',
      'If VVPAT shows wrong candidate: Raise the alarm BEFORE the slip drops',
      'Inform the Presiding Officer immediately if you believe there was a machine malfunction',
      'At-time complaints are recorded — lodge a formal written complaint with the Returning Officer',
    ],
    recoveryNode: 'voting',
  },
  {
    id: 'sim-late-arrival',
    label: 'Arrived After Polls Closed',
    icon: '⏰',
    color: 'from-slate-500 to-red-500',
    consequence: 'If polls have officially closed, you cannot vote — but there are edge cases.',
    consequences: [
      'Voting stops at the official closing time (usually 6 PM)',
      'No extensions are granted without ECI special orders',
      'Late arrival means your vote cannot be counted this election',
    ],
    recovery: [
      'If you were IN the queue before closing time you CAN vote — stay in line',
      'If you arrived after closing: you cannot vote this round',
      'File feedback with ECI if you believe closing time was incorrect',
      'Ensure you vote in future elections — plan your schedule ahead',
    ],
    recoveryNode: 'results',
  },
];
