# Krikbuzz Live

A mobile-first cricket match centre for following the score, the latest ball, and the conversation around the game.

## Live Demo

[Open Krikbuzz Live](https://krikbuzz-3ciuyp7b.manus.space)

## What’s inside

- Live-style Mumbai Indians vs Chennai Super Kings scoreboard and chase details.
- Ball-by-ball commentary, scorecard, and over-by-over view.
- Interactive fan prediction and match/week leaderboard.
- Fan chat and the match-aware “Ask the Match” panel.

This is a demo experience: match events advance locally every three seconds, and prediction, chat, and analyst responses are sample client-side interactions. It is not connected to a live score provider or persistent service.

## Run locally

Requires Node.js. No package installation is needed.

```sh
node server.js
```

Then open `http://localhost:3000`.

## Tests

```sh
node --test tests/match-engine.test.js
```
