# RoboFriends Play

**Browse robot profiles. Pick an opponent. Play Tic-Tac-Toe.**

A React single-page app that combines a searchable robot directory with an interactive Tic-Tac-Toe game. Each "robot" is a user fetched from a public API — select one, choose your symbol and AI difficulty, and play against an opponent with a personality tied to that profile.

[**Live Demo →**](https://bancs95.github.io/robofriends-play/)

---

## Why This Project

RoboFriends Play started as a classic React fundamentals exercise and evolved into a small but complete product surface: data fetching, filtering, navigation between views, game state, and opponent AI — all without a backend or routing library.

It demonstrates how to grow a simple UI into something interactive and polished while keeping the codebase readable and intentionally scoped.

---

## Features

| Feature | Description |
|---------|-------------|
| **Robot gallery** | Fetches users from [JSONPlaceholder](https://jsonplaceholder.typicode.com/) and renders them as robot cards with [Robohash](https://robohash.org/) avatars |
| **Live search** | Controlled input filters the gallery by name in real time |
| **Symbol selection** | Choose X or O before starting a match |
| **AI difficulty** | **Casual** uses a fast heuristic; **Unbeatable** uses minimax for optimal play |
| **Tic-Tac-Toe vs AI** | Click any robot card to launch a game against the selected opponent |
| **Turn management** | Input is disabled during the robot's turn; moves are delayed for natural pacing |
| **Game lifecycle** | Restart mid-match or return to the gallery without a page reload |

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| **UI** | React 19 (functional components + hooks) |
| **Build** | Vite 7 |
| **Styling** | Tachyons utility CSS + custom gradient theme |
| **Linting** | ESLint 9 (flat config) |
| **Testing** | Vitest |
| **Deploy** | GitHub Pages via `gh-pages` |

---

## Architecture

The app uses a **single-view state machine** — no React Router. The root `App` container owns global state and conditionally renders either the gallery or an active game session.

```
App (state: robots, search, activePlayer, userSymbol, aiMode)
├── Gallery view
│   ├── Symbol        — X/O preference
│   ├── AiMode        — casual vs unbeatable AI
│   ├── SearchBox     — controlled filter input
│   └── Scroll → CardList → Card
└── Game view
    └── TicTacToe
        ├── GameContainer
        ├── GameHeader    — opponent avatar + matchup info
        ├── GameStatus    — turn / win / draw messaging
        ├── Board → Square
        └── GameControls  — restart & exit
```

### Design decisions worth noting

**Separated game logic from UI.** `calculateWinner` and `findBestMove` live in `utils.js` as pure functions — no React dependencies, easy to reason about and test in isolation.

**Composed game UI.** Tic-Tac-Toe is split into single-responsibility presentational components rather than one monolithic render method, making each piece easy to modify independently.

**Explicit lifecycle cleanup.** Robot moves use `setTimeout` for a 500ms delay. Timeouts are cleared in a `useEffect` cleanup and before game resets to prevent stale state updates after unmount or restart.

**Immutable board updates.** Every move copies the squares array (`squares.slice()`) before mutation, consistent with React's expectation of new state references.

**Constants over magic numbers.** Board size, default symbol, and robot move delay are centralized in `src/constants.js`.

---

## AI Opponent

Two difficulty modes are available from the gallery before starting a match.

### Casual (heuristic)

A priority-based strategy that is strong but beatable:

1. **Win** — take any square that completes a line for the robot
2. **Block** — prevent the user from winning on the next move
3. **Center** — occupy the middle square when available
4. **Corner** — pick a random available corner
5. **Fallback** — take any remaining square

### Unbeatable (minimax)

Uses recursive minimax to evaluate every possible continuation and pick the move with the best guaranteed outcome. Against perfect play, the robot will never lose — only win or draw.

When the user plays as O, the robot (X) opens the game automatically after a short delay.

---

## Project Structure

```
src/
├── constants.js              # Shared game & timing constants
├── containers/
│   └── App.jsx               # Root state, API fetch, view routing
├── components/
│   ├── Card.jsx              # Robot card with click-to-play
│   ├── CardList.jsx          # Maps robots to cards
│   ├── SearchBox.jsx         # Controlled search input
│   ├── Scroll.jsx            # Scrollable gallery container
│   ├── Symbol.jsx            # X/O symbol picker
│   ├── AiMode.jsx            # AI difficulty picker
│   └── TicTacToe/
│       ├── TicTacToe.jsx     # Game state & turn orchestration
│       ├── Board.jsx         # 3×3 grid layout
│       ├── Square.jsx        # Individual cell button
│       ├── GameHeader.jsx    # Opponent info
│       ├── GameStatus.jsx    # Status messaging
│       ├── GameControls.jsx  # Restart / close actions
│       ├── GameContainer.jsx # Game panel wrapper
│       ├── utils.js          # Winner detection & AI logic
│       └── utils.test.js     # Unit tests for game logic
├── main.jsx
└── index.css
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & run

```bash
git clone https://github.com/bancs95/robofriends-play.git
cd robofriends-play
npm install
npm run dev
```

Open the URL Vite prints (typically `http://localhost:5173`).

### Other scripts

```bash
npm run build    # Production build to dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
npm run test     # Run unit tests in watch mode
npm run test:run # Run unit tests once (CI-friendly)
npm run deploy   # Build and publish to GitHub Pages
```

---

## Testing

Game logic in `utils.js` is covered by Vitest unit tests:

- `calculateWinner` — rows, columns, diagonals, and in-progress boards
- `findBestMoveHeuristic` — win, block, center, corner, and full-board edge cases
- `findBestMoveMinimax` — optimal moves, fork prevention, and proof that X cannot force a win against perfect O play
- `findBestMove` — mode routing between heuristic and minimax

```bash
npm run test:run
```

---

## Deployment

The app is configured for GitHub Pages with a base path of `/robofriends-play/` (see `vite.config.js`). Deploy with:

```bash
npm run deploy
```

This runs `vite build` and pushes the `dist/` folder to the `gh-pages` branch.

---

## External APIs & Assets

| Resource | Usage |
|----------|-------|
| [JSONPlaceholder `/users`](https://jsonplaceholder.typicode.com/users) | Robot profile data (name, email, id) |
| [Robohash](https://robohash.org/) | Deterministic avatar images keyed by user id |

No API keys required.

---

## Possible Next Steps

Ideas for extending the project without changing its core character:

- Persist win/loss stats in `localStorage`
- Add TypeScript for prop and state typing

---

## License

This project is open source and available for portfolio and learning purposes.
