# BDD with Cucumber + Playwright

The login flow written as Gherkin scenarios, run with Cucumber and Playwright underneath. Useful when non-engineers (BAs, product) want to read or help write the tests.

- `features/login.feature` — plain-language scenarios, including a Scenario Outline that runs the same steps over a table of bad-login cases
- `features/step_definitions/` — the glue that turns each step into Playwright actions
- `features/support/world.js` — a custom World so each scenario gets its own browser/page
- `features/support/hooks.js` — open the browser before each scenario, close it after

```bash
npm install
npx playwright install chromium
npm test
```

An HTML report lands in `reports/`. Set `BASE_URL` to point at a different site. CI runs the scenarios on each push and uploads the report.
