param(
  [switch]$SkipClientBuild = $false
)

$ErrorActionPreference = "Stop"

Write-Host "Running PopMarket smoke checks..."

if (-not $SkipClientBuild) {
  Push-Location "client"
  try {
    npm run build
  } finally {
    Pop-Location
  }
}

Push-Location "server"
try {
  node --check index.js
} finally {
  Pop-Location
}

Write-Host "Smoke checks passed."
