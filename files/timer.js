/**
 * timer.js
 * Manages the 45-minute countdown timer for the exam.
 * Exposes: startExamTimer(totalSeconds, onEnd), stopExamTimer()
 */

let timerInterval  = null;
let remainingTime  = 0;

/**
 * startExamTimer
 * @param {number}   totalSeconds  - Total time in seconds (e.g. 45 * 60)
 * @param {Function} onEnd         - Callback when timer reaches 0
 */
function startExamTimer(totalSeconds, onEnd) {
  remainingTime = totalSeconds;
  renderTimer(remainingTime);

  timerInterval = setInterval(() => {
    remainingTime--;

    if (remainingTime <= 0) {
      remainingTime = 0;
      renderTimer(0);
      clearInterval(timerInterval);
      if (typeof onEnd === 'function') onEnd();
      return;
    }

    renderTimer(remainingTime);
    applyTimerWarning(remainingTime);
  }, 1000);
}

/** stopExamTimer – call on manual submit */
function stopExamTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

/** getElapsedSeconds – how many seconds have passed */
function getElapsedSeconds(totalSeconds) {
  return totalSeconds - remainingTime;
}

/* ── Render the timer display ── */
function renderTimer(seconds) {
  const el = document.getElementById('timer-display');
  if (!el) return;
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  el.textContent = `${m}:${s}`;
}

/* ── Warning states ── */
function applyTimerWarning(seconds) {
  const el = document.getElementById('timer-display');
  if (!el) return;

  el.classList.remove('warning', 'critical');

  if (seconds <= 60) {
    el.classList.add('critical'); // Last minute
  } else if (seconds <= 5 * 60) {
    el.classList.add('warning');  // Last 5 minutes
  }
}

/**
 * formatTime(seconds) – utility to format seconds as MM:SS string
 * Used by result.html to display time used
 */
function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}
