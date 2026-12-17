# AdaptEd — Round 2 Submission Notes

## Required on Unstop (R2: Prototype Submission, deadline 21 Dec 2026, 5:00 PM IST)

- [x] GitHub repo URL: **https://github.com/tanmaytejasakinala-bit/adapted-ai-tutor** (public)
- [x] Deployed URL: **https://tanmaytejasakinala-bit.github.io/adapted-ai-tutor/** (GitHub Pages, deployed from the `gh-pages` branch)
- [ ] LinkedIn post showcasing the project with **@mnm** tagged (copy below — post it, then paste the post link on Unstop)

## Suggested LinkedIn post

> Excited to share **AdaptEd** — my working prototype for the **Adaptics Open Innovation Hackathon** by @mnm! 🚀
>
> India's students don't lack content — they lack a tutor who adapts to their level. AdaptEd turns WhatsApp into a personalized, voice-first AI tutor for Bharat:
>
> ✅ 2-minute adaptive diagnostic
> ✅ 5-minute micro-lessons in the student's own language
> ✅ Ask any doubt — step-by-step answers for fractions, equations, percentages and angles
> ✅ Voice explanations for low-literacy learners
> ✅ Adaptive practice with instant hints and mastery tracking
> ✅ Teacher dashboard with a real-time class learning-gap map and CSV export
> ✅ Weekly WhatsApp report for parents with copy/share
> ✅ No app install, works on low-end phones, under ₹20/student/month
>
> Built with Next.js 16, React 19 and a deterministic adaptive mastery engine (voice via Web Speech API, progress saved locally). Try the prototype: https://tanmaytejasakinala-bit.github.io/adapted-ai-tutor/
>
> Code: https://github.com/tanmaytejasakinala-bit/adapted-ai-tutor
>
> Huge thanks to @mnm for the opportunity to build for real-world impact. Feedback welcome!
>
> #Adaptics #OpenInnovationHackathon #EdTech #AI #WhatsApp #BuildInPublic

## Before posting / submitting

1. Post on LinkedIn with **@mnm** mentioned (type `@mnm` and select the Makers Need More page so it tags properly).
2. Submit on Unstop: the GitHub URL, the deployed URL and the LinkedIn post link — all three before the deadline.

## Deployment

- `npm run build` — standard Next.js build for any Node host (Vercel works as-is).
- `GITHUB_PAGES=1 npm run build` — static export into `out/` with basePath `/adapted-ai-tutor`, published on the `gh-pages` branch and served at the URL above.

## Verified

- `npm run build` passes (compiled clean, TypeScript clean, static pages 3/3).
- Logic checks pass: doubt solver answers for fractions, linear equations, percentages and triangle angles; 5 diagnostic questions; 3 adaptive practice questions at low and high mastery; weakest/next concept selection.
- Browser-tested full diagnostic → lesson → practice → summary flow, voice note, teacher dashboard with class insight and CSV export, and parent report with Share on WhatsApp — at phone, tablet and desktop widths, with zero page errors, console errors, overflow, clipping or overlap.
- Verified live on the deployed URL: student diagnostic flow, teacher dashboard (class insight, mastery bars, Export CSV) and parent report (Copy report, Share on WhatsApp) at phone (390px) and desktop (1440px) widths.
