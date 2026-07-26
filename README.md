# Inter-Class Sports Fixture & Points Table Board

A beautiful, responsive React dashboard for managing inter-class sports tournament fixtures and automatically calculating points tables.

## Features

- **Dashboard Statistics** — Total Teams, Completed Matches, Pending Matches, Current Leader
- **Fixture Cards** — Modern glassmorphism cards showing match results or "Not Played Yet"
- **Points Table** — Auto-calculated standings with tie-break rules
- **Validation** — Detects and warns about invalid matches (same team, negative scores, missing names)
- **Responsive** — Works on Desktop, Tablet, and Mobile
- **Loading & Error States** — Smooth UX with loading spinner and retry on errors

## Tech Stack

- React (JavaScript)
- Vite (bundler)
- External CSS (no Tailwind, Bootstrap, or Material UI)
- JSON data in `public/tournament.json`

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or later)
- npm (comes with Node.js)

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
Sport-fit/
├── public/
│   └── tournament.json        # Tournament data (teams + fixtures)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── Navbar.css
│   │   ├── StatsCards.jsx      # Dashboard statistics cards
│   │   ├── StatsCards.css
│   │   ├── FixtureCard.jsx     # Single match fixture card
│   │   ├── FixtureCard.css
│   │   ├── FixtureList.jsx     # List of all fixtures grouped by match day
│   │   ├── FixtureList.css
│   │   ├── PointsTable.jsx     # Points / standings table
│   │   ├── PointsTable.css
│   │   ├── Loading.jsx         # Loading spinner
│   │   ├── Loading.css
│   │   ├── Error.jsx           # Error display with retry
│   │   ├── Error.css
│   │   ├── EmptyState.jsx      # Empty state display
│   │   └── EmptyState.css
│   ├── utils/
│   │   ├── calculatePoints.js  # Points table calculation logic
│   │   └── validateMatch.js    # Match validation logic
│   ├── App.jsx                 # Main application component
│   ├── App.css                 # Global application styles
│   └── main.jsx                # React entry point
├── index.html
├── package.json
└── README.md
```

## Points Rules

| Result  | Points |
|---------|--------|
| Win     | 3      |
| Draw    | 1      |
| Loss    | 0      |

### Tie-Break Order

1. Points (highest first)
2. Goal Difference (highest first)
3. Wins (highest first)
4. Alphabetical Order (A-Z)

## How It Works

1. The app fetches `tournament.json` from the `public/` folder on load
2. Each match is validated for correct data (team names, non-negative scores, no self-play)
3. Invalid matches are skipped with a warning displayed on the dashboard
4. Valid, completed matches are used to calculate the points table
5. The table is sorted by Points → Goal Difference → Wins → Alphabetical

## Adding Matches

Edit `public/tournament.json` to add or modify fixtures:

```json
{
  "id": 16,
  "matchDay": 6,
  "teamA": "CSE A",
  "teamB": "CSE F",
  "scoreA": 2,
  "scoreB": 1,
  "venue": "Main Ground"
}
```

Set `scoreA` and `scoreB` to `null` for unplayed matches.
