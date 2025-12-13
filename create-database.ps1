# Quick database setup script
# This will create the database and run the schema

Write-Host "Setting up sweetshop database..." -ForegroundColor Cyan

# Try to find PostgreSQL
$pgVersions = @("16", "15", "14", "13", "12")
$psqlPath = $null

foreach ($version in $pgVersions) {
    $path = "C:\Program Files\PostgreSQL\$version\bin\psql.exe"
    if (Test-Path $path) {
        $psqlPath = $path
        Write-Host "Found PostgreSQL at: $path" -ForegroundColor Green
        break
    }
}

if (-not $psqlPath) {
    Write-Host "PostgreSQL not found. Please install PostgreSQL first." -ForegroundColor Red
    Write-Host "Download from: https://www.postgresql.org/download/windows/" -ForegroundColor Yellow
    exit 1
}

# Get password from .env or prompt
$envContent = Get-Content "backend\.env" -ErrorAction SilentlyContinue
$password = "password"  # default

if ($envContent) {
    $dbUrl = $envContent | Where-Object { $_ -match "DATABASE_URL" }
    if ($dbUrl -match "postgresql://[^:]+:([^@]+)@") {
        $password = $matches[1]
    }
}

Write-Host "Using password from .env file" -ForegroundColor Yellow
$env:PGPASSWORD = $password

# Create database
Write-Host "Creating database 'sweetshop'..." -ForegroundColor Yellow
& $psqlPath -U postgres -c "CREATE DATABASE sweetshop;" 2>&1 | Out-Null

if ($LASTEXITCODE -eq 0 -or $LASTEXITCODE -eq 1) {
    Write-Host "Database created or already exists" -ForegroundColor Green
} else {
    Write-Host "Error creating database. Check your password in backend/.env" -ForegroundColor Red
    Write-Host "The DATABASE_URL should be: postgresql://postgres:YOUR_PASSWORD@localhost:5432/sweetshop" -ForegroundColor Yellow
    exit 1
}

# Run schema
Write-Host "Running database schema..." -ForegroundColor Yellow
$schemaPath = Join-Path $PSScriptRoot "backend\db\schema.sql"

if (Test-Path $schemaPath) {
    & $psqlPath -U postgres -d sweetshop -f $schemaPath 2>&1 | Out-Null
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Database setup complete!" -ForegroundColor Green
        Write-Host ""
        Write-Host "You can now start the backend server:" -ForegroundColor Cyan
        Write-Host "  cd backend" -ForegroundColor White
        Write-Host "  npm run dev" -ForegroundColor White
    } else {
        Write-Host "Error running schema" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "Schema file not found: $schemaPath" -ForegroundColor Red
    exit 1
}

$env:PGPASSWORD = $null

