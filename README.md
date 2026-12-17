# IronFit Elite — Gym & Body-Building Web App

IronFit Elite is a full-stack React + Express gym web application I built to help members explore muscle-building workouts, calculate daily nutrition targets, follow a step-by-step fitness plan, and save their progress to an account.

## What's Inside

- **Register & Login (Backend Auth)**: Members can create an account, log in, stay signed in across page reloads, and save their fitness profile to the backend. Passwords are salted and hashed with Node's `scrypt`, and sessions use signed bearer tokens.
- **Build Your Body Guide (`#BodyBuilding`)**: An interactive muscle-group map and tab selector covering **Chest & Triceps**, **Back & Biceps**, **Legs & Glutes**, and **Shoulders & Core** with recommended weekly sets, exercises, rep ranges, rest times, and form cues.
- **5-Step Fitness Advisor (`#Advisor`)**: Pick your goal (Clean Bulk, Fat Loss, Strength, or Recomp), experience level, gym days per week, weight, height, and age to get live estimates for daily calories, protein, water intake, and BMI—plus a 5-step checklist you can check off and save.
- **Training Programs, Trainers & Contact**: Overview of gym programs, coaching team cards, and a working contact form connected to the backend.

## Tech Stack

- **Frontend**: React 19, Vite, plain CSS
- **Backend**: Node.js, Express 5, Mongoose (MongoDB) with automatic local JSON file fallback (`Backend/data/store.json`) if MongoDB isn't running

## Project Structure

```text
gym-project/
├── Backend/
│   ├── auth.js        # Password hashing (scrypt) & token signing/verification
│   ├── server.js      # Express server & API routes
│   └── storage.js     # MongoDB models + local JSON fallback store
├── api/
│   └── [...path].js   # Vercel serverless API entry point
├── src/
│   ├── components/
│   │   ├── BodyBuilding.jsx
│   │   ├── FitnessAdvisor.jsx
│   │   ├── MembershipSignup.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Programs.jsx
│   │   ├── Trainers.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── Data/Data.js   # Programs, trainers, muscle splits & goal presets
│   ├── api.js         # Frontend fetch wrapper & token storage
│   └── App.jsx
├── vite.config.js     # Proxies /api requests to localhost:3001
└── vercel.json        # Vercel build and SPA routing configuration
```

## Getting Started

Make sure you have **Node.js** installed. Having **MongoDB** running locally at `mongodb://localhost:27017` is recommended, though the backend will automatically fall back to saving data in `Backend/data/store.json` if MongoDB isn't reachable during local development.

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables (optional for local development)**

   Copy `.env.example` to `.env` if you want to customize the port or MongoDB connection string:

   ```env
   MONGODB_URI=mongodb://localhost:27017/ironfit
   PORT=3001
   AUTH_SECRET=replace-with-a-long-random-secret
   ```

3. **Start the backend API**

   ```bash
   npm run dev:api
   ```

4. **Start the frontend (in a second terminal)**

   ```bash
   npm run dev
   ```

   Open `http://localhost:5173/` in your browser. Vite automatically forwards `/api` requests to the backend on port `3001`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Checks API status and active storage (`mongodb` or `local-file`) |
| `POST` | `/api/auth/register` | Creates a new member account and returns an auth token |
| `POST` | `/api/auth/login` | Authenticates an existing member and returns an auth token |
| `GET` | `/api/auth/me` | Returns the currently logged-in user (requires `Bearer` token) |
| `PUT` | `/api/auth/profile` | Saves the user's fitness profile and completed advisor steps |
| `POST` | `/api/memberships` | Saves a membership inquiry |
| `POST` | `/api/contact` | Saves a message from the contact form |

## Scripts

- `npm run dev` — Start the Vite frontend dev server
- `npm run dev:api` — Start the Express backend server
- `npm run build` — Build the production frontend into `dist/`
- `npm run lint` — Run `oxlint` checks

## Deploying to Vercel

Import this project directory (`React/gym-project`) into Vercel. Vercel uses `vercel.json` to build the Vite frontend from `dist/`, serve the Express API from `api/[...path].js`, and route frontend paths back to the single-page app.

Configure these environment variables in the Vercel project settings for every deployment environment:

- `MONGODB_URI` — A MongoDB connection string for a hosted database, such as MongoDB Atlas. Local JSON file storage is disabled on Vercel because serverless files are not persistent.
- `AUTH_SECRET` — A long, randomly generated secret used to sign login tokens. Do not use the example value in production.

After setting the variables, redeploy. The API returns a configuration error if either variable is missing and does not silently switch to temporary local storage.
