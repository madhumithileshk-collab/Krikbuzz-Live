const test = require('node:test');
const assert = require('node:assert/strict');
const Match = require('../match-engine.js');

test('the demo begins in a 30-from-12 chase at 18.0 overs', () => {
  const match = Match.createDemoMatch();
  assert.equal(match.runs, 157);
  assert.equal(match.wickets, 4);
  assert.equal(Match.oversText(match), '18.0');
  assert.equal(match.target - match.runs, 30);
  assert.equal(Match.ballsRemaining(match), 12);
  assert.equal(match.lastOverRuns, 8);
});

test('a legal delivery updates the score, over notation and current over together', () => {
  const match = Match.createDemoMatch();
  const result = Match.advanceBall(match);
  assert.equal(result.value, 1);
  assert.equal(result.ball, '18.1');
  assert.equal(match.runs, 158);
  assert.deepEqual(match.lastOver, [1]);
  assert.equal(Match.ballsRemaining(match), 11);
  assert.equal(result.finished, false);
});

test('the end-of-innings boundary is exactly 20.0 after 12 chase balls', () => {
  const match = Match.createDemoMatch();
  for (let ball = 0; ball < 11; ball += 1) assert.equal(Match.advanceBall(match).finished, false);
  const last = Match.advanceBall(match);
  assert.equal(last.ball, '20.0');
  assert.equal(last.finished, true);
  assert.equal(Match.ballsRemaining(match), 0);
  assert.equal(Match.isComplete(match), true);
});

test('a ball that reaches the target completes the chase immediately', () => {
  const match = Match.createDemoMatch();
  match.runs = 186;
  const result = Match.advanceBall(match);
  assert.equal(result.value, 1);
  assert.equal(match.runs, 187);
  assert.equal(result.finished, true);
});

test('a tenth wicket ends the chase and records the wicket delivery', () => {
  const match = Match.createDemoMatch();
  match.wickets = 9;
  match.ballIndex = 8;
  const result = Match.advanceBall(match);
  assert.equal(result.value, 'W');
  assert.equal(match.wickets, 10);
  assert.equal(result.finished, true);
});
