# Getting Started - Segmentation Address Translator

This guide explains how to run both the frontend and backend components of the system.

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Your Browser                            │
│                 Frontend (React on Port 3000)               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Input Page: Select segment, enter address           │  │
│  │ Visualization Page: See 4-step translation process │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────┬──────────────────────────────────┘
                         │ HTTP Requests (JSON)
                         │ fetch() / axios
                         ↓
┌─────────────────────────────────────────────────────────────┐
│              Backend Server (Port 8000)                      │
│              FastAPI + Python                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ /api/segmentation/translate - Main translation       │  │
│  │ /api/segmentation/validate - Check boundaries        │  │
│  │ /api/segmentation/explain - Step-by-step details    │  │
│  │ (+ 3 more endpoints)                                 │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## Prerequisites

- **Node.js** v18+ (for frontend)
- **Python** 3.8+ (for backend)
- **npm** or **yarn** (for frontend dependencies)
- **pip** (for Python dependencies)

---

## Step 1: Setup Backend

### 1.1 Install Python Dependencies

Navigate to the backend directory and install requirements:

```bash
cd backend
pip install -r requirements.txt
```

This installs:
- **fastapi** - Modern async Python web framework
- **uvicorn** - ASGI server to run FastAPI
- **pydantic** - Type validation and data serialization
- **python-dotenv** - Load configuration from .env file
- **slowapi** - Rate limiting (protects from abuse)
- **aiofiles** - Async file operations

### 1.2 Verify Installation

Check that FastAPI is installed:

```bash
python -c "import fastapi; print(f'FastAPI {fastapi.__version__} installed')"
```

---

## Step 2: Start Backend Server

From the `backend` directory, run:

```bash
python main.py
```

You should see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
```

**Backend is now running on `http://localhost:8000`**

### 2.1 Verify Backend is Working

Open in your browser:
- **Health check**: http://localhost:8000/api/segmentation/health
- **Interactive API docs**: http://localhost:8000/docs
- **Alternative API docs**: http://localhost:8000/redoc

You should see:
- Health endpoint returns: `{"status": "ok"}`
- Swagger UI shows all 6 API endpoints with forms to test them

---

## Step 3: Setup & Start Frontend

In a **new terminal**, navigate to the project root:

```bash
cd ..
npm install
npm start
```

This starts the React development server on `http://localhost:3000`

You should see:
```
Local:   http://localhost:3000
```

---

## Step 4: Test the Integration

1. **Open the frontend**: http://localhost:3000
2. **Frontend is now connected to backend** - Start on the Input page
3. **Load an example** by clicking one in the Examples panel
4. **Click "Translate"** to see the backend process the request
5. **View the Visualization page** showing the 4-step process

---

## File Structure

```
segmentation-address-translator/
├── frontend/
│   └── (React components, styles, index.html)
├── backend/
│   ├── main.py                 ← Start the server here
│   ├── models.py               ← Validation schemas
│   ├── requirements.txt         ← Python dependencies
│   ├── .env                    ← Configuration
│   ├── README.md               ← API documentation
│   ├── services/
│   │   └── translation_service.py  ← Core translation logic
│   └── routes/
│       └── translation.py      ← API endpoints
└── GETTING_STARTED.md          ← This file
```

---

## Communication Flow

When you click "Translate" in the frontend:

1. **Frontend** collects: segment ID, offset, all segments
2. **Frontend** sends JSON via POST to backend
3. **Backend** receives and validates with Pydantic
4. **Backend** processes translation logic
5. **Backend** returns result JSON
6. **Frontend** receives and displays visualization

Example request:
```json
{
  "segment_id": 0,
  "offset": 25,
  "segments": [
    {"id": 0, "base": 100, "limit": 50, "name": "Code"}
  ]
}
```

Example response:
```json
{
  "success": true,
  "segment_id": 0,
  "segment_name": "Code",
  "logical_address": 25,
  "offset": 25,
  "base": 100,
  "limit": 50,
  "physical_address": 125
}
```

---

## Testing API Endpoints

### Using Browser (Swagger UI)

1. Go to http://localhost:8000/docs
2. Click "Try it out" on any endpoint
3. Enter test data and click "Execute"

### Using curl (Command Line)

```bash
curl -X POST "http://localhost:8000/api/segmentation/translate" \
  -H "Content-Type: application/json" \
  -d '{
    "segment_id": 0,
    "offset": 25,
    "segments": [
      {"id": 0, "base": 100, "limit": 50, "name": "Code"}
    ]
  }'
```

### Using PowerShell

```powershell
$body = @{
    segment_id = 0
    offset = 25
    segments = @(@{id = 0; base = 100; limit = 50; name = "Code"})
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:8000/api/segmentation/translate" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

---

## Frontend Features

### Input Page
- **Segment Manager**: Add/Edit/Delete segments with validation
- **Address Translator**: Select segment and enter logical address
- **Examples Panel**: Load pre-configured examples for learning
- **Real-time validation**: Check constraints before translation

### Visualization Page
- **4-Step Process Animation**:
  1. Segment lookup
  2. Boundary validation
  3. Address calculation
  4. Result display
- **Memory diagram** showing segment layout
- **Step-by-step buttons** to advance through process
- **Reset button** to return to input page

---

## Backend Features

### Security & Validation
- **Input validation**: Type checking, range limits, size constraints
- **CORS enabled**: Allows requests from http://localhost:3000
- **Rate limiting**: 100 requests per minute per IP
- **Error handling**: Clear error messages with error types
- **Logging**: All requests/responses logged for debugging

### API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/segmentation/translate` | POST | Translate logical address to physical |
| `/api/segmentation/validate` | POST | Check if address is within bounds |
| `/api/segmentation/batch-translate` | POST | Translate multiple addresses (max 50) |
| `/api/segmentation/explain` | POST | Get step-by-step explanation |
| `/api/segmentation/validate-segments` | POST | Validate segment configuration |
| `/api/segmentation/health` | GET | Check server health |

See [backend/README.md](backend/README.md) for complete API documentation.

---

## Troubleshooting

### Frontend shows error connecting to backend

1. **Check backend is running**: Is http://localhost:8000 accessible?
2. **Check port 8000 is free**: `netstat -an | findstr :8000` (Windows)
3. **Check CORS**: Backend should allow requests from http://localhost:3000
4. **Check firewall**: Ensure localhost communication is allowed

**Frontend has fallback**: If backend is unavailable, it calculates locally and shows results.

### Backend won't start

1. **Python not found**: Check `python --version` returns 3.8+
2. **Port 8000 in use**: Kill process using port 8000 or change `.env` PORT value
3. **Dependencies not installed**: Run `pip install -r requirements.txt` again

### API returns 422 Unprocessable Entity

This means validation failed. Check:
- Segment IDs are valid integers
- Offsets are non-negative
- Offsets don't exceed limit (2^20 = 1,048,576)
- All required fields are present in request

### Rate limit exceeded

You're sending >100 requests per minute from same IP. Wait 1 minute and try again.

---

## Development Workflow

### Making Changes

**Frontend changes:**
1. Edit files in `src/`
2. Frontend auto-reloads on save
3. Check browser console for errors

**Backend changes:**
1. Edit files in `backend/`
2. Stop backend with `Ctrl+C`
3. Restart with `python main.py`
4. Backend auto-reloads new code

### Debugging

**Frontend**: Open browser DevTools (F12)
- See Network tab for API requests
- Check Console for JavaScript errors
- Inspect Elements to see component state

**Backend**: Check terminal output
- Look for INFO, WARNING, ERROR messages
- Enable DEBUG mode in `.env` for more detail
- See exact request/response in logs

---

## Next Steps

1. ✅ Install backend dependencies
2. ✅ Start backend server
3. ✅ Start frontend
4. ✅ Test by translating an address
5. Load examples and experiment
6. Modify segments and test edge cases
7. Check API docs at http://localhost:8000/docs

---

## Architecture Summary

This is a **client-server web application**:

- **Client (Frontend)**: React on port 3000
  - Handles UI and user interaction
  - Sends requests to backend
  - Shows results with visualization

- **Server (Backend)**: FastAPI on port 8000
  - Validates all inputs
  - Performs calculations
  - Enforces security rules
  - Logs all activity

**Communication**: JSON over HTTP POST/GET requests

**Benefits**:
- Frontend can't break calculations (backend enforces logic)
- Backend can scale independently (multiple servers)
- Separation of concerns (clean code)
- Fallback if backend unavailable (frontend has local mode)

---

**Questions? Check the README files for more details:**
- [backend/README.md](backend/README.md) - API documentation
- Code comments in source files

Happy translating! 🎉
