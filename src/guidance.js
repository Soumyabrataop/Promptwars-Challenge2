const GUIDE_OPTIONS = [
  {
    id: 'location',
    label: 'Find my voting location',
    shortLabel: 'Location',
    description: 'Polling place, early voting site, or ballot drop-off guidance.',
    prompts: ['Where do I vote?', 'How do I find my polling place?'],
  },
  {
    id: 'registration',
    label: 'Register or check my status',
    shortLabel: 'Registration',
    description: 'Registration steps, status checks, and address updates.',
    prompts: ['How do I register to vote?', 'How can I check if I am registered?'],
  },
  {
    id: 'firstTime',
    label: 'I am voting for the first time',
    shortLabel: 'First-time',
    description: 'Documents, timing, and what to expect at the polls.',
    prompts: ['What should a first-time voter do?', 'What do I bring to vote?'],
  },
  {
    id: 'method',
    label: 'Compare voting methods',
    shortLabel: 'Voting method',
    description: 'Mail ballot, early voting, absentee, or election day plan.',
    prompts: ['Should I vote by mail or in person?', 'How does absentee voting work?'],
  },
];

const BRANCHES = {
  location: {
    title: 'Find where to vote',
    kicker: 'Location guidance',
    summary: 'Your correct polling place depends on your home address and the election rules used by your state or county.',
    detail: 'Checking the location early helps you avoid last-minute surprises like a changed polling site, different hours, or a separate early voting center.',
    urgency: 'Confirm before election week',
    heroStat: '3 checks',
    heroLabel: 'address, hours, ID rules',
    timeline: [
      { phase: 'Now', title: 'Confirm the address on your voter record', detail: 'Your voting location is usually tied to the residential address on file.' },
      { phase: '1-2 weeks before voting', title: 'Look up your polling place or early voting site', detail: 'Many jurisdictions publish an address search tool or a sample ballot portal.' },
      { phase: 'Before leaving home', title: 'Verify hours, parking, and ID rules', detail: 'A correct address is not enough if the location hours or entry rules changed.' },
    ],
    checklist: [
      { title: 'Have your current home address ready', detail: 'Apartment number and ZIP code matter in many local search tools.' },
      { title: 'Use your state or county election website', detail: 'Official local tools are more reliable than old screenshots or social posts.' },
      { title: 'Save the location details', detail: 'Write down the address, opening hours, and any required identification.' },
      { title: 'Check backup options', detail: 'See whether early voting or ballot drop boxes exist in your area.' },
    ],
    warnings: [
      'Polling places can change between elections.',
      'Do not rely on a location you used in a previous year without checking again.',
      'Some counties separate election day sites from early voting sites.',
    ],
    nextSteps: [
      'Search your local election office website using your address.',
      'If you plan to vote early, compare early-vote hours with election day hours.',
      'Save a screenshot or note with the location before you travel.',
    ],
    resources: [
      { title: 'State election office', description: 'Best place to verify the official polling place finder and election calendar.' },
      { title: 'County or city election office', description: 'Useful when the state site sends you to a local search portal.' },
    ],
    suggestedPrompts: ['Where can I vote early?', 'What if my polling place changed?', 'Can I drop off my ballot instead?'],
  },
  registration: {
    title: 'Register or check voter status',
    kicker: 'Registration guidance',
    summary: 'Checking your registration early gives you time to fix issues before the deadline closes.',
    detail: 'If you moved, changed your name, or are unsure whether your registration is active, verify it before you make a voting plan.',
    urgency: 'Deadlines vary by state',
    heroStat: '2 key moves',
    heroLabel: 'check status and update records',
    timeline: [
      { phase: 'As early as possible', title: 'Check your current voter status', detail: 'Look for your registration status, address, and party information if your state uses it.' },
      { phase: 'Before the deadline', title: 'Submit a new registration or update', detail: 'Address and name changes can affect both eligibility and where you vote.' },
      { phase: 'After submitting', title: 'Confirm it was accepted', detail: 'A second status check helps catch rejected or incomplete updates.' },
    ],
    checklist: [
      { title: 'Search your registration status', detail: 'Use the official election site for your state.' },
      { title: 'Update name or address if needed', detail: 'Even a small mismatch can create delays later.' },
      { title: 'Verify the registration deadline', detail: 'Online, mail, and in-person deadlines may differ.' },
      { title: 'Keep a confirmation record', detail: 'Save the receipt, confirmation page, or email if one is provided.' },
    ],
    warnings: [
      'Registration deadlines are not the same in every state.',
      'A late address update can move you to a different polling place.',
      'Do not assume a recent registration was accepted until you verify it.',
    ],
    nextSteps: [
      'Check your status first before starting a new registration.',
      'If you recently moved, update the address immediately.',
      'Re-check your status after the update is processed.',
    ],
    resources: [
      { title: 'State registration lookup', description: 'Use this to confirm you are active and assigned correctly.' },
      { title: 'Registration deadline calendar', description: 'Look for separate deadlines for online, mail, and in-person options.' },
    ],
    suggestedPrompts: ['How do I update my address?', 'What if I missed the registration deadline?', 'How long does registration approval take?'],
  },
  firstTime: {
    title: 'First-time voting help',
    kicker: 'First vote planning',
    summary: 'First-time voters usually need a clear path: confirm registration, know what to bring, and understand what happens at the voting site.',
    detail: 'A simple plan lowers stress and helps you avoid common mistakes like arriving without the right documents or going to the wrong place.',
    urgency: 'Build your plan before voting day',
    heroStat: '4 steps',
    heroLabel: 'confirm, prepare, review, go',
    timeline: [
      { phase: 'Early', title: 'Confirm your registration and polling place', detail: 'These two checks remove most first-time confusion.' },
      { phase: 'A few days before voting', title: 'Prepare your ID or documents', detail: 'Some states require photo ID while others accept other documents.' },
      { phase: 'Before you vote', title: 'Review a sample ballot', detail: 'This helps you understand what contests are on the ballot and how long it may take.' },
      { phase: 'Voting day', title: 'Leave time for lines and questions', detail: 'First-time voters often benefit from arriving with extra time.' },
    ],
    checklist: [
      { title: 'Confirm registration', detail: 'Make sure your name and address appear correctly.' },
      { title: 'Check document rules', detail: 'Look up what ID or proof is accepted where you live.' },
      { title: 'Review a sample ballot', detail: 'If available, preview the ballot from your local election office.' },
      { title: 'Plan the trip', detail: 'Think through transportation, work hours, and the best time to go.' },
    ],
    warnings: [
      'First-time voters sometimes bring the wrong document or no document at all.',
      'Going to the wrong polling place can delay or block regular voting.',
      'Waiting until the final day leaves less time to fix a mistake.',
    ],
    nextSteps: [
      'Check local instructions for first-time voters.',
      'Gather any required documents one day before you vote.',
      'Review your sample ballot so the process feels familiar.',
    ],
    resources: [
      { title: 'First-time voter instructions', description: 'Look for a beginner guide on your state or county election website.' },
      { title: 'Sample ballot tool', description: 'Helpful for learning the ballot format before you arrive.' },
    ],
    suggestedPrompts: ['What ID do I need to bring?', 'What happens when I arrive to vote?', 'Can I ask for help at the polling place?'],
  },
  method: {
    title: 'Choose how to vote',
    kicker: 'Voting method guidance',
    summary: 'Depending on your state, you may be able to vote by mail, vote early in person, vote absentee, or vote on election day.',
    detail: 'The best method depends on deadlines, travel, work schedule, confidence with mail-ballot rules, and whether you want more flexibility.',
    urgency: 'Compare methods before request deadlines',
    heroStat: '3 paths',
    heroLabel: 'mail, early in-person, election day',
    timeline: [
      { phase: 'Weeks before voting', title: 'Compare the available methods', detail: 'Not every state offers the same menu of options.' },
      { phase: 'Before request deadlines', title: 'Request a mail or absentee ballot if needed', detail: 'Some states require a separate ballot request before they send you the ballot.' },
      { phase: 'Before final return time', title: 'Return, track, or switch plans', detail: 'Mail voters should verify return instructions while in-person voters should confirm their location and hours.' },
    ],
    checklist: [
      { title: 'Check which methods your state allows', detail: 'Early voting, absentee, and vote-by-mail rules differ by state.' },
      { title: 'Note every deadline', detail: 'There may be one deadline to request a ballot and another to return it.' },
      { title: 'Follow ballot instructions carefully', detail: 'Signature, envelope, date, and witness rules can matter.' },
      { title: 'Track completion', detail: 'Track your ballot or save your in-person plan.' },
    ],
    warnings: [
      'Mail-ballot rules often include both request and return deadlines.',
      'Missing a signature or using the wrong envelope can cause delays or rejection.',
      'Do not wait too long to request or return a ballot if mail times are uncertain.',
    ],
    nextSteps: [
      'Choose the method that fits your schedule and confidence level.',
      'Verify request deadlines before choosing vote by mail or absentee.',
      'Track the ballot or confirm your in-person route once you decide.',
    ],
    resources: [
      { title: 'Absentee or mail ballot instructions', description: 'Check request steps, deadlines, and return rules.' },
      { title: 'Early voting schedule', description: 'Review dates, hours, and whether appointments are needed.' },
    ],
    suggestedPrompts: ['How does absentee voting work?', 'When should I request a mail ballot?', 'Is early voting easier than election day voting?'],
  },
  fallback: {
    title: 'Election help, step by step',
    kicker: 'Start here',
    summary: 'Ask about where to vote, registration, first-time voting, or how to vote by the method that fits you best.',
    detail: 'If your question is broad, start with one topic and then narrow it down with your state or county.',
    urgency: 'Pick a path to continue',
    heroStat: '4 guided tracks',
    heroLabel: 'location, registration, first-time, method',
    timeline: [
      { phase: 'Start', title: 'Choose the closest topic', detail: 'This helps the assistant give a direct answer instead of a vague one.' },
    ],
    checklist: [
      { title: 'Pick a main help option', detail: 'Location, registration, first-time voting, or method.' },
      { title: 'Add your state or county if you know it', detail: 'Location details improve the next step suggestions.' },
    ],
    warnings: ['Election rules differ by state and county.'],
    nextSteps: ['Select a topic card or ask a specific question.'],
    resources: [
      { title: 'State election office', description: 'Best first stop for deadlines and official instructions.' },
    ],
    suggestedPrompts: ['Where do I vote?', 'How do I register to vote?', 'I am voting for the first time', 'Should I vote by mail or in person?'],
  },
};

function normalizeText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function validateInput(payload) {
  if (!payload || typeof payload !== 'object') {
    return 'Please send a valid request.';
  }

  const topic = normalizeText(payload.topic);
  const message = normalizeText(payload.message);
  const location = normalizeText(payload.location);

  if (!topic && !message && !location) {
    return 'Please include a topic, question, or location.';
  }

  return null;
}

function scoreBranch(text, patterns) {
  return patterns.reduce((score, pattern) => (pattern.test(text) ? score + 1 : score), 0);
}

function detectBranch(topic = '', message = '') {
  const text = `${normalizeText(topic)} ${normalizeText(message)}`.toLowerCase();

  const scores = {
    location: scoreBranch(text, [/(where|location|polling|poll place|polling place|drop box|drop-off|vote center|vote centre)/, /(address|site|hours|directions|precinct)/]),
    registration: scoreBranch(text, [/(register|registration|registered|status|voter status|eligib)/, /(deadline|address change|name change|update registration)/]),
    firstTime: scoreBranch(text, [/(first[- ]?time|new voter|never voted|my first vote)/, /(what do i bring|what happens|id required|nervous)/]),
    method: scoreBranch(text, [/(mail ballot|vote by mail|absentee|early voting|early vote|how to vote|voting method)/, /(drop off|return ballot|request ballot|in person)/]),
  };

  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [branch, confidenceScore] = ranked[0];

  return {
    branch: confidenceScore > 0 ? branch : 'fallback',
    confidence: confidenceScore >= 2 ? 'high' : confidenceScore === 1 ? 'medium' : 'low',
  };
}

function buildIntro(branch, location) {
  if (!location) return branch.detail;
  return `${branch.detail} For ${location}, confirm the final details with your state or county election office because local rules can differ.`;
}

function buildResponse(branchKey, location, confidence = 'high', error = null) {
  const branch = BRANCHES[branchKey] || BRANCHES.fallback;
  const locationName = normalizeText(location);

  return {
    branch: branchKey,
    confidence,
    error,
    title: branch.title,
    kicker: branch.kicker,
    summary: branch.summary,
    explanation: buildIntro(branch, locationName),
    urgency: branch.urgency,
    heroStat: branch.heroStat,
    heroLabel: branch.heroLabel,
    location: locationName || null,
    timeline: branch.timeline,
    checklist: branch.checklist,
    warnings: branch.warnings,
    nextSteps: branch.nextSteps,
    resources: branch.resources,
    suggestedPrompts: branch.suggestedPrompts,
    followUp: 'Need another step? Ask a follow-up question or switch to a different election topic.',
    options: GUIDE_OPTIONS,
  };
}

function handleGuideRequest(payload) {
  const validationError = validateInput(payload);

  if (validationError) {
    return buildResponse('fallback', payload && payload.location, 'low', validationError);
  }

  const topic = normalizeText(payload.topic);
  const message = normalizeText(payload.message);
  const location = normalizeText(payload.location);
  const { branch, confidence } = detectBranch(topic, message);

  return buildResponse(branch, location, confidence, null);
}

function getGuideOptions() {
  return GUIDE_OPTIONS;
}

module.exports = {
  getGuideOptions,
  handleGuideRequest,
};
