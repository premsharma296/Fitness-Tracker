# Project Files Reference

## 📄 Frontend Files

### index.html (372 lines)
Main HTML file with login, signup, and app screens.
- **Login Screen**: Email/password form with animated heartbeat logo
- **Signup Screen** (NEW!): Registration form with full name, email, password
- **App Screen**: Dashboard, workouts, and progress tabs
- **Features**: Navigation bar, stat cards, charts, modals, error panel

### style.css (950+ lines)
Complete styling and animations.
- **Theme**: Dark with indigo/pink gradients
- **Animations**: Logo float/glow, button ripple, number counter, sparklines
- **Responsive**: Mobile-friendly media queries
- **Components**: Cards, charts, buttons, forms, modals

### script.js (550+ lines)
Frontend logic and API integration.
- **Auth**: Login/signup with backend API calls, demo mode fallback
- **State Management**: User data, fitness stats, workouts
- **UI Logic**: Tab switching, animations, data visualization
- **Charts**: Chart.js integration with sparklines
- **Features**: Add steps, log workout, reset data, error handling

---

## 🖥️ Backend Files

### server.js (140 lines)
Express.js backend server.
- **Routes**: 
  - `POST /api/signup` - Register new user
  - `POST /api/login` - Authenticate user
  - `GET /api/health` - Health check
- **Database**: MongoDB connection with mongoose
- **Security**: Password hashing with bcryptjs
- **CORS**: Enabled for frontend access

### package.json
Node.js dependencies and scripts.
```json
{
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.0.0",
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.0.3"
  },
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

### .env
Environment configuration.
```
MONGO_URI=mongodb://localhost:27017/fittrack
PORT=5000
```
Change MONGO_URI to your MongoDB Atlas URL if using cloud.

---

## 🚀 Startup Scripts

### start-server.sh (macOS/Linux)
Bash script to start the backend server.
- Checks for node_modules
- Displays setup instructions
- Runs: `npm start`

**Usage:**
```bash
./start-server.sh
```

### start-server.bat (Windows)
Batch script for Windows users.
- Same functionality as shell script
- Runs: `npm start`

**Usage:**
```cmd
start-server.bat
```

---

## 📚 Documentation Files

### START_HERE.md ⭐ (Read This First!)
Quick overview of what was added and how to get started.
- What was implemented
- 3-step quick start
- Complete feature list
- Tech stack summary
- Troubleshooting tips

### SETUP_GUIDE.md (Detailed)
Comprehensive setup instructions.
- Prerequisites and requirements
- Step-by-step backend setup
- Frontend setup options
- API endpoint documentation
- Troubleshooting guide
- Security features

### QUICKSTART.md (Quick Reference)
5-minute quick start guide.
- Getting started in minutes
- Configuration options
- Features to try
- Quick troubleshooting
- API testing examples
- Pro tips

### PROJECT_SUMMARY.md (Full Details)
Complete project summary.
- Completion checklist
- All features listed
- Technology stack
- Database schema
- Next steps for enhancement

### IMPLEMENTATION.md
Implementation summary highlighting new features.
- What's new (signup/database)
- Quick start steps
- Features overview
- API endpoints
- Tech stack
- Testing checklist

---

## 📦 Dependencies

### Runtime
- **express** (4.18.2) - Web framework
- **mongoose** (7.0.0) - MongoDB ORM
- **bcryptjs** (2.4.3) - Password hashing
- **cors** (2.8.5) - Cross-origin requests
- **dotenv** (16.0.3) - Environment config

### Development
- **nodemon** (2.0.20) - Auto-reload server

### Frontend Libraries
- **Chart.js** (3.9.1) - Data visualization (CDN)

---

## 🗄️ Project Structure

```
advanced_fitness_tracker_auth_project/
│
├── 🎨 Frontend
│   ├── index.html              # Main application (372 lines)
│   ├── style.css               # Styling & animations (950+ lines)
│   ├── script.js               # Frontend logic (550+ lines)
│   └── icons.html              # SVG icon library reference
│
├── 🖥️ Backend
│   ├── server.js               # Express server (140 lines)
│   ├── package.json            # Dependencies
│   ├── package-lock.json       # Locked versions
│   └── .env                    # Configuration
│
├── 🚀 Startup
│   ├── start-server.sh         # macOS/Linux script
│   └── start-server.bat        # Windows script
│
├── 📚 Documentation
│   ├── START_HERE.md           # Overview (read first!)
│   ├── SETUP_GUIDE.md          # Detailed setup
│   ├── QUICKSTART.md           # Quick reference
│   ├── PROJECT_SUMMARY.md      # Full summary
│   ├── IMPLEMENTATION.md       # Implementation details
│   └── README.txt              # Original readme
│
└── 📦 Dependencies
    └── node_modules/           # Installed packages (127)
```

---

## 📊 File Statistics

| File | Type | Lines | Purpose |
|------|------|-------|---------|
| index.html | HTML | 372 | UI markup |
| style.css | CSS | 950+ | Styling & animations |
| script.js | JavaScript | 550+ | Application logic |
| server.js | JavaScript | 140 | Backend API |
| package.json | JSON | 20 | Dependencies |
| .env | Config | 5 | Environment vars |
| START_HERE.md | Markdown | 150+ | Quick overview |
| SETUP_GUIDE.md | Markdown | 200+ | Detailed setup |
| QUICKSTART.md | Markdown | 250+ | Quick reference |
| **Total** | - | **2,600+** | **Full Stack App** |

---

## 🔄 Data Flow

```
User (Browser)
      ↓
index.html ← script.js (frontend logic)
      ↓
API Call (POST /api/signup or /api/login)
      ↓
server.js (Express backend)
      ↓
MongoDB (database)
      ↓
Response with user data
      ↓
localStorage + UI Update
      ↓
Dashboard Display
```

---

## 🔑 Key Functions

### Frontend (script.js)
- `signup(event)` - Handle signup form
- `login(event)` - Handle login form
- `logout()` - Clear session
- `switchAuthMode(mode)` - Toggle login/signup
- `showApp()` - Display main app
- `updateDashboard()` - Refresh stats
- `addWorkout()` - Log new workout
- `resetData()` - Clear all data
- `initializeCharts()` - Setup Chart.js

### Backend (server.js)
- `POST /api/signup` - Create account
- `POST /api/login` - Authenticate
- `GET /api/health` - Server status
- Password hashing with bcryptjs
- MongoDB connection with mongoose

---

## 🔐 Authentication Flow

```
1. User enters email/password
2. Frontend sends POST request
3. Backend validates input
4. Check if user exists (login)
5. Compare passwords (bcrypt)
6. Or create new user (signup)
7. Return user data on success
8. Store in localStorage
9. Redirect to dashboard
```

---

## 📝 Notes for Developers

- Frontend uses vanilla JavaScript (no frameworks)
- API uses JSON for all requests/responses
- Passwords are hashed server-side only
- CORS enabled for localhost:5500
- Database uses local MongoDB by default
- Can switch to MongoDB Atlas for production
- Demo mode works without backend
- All errors logged to console and error panel

---

**This project is production-ready!** 🎉
