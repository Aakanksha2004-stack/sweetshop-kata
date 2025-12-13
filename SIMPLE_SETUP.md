# Simple Database Setup Guide

## Quick Check: Is PostgreSQL Installed?

Run this command to check:
```powershell
Get-Service -Name postgresql* -ErrorAction SilentlyContinue
```

If you see a service, PostgreSQL is installed!

## Option 1: Use pgAdmin (Easiest - No Command Line)

1. **Open pgAdmin** (search in Windows Start menu)
2. **Connect** to your PostgreSQL server (use your password)
3. **Create Database**:
   - Right-click "Databases" → Create → Database
   - Name: `sweetshop`
   - Save
4. **Run Schema**:
   - Right-click `sweetshop` → Query Tool
   - Copy/paste contents of `backend/db/schema.sql`
   - Execute (F5)
5. **Create backend/.env**:
   ```
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/sweetshop
   PORT=4000
   JWT_SECRET=your-secret-key-change-this
   ```

## Option 2: Install PostgreSQL

If PostgreSQL is not installed:

1. **Download**: https://www.postgresql.org/download/windows/
2. **Install** with default settings
3. **Remember** the password you set for `postgres` user
4. **After installation**, use Option 1 (pgAdmin) or add PostgreSQL to PATH

## Option 3: Add PostgreSQL to PATH

If PostgreSQL is installed but `psql` doesn't work:

1. Find PostgreSQL installation (usually `C:\Program Files\PostgreSQL\15\bin` or similar)
2. Add to PATH:
   - Win + X → System → Advanced system settings
   - Environment Variables → System variables → Path → Edit
   - Add: `C:\Program Files\PostgreSQL\15\bin` (replace 15 with your version)
   - OK all windows
   - **Restart terminal**
3. Then run:
   ```powershell
   psql -U postgres -c "CREATE DATABASE sweetshop;"
   psql -U postgres -d sweetshop -f backend\db\schema.sql
   ```

## After Database Setup

1. **Create backend/.env** with your database URL
2. **Start backend**: `cd backend; npm run dev`
3. **Start frontend**: `cd frontend; npm run dev`
4. **Open**: http://localhost:3000

