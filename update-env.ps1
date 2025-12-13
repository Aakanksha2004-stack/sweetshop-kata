# Quick script to update .env file with correct password
param(
    [Parameter(Mandatory=$true)]
    [string]$Password
)

$envPath = "backend\.env"
$envContent = @"
DATABASE_URL=postgresql://postgres:$Password@localhost:5432/sweetshop
PORT=4000
JWT_SECRET=your-secret-key-change-this-in-production
"@

Set-Content -Path $envPath -Value $envContent
Write-Host "✅ Updated backend/.env with new password" -ForegroundColor Green
Write-Host ""
Write-Host "Now run: cd backend; npm run setup-db" -ForegroundColor Cyan

