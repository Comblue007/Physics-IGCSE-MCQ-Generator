/**
 * exam.js
 * Main exam page controller.
 * Handles: countdown, question rendering, answer selection,
 *          navigator panel, submit modal, and result storage.
 */

/* ============================================================
   CURRICULUM (duplicated here so exam.html is self-contained)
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

/* ============================================================
   STATE
   ============================================================ */
let examQuestions  = [];   // Array of question objects
let userAnswers    = {};   // { questionId: 'A'|'B'|'C'|'D' }
let examStarted    = false;
let examSubmitted  = false;
let startTimestamp = null;

const TOTAL = 40;
const ANSWER_OPTIONS = ['A', 'B', 'C', 'D'];

/* ============================================================
   INIT — runs on page load
   ============================================================ */
window.addEventListener('DOMContentLoaded', () => {
  // Load data from sessionStorage
  const studentRaw = sessionStorage.getItem('studentData');
  const topicsRaw  = sessionStorage.getItem('selectedTopics');

  if (!studentRaw || !topicsRaw) {
    // No data — redirect home
    window.location.href = 'index.html';
    return;
  }

  const studentData    = JSON.parse(studentRaw);
  const selectedTopics = JSON.parse(topicsRaw);

  // Load answer key (if placed at answers.json)
  loadAnswerKey().then(answerKey => {
    // Generate exam
    examQuestions = generateExamLocal(selectedTopics, answerKey);

    // Mobile navigator toggle
    const navHeader = document.getElementById('nav-panel-header');
    const navPanel  = document.getElementById('navigator-panel');
    if (navHeader && navPanel) {
      navHeader.addEventListener('click', () => {
        navPanel.classList.toggle('open');
      });
    }

    // Begin 3-second countdown
    startCountdown(() => {
      // After countdown, show exam
      document.getElementById('countdown-overlay').style.display = 'none';
      document.getElementById('exam-header').style.display = 'flex';
      document.getElementById('exam-body').style.display   = 'grid';

      renderQuestions();
      renderNavigator();
      updateProgress();

      // Start timer (defined in timer.js)
      startExamTimer(45 * 60, onTimerEnd);

      examStarted    = true;
      startTimestamp = Date.now();
    });

    // Submit button
    document.getElementById('submit-btn').addEventListener('click', () => {
      openModal();
    });
  });
});

/* ============================================================
   LOAD ANSWER KEY
   ============================================================ */
async function loadAnswerKey() {
  try {
    const res = await fetch('answers.json');
    if (!res.ok) throw new Error('Not found');
    return await res.json();
  } catch {
    // answers.json not present — use demo mode
    return {};
  }
}

/* ============================================================
   QUESTION GENERATION (local copy, avoids module dependency)
   ============================================================ */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function generateExamLocal(selectedTopics, answerKey) {
  const pools = {};
  selectedTopics.forEach(topicId => {
    const topicAnswers = answerKey[topicId] || {};
    const qFiles = Object.keys(topicAnswers);
    if (qFiles.length > 0) {
      pools[topicId] = shuffle([...qFiles]);
    }
  });

  const topicsWithQ = Object.keys(pools);

  // No real answer key — demo mode
  if (topicsWithQ.length === 0) {
    return generateDemoExam(selectedTopics);
  }

  const selected = [];
  const used = {};
  topicsWithQ.forEach(id => { used[id] = new Set(); });

  // Guarantee 1 per topic
  topicsWithQ.forEach(topicId => {
    if (pools[topicId].length > 0) {
      const q = pools[topicId].shift();
      used[topicId].add(q);
      selected.push(buildQ(topicId, q, answerKey));
    }
  });

  // Fill remaining
  const flatPool = [];
  topicsWithQ.forEach(topicId => {
    pools[topicId].forEach(f => {
      if (!used[topicId].has(f)) flatPool.push({ topicId, qFile: f });
    });
  });
  shuffle(flatPool);
  flatPool.slice(0, TOTAL - selected.length).forEach(({ topicId, qFile }) => {
    selected.push(buildQ(topicId, qFile, answerKey));
  });

  // Pad with demos
  while (selected.length < TOTAL) {
    const topicId = selectedTopics[selected.length % selectedTopics.length];
    selected.push(buildDemo(topicId, selected.length + 1));
  }

  shuffle(selected);
  selected.forEach((q, i) => { q.displayNum = i + 1; });
  return selected;
}

function buildQ(topicId, filename, answerKey) {
  return {
    id:        `${topicId}__${filename}`,
    topicId, filename,
    imagePath: `questions/${topicId}/${filename}`,
    correct:   answerKey[topicId]?.[filename] || 'A',
    options:   ANSWER_OPTIONS,
    isDemo:    false,
  };
}

function buildDemo(topicId, num) {
  const correct = ANSWER_OPTIONS[Math.floor(Math.random() * 4)];
  return {
    id:        `demo_${topicId}_${num}`,
    topicId, filename: `demo_${num}.png`,
    imagePath: null,
    correct,
    options:   ANSWER_OPTIONS,
    isDemo:    true,
  };
}

function generateDemoExam(selectedTopics) {
  const qs = [];
  selectedTopics.forEach((topicId, i) => qs.push(buildDemo(topicId, i + 1)));
  while (qs.length < TOTAL) {
    const topicId = selectedTopics[qs.length % selectedTopics.length];
    qs.push(buildDemo(topicId, qs.length + 1));
  }
  shuffle(qs);
  qs.forEach((q, i) => { q.displayNum = i + 1; });
  return qs;
}

function getTopicLabel(topicId) {
  for (const unit of CURRICULUM) {
    const sub = unit.subtopics.find(s => s.id === topicId);
    if (sub) return sub.label;
  }
  return topicId;
}

/* ============================================================
   COUNTDOWN
   ============================================================ */
function startCountdown(onDone) {
  let count = 3;
  const el  = document.getElementById('countdown-number');

  const interval = setInterval(() => {
    count--;
    if (count <= 0) {
      clearInterval(interval);
      el.textContent = 'GO!';
      setTimeout(onDone, 600);
    } else {
      el.textContent = count;
    }
  }, 1000);
}

/* ============================================================
   RENDER QUESTIONS
   ============================================================ */
function renderQuestions() {
  const feed = document.getElementById('questions-feed');
  feed.innerHTML = '';

  examQuestions.forEach((q, i) => {
    const card = document.createElement('div');
    card.className = 'question-card';
    card.id        = `qcard-${q.displayNum}`;

    const topicLabel = getTopicLabel(q.topicId);

    // Image or placeholder
    const imageHTML = q.isDemo || !q.imagePath
      ? `<div class="question-placeholder">
           <div class="icon">🔬</div>
           <span>Question ${q.displayNum}</span>
           <span style="font-size:.75rem;margin-top:4px;color:var(--gray-400)">
             Place image at: questions/${q.topicId}/${q.filename}
           </span>
         </div>`
      : `<img
           src="${q.imagePath}"
           alt="Question ${q.displayNum}"
           loading="lazy"
           onerror="this.outerHTML='<div class=\\'question-placeholder\\'><div class=\\'icon\\'>🔬</div><span>Question ${q.displayNum}</span><span style=\\'font-size:.75rem;color:var(--gray-400)\\'>${q.imagePath}</span></div>'"
         />`;

    card.innerHTML = `
      <div class="question-card-header">
        <span class="question-number-badge">Q${q.displayNum}</span>
        <span class="question-topic-tag">${topicLabel}</span>
      </div>
      <div class="question-image-wrap">${imageHTML}</div>
      <div class="answer-options" id="options-${q.displayNum}">
        ${ANSWER_OPTIONS.map(letter => `
          <button
            class="answer-btn"
            id="btn-${q.displayNum}-${letter}"
            onclick="selectAnswer(${q.displayNum}, '${letter}')"
            aria-label="Answer ${letter} for question ${q.displayNum}"
          >
            <span class="answer-letter">${letter}</span>
            <span>Option ${letter}</span>
          </button>
        `).join('')}
      </div>
    `;

    feed.appendChild(card);
  });
}

/* ============================================================
   ANSWER SELECTION
   ============================================================ */
function selectAnswer(displayNum, letter) {
  const q = examQuestions.find(q => q.displayNum === displayNum);
  if (!q || examSubmitted) return;

  // Save answer
  userAnswers[q.id] = letter;

  // Update button states
  ANSWER_OPTIONS.forEach(opt => {
    const btn = document.getElementById(`btn-${displayNum}-${opt}`);
    if (btn) btn.classList.toggle('selected', opt === letter);
  });

  // Mark card as answered
  const card = document.getElementById(`qcard-${displayNum}`);
  if (card) card.classList.add('answered');

  // Update navigator button
  const navBtn = document.getElementById(`nav-${displayNum}`);
  if (navBtn) navBtn.classList.add('answered');

  // Update header progress
  updateProgress();
}

/* ============================================================
   NAVIGATOR
   ============================================================ */
function renderNavigator() {
  const grid = document.getElementById('nav-grid');
  grid.innerHTML = '';

  examQuestions.forEach(q => {
    const btn = document.createElement('button');
    btn.className = 'nav-btn';
    btn.id        = `nav-${q.displayNum}`;
    btn.textContent = q.displayNum;
    btn.title     = `Jump to Question ${q.displayNum}`;
    btn.addEventListener('click', () => scrollToQuestion(q.displayNum));
    grid.appendChild(btn);
  });
}

function scrollToQuestion(num) {
  const card = document.getElementById(`qcard-${num}`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Briefly highlight current
    document.querySelectorAll('.nav-btn.current').forEach(b => b.classList.remove('current'));
    const navBtn = document.getElementById(`nav-${num}`);
    if (navBtn) navBtn.classList.add('current');

    // On mobile, close panel after click
    const panel = document.getElementById('navigator-panel');
    if (panel && panel.classList.contains('open')) {
      setTimeout(() => panel.classList.remove('open'), 300);
    }
  }
}

/* ============================================================
   PROGRESS UPDATE
   ============================================================ */
function updateProgress() {
  const answered   = Object.keys(userAnswers).length;
  const unanswered = TOTAL - answered;

  document.getElementById('progress-text').textContent = `${answered} / ${TOTAL} answered`;
  document.getElementById('nav-answered-count').textContent   = answered;
  document.getElementById('nav-unanswered-count').textContent = unanswered;
}

/* ============================================================
   MODAL
   ============================================================ */
function openModal() {
  const answered   = Object.keys(userAnswers).length;
  const unanswered = TOTAL - answered;

  const warning = document.getElementById('unanswered-warning');
  if (unanswered > 0) {
    warning.textContent = `⚠ You have ${unanswered} unanswered question${unanswered > 1 ? 's' : ''}.`;
    warning.style.display = 'block';
  } else {
    warning.style.display = 'none';
  }

  document.getElementById('submit-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('submit-modal').classList.add('hidden');
}

function confirmSubmit() {
  closeModal();
  submitExam();
}

// Close modal on overlay click
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('submit-modal')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('submit-modal')) closeModal();
  });
});

/* ============================================================
   SUBMIT EXAM
   ============================================================ */
function submitExam() {
  if (examSubmitted) return;
  examSubmitted = true;

  // Stop timer
  if (typeof stopExamTimer === 'function') stopExamTimer();

  // Calculate time used
  const secondsUsed = startTimestamp
    ? Math.floor((Date.now() - startTimestamp) / 1000)
    : 45 * 60;

  // Score
  let correct = 0;
  examQuestions.forEach(q => {
    if (userAnswers[q.id] === q.correct) correct++;
  });

  // Save result to sessionStorage for result.html
  const resultData = {
    studentData:    JSON.parse(sessionStorage.getItem('studentData') || '{}'),
    examQuestions,
    userAnswers,
    correct,
    total:          TOTAL,
    secondsUsed,
    submittedAt:    new Date().toISOString(),
  };

  sessionStorage.setItem('examResult', JSON.stringify(resultData));
  window.location.href = 'result.html';
}

/* Called by timer.js when countdown reaches 0 */
function onTimerEnd() {
  submitExam();
}
