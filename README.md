# Physics MCQ Generator

A complete, production-ready Physics MCQ Examination Website for Cambridge IGCSE Physics.

---

## Quick Start

1. **Serve the files** from a local or web server (required for `fetch()` to load `answers.json`):
   ```bash
   # Python
   python3 -m http.server 8080

   # Node.js (npx)
   npx serve .
   ```

2. Open `http://localhost:8080` in your browser.

---

## Adding Your Questions

### Step 1 – Organise question images

Place your PNG/JPG question images in this folder structure:

```
questions/
├── Topic_1_1/
│   ├── q1.png
│   ├── q2.png
│   └── ...
├── Topic_1_2/
│   └── ...
├── Topic_2_1/
│   └── ...
└── ... (all 27 subtopic folders)
```

### Step 2 – Update answers.json

Edit `answers.json` to map each image filename to its correct answer:

```json
{
  "Topic_1_1": {
    "q1.png": "B",
    "q2.png": "D",
    "q3.png": "A"
  },
  "Topic_2_1": {
    "q1.png": "C"
  }
}
```

> ⚠️ Delete the `_README` key from answers.json before deploying.

---

## File Structure

```
physics-mcq/
├── index.html      – Home page (name entry) + Topic selection
├── exam.html       – Exam page (40 questions, timer, navigator)
├── result.html     – Results + full answer review
├── style.css       – Styles for index.html
├── exam.css        – Styles for exam.html
├── result.css      – Styles for result.html
├── main.js         – Home + topic selection logic
├── generator.js    – Question generation algorithm
├── exam.js         – Exam page controller
├── timer.js        – 45-minute countdown timer
├── review.js       – Result page + answer review renderer
├── answers.json    – Correct answers database
└── questions/      – Your question image folders (you add these)
    ├── Topic_1_1/
    ├── Topic_1_2/
    └── ...
```

---

## Curriculum Topics

| Unit | Name                    | Subtopics |
|------|-------------------------|-----------|
| 1    | General Physics         | 8         |
| 2    | Thermal Physics         | 5         |
| 3    | Properties of Waves     | 4         |
| 4    | Electricity & Magnetism | 6         |
| 5    | Atomic Physics          | 2         |
| 6    | Space Physics           | 2         |

---

## Features

- ✅ 3-second countdown before exam starts
- ✅ 45:00 timer with warning colours (yellow at 5 min, red at 1 min)
- ✅ Auto-submit when timer expires
- ✅ All 40 questions displayed vertically (scroll freely)
- ✅ Question Navigator panel (gray = unanswered, green = answered)
- ✅ Submit confirmation modal with unanswered count
- ✅ Score ring animation on result page
- ✅ Full answer review with correct/wrong highlights
- ✅ Demo mode (placeholder cards) when no images are provided
- ✅ Responsive: desktop, tablet, and mobile

---

## Demo Mode

If `answers.json` is empty or unreachable, the site runs in **demo mode**: it generates 40 placeholder question cards so you can test the full flow without any image files.
