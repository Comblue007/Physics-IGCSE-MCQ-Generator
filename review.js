/**
 * review.js
 * Result page: reads examResult from sessionStorage,
 * renders score, stats, and full answer review.
 */

/* ── Utility ── */
function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const s = (totalSeconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

/* ============================================================
   CURRICULUM (for topic labels)
   ============================================================ */
const CURRICULUM = [
  {
    id: 1, name: 'General Physics',
    subtopics: [
      { id: 'Topic_1_1', label: 'Length and Time' },
      { id: 'Topic_1_2', label: 'Motion' },
      { id: 'Topic_1_3', label: 'Mass and Weight' },
      { id: 'Topic_1_4', label: 'Density' },
      { id: 'Topic_1_5', label: 'Forces' },
      { id: 'Topic_1_6', label: 'Momentum' },
      { id: 'Topic_1_7', label: 'Energy, Work and Power' },
      { id: 'Topic_1_8', label: 'Pressure' },
    ]
  },
  {
    id: 2, name: 'Thermal Physics',
    subtopics: [
      { id: 'Topic_2_1', label: 'Kinetic Model of Matter' },
      { id: 'Topic_2_2', label: 'Thermal Expansion' },
      { id: 'Topic_2_3', label: 'Measurement of Temperature' },
      { id: 'Topic_2_4', label: 'Thermal Capacity' },
      { id: 'Topic_2_5', label: 'Transfer of Thermal Energy' },
    ]
  },
  {
    id: 3, name: 'Properties of Waves',
    subtopics: [
      { id: 'Topic_3_1', label: 'General Wave Properties' },
      { id: 'Topic_3_2', label: 'Light' },
      { id: 'Topic_3_3', label: 'Electromagnetic Spectrum' },
      { id: 'Topic_3_4', label: 'Sound' },
    ]
  },
  {
    id: 4, name: 'Electricity and Magnetism',
    subtopics: [
      { id: 'Topic_4_1', label: 'Simple Phenomena of Magnetism' },
      { id: 'Topic_4_2', label: 'Electrical Quantities' },
      { id: 'Topic_4_3', label: 'Electric Circuits' },
      { id: 'Topic_4_4', label: 'Digital Electronics' },
      { id: 'Topic_4_5', label: 'Dangers of Electricity' },
      { id: 'Topic_4_6', label: 'Electromagnetic Effects' },
    ]
  },
  {
    id: 5, name: 'Atomic Physics',
    subtopics: [
      { id: 'Topic_5_1', label: 'The Nuclear Atom' },
      { id: 'Topic_5_2', label: 'Radioactivity' },
    ]
  },
  {
    id: 6, name: 'Space Physics',
    subtopics: [
      { id: 'Topic_6_1', label: 'Earth and the Solar System' },
      { id: 'Topic_6_2', label: 'Stars and the Universe' },
    ]
  }
];

function getTopicLabel(topicId) {
  for (const unit of CURRICULUM) {
    const sub = unit.subtopics.find(s => s.id === topicId);
    if (sub) return sub.label;
  }
  return topicId;
}

/* ============================================================
   INIT
   ============================================================ */
window.addEventListener('DOMContentLoaded', () => {
  const raw = sessionStorage.getItem('examResult');
  if (!raw) {
    document.body.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:center;min-height:100vh;font-family:sans-serif;flex-direction:column;gap:1rem;">
        <div style="font-size:3rem;">📋</div>
        <p style="color:#6b7280;">No exam result found.</p>
        <a href="index.html" style="color:#2563eb;font-weight:600;">← Start a new exam</a>
      </div>`;
    return;
  }

  const result = JSON.parse(raw);
  renderResultPage(result);
});

/* ============================================================
   RENDER RESULT PAGE
   ============================================================ */
function renderResultPage(result) {
  const {
    studentData,
    examQuestions,
    userAnswers,
    correct,
    total,
    secondsUsed,
  } = result;

  const wrong      = total - correct;
  const pct        = Math.round((correct / total) * 100);

  // ── Student Name ──
  document.getElementById('student-name-display').textContent =
    studentData.fullName || `${studentData.firstName} ${studentData.lastName}`;

  // ── Score Ring ──
  const circumference = 2 * Math.PI * 70; // r=70
  const ringEl = document.getElementById('score-ring');
  const offset = circumference - (pct / 100) * circumference;

  // Colour based on percentage
  const ringColor = pct >= 75 ? '#10b981' : pct >= 50 ? '#2563eb' : pct >= 30 ? '#f59e0b' : '#ef4444';
  if (ringEl) {
    ringEl.style.stroke = ringColor;
    // Animate
    setTimeout(() => {
      ringEl.style.strokeDashoffset = offset;
    }, 150);
  }

  // ── Fraction & Percentage ──
  document.getElementById('score-fraction').textContent = `${correct}/${total}`;
  document.getElementById('score-pct').textContent      = `${pct}%`;

  // ── Grade Badge ──
  const gradeEl = document.getElementById('score-grade');
  let grade, gradeClass;
  if (pct >= 90)       { grade = '🏆 Excellent'; gradeClass = 'excellent'; }
  else if (pct >= 70)  { grade = '👍 Good';      gradeClass = 'good'; }
  else if (pct >= 50)  { grade = '📚 Average';   gradeClass = 'average'; }
  else                 { grade = '📖 Needs Work'; gradeClass = 'poor'; }

  gradeEl.textContent = grade;
  gradeEl.classList.add(gradeClass);

  // ── Stats ──
  document.getElementById('stat-correct').textContent = correct;
  document.getElementById('stat-wrong').textContent   = wrong;
  document.getElementById('stat-time').textContent    = formatTime(secondsUsed);

  // ── Review ──
  renderReview(examQuestions, userAnswers);
}

/* ============================================================
   RENDER REVIEW
   ============================================================ */
function renderReview(questions, userAnswers) {
  const container = document.getElementById('review-questions');
  container.innerHTML = '';

  const ANSWER_OPTIONS = ['A', 'B', 'C', 'D'];

  questions.forEach((q, i) => {
    const userAns = userAnswers[q.id];
    const isRight = userAns === q.correct;
    const noAns   = !userAns;

    // Card class
    let cardClass = '';
    if (noAns)       cardClass = '';
    else if (isRight) cardClass = 'correct-card';
    else              cardClass = 'wrong-card';

    // Status badge
    let statusText, statusClass;
    if (noAns)        { statusText = 'Not Answered'; statusClass = 'unanswered'; }
    else if (isRight) { statusText = '✓ Correct';    statusClass = 'correct'; }
    else              { statusText = '✗ Incorrect';  statusClass = 'wrong'; }

    const topicLabel = getTopicLabel(q.topicId);

    // Image
    const imageHTML = q.isDemo || !q.imagePath
      ? `<div style="
            width:100%;min-height:140px;background:linear-gradient(135deg,var(--blue-50),var(--gray-100));
            border-radius:8px;display:flex;flex-direction:column;align-items:center;
            justify-content:center;gap:.5rem;color:var(--gray-400);font-size:.85rem;
          ">
           <div style="font-size:2.5rem;">🔬</div>
           <span>Question ${q.displayNum}</span>
         </div>`
      : `<img
           src="${q.imagePath}"
           alt="Question ${q.displayNum}"
           loading="lazy"
           onerror="this.style.display='none'"
         />`;

    // Answer buttons
    const buttonsHTML = ANSWER_OPTIONS.map(letter => {
      let cls  = '';
      let note = '';

      if (letter === q.correct) {
        cls  = 'correct-answer';
        note = ' ✓';
      }
      if (letter === userAns && userAns !== q.correct) {
        cls  = 'wrong-answer';
        note = ' ✗';
      }

      return `
        <div class="review-answer-btn ${cls}">
          <span class="review-answer-letter">${letter}</span>
          <span>Option ${letter}${note}</span>
        </div>`;
    }).join('');

    const card = document.createElement('div');
    card.className = `review-card ${cardClass}`;
    card.innerHTML = `
      <div class="review-card-header">
        <span class="review-q-num">Question ${q.displayNum} · ${topicLabel}</span>
        <span class="review-status ${statusClass}">${statusText}</span>
      </div>
      <div class="review-image-wrap">${imageHTML}</div>
      <div class="review-answers">${buttonsHTML}</div>
    `;

    container.appendChild(card);
  });
}

/* ============================================================
   SCROLL TO REVIEW
   ============================================================ */
function scrollToReview() {
  document.getElementById('review-section')?.scrollIntoView({ behavior: 'smooth' });
}
