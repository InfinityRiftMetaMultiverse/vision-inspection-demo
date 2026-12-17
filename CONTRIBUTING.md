# Contributing to Damage review

Reproduce the issue with synthetic records. Add a regression assertion in `rules.test.js` before updating the policy. Keep browser and Node behavior aligned. Run `npm test`, follow the [release checklist](docs/verification.md) and update the decision matrix when intentional outcomes change. Include a redacted before-and-after example for review.
