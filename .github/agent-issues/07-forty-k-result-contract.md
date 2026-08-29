# Decide what battleResultFortyK should return
<!-- label: needs-decision -->

**Not agent-ready.** This needs a decision before it can be specified.

`battleResultFortyK` returns `"victory"` when player one scores higher **and** when player one scores lower. Only a tie returns anything different:

```js
playerOnePoints > playerTwoPoints
  ? (finalResult = "victory")
  : playerOnePoints < playerTwoPoints
  ? (finalResult = "victory")
  : (finalResult = "draw");
```

Two possibilities. Either the caller determines the winner separately and this function is really answering "was this decisive?", in which case it is badly named and should become something like `isDecisive()`. Or it is a live bug and it should say *who* won.

**The decision needed:** what should this function return? Once that's answered it becomes a clean, agent-ready issue with a testable acceptance criterion.

**Where.** `controllers/battles-controller.js`, line 124 (or `utils/Ranking.js` once extracted).
