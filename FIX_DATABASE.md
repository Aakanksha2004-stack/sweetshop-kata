# Fix Database Connection

## The Problem
The backend can't connect to PostgreSQL because the password in `backend/.env` is incorrect.

## Quick Fix

### Option 1: Update .env Manually (Fastest)

1. Open `backend/.env` in a text editor
2. Update the DATABASE_URL line with your actual PostgreSQL password:
   ```
   DATABASE_URL=postgresql://postgres:YOUR_ACTUAL_PASSWORD@localhost:5432/sweetshop
   ```
3. Replace `YOUR_ACTUAL_PASSWORD` with the password you set when installing PostgreSQL

### Option 2: Use the Setup Script

Run this command in your terminal:
```powershell
cd backend
npm run test-db
```

It will:
- Ask for your PostgreSQL password
- Test the connection
- Create the database if needed
- Run the schema
- Update the .env file automatically

### Option 3: Use pgAdmin (GUI)

1. Open **pgAdmin**
2. Connect to your PostgreSQL server
3. Right-click "Databases" → Create → Database
   - Name: `sweetshop`
4. Right-click `sweetshop` → Query Tool
5. Copy/paste the SQL from `backend/db/schema.sql`
6. Execute (F5)
7. Update `backend/.env` with your password

## After Fixing

Once the database is set up and .env has the correct password:

```powershell
# Start backend
cd backend
npm run dev

# In another terminal, start frontend
cd frontend
npm run dev
```

## Still Having Issues?

- **Forgot your PostgreSQL password?** You may need to reset it or reinstall PostgreSQL
- **PostgreSQL not running?** Check Windows Services or restart your computer
- **Port 5432 in use?** Check if another PostgreSQL instance is running

