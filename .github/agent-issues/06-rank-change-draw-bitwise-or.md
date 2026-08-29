# rankChangeDraw uses a bitwise OR where it means a logical one
<!-- label: agent:ready -->

**Context.** Both conditions in `rankChangeDraw` read `(diff <= -10) | (diff >= 10)`. A single `|` is a bitwise operator applied to coerced numbers. It happens to behave correctly here, which is exactly what makes it a trap for the next reader.

**Task.** Write tests pinning the current behaviour **first**. Then change both to `||` and confirm the same tests still pass.

**Done when.**
- Tests exist and pass both before and after the operator change — say so explicitly in the PR description.
- `pnpm test` is green.

**Start in.** `utils/Ranking.js`.

**Depends on.** Extract the ranking helpers into utils/Ranking.js.

**Out of scope.** Whether the rule itself is right — that is a separate, human-decision issue.
