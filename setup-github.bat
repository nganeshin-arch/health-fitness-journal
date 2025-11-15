@echo off
echo ========================================
echo Health & Fitness Journal - GitHub Setup
echo ========================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Git is not installed!
    echo.
    echo Please install Git first:
    echo 1. Go to: https://git-scm.com/download/win
    echo 2. Download and install Git
    echo 3. Restart this script
    echo.
    pause
    exit /b 1
)

echo Git is installed. Proceeding with setup...
echo.

REM Configure Git
echo Configuring Git with your email...
git config --global user.name "Ganeshin"
git config --global user.email "n.ganeshin@gmail.com"
echo Done!
echo.

REM Initialize repository
echo Initializing Git repository...
git init
echo Done!
echo.

REM Add all files
echo Adding all files...
git add .
echo Done!
echo.

REM Create initial commit
echo Creating initial commit...
git commit -m "Initial commit: Health & Fitness Journal application

Complete full-stack fitness tracking application with:
- Backend API with Express, TypeScript, and SQLite
- Frontend React application with TypeScript and Vite
- Activity logging and management
- Goal setting and progress tracking
- Interactive data visualizations
- Responsive modern UI design"
echo Done!
echo.

echo ========================================
echo NEXT STEPS:
echo ========================================
echo.
echo 1. Go to: https://github.com/new
echo 2. Sign in with: n.ganeshin@gmail.com
echo 3. Repository name: health-fitness-journal
echo 4. Choose: Public
echo 5. Click: Create repository
echo.
echo 6. Then run these commands (replace YOUR_USERNAME):
echo.
echo    git remote add origin https://github.com/YOUR_USERNAME/health-fitness-journal.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo ========================================
pause
