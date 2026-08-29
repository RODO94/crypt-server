# Decide whether a draw should move rank symmetrically
<!-- label: needs-decision -->

**Not agent-ready.** This is a rules question about how The Crypt wants ranking to work, not a code question.

In `rankChangeDraw`, a differential of +10 or worse and one of −10 or better both resolve to `rankChange = 1`. So drawing with an army far above you and drawing with an army far below you move your rank identically.

That might be a deliberate cap on how much any single draw can shift things. It might equally be a missing sign — you would normally expect a draw against a much stronger opponent to help you and a draw against a much weaker one to cost you.

**The decision needed:** should the two cases differ, and if so how? Settle it with the group, then this becomes a tier-one issue with an obvious test.

**Where.** `controllers/battles-controller.js`, lines 134–151 (or `utils/Ranking.js` once extracted).
