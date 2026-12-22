(function attachMatchEngine(root, createEngine) {
  const engine = createEngine();
  if (typeof module !== 'undefined' && module.exports) module.exports = engine;
  else root.KrikbuzzMatch = engine;
})(typeof window === 'undefined' ? globalThis : window, function createEngine() {
  const DELIVERY_SEQUENCE = [1, 0, 4, 1, 2, 6, 1, 0, 'W', 4, 1, 2, 0, 6, 1, 4, 0, 1, 2, 1, 6, 'W', 1, 0, 4, 2, 1, 6, 1, 0, 4, 1, 2, 1, 0, 'W'];
  const FIRST_OVER = [1, 0, 4, 1, 1, 1];

  function createDemoMatch() {
    return { runs: 157, wickets: 4, balls: 0, target: 187, lastOver: [...FIRST_OVER], lastOverRuns: 8, ballIndex: 0 };
  }

  function oversText(match) {
    return `${18 + Math.floor(match.balls / 6)}.${match.balls % 6}`;
  }

  function ballsRemaining(match) {
    return Math.max(0, 12 - match.balls);
  }

  function isComplete(match) {
    return match.balls >= 12 || match.runs >= match.target || match.wickets >= 10;
  }

  function advanceBall(match) {
    if (isComplete(match)) return { finished: true, value: null, ball: oversText(match) };
    const value = DELIVERY_SEQUENCE[match.ballIndex % DELIVERY_SEQUENCE.length];
    match.ballIndex += 1;
    match.balls += 1;
    if (match.balls % 6 === 1) {
      match.lastOver = [];
      match.lastOverRuns = 0;
    }
    if (value === 'W') match.wickets += 1;
    else match.runs += value;
    match.lastOver.push(value);
    match.lastOverRuns = match.lastOver.reduce((total, run) => total + (typeof run === 'number' ? run : 0), 0);
    return { value, ball: oversText(match), finished: isComplete(match) };
  }

  return { createDemoMatch, oversText, ballsRemaining, isComplete, advanceBall };
});
