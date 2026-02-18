// ============================================
// Lorem World — Generator Engine
// ============================================

// ---- Classic Lorem Ipsum Word Pool ----
const LOREM_WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
  'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
  'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
  'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint',
  'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia',
  'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum', 'pellentesque', 'habitant',
  'morbi', 'tristique', 'senectus', 'netus', 'malesuada', 'fames', 'ac', 'turpis',
  'egestas', 'vestibulum', 'tortor', 'quam', 'feugiat', 'vitae', 'ultricies',
  'augue', 'curabitur', 'blandit', 'leo', 'porta', 'volutpat', 'diam', 'venenatis',
  'lectus', 'arcu', 'bibendum', 'at', 'varius', 'vel', 'pharetra', 'dignissim',
  'cras', 'tincidunt', 'lobortis', 'felis', 'imperdiet', 'proin', 'fermentum',
  'posuere', 'urna', 'nec', 'sapien', 'faucibus', 'ornare', 'suspendisse',
  'potenti', 'nullam', 'accumsan', 'lacus', 'facilisis'
];

// ---- Themed Word Banks ----
const TOPICS = {
  bitcoin: {
    words: [
      'bitcoin', 'blockchain', 'satoshi', 'mining', 'hash', 'wallet', 'ledger',
      'decentralized', 'node', 'peer-to-peer', 'proof-of-work', 'block', 'chain',
      'transaction', 'cryptographic', 'private key', 'public key', 'mempool',
      'halving', 'difficulty', 'nonce', 'merkle tree', 'UTXO', 'consensus',
      'immutable', 'trustless', 'permissionless', 'lightning network', 'channel',
      'multisig', 'cold storage', 'hot wallet', 'seed phrase', 'BIP', 'segwit',
      'taproot', 'hodl', 'sats', 'block reward', 'coinbase', 'fee market',
      'full node', 'light client', 'protocol', 'whitepaper', 'genesis block',
      'confirmation', 'orphan block', 'timestamp', 'digital signature'
    ],
    phrases: [
      'stack sats and verify',
      'not your keys not your coins',
      'the mempool is clearing',
      'running a full node',
      'verify don\'t trust',
      'the next halving approaches',
      'broadcasting to the network',
      'confirmed on the blockchain',
      'secured by proof-of-work',
      'digital scarcity in action',
      'decentralized consensus achieved',
      'lightning-fast payments',
      'sovereign money for everyone',
      'the timechain never stops',
      'hashing power secures the network',
      'peer-to-peer electronic cash',
      'sound money principles apply',
      'the difficulty adjustment kicks in',
      'blocks are mined every ten minutes',
      'cold storage for long-term holding'
    ]
  },

  government: {
    words: [
      'stakeholder', 'constituent', 'caseworker', 'intake', 'eligibility',
      'compliance', 'mandate', 'regulation', 'oversight', 'transparency',
      'accountability', 'interagency', 'jurisdiction', 'appropriation',
      'procurement', 'RFP', 'grant', 'beneficiary', 'enrollment', 'adjudication',
      'case management', 'client services', 'outreach', 'assessment', 'referral',
      'user-centered', 'human-centered', 'service delivery', 'public benefit',
      'citizen', 'resident', 'applicant', 'claimant', 'provider', 'vendor',
      'authorization', 'determination', 'disposition', 'appeal', 'hearing',
      'policy', 'statute', 'directive', 'guideline', 'memorandum',
      'cross-functional', 'equity', 'accessibility', 'plain language', 'civic tech'
    ],
    phrases: [
      'improving service delivery for residents',
      'the applicant\'s case is under review',
      'stakeholder engagement drives outcomes',
      'user-centered design in government',
      'meeting compliance requirements',
      'cross-agency collaboration is essential',
      'equitable access to public services',
      'the intake process has been streamlined',
      'data-driven policy decisions',
      'reducing administrative burden',
      'citizen feedback informs the roadmap',
      'the eligibility determination is pending',
      'transparent and accountable governance',
      'modernizing legacy systems',
      'human-centered approaches to case management',
      'plain language makes services accessible',
      'the referral was processed successfully',
      'community outreach expands program reach',
      'digital services for the public good',
      'interagency coordination at scale'
    ]
  },

  saas: {
    words: [
      'onboarding', 'churn', 'MRR', 'ARR', 'pipeline', 'conversion', 'funnel',
      'activation', 'retention', 'upsell', 'cross-sell', 'freemium', 'enterprise',
      'self-serve', 'PLG', 'product-led', 'integration', 'API', 'webhook',
      'dashboard', 'workflow', 'automation', 'SSO', 'RBAC', 'tenant', 'multi-tenant',
      'SLA', 'uptime', 'deployment', 'feature flag', 'rollout', 'sprint',
      'backlog', 'user story', 'persona', 'segment', 'cohort', 'NPS',
      'customer success', 'health score', 'playbook', 'touchpoint', 'CSM',
      'demo', 'trial', 'seat', 'license', 'tier', 'pricing', 'expansion revenue',
      'net retention'
    ],
    phrases: [
      'ship features that move the needle',
      'the pipeline is looking strong this quarter',
      'product-led growth drives adoption',
      'reducing churn through better onboarding',
      'the integration syncs in real time',
      'enterprise customers need SSO and RBAC',
      'tracking activation metrics closely',
      'the self-serve funnel converts at scale',
      'customer success owns the renewal',
      'expansion revenue offsets churn',
      'the dashboard surfaces actionable insights',
      'automating workflows saves hours weekly',
      'NPS trending upward this quarter',
      'multi-tenant architecture by design',
      'feature flags enable safe rollouts',
      'sprint planning aligns the team',
      'user stories drive the backlog',
      'the health score predicts retention',
      'API-first approach to integrations',
      'freemium to paid conversion is key'
    ]
  },

  finance: {
    words: [
      'portfolio', 'asset', 'liability', 'equity', 'dividend', 'yield',
      'allocation', 'diversification', 'benchmark', 'index', 'volatility',
      'liquidity', 'solvency', 'amortization', 'depreciation', 'capital',
      'margin', 'leverage', 'derivative', 'futures', 'options', 'hedge',
      'arbitrage', 'valuation', 'DCF', 'EBITDA', 'revenue', 'fiscal',
      'monetary policy', 'inflation', 'deflation', 'GDP', 'supply chain',
      'market cap', 'bull market', 'bear market', 'correction', 'recession',
      'stimulus', 'quantitative easing', 'interest rate', 'bond', 'treasury',
      'credit', 'debt', 'balance sheet', 'P&L', 'cash flow', 'underwriting',
      'risk-adjusted', 'fiduciary'
    ],
    phrases: [
      'diversification reduces portfolio risk',
      'the yield curve is inverting',
      'monetary policy affects all asset classes',
      'capital allocation drives long-term returns',
      'risk-adjusted performance matters most',
      'the balance sheet tells the real story',
      'EBITDA margins are expanding steadily',
      'fiscal policy and market sentiment align',
      'inflation erodes purchasing power over time',
      'liquidity conditions are tightening',
      'the DCF model suggests upside potential',
      'quarterly earnings exceeded expectations',
      'leverage amplifies both gains and losses',
      'cash flow is the lifeblood of business',
      'market corrections create buying opportunities',
      'interest rates drive borrowing costs',
      'GDP growth signals economic health',
      'hedging strategies protect downside exposure',
      'the credit cycle is turning',
      'supply and demand reach equilibrium'
    ]
  }
};

// ---- Sentence Templates ----
// {w} = themed word, {l} = lorem word, {p} = themed phrase
const SENTENCE_TEMPLATES = [
  '{w} {l} {l} {w} {l} {l} {l}.',
  '{l} {l} {w} {l} {l} {w} {l} {l}.',
  '{p}, {l} {l} {w} {l}.',
  '{l} {w} {l} {l} {l} {w}.',
  '{w} {l} {l}, {l} {w} {l} {l} {l}.',
  '{l} {l} {l} {w} {l} {l}.',
  '{p}, {l} {l} {l} {l}.',
  '{w} {l} {w} {l} {l} {l} {l} {l}.',
  '{l} {l} {l}, {w} {l} {l} {w}.',
  '{l} {w} {l} {l} {l} {l} {w} {l}.',
  '{p}.',
  '{w} {l} {l} {l}, {l} {w} {l}.',
  '{l} {l} {w} {l}, {w} {l} {l} {l}.',
  '{l} {l} {l} {l} {w} {l} {l}.',
  '{w} {l} {l} {w}, {l} {l} {l} {l}.',
];

// Pure lorem templates (for intensity 1)
const LOREM_TEMPLATES = [
  '{l} {l} {l} {l} {l} {l} {l}.',
  '{l} {l} {l} {l} {l} {l}.',
  '{l} {l} {l} {l}, {l} {l} {l} {l}.',
  '{l} {l} {l} {l} {l} {l} {l} {l}.',
  '{l} {l} {l}, {l} {l} {l} {l}.',
  '{l} {l} {l} {l} {l}.',
  '{l} {l} {l} {l} {l} {l} {l} {l} {l}.',
];

// ---- Utility ----

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ---- Generator Core ----

function buildSentence(topic, intensity) {
  // intensity 1 = pure lorem, 5 = max themed
  // Probability of using a themed template vs lorem-only
  const themedChance = (intensity - 1) / 4; // 0.0 to 1.0

  const useThemed = Math.random() < themedChance;
  const template = useThemed ? pick(SENTENCE_TEMPLATES) : pick(LOREM_TEMPLATES);

  const topicData = TOPICS[topic];

  const sentence = template.replace(/\{[wlp]\}/g, (match) => {
    switch (match) {
      case '{w}':
        // At lower intensities, sometimes swap themed words for lorem
        if (Math.random() > themedChance) return pick(LOREM_WORDS);
        return pick(topicData.words);
      case '{l}':
        return pick(LOREM_WORDS);
      case '{p}':
        if (Math.random() > themedChance) {
          // Build a lorem-only phrase substitute
          return `${pick(LOREM_WORDS)} ${pick(LOREM_WORDS)} ${pick(LOREM_WORDS)}`;
        }
        return pick(topicData.phrases);
      default:
        return pick(LOREM_WORDS);
    }
  });

  return capitalize(sentence);
}

function buildParagraph(topic, intensity) {
  const sentenceCount = 4 + Math.floor(Math.random() * 4); // 4-7 sentences
  const sentences = [];
  for (let i = 0; i < sentenceCount; i++) {
    sentences.push(buildSentence(topic, intensity));
  }
  return sentences.join(' ');
}

function generate(topic, paragraphCount, intensity) {
  const paragraphs = [];
  for (let i = 0; i < paragraphCount; i++) {
    paragraphs.push(buildParagraph(topic, intensity));
  }
  return paragraphs;
}

// ---- DOM ----

const els = {
  topic: document.getElementById('topic'),
  paragraphs: document.getElementById('paragraphs'),
  intensity: document.getElementById('intensity'),
  format: document.getElementById('format'),
  generate: document.getElementById('generate'),
  output: document.getElementById('output'),
  copy: document.getElementById('copy'),
  copyText: document.getElementById('copy-text'),
};

function renderOutput(paragraphs) {
  const format = els.format.value;

  if (format === 'html') {
    const htmlStr = paragraphs.map(p => `<p>${p}</p>`).join('\n');
    els.output.innerHTML = '';
    const pre = document.createElement('div');
    pre.className = 'html-output';
    // Show the HTML with highlighted tags
    pre.innerHTML = htmlStr
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/&lt;p&gt;/g, '<span class="tag">&lt;p&gt;</span>')
      .replace(/&lt;\/p&gt;/g, '<span class="tag">&lt;/p&gt;</span>');
    els.output.appendChild(pre);
  } else {
    els.output.innerHTML = '';
    paragraphs.forEach(p => {
      const el = document.createElement('p');
      el.textContent = p;
      els.output.appendChild(el);
    });
  }
}

function getPlainText(paragraphs) {
  const format = els.format.value;
  if (format === 'html') {
    return paragraphs.map(p => `<p>${p}</p>`).join('\n');
  }
  return paragraphs.join('\n\n');
}

// ---- State ----
let lastParagraphs = [];

function doGenerate() {
  const topic = els.topic.value;
  const count = parseInt(els.paragraphs.value, 10);
  const intensity = parseInt(els.intensity.value, 10);

  lastParagraphs = generate(topic, count, intensity);
  renderOutput(lastParagraphs);

  // Update URL without reload
  const params = new URLSearchParams({
    topic,
    paragraphs: count,
    intensity,
    format: els.format.value
  });
  history.replaceState(null, '', '?' + params.toString());
}

// ---- Events ----

els.generate.addEventListener('click', doGenerate);

// Re-render on format change (without regenerating)
els.format.addEventListener('change', () => {
  if (lastParagraphs.length > 0) {
    renderOutput(lastParagraphs);
    // Update URL
    const params = new URLSearchParams(window.location.search);
    params.set('format', els.format.value);
    history.replaceState(null, '', '?' + params.toString());
  }
});

// Copy to clipboard
els.copy.addEventListener('click', () => {
  if (lastParagraphs.length === 0) return;

  const text = getPlainText(lastParagraphs);
  navigator.clipboard.writeText(text).then(() => {
    els.copyText.textContent = 'Copied!';
    els.copy.classList.add('copied');
    setTimeout(() => {
      els.copyText.textContent = 'Copy';
      els.copy.classList.remove('copied');
    }, 2000);
  });
});

// Keyboard shortcut: Enter to generate
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
    // Don't trigger when inside select
    if (document.activeElement.tagName === 'SELECT') return;
    doGenerate();
  }
});

// ---- URL Params (pseudo-API) ----

function loadFromURL() {
  const params = new URLSearchParams(window.location.search);

  if (params.has('topic')) {
    const topic = params.get('topic');
    if (TOPICS[topic]) els.topic.value = topic;
  }
  if (params.has('paragraphs')) {
    const p = parseInt(params.get('paragraphs'), 10);
    if (p >= 1 && p <= 8) els.paragraphs.value = p;
  }
  if (params.has('intensity')) {
    const i = parseInt(params.get('intensity'), 10);
    if (i >= 1 && i <= 5) els.intensity.value = i;
  }
  if (params.has('format')) {
    const f = params.get('format');
    if (f === 'plain' || f === 'html') els.format.value = f;
  }

  // Auto-generate if any params were provided
  if (params.toString().length > 0) {
    doGenerate();
  }
}

loadFromURL();
