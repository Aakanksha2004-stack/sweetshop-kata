# .env File Issue - What's Wrong?

## The Problem

Your `.env` file currently has:
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/sweetshop
```

**The fault is**: The password `password` is incorrect. This is just a placeholder/default value.

## The Fix

You need to replace `password` with your **actual PostgreSQL password** that you set when you installed PostgreSQL.

### Step 1: Update the Password

Edit `backend/.env` and change:
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/sweetshop
```

To:
```
DATABASE_URL=postgresql://postgres:YOUR_ACTUAL_PASSWORD@localhost:5432/sweetshop
```

Replace `YOUR_ACTUAL_PASSWORD` with the password you use to connect to PostgreSQL.

### Step 2: Set Up the Database

After fixing the password, run:
```powershell
cd backend
npm run setup-db
```

This will:
- Create the `sweetshop` database
- Create the required tables
- Verify the connection works

### Step 3: Start the Server

```powershell
cd backend
npm run dev
```

## How to Find Your PostgreSQL Password

If you forgot your PostgreSQL password:

1. **Check pgAdmin**: If you use pgAdmin, the password is saved there
2. **Check installation notes**: If you wrote it down during installation
3. **Reset password**: You may need to reset it in PostgreSQL configuration
4. **Reinstall**: As a last resort, reinstall PostgreSQL with a known password

## Quick Test

To test if your password is correct, try connecting with pgAdmin using that password. If it works in pgAdmin, use the same password in the `.env` file.

