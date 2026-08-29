# Extract the ranking helpers into utils/Ranking.js
<!-- label: agent:ready -->

**Context.** `controllers/battles-controller.js` is 599 lines and holds the group's actual ranking rules as private consts. Nothing can test them where they are, so every other testing task is blocked behind this one.

**Task.** Move `battleResultFantasy`, `battleResultFortyK`, `rankChangeDraw`, `rankChangeWin` and `rankChangeLoss` into a new `utils/Ranking.js`, export them, and import them back into the controller. **No behaviour change whatsoever** — this is a pure move.

**Done when.**
- `pnpm test` passes.
- The controller imports from `utils/Ranking` and no longer defines those five functions.
- A `git diff` of the moved function bodies shows only indentation changes.

**Start in.** `controllers/battles-controller.js`, lines 102–180.

**Out of scope.** Fixing anything you notice about the logic. Note it in the PR description under "anything noticed but not fixed".
