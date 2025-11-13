# BookMyFood 2.0

Two apps: `bookmyfood-backend` and `bookmyfood-frontend`.

Local dev:
1. Backend:
   cd bookmyfood-backend
   npm install
   cp .env.example .env (fill values)
   npm run dev

2. Frontend:
   cd bookmyfood-frontend
   npm install
   cp .env.example .env (set VITE_API_BASE_URL)
   npm run dev

Production: follow the deployment guide to deploy backend to Render, frontend to Vercel, and use MongoDB Atlas.
