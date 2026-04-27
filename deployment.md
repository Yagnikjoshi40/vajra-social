# Deployment Guide

## Frontend to Vercel
1. Import `frontend`.
2. Set `NEXT_PUBLIC_API_URL`.
3. Build with `npm run build`.

## Backend to Render
1. Import `backend`.
2. Set environment variables from `.env.example`.
3. Build with `npm install && npx prisma generate && npx prisma migrate deploy`.
4. Start with `npm start`.
