param(
  [Parameter(Mandatory = $true)]
  [string]$Owner,
  [Parameter(Mandatory = $false)]
  [string]$Repo = "popmarket",
  [Parameter(Mandatory = $true)]
  [string]$Token
)

$body = Get-Content -Raw ".github/branch-protection-main.json"
$uri = "https://api.github.com/repos/$Owner/$Repo/branches/main/protection"

Invoke-RestMethod `
  -Method Put `
  -Uri $uri `
  -Headers @{
    Authorization = "Bearer $Token"
    Accept        = "application/vnd.github+json"
    "X-GitHub-Api-Version" = "2022-11-28"
  } `
  -ContentType "application/json" `
  -Body $body

Write-Host "Branch protection applied to $Owner/$Repo main"
