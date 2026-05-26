# Spotify Frontend

React frontend for the existing Express backend.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

3. Start the backend from `Backend` on port `3000`.

4. Start the frontend:

   ```bash
   npm run dev
   ```

The frontend uses Vite's `/api` proxy, so browser requests go to the frontend dev server and are forwarded to `http://localhost:3000`. This keeps backend cookies working during local development without extra CORS setup.
