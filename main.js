/**
 * main.js
 * Handles: home page validation, topic selection UI, "Generate Test" flow
 */

/* ============================================================
   PHYSICS CURRICULUM DATA
   Each unit has subtopics that map to question folders
   ============================================================ */
const CURRICULUM = [
  {
    id: 1,
    name: 'General Physics',
    color: '#2563eb',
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
    id: 2,
    name: 'Thermal Physics',
    color: '#dc2626',
    subtopics: [
      { id: 'Topic_2_1', label: 'Kinetic Model of Matter' },
      { id: 'Topic_2_2', label: 'Thermal Expansion' },
      { id: 'Topic_2_3', label: 'Measurement of Temperature' },
      { id: 'Topic_2_4', label: 'Thermal Capacity' },
      { id: 'Topic_2_5', label: 'Transfer of Thermal Energy' },
    ]
  },
  {
    id: 3,
    name: 'Properties of Waves',
    color: '#059669',
    subtopics: [
      { id: 'Topic_3_1', label: 'General Wave Properties' },
      { id: 'Topic_3_2', label: 'Light' },
      { id: 'Topic_3_3', label: 'Electromagnetic Spectrum' },
      { id: 'Topic_3_4', label: 'Sound' },
    ]
  },
  {
    id: 4,
    name: 'Electricity and Magnetism',
    color: '#7c3aed',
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
    id: 5,
    name: 'Atomic Physics',
    color: '#d97706',
    subtopics: [
      { id: 'Topic_5_1', label: 'The Nuclear Atom' },
      { id: 'Topic_5_2', label: 'Radioactivity' },
    ]
  },
  {
    id: 6,
    name: 'Space Physics',
    color: '#0891b2',
    subtopics: [
      { id: 'Topic_6_1', label: 'Earth and the Solar System' },
      { id: 'Topic_6_2', label: 'Stars and the Universe' },
    ]
  }
];

/* ============================================================
   STATE
   ============================================================ */
let selectedSubtopics = new Set();
let studentData = {};

/* ============================================================
   HOME PAGE – FORM VALIDATION & CONTINUE
   ============================================================ */
function handleContinue() {
  const firstName = document.getElementById('first-name').value.trim();
  const lastName  = document.getElementById('last-name').value.trim();
  let valid = true;

  // Validate first name
  const fnInput = document.getElementById('first-name');
  const fnError = document.getElementById('first-name-error');
  if (!firstName) {
    fnInput.classList.add('error');
    fnError.classList.add('visible');
    valid = false;
  } else {
    fnInput.classList.remove('error');
    fnError.classList.remove('visible');
  }

  // Validate last name
  const lnInput = document.getElementById('last-name');
  const lnError = document.getElementById('last-name-error');
  if (!lastName) {
    lnInput.classList.add('error');
    lnError.classList.add('visible');
    valid = false;
  } else {
    lnInput.classList.remove('error');
    lnError.classList.remove('visible');
  }

  if (!valid) return;

  // Save student data
  studentData = { firstName, lastName, fullName: `${firstName} ${lastName}` };
  sessionStorage.setItem('studentData', JSON.stringify(studentData));

  // Transition to topics page
  document.getElementById('home-page').style.display = 'none';
  document.getElementById('topics-page').style.display = 'block';
  document.getElementById('student-name-display').textContent = studentData.fullName;

  // Build unit cards if not already built
  renderUnits();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Allow Enter key to submit
document.addEventListener('DOMContentLoaded', () => {
  ['first-name', 'last-name'].forEach(id => {
    document.getElementById(id)?.addEventListener('keydown', e => {
      if (e.key === 'Enter') handleContinue();
    });
  });
});

/* ============================================================
   TOPICS PAGE – RENDER UNITS
   ============================================================ */
function renderUnits() {
  const list = document.getElementById('units-list');
  list.innerHTML = '';

  CURRICULUM.forEach((unit, idx) => {
    const card = document.createElement('div');
    card.className = 'unit-card';
    card.id = `unit-card-${unit.id}`;

    // Count selected for this unit
    const selectedInUnit = unit.subtopics.filter(s => selectedSubtopics.has(s.id)).length;

    card.innerHTML = `
      <div class="unit-header" onclick="toggleUnit(${unit.id})">
        <div class="unit-number" style="background:linear-gradient(135deg,${unit.color},${unit.color}bb)">
          U${unit.id}
        </div>
        <div class="unit-info">
          <div class="unit-name">Unit ${unit.id} – ${unit.name}</div>
          <div class="unit-meta">${unit.subtopics.length} subtopics</div>
        </div>
        <span class="unit-badge" id="badge-${unit.id}">${selectedInUnit} selected</span>
        <span class="unit-chevron">▼</span>
      </div>
      <div class="unit-body" id="body-${unit.id}">
        <div class="unit-body-inner">
          <!-- Select All row -->
          <div class="select-all-row">
            <input
              type="checkbox"
              id="select-all-${unit.id}"
              onchange="toggleSelectAll(${unit.id}, this.checked)"
            />
            <label for="select-all-${unit.id}">Select All Subtopics</label>
          </div>
          <!-- Subtopics -->
          <div class="subtopics-grid" id="subtopics-${unit.id}">
            ${unit.subtopics.map(s => `
              <div class="subtopic-item">
                <input
                  type="checkbox"
                  id="chk-${s.id}"
                  data-unit="${unit.id}"
                  data-topic="${s.id}"
                  onchange="toggleSubtopic('${s.id}', ${unit.id}, this.checked)"
                  ${selectedSubtopics.has(s.id) ? 'checked' : ''}
                />
                <label for="chk-${s.id}">${s.label}</label>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    list.appendChild(card);

    // Open first unit by default
    if (idx === 0) toggleUnit(unit.id, false);
  });
}

/* ── Toggle Unit Expand/Collapse ── */
function toggleUnit(unitId, animate = true) {
  const card = document.getElementById(`unit-card-${unitId}`);
  if (!card) return;
  const isOpen = card.classList.contains('open');

  // Close all others (accordion behaviour optional — here we allow multiple open)
  card.classList.toggle('open', !isOpen);
}

/* ── Toggle Select All ── */
function toggleSelectAll(unitId, checked) {
  const unit = CURRICULUM.find(u => u.id === unitId);
  if (!unit) return;

  unit.subtopics.forEach(s => {
    const chk = document.getElementById(`chk-${s.id}`);
    if (chk) chk.checked = checked;
    if (checked) selectedSubtopics.add(s.id);
    else selectedSubtopics.delete(s.id);
  });

  updateSummary(unitId);
}

/* ── Toggle Individual Subtopic ── */
function toggleSubtopic(topicId, unitId, checked) {
  if (checked) selectedSubtopics.add(topicId);
  else selectedSubtopics.delete(topicId);

  updateSummary(unitId);
}

/* ── Update Summary & Badge ── */
function updateSummary(unitId) {
  // Update global count
  document.getElementById('selected-count').textContent = selectedSubtopics.size;

  // Enable/disable generate button
  const btn = document.getElementById('generate-btn');
  btn.disabled = selectedSubtopics.size === 0;

  // Update unit badge
  const unit = CURRICULUM.find(u => u.id === unitId);
  const card = document.getElementById(`unit-card-${unitId}`);
  const badge = document.getElementById(`badge-${unitId}`);

  if (!unit || !card || !badge) return;

  const count = unit.subtopics.filter(s => selectedSubtopics.has(s.id)).length;
  badge.textContent = `${count} selected`;
  card.classList.toggle('has-selection', count > 0);

  // Sync "Select All" checkbox state
  const selectAllChk = document.getElementById(`select-all-${unitId}`);
  if (selectAllChk) {
    selectAllChk.checked = count === unit.subtopics.length;
    selectAllChk.indeterminate = count > 0 && count < unit.subtopics.length;
  }
}

/* ============================================================
   GENERATE TEST – Navigate to exam.html
   ============================================================ */
function handleGenerate() {
  if (selectedSubtopics.size === 0) return;

  // Persist selected topics and student data for exam.html
  sessionStorage.setItem('selectedTopics', JSON.stringify([...selectedSubtopics]));

  // Navigate to exam
  window.location.href = 'exam.html';
}