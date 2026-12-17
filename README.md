# AdaptEd — Your personal AI tutor on WhatsApp

AdaptEd turns WhatsApp into a personalized, voice-first AI tutor that adapts every lesson to the learner's level and gives teachers a real-time map of class learning gaps — at under ₹20 per student per month.

Built for the **Adaptics Open Innovation Hackathon 2026 (Round 2 — Prototype Submission)**.

**Live demo:** https://tanmaytejasakinala-bit.github.io/adapted-ai-tutor/

## What is working in this prototype

- **Student chat (WhatsApp-style)** — guided onboarding, 2-minute adaptive diagnostic across 4 Class 8 Maths concepts, weakest-concept selection, 5-minute micro-lesson with worked example, 3-question adaptive practice, instant feedback with hints and explanations, and a 4-step progress bar.
- **Free-text doubt solver** — students can type any maths doubt or tap a suggested prompt; AdaptEd solves fractions, linear equations, percentages and triangle-angle problems step by step.
- **Voice-first support** — "Play voice explanation" reads the lesson aloud (and can be stopped) using the browser Speech Synthesis API; the mic button simulates a student voice note and returns a simpler explanation.
- **Mastery tracking** — per-concept mastery bars, XP, streak and lessons completed update live and persist in `localStorage`.
- **Teacher dashboard** — class stats, class insight banner, class mastery by concept, student mastery table, students needing support, working "Assign practice" action and CSV export. The live student on this device appears as a live row.
- **Parent report** — weekly WhatsApp-style report generated from the student's real progress, with working "Copy report" and "Share on WhatsApp" buttons.
- **Responsive and accessible UI** — checked at phone (390px), tablet (768px) and desktop (1440px) widths with zero overflow, clipping, overlap or contrast issues.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm run start
```

GitHub Pages deploy (static export with basePath `/adapted-ai-tutor`):

```bash
GITHUB_PAGES=1 npm run build   # outputs to out/, publish out/ on the gh-pages branch
```

## Demo walkthrough

1. Student chat → **Start my 2-min diagnostic** → answer the 5 questions.
2. **Start 5-min lesson** → read the lesson → **Play voice explanation** → **I'm ready — practice**.
3. Answer 3 practice questions → see score, mastery gain and XP.
4. Tap the mic button to see the voice-note doubt flow.
5. Switch to **Teacher dashboard** → see the live student row, class gap map and assign practice.
6. Switch to **Parent report** → view and copy the weekly WhatsApp summary.

## Tech stack

- Next.js 16 (App Router) + React 19
- Plain CSS design system (no UI library)
- Deterministic adaptive engine and curriculum bank in `lib/curriculum.js` (4 concepts, 16 questions, lesson scripts)
- Browser Speech Synthesis for voice playback
- `localStorage` persistence (no backend required for the prototype)

## Project structure

```
app/
  page.jsx                 tutor state machine, navigation and persistence
  layout.jsx               metadata and root layout
  globals.css              responsive design system
  components/
    StudentView.jsx        WhatsApp-style chat, mastery map, focus card
    TeacherView.jsx        class dashboard, table and support actions
    ParentView.jsx         weekly WhatsApp report
lib/
  curriculum.js            concepts, lessons, questions and adaptive helpers
  tutor.js                 free-text doubt solver (fractions, equations, %, angles)
AdaptEd_Round1_Adaptics_2026.pptx / .pdf   Round 1 pitch deck
AdaptEd_Round1_Pitch_Script.md             Round 1 talk track and checklist
R2_SUBMISSION.md                           Round 2 submission notes and LinkedIn post
```

## Roadmap

- Replace the simulated chat shell with WhatsApp Business Cloud API webhooks.
- Add LLM + RAG over NCERT/State Board content with teacher review queue.
- Expand to Class 6–10 Maths & Science, Hindi + 10 regional languages.
- Pilot with 2 schools (500 students) and measure pre/post learning gains.
- Add Bhashini/Whisper voice notes and an IVR line for feature phones.
