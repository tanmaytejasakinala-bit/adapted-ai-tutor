# Contributing to AdaptEd

Thank you for helping make learning tools more accessible. AdaptEd is an early prototype; contributions should be small, reproducible and clear about their limitations. The project owner has not yet declared a redistribution license, so discuss proposed changes before redistributing code.

## Local development

Use Node.js 22 LTS or newer and npm:

```sh
npm ci
npm test
npm run dev
```

Open http://localhost:3000. Before proposing changes, also run `npm run build`.

## Where to help

- Validate question answers, explanations and hints for mathematical accuracy.
- Add regression tests for reproducible solver bugs.
- Improve keyboard navigation, accessible labels and small-screen layouts.
- Review translations and explanations for age-appropriate clarity.
- Improve documentation for setup and demo limitations.

## Reporting bugs

Open an issue with the expected behavior, actual behavior, steps to reproduce, browser/version, and screenshots if relevant. For solver bugs, include the exact synthetic math input. Never post real student names, phone numbers, learning records, or credentials.

## Pull requests

1. Describe the problem and scope before making significant changes.
2. Keep changes focused and include a test where practical.
3. Run the tests and production build; report any failure honestly.
4. Explain changes to the learner or teacher experience and any accessibility implications.
5. Use synthetic sample data only and disclose new dependencies.

## Maintenance priorities

Correct explanations and safe handling of learner data come first. New integrations and claims about learning outcomes should be supported by tests or evidence. Please distinguish the prototype's current features from planned capabilities.
