# Demo deployment

AdaptEd supports two build modes: the default Next.js production server and a static export for the repository's existing GitHub Pages project site.

## Reproduce the package

With Node.js 22 LTS and npm:

```sh
npm ci
npm test
GITHUB_PAGES=1 npm run build
```

The Pages build is written to `out/` and uses the `/adapted-ai-tutor` base path configured at build time. On PowerShell set `$env:GITHUB_PAGES = '1'` before building and clear it afterward.

## Verify the package

GitHub Actions runs both normal and static production builds. It checks that the exported HTML and assets exist and that the HTML points to the expected project path. The CI smoke test serves the package locally and uses a pinned, isolated Playwright installation with Chromium at desktop and mobile viewports. It exercises the diagnostic, lesson and practice flow, an arithmetic reply, teacher CSV export, parent report and browser-local persistence after reload. It checks for horizontal overflow at the initial screen, missing assets and unhandled browser errors. Fictional screenshots are attached to the run. It verifies the voice button is available but does not test audio output or external WhatsApp delivery. It adds a `.nojekyll` marker so a branch-based Pages publication can serve the `_next` assets unchanged. Download the `adapted-pages-demo` artifact from a successful [CI run](https://github.com/tanmaytejasakinala-bit/adapted-ai-tutor/actions) within 14 days.

Before publishing, review the successful automated browser run and screenshots, and manually check features the automated flow cannot confirm, especially speech output and accessibility with assistive technology. Use fictional data only.

## Publish safely

The current hosted demo uses a separate GitHub Pages branch. Do not replace it with an unverified build. Confirm the Pages source configuration, preserve existing published files if needed, and publish the verified artifact contents, including `.nojekyll`, to the configured publication location. Check the deployed site and its asset requests afterward.

CI produces a package, not a public deployment, and no credentials or learner data are required for the demo.

Reference: [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports) and [base path configuration](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath).
