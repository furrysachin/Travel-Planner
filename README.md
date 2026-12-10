# Travel Planner

A full-stack trip-planning application where users can explore travel products, generate destination itineraries, save trips, and use account and payment flows. The project contains a React/Vite client and an Express/MongoDB backend.

## What is implemented

- **AI itinerary generation:** accepts destination, trip length, budget, travel style, and traveller count. The backend uses the OpenAI SDK when configured and includes a structured fallback itinerary path.
- **Itinerary management:** generate, list, retrieve, save, and delete itineraries. Saving and listing a user's saved itineraries are protected by authentication middleware.
- **Travel catalogue:** product and search API route groups.
- **Accounts:** authentication API route group.
- **Trips and payments:** separate trip and payment route groups.
- **Health check:** `GET /api/health`.

## Architecture

```text
React + Vite client
       |
       v
Express API (port 5000 by default)
       |
       +--> Itinerary generation / saved itineraries
       +--> Products and search
       +--> Authentication
       +--> Trips
       +--> Payments
       |
       v
MongoDB via Mongoose
```

## Tech stack

**Frontend:** React 18, Vite, React Router, Redux Toolkit, React Redux, Framer Motion, jsPDF.

**Backend:** Node.js (ES modules), Express, Mongoose, MongoDB, OpenAI SDK, JWT, bcryptjs, Razorpay.

## Repository structure

```text
.
├── client/
│   └── src/
│       ├── pages/
│       ├── redux/
│       └── services/
├── server/
│   ├── config/          # MongoDB connection
│   ├── controllers/     # API request handlers
│   ├── middleware/      # Authentication and error handling
│   ├── models/          # Mongoose models
│   ├── routes/          # Itinerary, product, search, auth, trip, payment
│   └── services/        # Itinerary generation and related services
└── README.md
```

## Requirements

- Node.js 18+
- MongoDB connection string
- OpenAI API key for model-generated itineraries
- Payment-provider credentials only when using the payment integration

## Setup

Create `server/.env` and provide the variables read by the backend, including:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
```

Install and run the backend:

```bash
cd server
npm install
npm run dev
``

Install and run the frontend in another terminal:

```bash
cd client
npm install
npm run dev
``

The client uses the Vite development server. Confirm its API base URL configuration in `client/src/services/api.js` if your local backend address differs.

## API route groups

| Prefix | Purpose |
|---|---|
| `/api/itinerary` | Itinerary generation and saved itinerary operations |
| `/api/itineraries` | Itinerary collection operations |
| `/api/products` | Travel product catalogue |
| `/api/search` | Search |
| `/api/auth` | Authentication |
| `/api/trips` | Trip operations |
| `/api/payment` | Payment operations |
| `/api/health` | Backend health check |

For exact request bodies and response formats, refer to the route and controller files.

## Notes

- Generated itineraries are suggestions and should be checked against current local conditions, prices, availability, and travel requirements.
- The fallback itinerary is a generic template, not destination-verified travel research.
- Keep API keys, database credentials, JWT secrets, and payment credentials in local environment variables. Never commit `.env`.

## Author

**Sachin Kumar** · [GitHub](https://github.com/furrysachin) · [LinkedIn](https://www.linkedin.com/in/sachin-kumar-3476aa24a/)
