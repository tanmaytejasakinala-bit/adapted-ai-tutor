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

GitHub Actions runs both normal and static production builds. It checks that the exported HTML and assets exist and that the HTML points to the expected project path. It adds a `.nojekyll` marker so a branch-based Pages publication can serve the `_next` assets unchanged. Download the `adapted-pages-demo` artifact from a successful [CI run](https://github.com/tanmaytejasakinala-bit/adapted-ai-tutor/actions) within 14 days.

Before publishing, test the extracted contents on a local static server at `/adapted-ai-tutor/`. In the browser, check the learner diagnostic, lesson playback, practice, teacher dashboard, and report generation using fictional data only. Reload the page to check browser-local progress retention.

## Publish safely

The current hosted demo uses a separate GitHub Pages branch. Do not replace it with an unverified build. Confirm the Pages source configuration, preserve existing published files if needed, and publish the verified artifact contents, including `.nojekyll`, to the configured publication location. Check the deployed site and its asset requests afterward.

CI produces a package, not a public deployment, and no credentials or learner data are required for the demo.

Reference: [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports) and [base path configuration](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath).
