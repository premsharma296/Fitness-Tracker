# Quick Start Guide - FitTrack Pro

## 🚀 Getting Started in 5 Minutes

### Step 1: Start MongoDB
```bash
# macOS/Linux using Homebrew
brew services start mongodb-community

# Or manually:
mongod

# Windows: Download MongoDB and run mongod.exe
```

### Step 2: Start the Backend Server
```bash
# Navigate to project directory
cd advanced_fitness_tracker_auth_project

# macOS/Linux:
./start-server.sh

# Windows:
start-server.bat

# Or manually:
npm start
```

✅ Server will run on: `http://localhost:5000`

### Step 3: Open the Frontend
```bash
# Option A: Open index.html directly in browser
open index.html

# Option B: Use Live Server (VS Code)
# Right-click index.html → Open with Live Server

# Or navigate to http://localhost:5500 (Live Server default)
```

### Step 4: Create Account or Login
- **Sign Up**: Click "Sign Up" link, enter details, create account
- **Demo Login**: Use `user / 1234` if backend is unavailable
- **Login**: Enter your registered email and password

---

## 🔧 Configuration

### Using MongoDB Atlas (Cloud)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `.env` file:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/fittrack
   ```
5. Restart the server

### Using Local MongoDB

1. Install MongoDB: https://www.mongodb.com/try/download/community
2. Start MongoDB service (mongod)
3. Server will use default: `mongodb://localhost:27017/fittrack`

---

## 🎯 Features to Try

### Dashboard
- ✅ Click "Add 500 Steps" - watch numbers animate
- ✅ View sparkline charts updating in real-time
- ✅ See animated stat cards with gradient icons

### Workouts
- ✅ Log workouts with type, duration, intensity
- ✅ View all workouts with timestamps
- ✅ Delete workouts with confirmation

### Progress
- ✅ Track weekly stats
- ✅ View goal progress bars
- ✅ Monitor activity trends

### Settings
- ✅ Click "Reset Data" to clear all data (with confirmation)
- ✅ Click "Logout" to return to login screen

---

## 🐛 Troubleshooting

### MongoDB not connecting?
```
Error: connect ECONNREFUSED 127.0.0.1:27017

Solution:
- Make sure MongoDB is running (mongod)
- Or use MongoDB Atlas cloud URL in .env
```

### Can't signup/login?
```
Error: Cannot POST /api/signup

Solution:
- Check if backend is running on port 5000
- Try demo mode: user / 1234
```

### Port 5000 already in use?
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process (macOS/Linux)
kill -9 <PID>

# Or change port in .env:
PORT=5001
```

### CORS errors in console?
- Make sure backend is running
- Frontend must be on localhost too
- Check .env has correct MONGO_URI

---

## 📊 API Testing

Test the backend endpoints using curl:

```bash
# Health check
curl http://localhost:5000/api/health

# Signup
curl -X POST http://localhost:5000/api/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'

# Login
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

---

## 📁 Project Structure

```
project/
├── index.html           ← Main app (open in browser)
├── style.css            ← All styling & animations
├── script.js            ← Frontend logic
├── server.js            ← Backend server (Node.js)
├── package.json         ← Dependencies
├── .env                 ← Configuration
├── start-server.sh      ← macOS/Linux startup
├── start-server.bat     ← Windows startup
└── SETUP_GUIDE.md       ← Full documentation
```

---

## 🎨 What's Included

✅ **Advanced UI**
- Animated floating heartbeat logo
- Smooth transitions and hover effects
- Dark theme with gradients
- SVG icons throughout

✅ **Authentication**
- Signup with email/password
- Secure password hashing (bcrypt)
- Session persistence
- Demo mode fallback

✅ **Fitness Tracking**
- Steps, calories, active time, workouts
- Animated stat cards
- Sparkline mini-charts
- Weekly progress tracking

✅ **Data Management**
- MongoDB database storage
- LocalStorage for UI state
- Reset data feature
- Persistent user sessions

---

## 🚨 Important Notes

1. **First time?** Make sure to create an account - signup is now available!
2. **Demo mode**: If backend isn't running, use `user / 1234`
3. **Data safety**: Reset data cannot be undone
4. **Passwords**: Minimum 6 characters, hashed with bcrypt
5. **Privacy**: Your data is stored only in MongoDB (your own instance)

---

## ✨ Pro Tips

- **Development**: Use `npm run dev` for auto-reload on code changes
- **Database**: View MongoDB data with MongoDB Compass GUI
- **API Docs**: Backend logs all requests in console
- **Browser**: Open DevTools (F12) to see detailed logs

---

## 🤝 Support

For issues or questions:
1. Check the console (F12) for error messages
2. Read SETUP_GUIDE.md for detailed info
3. Check troubleshooting section above
4. Ensure MongoDB and Node are running correctly

**Enjoy your FitTrack Pro experience! 💪**
