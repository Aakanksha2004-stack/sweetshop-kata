# Quick Setup Guide

## Environment Variables

Create a `.env` file in the `backend/` directory with:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/sweetshop
PORT=4000
JWT_SECRET=your-secret-key-change-this-in-production
```

## Database Setup

1. Create PostgreSQL database:
```sql
CREATE DATABASE sweetshop;
```

2. Run the schema:
```bash
psql -U username -d sweetshop -f backend/db/schema.sql
```

## Running

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Visit http://localhost:3000

