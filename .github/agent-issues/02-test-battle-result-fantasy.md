# Characterisation tests for battleResultFantasy
<!-- label: agent:ready -->

**Context.** A Fantasy battle is a victory or a draw depending on the points differential, with a different threshold per army-size bracket: 1–1999, 2000–2999, 3000–3999, 4000–4999, 5000–5999, and 6000+.

**Task.** Table-driven tests covering every bracket, both sides of each threshold, and both player orders — the function normalises a negative differential, and that behaviour should be pinned too.

**Done when.**
- Every bracket has a passing case each side of its boundary.
- At least one case asserts that swapping the two players' points gives the same result.
- `pnpm test` is green and no production code changed.

**Start in.** `test/ranking.test.js` (new file).

**Depends on.** Extract the ranking helpers into utils/Ranking.js.

**Out of scope.** The 6000+ bracket's threshold looks inconsistent with the progression below it. Note it in the PR, don't fix it.
