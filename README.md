# AdaptEd — Adaptive maths tutor prototype

[![AdaptEd CI](https://github.com/tanmaytejasakinala-bit/adapted-ai-tutor/actions/workflows/ci.yml/badge.svg)](https://github.com/tanmaytejasakinala-bit/adapted-ai-tutor/actions/workflows/ci.yml)

AdaptEd is a browser-based, voice-first adaptive math tutoring prototype designed to help Class 8 learners practice core concepts and help teachers identify learning gaps. A future WhatsApp integration and an affordability target of under ₹20 per student per month are design goals, not deployed services or verified pricing.

Built for the **Adaptics Open Innovation Hackathon 2026 (Round 2 — Prototype Submission)**.

**Live demo:** https://tanmaytejasakinala-bit.github.io/adapted-ai-tutor/

## What is working in this prototype

- **Student chat (WhatsApp-style)** — guided onboarding, 2-minute adaptive diagnostic across 4 Class 8 Maths concepts, weakest-concept selection, 5-minute micro-lesson with worked example, 3-question adaptive practice, instant feedback with hints and explanations, and a 4-step progress bar.
- **Free-text doubt solver** — students can type a supported maths doubt or tap a suggested prompt; the deterministic solver handles fractions, linear equations, percentages and triangle-angle problems step by step.
- **Voice-first support** — "Play voice explanation" reads the lesson aloud (and can be stopped) using the browser Speech Synthesis API; the mic button simulates a student voice note and returns a simpler explanation.
- **Mastery tracking** — per-concept mastery bars, XP, streak and lessons completed update live and persist in `localStorage`.
- **Teacher dashboard** — class stats, class insight banner, class mastery by concept, student mastery table, students needing support, working "Assign practice" action and CSV export. The live student on this device appears as a live row.
- **Parent report** — weekly WhatsApp-style report generated from the student's real progress, with working "Copy report" and "Share on WhatsApp" buttons.
- **Responsive and accessible UI** — checked at phone (390px), tablet (768px) and desktop (1440px) widths with zero overflow, clipping, overlap or contrast issues.

## Run locally

Use Node.js 22 LTS or newer and npm.

```bash
npm ci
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
GITHUB_PAGES=1 npm run build   # outputs to out/
```

On PowerShell, use `$env:GITHUB_PAGES = '1'; npm run build; Remove-Item Env:GITHUB_PAGES`. CI verifies both the normal production build and the static export, then attaches `adapted-pages-demo` to the run. See [deployment instructions](docs/deployment.md) for verification and publishing. The workflow does not automatically replace the existing hosted demo.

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

## Supported doubt-solver examples

| Input | Expected result |
| --- | --- |
| `1/2 + 1/4` | `3/4` |
| `3(x - 2) = 12` | `x = 6` |
| `15% off 200` | `170` |
| `Two angles of a triangle are 60° and 70°` | `50°` |
| `Isosceles triangle with a vertex angle of 40°` | `70°` for each base angle |

The solver is intentionally bounded: one operation between two fractions, simple integer linear equations, percentages, and the specified triangle-angle problems. It rejects undefined fractions, impossible triangles, and unsupported multi-step expressions rather than guessing a partial answer. Input is limited to 500 characters and six digits per uninterrupted numeric sequence. It is not a general-purpose maths engine.

## Tests and contributions

```bash
npm test
npm run build
```

The unit tests cover curriculum data, adaptive practice, mastery logic and arithmetic regression cases. See [CONTRIBUTING.md](CONTRIBUTING.md) for reproducible bug reports and suggested contribution areas, and [CHANGELOG.md](CHANGELOG.md) for verified maintenance history.

**Prototype limitations:** The chat is a browser simulation, not a live WhatsApp integration. The tutor uses a rule-based solver rather than a hosted LLM. Teacher data includes demo records; the app is not a production student information system. Do not use real student personal data when testing or reporting issues. Independent school adoption and learning gains have not yet been verified.

**License status:** This repository is publicly visible, but a redistribution license is not yet specified. Contact the project owner before distributing or incorporating the code elsewhere.

## Roadmap

- Replace the simulated chat shell with WhatsApp Business Cloud API webhooks.
- Add LLM + RAG over NCERT/State Board content with teacher review queue.
- Expand to Class 6–10 Maths & Science, Hindi + 10 regional languages.
- Pilot with 2 schools (500 students) and measure pre/post learning gains.
- Add Bhashini/Whisper voice notes and an IVR line for feature phones.
