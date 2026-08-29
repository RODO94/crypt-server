# Add an ESLint flat config to crypt-server
<!-- label: agent:ready -->

**Context.** The client lints and the server doesn't, so server style drifts and an agent working here has no automatic feedback on its own output.

**Task.** Add `eslint` with a flat config suited to CommonJS Node, matching the client's severity choices where they apply. Add `lint` and `lint:fix` scripts, and a lint step to `.github/workflows/tests.yml`.

**Done when.**
- `pnpm lint` runs clean, **or** the remaining violations are listed in the PR description with a proposed follow-up.
- CI runs lint on every pull request.
- `pnpm test` still passes.

**Start in.** Repository root.

**Out of scope.** Mass-reformatting the codebase to make the config pass. If a rule would rewrite hundreds of lines, narrow the rule and say so instead.
