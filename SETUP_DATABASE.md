# Database Setup Guide for Windows

## Option 1: Add PostgreSQL to PATH (Recommended)

### Step 1: Find PostgreSQL Installation
PostgreSQL is typically installed in one of these locations:
- `C:\Program Files\PostgreSQL\<version>\bin`
- `C:\Program Files (x86)\PostgreSQL\<version>\bin`

### Step 2: Add to PATH
1. Press `Win + X` and select "System"
2. Click "Advanced system settings"
3. Click "Environment Variables"
4. Under "System variables", find and select "Path", then click "Edit"
5. Click "New" and add: `C:\Program Files\PostgreSQL\<version>\bin`
   (Replace `<version>` with your PostgreSQL version, e.g., `15`, `16`)
6. Click "OK" on all windows
7. **Restart your terminal/PowerShell** for changes to take effect

### Step 3: Verify
```powershell
psql --version
```

## Option 2: Use Full Path to psql

Instead of just `psql`, use the full path:

```powershell
# Find your PostgreSQL version first, then use:
& "C:\Program Files\PostgreSQL\15\bin\psql.exe" -U postgres
```

## Option 3: Use pgAdmin (GUI Tool)

1. Open **pgAdmin** (usually installed with PostgreSQL)
2. Connect to your PostgreSQL server
3. Right-click on "Databases" → "Create" → "Database"
4. Name it: `sweetshop`
5. Right-click on `sweetshop` database → "Query Tool"
6. Copy and paste the contents of `backend/db/schema.sql`
7. Click "Execute" (F5)

## Option 4: Use SQL Script Directly

Create a PowerShell script to run the SQL:

```powershell
# Create database
$env:PGPASSWORD = "your_password"
& "C:\Program Files\PostgreSQL\15\bin\psql.exe" -U postgres -c "CREATE DATABASE sweetshop;"

# Run schema
& "C:\Program Files\PostgreSQL\15\bin\psql.exe" -U postgres -d sweetshop -f "backend\db\schema.sql"
```

## Option 5: Quick Setup Script

I'll create a setup script for you that handles this automatically.

