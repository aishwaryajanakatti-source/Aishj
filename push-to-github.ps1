# Run this script in PowerShell from the project folder to push to GitHub.
# Usage: .\push-to-github.ps1

Set-Location $PSScriptRoot

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Error "Git is not installed or not in PATH. Please install Git and try again."
    exit 1
}

Write-Host "Initializing git..." -ForegroundColor Cyan
git init

Write-Host "Adding all files..." -ForegroundColor Cyan
git add .

Write-Host "Committing..." -ForegroundColor Cyan
git commit -m "Initial commit: GreetUU greeting web app with animations and tests"

Write-Host "Setting default branch to main..." -ForegroundColor Cyan
git branch -M main

Write-Host "Adding remote origin..." -ForegroundColor Cyan
git remote remove origin 2>$null
git remote add origin https://github.com/aishwaryajanakatti-source/Aishwarya.git

Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
git push -u origin main

Write-Host "Done." -ForegroundColor Green
