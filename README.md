# CareerMate Setup & Run Instructions

## Prerequisites
- Python 3.8+
- Node.js & npm

## Setup (First Time Only)
1. **Backend Setup**:
   ```bash
   pip install -r backend/requirements.txt
   ```
2. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   ```

## Running the App
User the provided `start_bot.bat` script to launch everything automatically!
Double-click `start_bot.bat`.

OR run manually:

**Terminal 1 (Backend):**
```bash
uvicorn backend.main:app --reload
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.
