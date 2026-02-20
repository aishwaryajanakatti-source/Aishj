@echo off
cd /d "%~dp0"

where git >nul 2>nul
if errorlevel 1 (
    echo Git is not installed or not in PATH. Please install Git and try again.
    exit /b 1
)

echo Initializing git...
git init

echo Adding all files...
git add .

echo Committing...
git commit -m "Initial commit: GreetUU greeting web app with animations and tests"

echo Setting default branch to main...
git branch -M main

echo Adding remote origin...
git remote remove origin 2>nul
git remote add origin https://github.com/aishwaryajanakatti-source/Aishwarya.git

echo Pushing to GitHub...
git push -u origin main

echo Done.
pause
