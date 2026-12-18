param(
  [string]$Message = "chore: update website files",
  [string]$ServerUrl = "http://192.168.2.202:3088"
)

$ErrorActionPreference = "Stop"
Set-Location (Split-Path -Parent $PSScriptRoot)

$status = git status --porcelain
if ($status) {
  git add -A
  git commit -m $Message
}

git push origin main

$res = Invoke-RestMethod -Method Post -Uri "$ServerUrl/api/git-update" -TimeoutSec 20
Write-Output ($res | ConvertTo-Json -Compress)

Start-Sleep -Seconds 2
$verify = Invoke-RestMethod -Uri "$ServerUrl/api/git-status" -TimeoutSec 10
Write-Output ($verify | ConvertTo-Json -Compress)
