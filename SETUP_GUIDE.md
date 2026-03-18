# Advanced Fitness Tracker with Authentication

A modern, animated fitness tracker with user authentication and data persistence.

## Features

✅ **User Authentication**
- Signup/Registration with email and password
- Secure login with password hashing (bcrypt)
- Persistent user sessions

✅ **Advanced UI**
- Beautiful animated login page with floating heartbeat logo
- Modern dashboard with stat cards and sparkline charts
- Responsive design with dark theme
- Smooth animations and transitions

✅ **Fitness Tracking**
- Steps counter with animated stat cards
- Calories burned tracking
- Active time logging
- Workout history with intensity levels
- Weekly progress tracking

✅ **Data Management**
- Reset all data feature with confirmation
- LocalStorage for client-side persistence
- MongoDB backend for user data

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure MongoDB**
   - Edit `.env` file with your MongoDB connection string
   - Local: `mongodb://localhost:27017/fittrack`
   - MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/fittrack`

3. **Start the Backend Server**
   ```bash
   npm start
   # or for development with auto-reload:
   npm run dev
   ```
   
   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Open in Browser**
   - Open `index.html` in a web browser
   - Or use Live Server extension in VS Code

2. **Access the Application**
   - Navigate to `http://localhost:5500` (or your local server port)
   - You'll see the login page

### Usage

#### First Time Users
1. Click "Sign Up" link on the login page
2. Enter full name, email, and password
3. Create account
4. You'll be logged in automatically

#### Existing Users
1. Enter email and password
2. Click "Sign In"
3. If backend is unavailable, use demo credentials: `user / 1234`

#### Dashboard Features
- **Dashboard Tab**: View stats, add steps, log workouts
- **Workouts Tab**: Log new workouts with type, duration, and intensity
- **Progress Tab**: Track weekly stats and goals
- **Reset Button**: Clear all data with confirmation

## Project Structure

```
advanced_fitness_tracker_auth_project/
├── index.html          # Main HTML file
├── style.css           # Styling and animations
├── script.js           # Frontend logic
├── server.js           # Express backend
├── package.json        # Node dependencies
├── .env                # Environment variables
└── icons.html          # SVG icon library reference
```

## API Endpoints

### Signup
```
POST /api/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: { success: true, user: {...} }
```

### Login
```
POST /api/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: { success: true, user: {...} }
```

### Health Check
```
GET /api/health
Response: { status: "Server is running" }
```

## Demo Mode

If the backend server is not running, the app falls back to demo mode:
- **Username**: `user`
- **Password**: `1234`

This allows testing without a backend setup.

## Technologies Used

### Frontend
- HTML5, CSS3, JavaScript (ES6+)
- Chart.js for data visualization
- SVG for animated icons
- CSS animations and transitions

### Backend
- Node.js with Express
- MongoDB for database
- bcryptjs for password hashing
- CORS for cross-origin requests

## Security Features

- Passwords are hashed with bcryptjs (10 salt rounds)
- Email validation and uniqueness check
- Password length validation (minimum 6 characters)
- CORS enabled for secure API access

## Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

**Backend won't start:**
- Ensure MongoDB is running
- Check if port 5000 is available
- Verify MONGO_URI in .env is correct

**Can't signup/login:**
- Check if backend is running on port 5000
- Check browser console for error messages
- Try demo mode: user / 1234

**Data not persisting:**
- Check MongoDB connection
- Verify user is properly logged in
- Check browser's localStorage (if using local mode)

## Future Enhancements

- OAuth integration (Google, GitHub)
- Email verification
- Password reset functionality
- Social sharing features
- Mobile app version
- Advanced analytics

## License

ISC
