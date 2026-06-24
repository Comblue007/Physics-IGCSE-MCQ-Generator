/**
 * generator.js
 * Generates 40 questions from selected subtopics.
 *
 * DATA STRUCTURE expected:
 *   window.ANSWER_KEY = {
 *     "Topic_1_1": { "q1.png": "B", "q2.png": "D", ... },
 *     ...
 *   }
 *
 * Questions are stored as image files in:
 *   questions/<TopicId>/q1.png, q2.png, ...
 */

const TOTAL_QUESTIONS = 40;
const ANSWER_OPTIONS  = ['A', 'B', 'C', 'D'];

/* ── Shuffle array in-place (Fisher-Yates) ── */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * generateExam(selectedTopics, answerKey)
 *
 * @param {string[]} selectedTopics - Array of topic IDs e.g. ['Topic_1_1', 'Topic_2_3']
 * @param {Object}   answerKey      - { Topic_1_1: { 'q1.png': 'B', ... }, ... }
 * @returns {Object[]} Array of 40 question objects (shuffled)
 */
function generateExam(selectedTopics, answerKey) {
  if (!selectedTopics || selectedTopics.length === 0) {
    throw new Error('No topics selected');
  }

  // Build pool: all available questions per topic
  const pools = {};
  selectedTopics.forEach(topicId => {
    const topicAnswers = answerKey[topicId] || {};
    const qFiles = Object.keys(topicAnswers);
    if (qFiles.length > 0) {
      pools[topicId] = shuffle([...qFiles]);
    }
  });

  const topicsWithQuestions = Object.keys(pools);
  if (topicsWithQuestions.length === 0) {
    // No answer key loaded yet — generate demo placeholders
    return generateDemoExam(selectedTopics);
  }

  const selected = []; // final question list
  const used = {};     // { topicId: Set<filename> }
  topicsWithQuestions.forEach(id => { used[id] = new Set(); });

  // Step 1: Guarantee at least 1 question per selected topic
  topicsWithQuestions.forEach(topicId => {
    const pool = pools[topicId];
    if (pool.length > 0) {
      const q = pool.shift();
      used[topicId].add(q);
      selected.push(buildQuestion(topicId, q, answerKey));
    }
  });

  // Step 2: Fill remaining slots randomly from all pools
  const remaining = TOTAL_QUESTIONS - selected.length;
  const flatPool = [];
  topicsWithQuestions.forEach(topicId => {
    pools[topicId].forEach(qFile => {
      if (!used[topicId].has(qFile)) {
        flatPool.push({ topicId, qFile });
      }
    });
  });

  shuffle(flatPool);
  const toAdd = flatPool.slice(0, remaining);
  toAdd.forEach(({ topicId, qFile }) => {
    selected.push(buildQuestion(topicId, qFile, answerKey));
  });

  // Pad with demos if not enough questions in the answer key
  while (selected.length < TOTAL_QUESTIONS) {
    const topicId = topicsWithQuestions[selected.length % topicsWithQuestions.length];
    selected.push(buildDemoQuestion(topicId, selected.length + 1));
  }

  // Step 3: Shuffle all questions
  shuffle(selected);

  // Assign sequential display numbers
  selected.forEach((q, i) => { q.displayNum = i + 1; });

  return selected;
}

/* ── Build a real question object ── */
function buildQuestion(topicId, filename, answerKey) {
  const correct = answerKey[topicId]?.[filename] || 'A';
  return {
    id:         `${topicId}__${filename}`,
    topicId,
    filename,
    imagePath:  `questions/${topicId}/${filename}`,
    correct,
    options:    ANSWER_OPTIONS,
  };
}

/* ── Demo / placeholder question (no image files needed) ── */
function buildDemoQuestion(topicId, num) {
  const correct = ANSWER_OPTIONS[Math.floor(Math.random() * 4)];
  return {
    id:          `demo_${topicId}_${num}`,
    topicId,
    filename:    `demo_${num}.png`,
    imagePath:   null,           // No real image; render placeholder
    correct,
    options:     ANSWER_OPTIONS,
    isDemo:      true,
  };
}

/**
 * generateDemoExam – used when no answerKey data is available yet.
 * Creates a full 40-question demo exam with placeholder cards.
 */
function generateDemoExam(selectedTopics) {
  const questions = [];
  // Guarantee 1 from each topic first
  selectedTopics.forEach((topicId, i) => {
    questions.push(buildDemoQuestion(topicId, i + 1));
  });

  // Fill remainder
  while (questions.length < TOTAL_QUESTIONS) {
    const topicId = selectedTopics[questions.length % selectedTopics.length];
    questions.push(buildDemoQuestion(topicId, questions.length + 1));
  }

  shuffle(questions);
  questions.forEach((q, i) => { q.displayNum = i + 1; });
  return questions;
}

/**
 * getTopicLabel(topicId) – human-readable label from curriculum
 * (Requires CURRICULUM to be defined in the same scope)
 */
function getTopicLabel(topicId) {
  if (typeof CURRICULUM === 'undefined') return topicId;
  for (const unit of CURRICULUM) {
    const sub = unit.subtopics.find(s => s.id === topicId);
    if (sub) return sub.label;
  }
  return topicId;
}

/* Export for use in exam.js */
if (typeof module !== 'undefined') {
  module.exports = { generateExam, generateDemoExam, getTopicLabel, shuffle };
}
