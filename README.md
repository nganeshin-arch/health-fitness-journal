# Health & Fitness Journal

A comprehensive web application for tracking fitness activities, setting goals, and visualizing progress.

## Features

- Log daily activities with details (type, duration, intensity, etc.)
- Set and track fitness goals
- Visualize progress with interactive charts
- Filter and search activity history

## Tech Stack

### Backend
- Node.js with Express
- TypeScript
- SQLite with better-sqlite3
- date-fns for date handling

### Frontend
- React with TypeScript
- Vite for build tooling
- Chart.js for data visualization
- React Router for navigation

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation

1. Install backend dependencies:
```bash
npm install
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
cd ..
```

### Development

Run backend server:
```bash
npm run dev:backend
```

Run frontend development server:
```bash
npm run dev:frontend
```

The backend will run on http://localhost:3000
The frontend will run on http://localhost:5173

### Build

Build backend:
```bash
npm run build:backend
```

Build frontend:
```bash
npm run build:frontend
```

## Project Structure

```
├── backend/
│   ├── models/          # Data models and interfaces
│   ├── repositories/    # Database access layer
│   ├── services/        # Business logic
│   ├── routes/          # API endpoints
│   └── server.ts        # Express server setup
├── frontend/
│   └── src/
│       ├── components/  # React components
│       ├── services/    # API client
│       └── types/       # TypeScript types
└── package.json
```

## License

MIT
