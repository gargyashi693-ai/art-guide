/* ════════════════════════════════════════════════════════════
   HOW RICH ARE YOU REALLY? — by Aakash Attrey
   Interactive wealth-mirror prototype.
   ════════════════════════════════════════════════════════════ */

/* ───────────  QUESTIONS  ─────────── */
const QUESTIONS = [
  {
    id: 'age',
    type: 'slider',
    title: "How old are you?",
    hint: "Drag to set your age.",
    min: 18, max: 60, step: 1, default: 28,
    format: v => v,
    suffix: 'years young',
  },
  {
    id: 'income',
    type: 'chips',
    title: "Monthly income, after tax?",
    hint: "Salary, business, side hustles — everything.",
    options: [
      { value: 20000,   icon: '☕', label: 'Under ₹25K' },
      { value: 40000,   icon: '🍱', label: '₹25K – ₹50K' },
      { value: 75000,   icon: '🍽️', label: '₹50K – ₹1L' },
      { value: 150000,  icon: '🥂', label: '₹1L – ₹2L' },
      { value: 350000,  icon: '🍾', label: '₹2L – ₹5L' },
      { value: 750000,  icon: '💎', label: '₹5L – ₹10L' },
      { value: 1500000, icon: '👑', label: '₹10L+' },
    ],
  },
  {
    id: 'savingsRate',
    type: 'chips',
    title: "What % do you save each month?",
    hint: "Of your take-home, what's left after spending.",
    options: [
      { value: 0.00, icon: '😬', label: 'Nothing',       sub: "Living paycheck-to-paycheck" },
      { value: 0.07, icon: '🐢', label: 'Under 10%',     sub: "A trickle into savings" },
      { value: 0.17, icon: '🚶', label: '10% – 25%',     sub: "Steady but slow" },
      { value: 0.37, icon: '🏃', label: '25% – 50%',     sub: "You're building wealth" },
      { value: 0.60, icon: '🚀', label: 'Over 50%',      sub: "FIRE energy" },
    ],
  },
  {
    id: 'netWorth',
    type: 'chips',
    title: "Total net worth right now?",
    hint: "Investments + property + savings − all debt.",
    options: [
      { value: 50000,    icon: '🪙',  label: 'Under ₹1L' },
      { value: 500000,   icon: '💰',  label: '₹1L – ₹10L' },
      { value: 2500000,  icon: '🏦',  label: '₹10L – ₹50L' },
      { value: 7500000,  icon: '🏠',  label: '₹50L – ₹1Cr' },
      { value: 30000000, icon: '🏘️',  label: '₹1Cr – ₹5Cr' },
      { value: 75000000, icon: '🏛️',  label: '₹5Cr – ₹10Cr' },
      { value: 200000000,icon: '🗽',  label: '₹10Cr+' },
    ],
  },
  {
    id: 'realEstate',
    type: 'chips',
    title: "Do you own real estate?",
    hint: "Property you actually own — not your parents'.",
    options: [
      { value: 0, icon: '🏚️', label: 'None',          sub: "Still renting (no shame)" },
      { value: 1, icon: '🏡', label: '1 property',    sub: "Home owner" },
      { value: 2, icon: '🏘️', label: '2 or more',     sub: "Landlord vibes" },
    ],
  },
  {
    id: 'mix',
    type: 'chips',
    title: "Where's your money parked?",
    hint: "Pick the one closest to your reality.",
    options: [
      { value: 'fd',     icon: '🏦', label: 'FDs only',           sub: "Safe but slow" },
      { value: 'mf',     icon: '📈', label: 'Mutual funds / SIPs', sub: "The sensible path" },
      { value: 'stocks', icon: '📊', label: 'Stocks',              sub: "Direct equities" },
      { value: 'crypto', icon: '🪙', label: 'Crypto',              sub: "Volatile, but yours" },
      { value: 'mix',    icon: '🎯', label: 'Mix of everything',   sub: "Diversified" },
    ],
  },
  {
    id: 'lifestyle',
    type: 'chips',
    title: "Monthly lifestyle spend?",
    hint: "Rent, food, travel, fun — the burn rate.",
    options: [
      { value: 15000,  icon: '🍵', label: 'Under ₹20K' },
      { value: 35000,  icon: '🍽️', label: '₹20K – ₹50K' },
      { value: 75000,  icon: '🥂', label: '₹50K – ₹1L' },
      { value: 175000, icon: '🍾', label: '₹1L – ₹2.5L' },
      { value: 400000, icon: '🛥️', label: '₹2.5L+' },
    ],
  },
  {
    id: 'targetRetire',
    type: 'slider',
    title: "When do you want to retire?",
    hint: "The age you stop *having* to work.",
    min: 30, max: 65, step: 1, default: 45,
    format: v => v,
    suffix: 'is the dream',
  },
  {
    id: 'dream',
    type: 'chips',
    title: "Your dream lifestyle?",
    hint: "Be honest — this is the goal you're working for.",
    options: [
      { value: 'middle', icon: '🚗', label: 'Comfortable middle class', sub: "Honda · own house · annual Goa trip" },
      { value: 'upper',  icon: '🚙', label: 'Upper middle class',       sub: "BMW · 2BHK in a metro · Europe once a year" },
      { value: 'lux',    icon: '🏎️', label: 'Luxury',                    sub: "Mercedes · penthouse · business class" },
      { value: 'ultra',  icon: '🛍️', label: 'Ultra-luxury (Aakash mode)', sub: "Rolls Royce · sea-facing villa · private jet" },
    ],
  },
  {
    id: 'reveal',
    type: 'reveal',
    title: "Ready for the number?",
    sub: "The harsh truth — and a way out — is one tap away.",
  },
];

/* ───────────  STATE  ─────────── */
const state = {
  step: 0,
  answers: {},
  lead: { name: '', phone: '' },
};

/* ───────────  DOM  ─────────── */
const $ = id => document.getElementById(id);
const screens = document.querySelectorAll('.screen');

function show(name) {
  screens.forEach(s => s.classList.toggle('active', s.dataset.screen === name));
  window.scrollTo(0, 0);
}

/* ───────────  RENDER QUESTION  ─────────── */
function renderQuestion() {
  const q = QUESTIONS[state.step];
  const body = $('quiz-body');
  const num = state.step + 1;
  const total = QUESTIONS.length;

  $('progress-fill').style.width = (num / total * 100) + '%';
  $('step-count').textContent = `${num} / ${total}`;

  let html = `<div class="q-num">Question ${num} of ${total}</div>
              <h2 class="q-title">${q.title}</h2>`;
  if (q.hint) html += `<p class="q-hint">${q.hint}</p>`;

  if (q.type === 'slider') {
    const current = state.answers[q.id] ?? q.default;
    html += `
      <div class="slider-wrap">
        <div class="slider-value">
          <span id="slider-display">${q.format(current)}</span>
          <small>${q.suffix || ''}</small>
        </div>
        <input type="range" id="slider-input"
               min="${q.min}" max="${q.max}" step="${q.step}"
               value="${current}" />
        <div class="slider-tick">
          <span>${q.min}</span>
          <span>${q.max}</span>
        </div>
      </div>`;
  } else if (q.type === 'chips') {
    html += `<div class="chips">`;
    q.options.forEach((opt, i) => {
      const selected = state.answers[q.id] === opt.value ? 'selected' : '';
      html += `
        <button class="chip ${selected}" data-value-idx="${i}">
          <span class="chip-icon">${opt.icon}</span>
          <span class="chip-label">${opt.label}${opt.sub ? `<span class="chip-sub">${opt.sub}</span>` : ''}</span>
          <span class="chip-check">✓</span>
        </button>`;
    });
    html += `</div>`;
  } else if (q.type === 'reveal') {
    html += `
      <div class="reveal-wrap">
        <div class="reveal-icon">💎</div>
        <p>${q.sub}</p>
      </div>`;
  }

  body.innerHTML = html;
  bindQuestion(q);
  updateNextButton(q);
}

function bindQuestion(q) {
  if (q.type === 'slider') {
    const input = $('slider-input');
    const display = $('slider-display');
    // Seed answer with default if untouched
    if (state.answers[q.id] === undefined) state.answers[q.id] = parseInt(input.value, 10);
    input.addEventListener('input', () => {
      const v = parseInt(input.value, 10);
      state.answers[q.id] = v;
      display.textContent = q.format(v);
      updateNextButton(q);
    });
  } else if (q.type === 'chips') {
    document.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const i = parseInt(chip.dataset.valueIdx, 10);
        state.answers[q.id] = q.options[i].value;
        document.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
        chip.classList.add('selected');
        updateNextButton(q);
      });
    });
  }
}

function updateNextButton(q) {
  const btn = $('next-btn');
  const isLast = state.step === QUESTIONS.length - 1;

  if (q.type === 'reveal') {
    btn.disabled = false;
    btn.textContent = "Reveal my number →";
    return;
  }

  const answered = state.answers[q.id] !== undefined;
  btn.disabled = !answered;
  btn.textContent = isLast ? "Reveal my number →" : "Next →";
}

/* ───────────  NAV  ─────────── */
function next() {
  if (state.step < QUESTIONS.length - 1) {
    state.step++;
    renderQuestion();
  } else {
    show('lead');
  }
}
function back() {
  if (state.step > 0) {
    state.step--;
    renderQuestion();
  } else {
    show('cover');
  }
}

/* ───────────  SCORING  ─────────── */
function computeResult() {
  const a = state.answers;

  // 1) PERCENTILE — combined income+NW score against India distribution
  // (Indicative, not statistical — designed for emotional accuracy.)
  // Returns a "top X%" band.
  const annualIncome = (a.income || 0) * 12;
  const nw = a.netWorth || 0;

  // Weighted score: NW matters more long-term
  const incomeScore = scoreIncome(annualIncome);   // 0–100
  const nwScore     = scoreNetWorth(nw);            // 0–100
  const combined    = incomeScore * 0.4 + nwScore * 0.6;

  // Bonus: real estate ownership nudges up
  const adjusted = Math.min(100, combined + (a.realEstate || 0) * 2.5);

  const topPercent = percentileToBand(adjusted);

  // 2) RETIREMENT AGE — FIRE math
  const monthlyIncome   = a.income || 0;
  const monthlyExpenses = a.lifestyle || (monthlyIncome * (1 - (a.savingsRate || 0)));
  const annualSavings   = (monthlyIncome - monthlyExpenses) * 12;
  const annualExpenses  = monthlyExpenses * 12;
  const targetCorpus    = annualExpenses * 25;   // 4% safe withdrawal

  const retireAge = projectRetirementAge({
    currentAge: a.age,
    currentNW: nw,
    annualSavings,
    targetCorpus,
    target: a.targetRetire,
  });

  // 3) GAP TO AAKASH
  const AAKASH_NW = 50000000; // ₹5 Cr
  const gapMultiple = Math.max(1, Math.round(AAKASH_NW / Math.max(nw, 50000)));

  // 4) DREAM-ADJUSTED CORPUS (used in compare screen)
  const dreamCorpus = dreamLifestyleCorpus(a.dream);

  return {
    topPercent,
    retireAge,
    targetRetire: a.targetRetire,
    gapMultiple,
    annualIncome,
    nw,
    dreamCorpus,
    annualSavings,
    annualExpenses,
  };
}

function scoreIncome(annual) {
  // Indian context: ₹15L = top 1%; scale logarithmically
  if (annual <= 0) return 0;
  // log scale: ₹1L → ~30, ₹5L → ~52, ₹15L → ~70, ₹50L → ~85, ₹1Cr → ~92
  const s = Math.log10(annual / 100000) * 22 + 30;
  return Math.max(0, Math.min(100, s));
}
function scoreNetWorth(nw) {
  if (nw <= 0) return 0;
  // ₹1L → ~20, ₹10L → ~42, ₹50L → ~58, ₹1Cr → ~64, ₹5Cr → ~80, ₹10Cr → ~86, ₹100Cr → ~100
  const s = Math.log10(nw / 100000) * 22 + 20;
  return Math.max(0, Math.min(100, s));
}
function percentileToBand(score) {
  // score 0–100 maps to "top X%"
  // 100 → 0.01%, 90 → 0.5%, 80 → 1%, 70 → 5%, 60 → 10%, 50 → 25%, 40 → 45%, 30 → 70%, 20 → 90%
  if (score >= 95) return 0.01;
  if (score >= 90) return 0.5;
  if (score >= 85) return 1;
  if (score >= 80) return 2;
  if (score >= 75) return 3;
  if (score >= 70) return 5;
  if (score >= 65) return 8;
  if (score >= 60) return 12;
  if (score >= 55) return 18;
  if (score >= 50) return 25;
  if (score >= 45) return 35;
  if (score >= 40) return 45;
  if (score >= 35) return 55;
  if (score >= 30) return 65;
  if (score >= 25) return 75;
  if (score >= 20) return 85;
  return 92;
}

function projectRetirementAge({ currentAge, currentNW, annualSavings, targetCorpus, target }) {
  // Year-by-year compound at 10% with annual contributions added end-of-year.
  if (annualSavings <= 0 && currentNW < targetCorpus) {
    return 80; // Never retiring at this rate
  }
  let corpus = currentNW;
  let years = 0;
  const r = 0.10;
  const maxYears = 80 - currentAge;

  while (corpus < targetCorpus && years < maxYears) {
    corpus = corpus * (1 + r) + Math.max(0, annualSavings);
    years++;
  }

  const projected = currentAge + years;
  // If you already exceed corpus, you could retire today (cap at currentAge or target)
  if (corpus >= targetCorpus && years === 0) return Math.max(currentAge, 35);
  return Math.min(80, projected);
}

function dreamLifestyleCorpus(dream) {
  // Yearly burn for each lifestyle, then × 25
  const burn = {
    middle: 600000,   // ₹50K/mo
    upper:  1800000,  // ₹1.5L/mo
    lux:    6000000,  // ₹5L/mo
    ultra:  18000000, // ₹15L/mo
  };
  return (burn[dream] || burn.upper) * 25;
}

/* ───────────  FORMAT HELPERS  ─────────── */
function fmtPercent(p) {
  if (p < 1) return `TOP ${p}%`;
  return `TOP ${Math.round(p)}%`;
}
function fmtINR(n) {
  if (n >= 10000000) return `₹${(n/10000000).toFixed(n >= 100000000 ? 0 : 1)} Cr`;
  if (n >= 100000)   return `₹${(n/100000).toFixed(n >= 1000000 ? 0 : 1)} L`;
  if (n >= 1000)     return `₹${(n/1000).toFixed(0)}K`;
  return `₹${n}`;
}

/* ───────────  RESULT RENDER  ─────────── */
function renderResult() {
  const r = computeResult();
  state.result = r;

  $('r-percentile').textContent = fmtPercent(r.topPercent);

  // Handle the "never retiring" case with proper grammar
  const retireBlock = document.querySelector('.report-mid');
  if (r.retireAge >= 75) {
    retireBlock.querySelector('.report-mid-line').innerHTML =
      "At your current pace,<br/>you will <span style='color:var(--danger)'>never</span> retire.";
    $('r-retire-age').style.display = 'none';
  } else {
    retireBlock.querySelector('.report-mid-line').innerHTML =
      "At your current pace,<br/>you'll retire at age";
    $('r-retire-age').style.display = '';
    $('r-retire-age').textContent = r.retireAge;
  }

  $('r-gap').textContent = r.gapMultiple > 1000 ? "1000x+" : `${r.gapMultiple}x`;
}

/* ───────────  COMPARE RENDER  ─────────── */
function renderCompare() {
  const r = state.result;
  if (!r) return;

  const rows = [
    ['Net worth',        fmtINR(r.nw),                    '₹5 Cr'],
    ['Monthly income',   fmtINR(r.annualIncome/12),       '₹15 L (passive)'],
    ['Annual savings',   fmtINR(Math.max(0, r.annualSavings)), '∞ (income > burn)'],
    ['Retires at age',   r.retireAge >= 75 ? 'Never' : r.retireAge, '35 ✓'],
    ['Top % of India',   fmtPercent(r.topPercent),        'TOP 0.01%'],
    ['Wealth gap',       '—',                             `${r.gapMultiple}x ahead`],
  ];

  let html = `<thead><tr><th></th><th>YOU</th><th>AAKASH</th></tr></thead><tbody>`;
  rows.forEach(([metric, you, ak]) => {
    html += `<tr>
      <td class="metric">${metric}</td>
      <td class="you">${you}</td>
      <td class="aakash">${ak}</td>
    </tr>`;
  });
  html += `</tbody>`;
  $('compare-table').innerHTML = html;
}

/* ───────────  SHARE  ─────────── */
async function shareResult() {
  const r = state.result;
  const txt =
`I'm in the ${fmtPercent(r.topPercent)} of Indians 🇮🇳

But at my current pace, I'll retire at age ${r.retireAge}.
Aakash retired at 35.

Find out your number → ${location.href}

— @_aakashattrey`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: "How Rich Are You Really?",
        text: txt,
        url: location.href,
      });
      return;
    } catch (_) { /* user cancelled */ }
  }
  // Fallback: copy to clipboard
  try {
    await navigator.clipboard.writeText(txt);
    toast("Result copied — paste to your story!");
  } catch (_) {
    toast("Take a screenshot of your wealth report!");
  }
}

function challengeFriend() {
  const r = state.result;
  const msg = encodeURIComponent(
`I'm in the ${fmtPercent(r.topPercent)} of Indians. Beat me 😏

Take the quiz: ${location.href}`
  );
  window.open(`https://wa.me/?text=${msg}`, '_blank');
}

function dmAakash() {
  // Opens Instagram DM with @_aakashattrey
  window.open('https://ig.me/m/_aakashattrey', '_blank');
}

/* ───────────  TOAST  ─────────── */
let toastTimer;
function toast(msg) {
  let el = document.querySelector('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

/* ───────────  LEAD CAPTURE  ─────────── */
function submitLead() {
  const name = $('lead-name').value.trim();
  const phone = $('lead-phone').value.trim();

  if (!name) { toast("Pop in your first name."); $('lead-name').focus(); return; }
  if (!/^\d{10}$/.test(phone)) { toast("Need a 10-digit WhatsApp number."); $('lead-phone').focus(); return; }

  state.lead = { name, phone };
  // In production: POST to backend / Zapier / Sheets
  try {
    const leads = JSON.parse(localStorage.getItem('aa_leads') || '[]');
    leads.push({ ...state.lead, answers: state.answers, ts: Date.now() });
    localStorage.setItem('aa_leads', JSON.stringify(leads));
  } catch (_) {}

  goToResult();
}
function goToResult() {
  renderResult();
  show('result');
}

/* ───────────  RESTART  ─────────── */
function restart() {
  state.step = 0;
  state.answers = {};
  state.result = null;
  renderQuestion();
  show('cover');
}

/* ───────────  INIT  ─────────── */
function init() {
  $('start-btn').addEventListener('click', () => {
    renderQuestion();
    show('quiz');
  });
  $('next-btn').addEventListener('click', next);
  $('back-btn').addEventListener('click', back);

  $('reveal-btn').addEventListener('click', submitLead);
  $('skip-lead').addEventListener('click', goToResult);

  $('share-btn').addEventListener('click', shareResult);
  $('challenge-btn').addEventListener('click', challengeFriend);
  $('compare-btn').addEventListener('click', () => {
    renderCompare();
    show('compare');
  });
  $('compare-back').addEventListener('click', () => show('result'));
  $('compare-dm').addEventListener('click', dmAakash);
  $('retake-btn').addEventListener('click', restart);
  $('restart-btn').addEventListener('click', restart);

  // Phone input: digits only
  $('lead-phone').addEventListener('input', e => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
  });
}

document.addEventListener('DOMContentLoaded', init);
