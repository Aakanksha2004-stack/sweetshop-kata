# Quick Start Guide

## Prerequisites Check
- ✅ Node.js installed (v18+)
- ✅ PostgreSQL installed and running
- ✅ Dependencies installed (already done)

## Step 1: Set Up Database

1. Create the database:
```sql
CREATE DATABASE sweetshop;
```

2. Run the schema:
```bash
psql -U your_username -d sweetshop -f backend/db/schema.sql
```

Or manually copy and run the SQL from `backend/db/schema.sql` in your PostgreSQL client.

## Step 2: Configure Backend

Create `backend/.env` file:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/sweetshop
PORT=4000
JWT_SECRET=your-secret-key-change-this-in-production
```

Replace `username` and `password` with your PostgreSQL credentials.

## Step 3: Run the Application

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

## Step 4: Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:4000

## Troubleshooting

- **Database connection error**: Check your DATABASE_URL in `.env` and ensure PostgreSQL is running
- **Port already in use**: Change the PORT in `.env` or kill the process using the port
- **Module not found**: Run `npm install` in the respective directory (backend or frontend)

