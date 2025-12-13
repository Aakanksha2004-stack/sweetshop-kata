# PostgreSQL Database Setup Script for Windows
# This script helps set up the sweetshop database

Write-Host "Sweet Shop Database Setup" -ForegroundColor Cyan
Write-Host "============================" -ForegroundColor Cyan
Write-Host ""

# Common PostgreSQL installation paths
$pgPaths = @(
    "C:\Program Files\PostgreSQL\16\bin\psql.exe",
    "C:\Program Files\PostgreSQL\15\bin\psql.exe",
    "C:\Program Files\PostgreSQL\14\bin\psql.exe",
    "C:\Program Files\PostgreSQL\13\bin\psql.exe",
    "C:\Program Files (x86)\PostgreSQL\16\bin\psql.exe",
    "C:\Program Files (x86)\PostgreSQL\15\bin\psql.exe"
)

$psqlPath = $null

# Find psql.exe
Write-Host "Searching for PostgreSQL installation..." -ForegroundColor Yellow
foreach ($path in $pgPaths) {
    if (Test-Path $path) {
        $psqlPath = $path
        Write-Host "[OK] Found PostgreSQL at: $path" -ForegroundColor Green
        break
    }
}

if (-not $psqlPath) {
    Write-Host "[ERROR] PostgreSQL not found in common locations." -ForegroundColor Red
    Write-Host ""
    Write-Host "Please provide the full path to psql.exe:" -ForegroundColor Yellow
    $psqlPath = Read-Host "Path to psql.exe"
    
    if (-not (Test-Path $psqlPath)) {
        Write-Host "[ERROR] Invalid path. Exiting." -ForegroundColor Red
        exit 1
    }
}

# Get database credentials
Write-Host ""
Write-Host "Database Configuration:" -ForegroundColor Cyan
$dbUser = Read-Host "PostgreSQL username (default: postgres)"
if ([string]::IsNullOrWhiteSpace($dbUser)) {
    $dbUser = "postgres"
}

$dbPassword = Read-Host "PostgreSQL password" -AsSecureString
$dbPasswordPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
    [Runtime.InteropServices.Marshal]::SecureStringToBSTR($dbPassword)
)

# Set password environment variable
$env:PGPASSWORD = $dbPasswordPlain

# Create database
Write-Host ""
Write-Host "Creating database 'sweetshop'..." -ForegroundColor Yellow
$createDbCmd = "CREATE DATABASE sweetshop;"
& $psqlPath -U $dbUser -c $createDbCmd

if ($LASTEXITCODE -eq 0) {
    Write-Host "[OK] Database created successfully!" -ForegroundColor Green
} else {
    if ($LASTEXITCODE -eq 1) {
        Write-Host "[WARNING] Database might already exist. Continuing..." -ForegroundColor Yellow
    } else {
        Write-Host "[ERROR] Failed to create database. Check your credentials." -ForegroundColor Red
        exit 1
    }
}

# Run schema
Write-Host ""
Write-Host "Running database schema..." -ForegroundColor Yellow
$schemaPath = Join-Path $PSScriptRoot "backend\db\schema.sql"

if (Test-Path $schemaPath) {
    & $psqlPath -U $dbUser -d sweetshop -f $schemaPath
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[OK] Schema applied successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "[SUCCESS] Database setup complete!" -ForegroundColor Green
        Write-Host ""
        Write-Host "Next steps:" -ForegroundColor Cyan
        Write-Host "1. Update backend/.env with your database URL:" -ForegroundColor White
        Write-Host "   DATABASE_URL=postgresql://$dbUser`:$dbPasswordPlain@localhost:5432/sweetshop" -ForegroundColor Gray
        Write-Host "2. Start the backend: cd backend; npm run dev" -ForegroundColor White
        Write-Host "3. Start the frontend: cd frontend; npm run dev" -ForegroundColor White
    } else {
        Write-Host "[ERROR] Failed to apply schema." -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "[ERROR] Schema file not found at: $schemaPath" -ForegroundColor Red
    exit 1
}

# Clear password from environment
$env:PGPASSWORD = $null
