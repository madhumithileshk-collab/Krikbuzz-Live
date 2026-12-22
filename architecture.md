# Krikbuzz Live — Architecture & Design

## Product and structure
Krikbuzz Live is a mobile-first cricket match centre and fan companion, inspired by the user's reference. The first implementation is a single-page experience for one always-on simulated demo match. It presents a live scoreboard, ball-by-ball commentary, over view, match scorecard, crowd prediction, fan leaderboard, chat, and match-aware Q&A.

The app is a no-build, dependency-free web experience: semantic HTML in `index.html`, responsive styles in `styles.css`, interactive fan UI in `app.js`, testable score/over logic in `match-engine.js`, and a small Node.js built-in HTTP server in `server.js`. The server serves project-root static files on `PORT` (default 3000) and exposes the route manifest at `/manus-routes.json`. Score updates and Q&A are deliberately simulated client-side for the demo; they do not represent a real match data provider or a network-backed AI/chat service. `public/manus-routes.json` is the source manifest for the single `/` page.

## Design direction
### Design movement
Editorial cricket broadcasting: the restraint of a premium sports journal meets the immediacy of a live score bug, grounded in the user's dark match-card and generous editorial copy reference.

### Core principles
- Make the changing score and match situation immediately legible.
- Pair broadcast utility with warm, human fan energy.
- Give every feature a clear hierarchy without burying the ball-by-ball story.
- Keep touch targets and content comfortable at narrow mobile widths.

### Color philosophy
Ink navy anchors live data, warm off-white makes the page feel like an editorial scorebook, and a vivid lime accent marks active moments and fan picks. Muted gold and coral give each team context and signal wickets or live events without reducing readability.

### Layout paradigm
One wide live-match stage leads into a two-track match desk: commentary and an AI analyst on the primary rail, with predictions, leader standings, and supporter chat as a compact secondary rail. The rail collapses to a mobile-first vertical stack on narrower screens.

### Signature elements
A dark, high-contrast match scorecard with an orbital cricket-ball motif; tiny mono-spaced broadcast labels for overs, venue, and match status; and restrained lime status markers paired with an editorial serif voice for commentary.

### Interaction philosophy
Ball events update on a three-second client-side loop. Tabs switch between commentary, scorecard, and over-by-over detail. Fans can change their prediction, ask from suggested or freeform match questions, switch leaderboard periods, add a chat message, and share the match. Feedback is inline and reversible; no account is required for this demo.

### Animation
Use a small live-status pulse, short hover/selection transitions, smooth page movement for navigation, and subtle progress-bar changes. Keep transitions brief and calm; never delay score visibility or block interaction.

### Typography system
DM Sans is used for compact product UI and strong labels, DM Mono for broadcast metadata and numerical stats, and DM Serif Display for human editorial accents in commentary and explanatory text. System fallbacks keep the hierarchy intact if web fonts are unavailable.

### Brand essence
A match-day companion that keeps mobile cricket fans inside the game—score, context, and shared fan energy in one place. Personality: sharp, spirited, connected.

### Brand voice
Headlines are short and cricket-literate; live updates are clear before clever; social copy is warm and respectful. Examples: “Stay in the moment.” “One question. All the live context.”

### Wordmark & logo
Lowercase, tightly tracked `krikbuzz` with a small lime `LIVE` stamp, paired with a hand-built circular cricket-seam mark rather than a stock icon.

### Signature brand color
Electric lime `#D7F36B`—reserved for a live edge, a confident pick, or the next important moment.

## Runtime and verification
The managed Preview runs `node server.js` on port 3000. The site uses relative asset URLs. The demo simulator is entirely browser-side and resets to a fresh chase after each completed 12-ball endgame loop.

Run `node --test tests/match-engine.test.js` to verify the 30-from-12 start, over arithmetic, innings boundary, target chase, and all-out transition.
