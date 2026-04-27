# FAST UCIP

Unified Client Intelligence Platform for FAST Solutions and FAST Finsure.

## Stack
- Frontend: Next.js 16, TypeScript, Tailwind CSS 4
- Backend: Node.js, Express, Prisma ORM, PostgreSQL, JWT
- Storage: AWS S3 compatible
- Deployment: Vercel + Render

## Quick Start

### Backend
```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

### Frontend
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```
