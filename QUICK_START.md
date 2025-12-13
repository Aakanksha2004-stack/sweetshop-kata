# Quick Start Guide

Get the Sweet Shop Management System up and running in minutes!

## Prerequisites Check

- [ ] Node.js v18+ installed
- [ ] PostgreSQL installed and running
- [ ] Git installed

## Step-by-Step Setup

### 1. Database Setup (One-time)

**Option A: Use the Setup Script (Easiest for Windows)**
```powershell
# Run the automated setup script
.\setup-database.ps1
```

**Option B: Manual Setup**

If `psql` is in your PATH:
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE sweetshop;

# Exit
\q

# Run schema
psql -U postgres -d sweetshop -f backend/db/schema.sql
```

**Option C: Use Full Path (If psql not in PATH)**
```powershell
# Replace 15 with your PostgreSQL version
& "C:\Program Files\PostgreSQL\15\bin\psql.exe" -U postgres -c "CREATE DATABASE sweetshop;"
& "C:\Program Files\PostgreSQL\15\bin\psql.exe" -U postgres -d sweetshop -f backend\db\schema.sql
```

**Option D: Use pgAdmin (GUI)**
1. Open pgAdmin
2. Create database `sweetshop`
3. Open Query Tool
4. Copy/paste contents of `backend/db/schema.sql` and execute

See [SETUP_DATABASE.md](SETUP_DATABASE.md) for detailed instructions.

### 2. Backend Setup

```bash
cd backend
npm install

# Create .env file
echo "DATABASE_URL=postgresql://postgres:password@localhost:5432/sweetshop" > .env
echo "PORT=4000" >> .env
echo "JWT_SECRET=your-secret-key-change-this" >> .env

# Edit .env with your actual PostgreSQL credentials
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

### 4. Run the Application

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

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000

## First Steps

1. **Register a new account** at http://localhost:3000
2. **Login** with your credentials
3. **Create an admin account** (optional):
   ```bash
   # Use the API or register with role: "admin" in the registration payload
   curl -X POST http://localhost:4000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@example.com","password":"admin123","role":"admin"}'
   ```
4. **Add some sweets** (as admin) or **purchase sweets** (as user)

## Running Tests

**Backend Tests:**
```bash
cd backend
npm test
```

**Frontend Tests:**
```bash
cd frontend
npm test
```

## Troubleshooting

### Database Connection Error
- Check PostgreSQL is running: `pg_isready`
- Verify DATABASE_URL in `backend/.env`
- Ensure database `sweetshop` exists

### Port Already in Use
- Change PORT in `backend/.env`
- Or kill the process: `lsof -ti:4000 | xargs kill` (Mac/Linux)

### Module Not Found
- Run `npm install` in the respective directory
- Delete `node_modules` and `package-lock.json`, then reinstall

### Tests Failing
- Ensure database is set up
- Check `.env` file exists with correct DATABASE_URL
- Run tests with: `npm test -- --verbose`

## Need Help?

Check the main [README.md](README.md) for detailed documentation.

