# BotLeague - India's Ultimate Robotics Arena

A full-stack website built with React.js, Node.js, and Express.js.

## Project Structure
```
botleague/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/  # Navbar, Footer
│   │   ├── pages/       # Home, Events, Programs, etc.
│   │   └── App.js       # Routing
│   └── build/       # Production build
└── server/
    └── index.js     # Express API server
```

## Setup & Run

### 1. Install server dependencies
```bash
cd server
npm install
```

### 2. Run the server (serves full app on port 5000)
```bash
node index.js
```
Then visit: http://localhost:5000

### 3. For development (hot reload)
Terminal 1 - Start server:
```bash
cd server && node index.js
```
Terminal 2 - Start React dev server:
```bash
cd client && npm start
```
Visit: http://localhost:3000

## Pages & Routes
- `/` — Home (Hero, Events, Categories, Leaderboard, Join Ecosystem)
- `/events` — Competitions & Events with registration
- `/programs` — Categories & Competition Disciplines
- `/community` — Community join options
- `/ranks` — National Leaderboard
- `/register` — Create Account
- `/login` — Login
- `/team`, `/sponsorships`, `/help`, `/contact`, `/legal`, `/rulebooks` — Info pages

## API Endpoints
- `GET /api/events` — All events (live, upcoming, past)
- `GET /api/leaderboard` — Rankings
- `POST /api/register` — Create account `{ name, email, password, city, type }`
- `POST /api/enroll` — Join ecosystem `{ name, location, type }`
- `POST /api/event-register` — Register for event `{ name, email, eventId }`

## Tech Stack
- **Frontend**: React 18, React Router v6
- **Backend**: Node.js, Express.js
- **Fonts**: Orbitron, Rajdhani, Barlow (Google Fonts)
- **State**: React useState/useEffect + Express in-memory store
