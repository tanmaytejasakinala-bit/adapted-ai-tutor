# AdaptEd — Round 2 Submission Notes

## Required on Unstop (R2: Prototype Submission, deadline 21 Dec 2026, 5:00 PM IST)

- [ ] GitHub repo URL (push this workspace to a public GitHub repository)
- [ ] Deployed URL (deploy to Vercel/Netlify and paste the public link)
- [ ] LinkedIn post showcasing the project with **@mnm** tagged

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
> Built with Next.js 16, React 19 and a deterministic adaptive mastery engine (voice via Web Speech API, progress saved locally). Try the prototype: [paste deployed URL]
>
> Code: [paste GitHub repo URL]
>
> Huge thanks to @mnm for the opportunity to build for real-world impact. Feedback welcome!
>
> #Adaptics #OpenInnovationHackathon #EdTech #AI #WhatsApp #BuildInPublic

## Before posting / submitting

1. Deploy the app (e.g. Vercel) and verify the public URL loads the student chat.
2. Push the code to GitHub and confirm the repo is public.
3. Replace both `[paste ...]` placeholders in the LinkedIn post.
4. Post on LinkedIn with **@mnm** mentioned (type `@mnm` and select the Makers Need More page so it tags properly).
5. Submit the GitHub URL, deployed URL and LinkedIn post link on Unstop before the deadline.

## Verified locally

- `npm run build` passes.
- Browser-tested full diagnostic → lesson → practice → summary flow, voice note, teacher dashboard and parent report at phone, tablet and desktop widths with no page errors, overflow, clipping or overlap.
