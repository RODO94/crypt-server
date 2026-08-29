const battleResultFantasy = (pointSize, playerOnePoints, playerTwoPoints) => {
  let pointsDifference = playerOnePoints - playerTwoPoints;

  pointsDifference < 0
    ? (pointsDifference = playerTwoPoints - playerOnePoints)
    : pointsDifference;

  if (pointSize > 0 && pointSize <= 1999) {
    return pointsDifference > 149 ? "victory" : "draw";
  } else if (pointSize > 1999 && pointSize <= 2999) {
    return pointsDifference > 299 ? "victory" : "draw";
  } else if (pointSize > 2999 && pointSize <= 3999) {
    return pointsDifference > 449 ? "victory" : "draw";
  } else if (pointSize > 3999 && pointSize <= 4999) {
    return pointsDifference > 599 ? "victory" : "draw";
  } else if (pointSize > 4999 && pointSize <= 5999) {
    return pointsDifference > 749 ? "victory" : "draw";
  } else if (pointSize > 5999) {
    return pointsDifference > 1199 ? "victory" : "draw";
  }
};

const battleResultFortyK = (playerOnePoints, playerTwoPoints) => {
  let finalResult = null;
  playerOnePoints > playerTwoPoints
    ? (finalResult = "victory")
    : playerOnePoints < playerTwoPoints
    ? (finalResult = "victory")
    : (finalResult = "draw");

  return finalResult;
};

const rankChangeDraw = (rankOne, rankTwo) => {
  let rankChangeOne = 0;
  let rankChangeTwo = 0;

  const rankOneDiff = rankTwo - rankOne;

  (rankOneDiff <= -10) | (rankOneDiff >= 10)
    ? (rankChangeOne = 1)
    : (rankChangeOne = rankOneDiff * 0.1);

  const rankTwoDiff = rankOne - rankTwo;

  (rankTwoDiff <= -10) | (rankTwoDiff >= 10)
    ? (rankChangeTwo = 1)
    : (rankChangeTwo = rankTwoDiff * 0.1);

  return { rankChangeOne: rankChangeOne, rankChangeTwo: rankChangeTwo };
};

const rankChangeWin = (winnerRank, loserRank) => {
  let rankChange = 0;

  const rankDiff = loserRank - winnerRank;

  rankDiff >= 10
    ? (rankChange = 2)
    : rankDiff <= -10
    ? (rankChange = 0)
    : (rankChange = rankDiff * 0.1 + 1);

  return rankChange;
};

const rankChangeLoss = (loserRank, winnerRank) => {
  let rankChange = 0;

  const rankDiff = winnerRank - loserRank;

  rankDiff >= 10
    ? (rankChange = 0)
    : rankDiff <= -10
    ? (rankChange = -2)
    : (rankChange = rankDiff * 0.1 - 1);

  return rankChange;
};

module.exports = {
  battleResultFantasy,
  battleResultFortyK,
  rankChangeDraw,
  rankChangeWin,
  rankChangeLoss,
};
