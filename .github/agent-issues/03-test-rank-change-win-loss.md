# Characterisation tests for rankChangeWin and rankChangeLoss
<!-- label: agent:ready -->

**Context.** Rank movement scales with the differential between the two armies and clamps once they are 10 or more apart. This is the maths the whole leaderboard rests on and it has no tests.

**Task.** Cover both functions at: a differential of +10 and beyond, −10 and beyond, exactly zero, and a mid-range value that exercises the `* 0.1` slope.

**Done when.**
- Both clamps and the slope are pinned by passing assertions.
- `pnpm test` is green and no production code changed.

**Start in.** `test/ranking.test.js`.

**Depends on.** Extract the ranking helpers into utils/Ranking.js.
