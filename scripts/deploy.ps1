# Deploy the built site to Cloudflare Pages.
#
# Requires two environment variables:
#   CLOUDFLARE_API_TOKEN   — a token with Account.Cloudflare Pages:Edit
#   CLOUDFLARE_ACCOUNT_ID  — the account id from the Cloudflare dashboard URL
#
# Usage:
#   $env:CLOUDFLARE_API_TOKEN = "..."   # keep out of shell history / chats
#   $env:CLOUDFLARE_ACCOUNT_ID = "..."
#   ./scripts/deploy.ps1

param(
  [string]$Project = "phoand",
  [string]$Branch = "main",
  [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"

if (-not $env:CLOUDFLARE_API_TOKEN) {
  throw "CLOUDFLARE_API_TOKEN is not set. Create a token with Account > Cloudflare Pages > Edit."
}
if (-not $env:CLOUDFLARE_ACCOUNT_ID) {
  throw "CLOUDFLARE_ACCOUNT_ID is not set. It is the hex id in the dashboard URL: dash.cloudflare.com/<account-id>"
}

$root = Split-Path -Parent $PSScriptRoot
Push-Location $root
try {
  if (-not $SkipBuild) {
    Write-Host "==> building" -ForegroundColor Cyan
    pnpm build
    if ($LASTEXITCODE -ne 0) { throw "build failed" }
  }

  if (-not (Test-Path "./dist/index.html")) {
    throw "dist/index.html is missing — run pnpm build first."
  }

  Write-Host "==> uploading to Cloudflare Pages (project: $Project, branch: $Branch)" -ForegroundColor Cyan
  npx --yes wrangler@4 pages deploy ./dist --project-name $Project --branch $Branch --commit-dirty=true
  if ($LASTEXITCODE -ne 0) { throw "wrangler exited with $LASTEXITCODE" }
}
finally {
  Pop-Location
}
