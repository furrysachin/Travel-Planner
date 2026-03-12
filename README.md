# Travel Planner — MERN Full-Stack App

A full-stack travel itinerary planner built with the MERN stack. Users enter destination, days, budget, travel style, and number of travelers; the app generates a day-by-day itinerary (via AI when an API key is set, or a template otherwise) and saves it to MongoDB.

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **AI:** OpenAI API (optional; falls back to template if no key)

## Project Structure

```
client/                 # React + Vite + Tailwind
  src/
    components/         # Layout, shared UI
    pages/              # HomePage, ItineraryResultPage, SavedTripsPage
    services/           # API client (api.js)

server/
  config/               # DB connection
  controllers/          # itineraryController
  middleware/           # errorHandler
  models/               # Itinerary (Mongoose)
  routes/               # itineraryRoutes
  services/             # aiService (OpenAI + fallback)
  index.js              # Express app entry
```

## Setup

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### 1. Environment

```bash
cp .env.example .env
# Edit .env: set MONGODB_URI and optionally OPENAI_API_KEY
```

### 2. Server

```bash
cd server
npm install
npm run dev
```

Runs at `http://localhost:5000`.

### 3. Client

```bash
cd client
npm install
npm run dev
```

Runs at `http://localhost:5173` and proxies `/api` to the server.

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | `/api/itinerary/generate` | Generate and save itinerary (body: destination, days, budget, travelStyle, travelers) |
| GET    | `/api/itinerary`          | List all saved itineraries |
| GET    | `/api/itinerary/:id`      | Get one itinerary by ID |
| DELETE | `/api/itinerary/:id`      | Delete an itinerary |

## Features

- **Home:** Form for destination, days, budget, travel style, travelers → calls `POST /api/itinerary/generate`.
- **Itinerary result:** Shows daily plan, attractions, restaurants, estimated budget; trip is already saved.
- **Saved trips:** List of saved itineraries with view and delete.

Without `OPENAI_API_KEY`, the server returns a structured template itinerary so the app works end-to-end without AI.
