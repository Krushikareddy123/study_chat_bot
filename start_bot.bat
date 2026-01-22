@echo off
echo Starting CareerMate...

REM Start Backend
start "CareerMate Backend" cmd /k "uvicorn backend.main:app --reload"

REM Start Frontend
start "CareerMate Frontend" cmd /k "cd frontend && npm run dev"

echo Servers started!
echo Backend: http://localhost:8000
echo Frontend: http://localhost:5173
pause
